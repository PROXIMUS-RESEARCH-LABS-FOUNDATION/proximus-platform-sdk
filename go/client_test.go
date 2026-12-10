package proximus

import (
	"context"
	"encoding/json"
	"errors"
	"os"
	"strings"
	"testing"
	"time"
)

func TestTransport(t *testing.T) {
	base := os.Getenv("PROXIMUS_TEST_URL")
	if base == "" {
		t.Skip("Run the shared transport fixture")
	}
	c, err := New("test-key", base, time.Second*5)
	if err != nil {
		t.Fatal(err)
	}
	ctx := context.Background()
 prefs, err := c.Chat().SettingsGet(ctx, ChatSettingsGetParams{})
 if err != nil || prefs.Version != 7 { t.Fatal(prefs,err) }
 var update ChatSettingsUpdateParams
 _ = json.Unmarshal([]byte(`{"body":{"version":7,"settings":{"model":"proxy-1"}}}`), &update)
 changed, err := c.Chat().SettingsUpdate(ctx, update)
 if err != nil || changed.Settings.Model != "proxy-1" { t.Fatal(changed,err) }
	models, err := c.Chat().Models(ctx, ChatModelsParams{})
	if err != nil || models.Data[0].Id != "proxy-1" {
		t.Fatal(models, err)
	}
	args := func(content string) ChatCompleteParams {
		var p ChatCompleteParams
		_ = json.Unmarshal([]byte(`{"body":{"model":"proxy-1","messages":[{"role":"user","content":"`+content+`"}]},"idempotency_key":"test-request"}`), &p)
		return p
	}
	bad := args("normal")
	stream := true
	bad.Body.Stream = &stream
	if _, err := c.Chat().Complete(ctx, bad); err == nil {
		t.Fatal("expected preflight stream error")
	}
	result, err := c.Chat().Complete(ctx, args("normal"))
	if err != nil || *result.Choices[0].Message.Content != "READY" {
		t.Fatal(result, err)
	}
    var workspaceArgs WorkspaceInstancesListParams
    _ = json.Unmarshal([]byte(`{"query":{"page":0,"view":"active"}}`), &workspaceArgs)
    instances, err := c.Workspace().InstancesList(ctx, workspaceArgs)
    if err != nil || len(instances.Data.Instances) != 1 { t.Fatal(instances,err) }
    _, err = c.Workspace().ConversationRename(ctx, WorkspaceConversationRenameParams{Id:"test-chat",Body:WorkspaceConversationRenameParamsBody{Title:"New title"}})
    if err != nil { t.Fatal(err) }
	query := "one&two"
	_, err = c.Tools().List(ctx, ToolsListParams{Query: &ToolsListParamsQuery{Names: &query}})
	if err != nil {
		t.Fatal(err)
	}
	count := 0
	err = c.StreamChat(ctx, args("stream"), func(e Event) error {
		count++
		if !strings.Contains(e.Data, "héllo") {
			t.Fatal(e)
		}
		return nil
	})
	if err != nil || count != 1 {
		t.Fatal(count, err)
	}
	for _, mode := range []string{"truncated", "stream-error"} {
		if c.StreamChat(ctx, args(mode), func(Event) error { return nil }) == nil {
			t.Fatal("expected stream failure")
		}
	}
	_, err = c.Chat().Complete(ctx, args("error"))
	var api *APIError
	if !errors.As(err, &api) || api.Status != 503 || api.RequestID != "fixture-request" || api.RetryAfter != "2" {
		t.Fatal(err)
	}
	_, err = c.Models().Get(ctx, ModelGetParams{Id: "redirect"})
	if err == nil {
		t.Fatal("redirect followed")
	}
	report, err := c.Assessments().ReportExport(ctx, AssessmentReportExportParams{Id: "test"})
	if err != nil || !strings.Contains(report, `"complete":true`) {
		t.Fatal(report, err)
	}
	err = c.Tasks().Events(ctx, ChatTaskEventsParams{Id: "test"}, func(e Event) error {
		if e.ID != "5" {
			t.Fatal(e)
		}
		return nil
	})
	if err != nil {
		t.Fatal(err)
	}
	cancelled, cancel := context.WithCancel(ctx)
	cancel()
	_, err = c.Chat().Models(cancelled, ChatModelsParams{})
	if err == nil {
		t.Fatal("cancellation ignored")
	}
}
