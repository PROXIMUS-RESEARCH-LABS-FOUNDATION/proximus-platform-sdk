//! Blocking platform API client. Requests never retry or follow redirects automatically.
mod api;
pub mod types;
pub use api::*;
use reqwest::{
    blocking::{Client as Http, Response},
    redirect::Policy,
    Url,
};
use serde::{de::DeserializeOwned, Serialize};
use serde_json::{json, Value};
use std::{
    io::{BufRead, BufReader},
    sync::atomic::{AtomicBool, Ordering},
    time::{Duration, Instant},
};
#[derive(Debug)]
pub enum Error {
    Configuration(&'static str),
    Transport(reqwest::Error),
    Json(serde_json::Error),
    Io(std::io::Error),
    Api {
        status: u16,
        body: Value,
        request_id: Option<String>,
        retry_after: Option<String>,
    },
    Interrupted,
}
impl std::fmt::Display for Error {
    fn fmt(&self, f: &mut std::fmt::Formatter<'_>) -> std::fmt::Result {
        match self {
            Self::Api { status, .. } => write!(
                f,
                "PROXIMUS request failed (HTTP {status}). Inspect body and request_id."
            ),
            Self::Configuration(message) => write!(f, "{message}"),
            Self::Interrupted => write!(
                f,
                "Request interrupted. Retrieve the saved completion or reconnect to the same task."
            ),
            _ => write!(f, "PROXIMUS transport or decoding error."),
        }
    }
}
impl std::error::Error for Error {}
impl From<reqwest::Error> for Error {
    fn from(value: reqwest::Error) -> Self {
        Self::Transport(value)
    }
}
impl From<serde_json::Error> for Error {
    fn from(value: serde_json::Error) -> Self {
        Self::Json(value)
    }
}
impl From<std::io::Error> for Error {
    fn from(value: std::io::Error) -> Self {
        Self::Io(value)
    }
}
pub struct Client {
    key: String,
    base: Url,
    http: Http,
}
#[derive(Debug, Clone)]
pub struct Event {
    pub event: String,
    pub data: String,
    pub id: Option<String>,
}
impl Client {
    pub fn new(key: impl Into<String>, base: &str, timeout: Duration) -> Result<Self, Error> {
        let base = Url::parse(base).map_err(|_| Error::Configuration("Invalid API origin."))?;
        if !base.username().is_empty()
            || base.password().is_some()
            || base.query().is_some()
            || base.fragment().is_some()
            || base.path() != "/"
            || !(base.scheme() == "https"
                || base.scheme() == "http"
                    && matches!(base.host_str(), Some("localhost" | "127.0.0.1" | "[::1]")))
        {
            return Err(Error::Configuration(
                "Use an HTTPS API origin, or HTTP loopback for local testing.",
            ));
        }
        let key = key.into();
        if key.is_empty() || key.contains(['\r', '\n']) || timeout.is_zero() {
            return Err(Error::Configuration(
                "Supply an API key and positive timeout.",
            ));
        }
        Ok(Self {
            key,
            base,
            http: Http::builder()
                .timeout(timeout)
                .redirect(Policy::none())
                .retry(reqwest::retry::never())
                .build()?,
        })
    }
    fn open(&self, name: &str, params: &impl Serialize, stream: bool) -> Result<Response, Error> {
        let catalog: Value = serde_json::from_str(include_str!("operations.json"))?;
        let op = &catalog[name];
        let mut path = op["path"]
            .as_str()
            .ok_or(Error::Configuration("Unknown operation."))?
            .to_owned();
        let args = serde_json::to_value(params)?;
        if !stream && name == "chat_complete" && args["body"]["stream"] == true {
            return Err(Error::Configuration(
                "Use stream_chat for streaming completions.",
            ));
        }
        while let Some(start) = path.find('{') {
            let end = path[start..]
                .find('}')
                .ok_or(Error::Configuration("Invalid operation path."))?
                + start;
            let field = &path[start + 1..end];
            let value = args[field]
                .as_str()
                .ok_or(Error::Configuration("Missing path parameter."))?;
            if value.is_empty()
                || value == "."
                || value == ".."
                || value
                    .chars()
                    .any(|c| c == '/' || c == '\\' || c.is_control())
            {
                return Err(Error::Configuration("Invalid path parameter."));
            }
            let mut segment = self.base.clone();
            segment
                .path_segments_mut()
                .map_err(|_| Error::Configuration("Invalid API origin."))?
                .clear()
                .push(value);
            let encoded = segment.path().trim_start_matches('/');
            path.replace_range(start..=end, encoded);
        }
        let mut url = self
            .base
            .join(&path)
            .map_err(|_| Error::Configuration("Invalid API path."))?;
        if let Some(query) = args["query"].as_object() {
            for (key, value) in query {
                if value.is_null() {
                    continue;
                };
                let string = if let Some(value) = value.as_str() {
                    value.to_owned()
                } else if value.is_number() || value.is_boolean() {
                    value.to_string()
                } else {
                    return Err(Error::Configuration("Query values must be scalar."));
                };
                url.query_pairs_mut().append_pair(key, &string);
            }
        }
        let method = op["method"]
            .as_str()
            .ok_or(Error::Configuration("Missing method."))?
            .parse()
            .map_err(|_| Error::Configuration("Invalid method."))?;
        let mut req = self
            .http
            .request(method, url)
            .bearer_auth(&self.key)
            .header(
                "Accept",
                if name == "mcp_request" {
                    "application/json, text/event-stream"
                } else if stream {
                    "text/event-stream"
                } else {
                    "application/json, text/markdown, application/x-ndjson"
                },
            );
        if let Some(key) = args.get("idempotency_key").filter(|v| !v.is_null()) {
            let key = key
                .as_str()
                .ok_or(Error::Configuration("Invalid idempotency key."))?;
            if key.is_empty()
                || key.len() > op["idempotency_max"].as_u64().unwrap_or(120) as usize
                || !key
                    .bytes()
                    .all(|c| c.is_ascii_alphanumeric() || c == b'_' || c == b'-')
            {
                return Err(Error::Configuration("Invalid idempotency key."));
            }
            req = req.header("Idempotency-Key", key);
        }
        if let Some(body) = args.get("body") {
            req = req.json(body);
        }
        let res = req.send()?;
        if !res.status().is_success() {
            let status = res.status().as_u16();
            let request_id = header(&res, "x-request-id");
            let retry_after = header(&res, "retry-after");
            let text = res.text()?;
            let body = serde_json::from_str(&text).unwrap_or(Value::String(text));
            return Err(Error::Api {
                status,
                body,
                request_id,
                retry_after,
            });
        }
        Ok(res)
    }
    fn request<T: DeserializeOwned>(
        &self,
        name: &str,
        params: &impl Serialize,
    ) -> Result<T, Error> {
        let res = self.open(name, params, false)?;
        let media = header(&res, "content-type").unwrap_or_default();
        if media.contains("text/event-stream") {
            return Err(Error::Configuration(
                "Use stream_chat for streaming completions.",
            ));
        }
        let text = res.text()?;
        let value = if text.is_empty() {
            Value::Null
        } else if media.contains("json") && !media.contains("ndjson") {
            serde_json::from_str(&text)?
        } else {
            Value::String(text)
        };
        Ok(serde_json::from_value(value)?)
    }
    pub fn events(
        &self,
        name: &str,
        params: &impl Serialize,
        mut receive: impl FnMut(Event) -> Result<(), Error>,
    ) -> Result<(), Error> {
        let res = self.open(name, params, true)?;
        if !header(&res, "content-type")
            .unwrap_or_default()
            .contains("text/event-stream")
        {
            return Err(Error::Configuration("Expected an event stream."));
        }
        let request_id = header(&res, "x-request-id");
        let mut reader = BufReader::new(res);
        let (mut data, mut event, mut id, mut size) =
            (Vec::<String>::new(), "message".to_owned(), None, 0);
        loop {
            let mut line = String::new();
            let read = reader.read_line(&mut line)?;
            if read == 0 {
                break;
            };
            size += read;
            if size > 16 * 1024 * 1024 {
                return Err(Error::Configuration("Event exceeds 16 MiB."));
            }
            let line = line.trim_end_matches(['\r', '\n']);
            if line.is_empty() {
                if !data.is_empty() {
                    let value = data.join("\n");
                    if value == "[DONE]" {
                        return Ok(());
                    };
                    let parsed: Value =
                        serde_json::from_str(&value).unwrap_or(Value::String(value.clone()));
                    if event == "error" || parsed.get("error").is_some() {
                        return Err(Error::Api {
                            status: 200,
                            body: parsed,
                            request_id,
                            retry_after: None,
                        });
                    }
                    receive(Event {
                        event: event.clone(),
                        data: value,
                        id: id.clone(),
                    })?;
                }
                data.clear();
                event = "message".into();
                size = 0;
            } else if !line.starts_with(':') {
                let (field, value) = line.split_once(':').unwrap_or((line, ""));
                let value = value.strip_prefix(' ').unwrap_or(value);
                match field {
                    "data" => data.push(value.into()),
                    "event" => event = value.into(),
                    "id" if !value.contains('\0') => id = Some(value.into()),
                    _ => {}
                }
            }
        }
        if !data.is_empty() || name == "chat_complete" {
            return Err(Error::Interrupted);
        }
        Ok(())
    }
    pub fn stream_chat(
        &self,
        params: &types::ChatCompleteParams,
        receive: impl FnMut(Event) -> Result<(), Error>,
    ) -> Result<(), Error> {
        let mut params = serde_json::to_value(params)?;
        params["body"]["stream"] = json!(true);
        self.events("chat_complete", &params, receive)
    }
    pub fn wait_for_task(
        &self,
        id: &str,
        deadline: Duration,
        cancel: &AtomicBool,
    ) -> Result<types::ChatTaskGetResponse, Error> {
        let start = Instant::now();
        loop {
            if start.elapsed() >= deadline || cancel.load(Ordering::Relaxed) {
                return Err(Error::Interrupted);
            }
            let run = self
                .tasks()
                .get(&types::ChatTaskGetParams { id: id.into() })?;
            if run.settled || run.state == "waiting" || run.input_request.is_some() {
                return Ok(run);
            }
            std::thread::sleep(Duration::from_millis(100));
        }
    }
}
fn header(res: &Response, name: &str) -> Option<String> {
    res.headers()
        .get(name)
        .and_then(|v| v.to_str().ok())
        .map(str::to_owned)
}
