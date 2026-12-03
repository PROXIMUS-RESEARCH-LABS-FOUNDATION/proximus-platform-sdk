// Package proximus provides the generated platform API and a shared HTTP transport.
package proximus

import (
	"bufio"
	"bytes"
	"context"
	_ "embed"
	"encoding/json"
	"errors"
	"fmt"
	"io"
	"net/http"
	"net/url"
	"regexp"
	"strings"
	"time"
)

//go:embed operations.json
var operationJSON []byte
var operations map[string]struct {
	Path, Method, Mode string
	IdempotencyMax     int `json:"idempotency_max"`
}

func init() {
	if err := json.Unmarshal(operationJSON, &operations); err != nil {
		panic(err)
	}
}

type APIError struct {
	Status                int
	Body                  json.RawMessage
	RequestID, RetryAfter string
}

func (e *APIError) Error() string {
	return fmt.Sprintf("PROXIMUS request failed (HTTP %d). Inspect Body and RequestID.", e.Status)
}

type Client struct {
	apiKey, baseURL string
	http            *http.Client
}
type Event struct{ Event, Data, ID string }

func New(apiKey, baseURL string, timeout time.Duration) (*Client, error) {
	if baseURL == "" {
		baseURL = "https://api.proximus.sh"
	}
	if timeout == 0 {
		timeout = 120 * time.Second
	}
	u, err := url.Parse(baseURL)
	if err != nil || u.Host == "" || u.User != nil || u.RawQuery != "" || u.Fragment != "" || u.Path != "" && u.Path != "/" || !(u.Scheme == "https" || u.Scheme == "http" && (u.Hostname() == "localhost" || u.Hostname() == "127.0.0.1" || u.Hostname() == "::1")) {
		return nil, errors.New("use an HTTPS API origin, or HTTP loopback for local testing")
	}
	if apiKey == "" || strings.ContainsAny(apiKey, "\r\n") || timeout < 0 {
		return nil, errors.New("supply an API key and a positive timeout")
	}
	return &Client{apiKey: apiKey, baseURL: strings.TrimRight(baseURL, "/"), http: &http.Client{Timeout: timeout, CheckRedirect: func(_ *http.Request, _ []*http.Request) error { return http.ErrUseLastResponse }}}, nil
}

var segments = regexp.MustCompile(`\{([^}]+)\}`)
var idempotency = regexp.MustCompile(`^[A-Za-z0-9_-]+$`)

