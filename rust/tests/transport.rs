use proximus_platform::{types::*, Client, Error};
use serde_json::json;
use std::time::Duration;
#[test]
fn transport() {
    let Ok(base) = std::env::var("PROXIMUS_TEST_URL") else {
        return;
    };
    let c = Client::new("test-key", &base, Duration::from_secs(5)).unwrap();
    let prefs=c.chat().settings_get(&ChatSettingsGetParams::new()).unwrap();
    assert_eq!(prefs.version,7);
    let changed=c.chat().settings_update(&serde_json::from_value(json!({"body":{"version":7,"settings":{"model":"proxy-1"}}})).unwrap()).unwrap();
    assert_eq!(changed.settings.model,"proxy-1");
    let models = c.chat().models(&ChatModelsParams::new()).unwrap();
    assert_eq!(models.data.unwrap()[0].id, "proxy-1");
    let args = |content: &str| -> ChatCompleteParams {
        serde_json::from_value(json!({"body":{"model":"proxy-1","messages":[{"role":"user","content":content}]},"idempotency_key":"test-request"})).unwrap()
    };
    let mut bad = args("normal");
    bad.body.stream = Some(true);
    assert!(matches!(
        c.chat().complete(&bad),
        Err(Error::Configuration(_))
    ));
    let result = c.chat().complete(&args("normal")).unwrap();
    assert_eq!(result.choices[0].message.content.as_deref(), Some("READY"));
    let instances = c.workspace().instances_list(&serde_json::from_value(json!({"query":{"page":0,"view":"active"}})).unwrap()).unwrap();
    assert_eq!(instances.data.instances.len(), 1);
    c.workspace().conversation_rename(&serde_json::from_value(json!({"id":"test-chat","body":{"title":"New title"}})).unwrap()).unwrap();
    c.tools()
        .list(&serde_json::from_value(json!({"query":{"names":"one&two"}})).unwrap())
        .unwrap();
    let mut count = 0;
    c.stream_chat(&args("stream"), |e| {
        assert!(e.data.contains("héllo"));
        count += 1;
        Ok(())
    })
    .unwrap();
    assert_eq!(count, 1);
    for mode in ["truncated", "stream-error"] {
        assert!(c.stream_chat(&args(mode), |_| Ok(())).is_err());
    }
    match c.chat().complete(&args("error")) {
        Err(Error::Api {
            status,
            request_id,
            retry_after,
            ..
        }) => {
            assert_eq!(status, 503);
            assert_eq!(request_id.as_deref(), Some("fixture-request"));
            assert_eq!(retry_after.as_deref(), Some("2"));
        }
        _ => panic!("expected API error"),
    }
    assert!(c
        .models()
        .get(&ModelGetParams {
            id: "redirect".into()
        })
        .is_err());
    let notification = c
        .mcp()
        .request(
            &serde_json::from_value(
                json!({"body":{"jsonrpc":"2.0","method":"notifications/initialized"}}),
            )
            .unwrap(),
        )
        .unwrap();
    assert!(notification.is_none());
    let report = c
        .assessments()
        .report_export(&AssessmentReportExportParams { id: "test".into() })
        .unwrap();
    assert!(report.contains("\"complete\":true"));
    c.tasks()
        .events(&ChatTaskEventsParams { id: "test".into() }, |e| {
            assert_eq!(e.id.as_deref(), Some("5"));
            Ok(())
        })
        .unwrap();
}