func (c *Client) open(ctx context.Context, name string, params any, stream bool) (*http.Response, error) {
	op, ok := operations[name]
	if !ok {
		return nil, errors.New("unknown operation")
	}
	input, err := json.Marshal(params)
	if err != nil {
		return nil, err
	}
	args := map[string]json.RawMessage{}
	if err = json.Unmarshal(input, &args); err != nil {
		return nil, err
	}
	if !stream && name == "chat_complete" {
		var body struct{ Stream bool }
		_ = json.Unmarshal(args["body"], &body)
		if body.Stream {
			return nil, errors.New("use StreamChat for streaming completions")
		}
	}
	path := segments.ReplaceAllStringFunc(op.Path, func(part string) string {
		var value string
		if json.Unmarshal(args[part[1:len(part)-1]], &value) != nil || value == "" || value == "." || value == ".." || strings.ContainsAny(value, "/\\\r\n\x00") {
			err = errors.New("invalid path parameter")
			return ""
		}
		return url.PathEscape(value)
	})
	if err != nil {
		return nil, err
	}
	u, _ := url.Parse(c.baseURL + path)
	if len(args["query"]) > 0 {
		var query map[string]any
		if err = json.Unmarshal(args["query"], &query); err != nil {
			return nil, err
		}
		q := u.Query()
		for key, value := range query {
			if value == nil {
				continue
			}
			switch value.(type) {
			case string, float64, bool:
				q.Set(key, fmt.Sprint(value))
			default:
				return nil, errors.New("query values must be scalar")
			}
		}
		u.RawQuery = q.Encode()
	}
	req, err := http.NewRequestWithContext(ctx, op.Method, u.String(), bytes.NewReader(args["body"]))
	if err != nil {
		return nil, err
	}
	if op.Method != "GET" {
		req.GetBody = nil
	}
	req.Header.Set("Authorization", "Bearer "+c.apiKey)
	req.Header.Set("Content-Type", "application/json")
	req.Header.Set("Accept", "application/json, text/markdown, application/x-ndjson")
	if stream {
		req.Header.Set("Accept", "text/event-stream")
	}
	if name == "mcp_request" {
		req.Header.Set("Accept", "application/json, text/event-stream")
	}
	if len(args["idempotency_key"]) > 0 {
		var key string
		if json.Unmarshal(args["idempotency_key"], &key) != nil || (!idempotency.MatchString(key) || len(key) > op.IdempotencyMax) {
			return nil, errors.New("invalid idempotency key")
		}
		req.Header.Set("Idempotency-Key", key)
	}
	res, err := c.http.Do(req)
	if err != nil {
		return nil, err
	}
	if res.StatusCode < 200 || res.StatusCode >= 300 {
		defer res.Body.Close()
		body, _ := io.ReadAll(res.Body)
		return nil, &APIError{res.StatusCode, body, res.Header.Get("x-request-id"), res.Header.Get("retry-after")}
	}
	return res, nil
}
func (c *Client) request(ctx context.Context, name string, params any, out any) error {
	res, err := c.open(ctx, name, params, false)
	if err != nil {
		return err
	}
	defer res.Body.Close()
	if res.StatusCode == 204 || res.StatusCode == 202 && name == "mcp_request" {
		return nil
	}
	media := res.Header.Get("Content-Type")
	if strings.Contains(media, "text/event-stream") {
		return errors.New("use StreamChat for streaming completions")
	}
	body, err := io.ReadAll(res.Body)
	if err != nil {
		return err
	}
	if !strings.Contains(media, "json") || strings.Contains(media, "ndjson") {
		body, err = json.Marshal(string(body))
		if err != nil {
			return err
		}
	}
	return json.Unmarshal(body, out)
}
func (c *Client) Events(ctx context.Context, name string, params any, receive func(Event) error) error {
	res, err := c.open(ctx, name, params, true)
	if err != nil {
		return err
	}
	defer res.Body.Close()
	if !strings.Contains(res.Header.Get("Content-Type"), "text/event-stream") {
		return errors.New("expected an event stream")
	}
	scanner := bufio.NewScanner(res.Body)
	scanner.Buffer(make([]byte, 4096), 16*1024*1024)
	data := []string{}
	event, id, size := "message", "", 0
	for scanner.Scan() {
		line := scanner.Text()
		size += len(line)
		if size > 16*1024*1024 {
			return errors.New("event exceeds 16 MiB")
		}
		if line == "" {
			if len(data) > 0 {
				value := strings.Join(data, "\n")
				if value == "[DONE]" {
					return nil
				}
				var parsed map[string]any
				_ = json.Unmarshal([]byte(value), &parsed)
				if event == "error" || parsed["error"] != nil {
					return &APIError{200, []byte(value), res.Header.Get("x-request-id"), ""}
				}
				if err = receive(Event{event, value, id}); err != nil {
					return err
				}
			}
			data = []string{}
			event = "message"
			size = 0
		} else if !strings.HasPrefix(line, ":") {
			field, value, _ := strings.Cut(line, ":")
			value = strings.TrimPrefix(value, " ")
			switch field {
			case "data":
				data = append(data, value)
			case "event":
				event = value
			case "id":
				if !strings.ContainsRune(value, 0) {
					id = value
				}
			}
		}
	}
	if err = scanner.Err(); err != nil {
		return err
	}
	if len(data) > 0 || name == "chat_complete" {
		return errors.New("event stream interrupted: retrieve the saved completion or reconnect to the same task")
	}
	return nil
}
func (c *Client) StreamChat(ctx context.Context, params ChatCompleteParams, receive func(Event) error) error {
	encoded, err := json.Marshal(params)
	if err != nil {
		return err
	}
	var args map[string]any
	if err = json.Unmarshal(encoded, &args); err != nil {
		return err
	}
	body, ok := args["body"].(map[string]any)
	if !ok {
		return errors.New("supply a completion body")
	}
	body["stream"] = true
	return c.Events(ctx, "chat_complete", args, receive)
}
func (c *Client) WaitForTask(ctx context.Context, id string, interval time.Duration) (ChatTaskGetResponse, error) {
	if interval <= 0 {
		interval = time.Second
	}
	for {
		run, err := c.Tasks().Get(ctx, ChatTaskGetParams{Id: id})
		if err != nil {
			return run, err
		}
		if run.Settled || run.State == "waiting" || run.InputRequest != nil {
			return run, nil
		}
		timer := time.NewTimer(interval)
		select {
		case <-ctx.Done():
			timer.Stop()
			return run, ctx.Err()
		case <-timer.C:
		}
	}
}
