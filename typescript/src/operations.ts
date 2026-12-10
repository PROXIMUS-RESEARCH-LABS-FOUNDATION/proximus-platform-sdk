// Generated. Do not edit.
export const operations = {
  "assessment_action": {
    "path": "/v1/compute/assessments",
    "method": "POST",
    "mode": "json",
    "idempotency_max": 120
  },
  "assessment_get": {
    "path": "/v1/compute/assessments/{id}",
    "method": "GET",
    "mode": "json",
    "idempotency_max": 120
  },
  "assessment_import": {
    "path": "/v1/compute/assessments/import",
    "method": "POST",
    "mode": "json",
    "idempotency_max": 120
  },
  "assessment_list": {
    "path": "/v1/compute/assessments",
    "method": "GET",
    "mode": "json",
    "idempotency_max": 120
  },
  "assessment_report_export": {
    "path": "/v1/compute/assessments/{id}/report",
    "method": "GET",
    "mode": "text",
    "idempotency_max": 120
  },
  "assessment_step_get": {
    "path": "/v1/compute/assessments/{id}/steps/{step_id}",
    "method": "GET",
    "mode": "json",
    "idempotency_max": 120
  },
  "chat_access_activate": {
    "path": "/v1/assistant/access/activate",
    "method": "POST",
    "mode": "json",
    "idempotency_max": 120
  },
  "chat_access_renewal": {
    "path": "/v1/assistant/access/renewal",
    "method": "POST",
    "mode": "json",
    "idempotency_max": 120
  },
  "chat_account": {
    "path": "/v1/assistant/account",
    "method": "GET",
    "mode": "json",
    "idempotency_max": 120
  },
  "chat_archive": {
    "path": "/v1/assistant/conversations/{id}/archive",
    "method": "POST",
    "mode": "json",
    "idempotency_max": 120
  },
  "chat_complete": {
    "path": "/v1/chat/completions",
    "method": "POST",
    "mode": "json",
    "idempotency_max": 120
  },
  "chat_completion_context": {
    "path": "/v1/chat/completions/{completion_id}/context",
    "method": "GET",
    "mode": "json",
    "idempotency_max": 120
  },
  "chat_completion_get": {
    "path": "/v1/chat/completions/{completion_id}",
    "method": "GET",
    "mode": "json",
    "idempotency_max": 120
  },
  "chat_context_get": {
    "path": "/v1/assistant/context/{kind}/{id}",
    "method": "GET",
    "mode": "json",
    "idempotency_max": 120
  },
  "chat_context_search": {
    "path": "/v1/assistant/context/{kind}",
    "method": "GET",
    "mode": "json",
    "idempotency_max": 120
  },
  "chat_knowledge": {
    "path": "/v1/assistant/knowledge",
    "method": "POST",
    "mode": "json",
    "idempotency_max": 120
  },
  "chat_models": {
    "path": "/v1/models",
    "method": "GET",
    "mode": "json",
    "idempotency_max": 120
  },
  "chat_research": {
    "path": "/v1/assistant/research",
    "method": "POST",
    "mode": "json",
    "idempotency_max": 120
  },
  "chat_settings_get": {
    "path": "/v1/assistant/settings",
    "method": "GET",
    "mode": "json",
    "idempotency_max": 120
  },
  "chat_settings_update": {
    "path": "/v1/assistant/settings",
    "method": "POST",
    "mode": "json",
    "idempotency_max": 120
  },
  "chat_task_activity": {
    "path": "/v1/assistant/runs/{id}/activity",
    "method": "GET",
    "mode": "json",
    "idempotency_max": 120
  },
  "chat_task_answer": {
    "path": "/v1/assistant/runs/{id}/answer",
    "method": "POST",
    "mode": "json",
    "idempotency_max": 120
  },
  "chat_task_artifact": {
    "path": "/v1/assistant/runs/{id}/artifact",
    "method": "GET",
    "mode": "json",
    "idempotency_max": 120
  },
  "chat_task_cancel": {
    "path": "/v1/assistant/runs/{id}/cancel",
    "method": "POST",
    "mode": "json",
    "idempotency_max": 120
  },
  "chat_task_events": {
    "path": "/v1/assistant/runs/{id}/events",
    "method": "GET",
    "mode": "sse",
    "idempotency_max": 120
  },
  "chat_task_get": {
    "path": "/v1/assistant/runs/{id}",
    "method": "GET",
    "mode": "json",
    "idempotency_max": 120
  },
  "chat_task_resume": {
    "path": "/v1/assistant/runs/{id}/resume",
    "method": "POST",
    "mode": "json",
    "idempotency_max": 120
  },
  "chat_task_start": {
    "path": "/v1/assistant/runs",
    "method": "POST",
    "mode": "json",
    "idempotency_max": 120
  },
  "evidence_commit": {
    "path": "/v1/evidence/commit",
    "method": "POST",
    "mode": "json",
    "idempotency_max": 120
  },
  "evidence_get": {
    "path": "/v1/evidence/{id}",
    "method": "GET",
    "mode": "json",
    "idempotency_max": 120
  },
  "graph_query": {
    "path": "/v1/graph/query",
    "method": "GET",
    "mode": "json",
    "idempotency_max": 120
  },
  "mcp_request": {
    "path": "/v1/mcp",
    "method": "POST",
    "mode": "json",
    "idempotency_max": 120
  },
  "model_get": {
    "path": "/v1/models/{id}",
    "method": "GET",
    "mode": "json",
    "idempotency_max": 120
  },
  "monitor_configuration": {
    "path": "/v1/integrations/{id}/monitoring",
    "method": "GET",
    "mode": "json",
    "idempotency_max": 120
  },
  "monitor_evaluate": {
    "path": "/v1/integrations/{id}/traffic/evaluate",
    "method": "POST",
    "mode": "json",
    "idempotency_max": 120
  },
  "monitor_event": {
    "path": "/v1/integrations/{id}/events",
    "method": "POST",
    "mode": "json",
    "idempotency_max": 120
  },
  "monitor_traffic": {
    "path": "/v1/integrations/{id}/traffic",
    "method": "POST",
    "mode": "json",
    "idempotency_max": 120
  },
  "policy_evaluate": {
    "path": "/v1/policy/evaluate",
    "method": "POST",
    "mode": "json",
    "idempotency_max": 128
  },
  "protocol_chains": {
    "path": "/v1/protocols/chains",
    "method": "GET",
    "mode": "json",
    "idempotency_max": 120
  },
  "protocol_discover": {
    "path": "/v1/protocols/discover",
    "method": "GET",
    "mode": "json",
    "idempotency_max": 120
  },
  "protocol_run": {
    "path": "/v1/protocols/targets/{id}/run",
    "method": "POST",
    "mode": "json",
    "idempotency_max": 120
  },
  "protocol_run_get": {
    "path": "/v1/protocols/runs/{id}",
    "method": "GET",
    "mode": "json",
    "idempotency_max": 120
  },
  "protocol_runs": {
    "path": "/v1/protocols/runs",
    "method": "GET",
    "mode": "json",
    "idempotency_max": 120
  },
  "protocol_simulate": {
    "path": "/v1/protocols/targets/{id}/simulate",
    "method": "POST",
    "mode": "json",
    "idempotency_max": 120
  },
  "protocol_simulation_cancel": {
    "path": "/v1/protocols/simulations/{id}/cancel",
    "method": "POST",
    "mode": "json",
    "idempotency_max": 120
  },
  "protocol_simulation_get": {
    "path": "/v1/protocols/simulations/{id}",
    "method": "GET",
    "mode": "json",
    "idempotency_max": 120
  },
  "protocol_simulations": {
    "path": "/v1/protocols/simulations",
    "method": "GET",
    "mode": "json",
    "idempotency_max": 120
  },
  "protocol_surface": {
    "path": "/v1/protocols/surfaces/{id}",
    "method": "GET",
    "mode": "json",
    "idempotency_max": 120
  },
  "protocol_surface_cancel": {
    "path": "/v1/protocols/surfaces/{id}/cancel",
    "method": "POST",
    "mode": "json",
    "idempotency_max": 120
  },
  "protocol_surface_chunks": {
    "path": "/v1/protocols/surfaces/{id}/chunks",
    "method": "GET",
    "mode": "json",
    "idempotency_max": 120
  },
  "protocol_surface_resume": {
    "path": "/v1/protocols/surfaces/{id}/resume",
    "method": "POST",
    "mode": "json",
    "idempotency_max": 120
  },
  "protocol_target_add": {
    "path": "/v1/protocols/targets",
    "method": "POST",
    "mode": "json",
    "idempotency_max": 120
  },
  "protocol_target_get": {
    "path": "/v1/protocols/targets/{id}",
    "method": "GET",
    "mode": "json",
    "idempotency_max": 120
  },
  "protocol_targets": {
    "path": "/v1/protocols/targets",
    "method": "GET",
    "mode": "json",
    "idempotency_max": 120
  },
  "protocol_verification_cancel": {
    "path": "/v1/protocols/verifications/{id}/cancel",
    "method": "POST",
    "mode": "json",
    "idempotency_max": 120
  },
  "protocol_verification_get": {
    "path": "/v1/protocols/verifications/{id}",
    "method": "GET",
    "mode": "json",
    "idempotency_max": 120
  },
  "protocol_verification_replay": {
    "path": "/v1/protocols/verifications/{id}/replay",
    "method": "POST",
    "mode": "json",
    "idempotency_max": 120
  },
  "protocol_verification_resume": {
    "path": "/v1/protocols/verifications/{id}/resume",
    "method": "POST",
    "mode": "json",
    "idempotency_max": 120
  },
  "protocol_verifications": {
    "path": "/v1/protocols/verifications",
    "method": "GET",
    "mode": "json",
    "idempotency_max": 120
  },
  "protocol_verify": {
    "path": "/v1/protocols/targets/{id}/verify",
    "method": "POST",
    "mode": "json",
    "idempotency_max": 120
  },
  "review_action": {
    "path": "/v1/review/action",
    "method": "POST",
    "mode": "json",
    "idempotency_max": 128
  },
  "review_get": {
    "path": "/v1/reviews/{request_id}",
    "method": "GET",
    "mode": "json",
    "idempotency_max": 120
  },
  "scan_start": {
    "path": "/v1/scans",
    "method": "POST",
    "mode": "json",
    "idempotency_max": 120
  },
  "security_capabilities": {
    "path": "/v1/security/capabilities",
    "method": "GET",
    "mode": "json",
    "idempotency_max": 120
  },
  "security_execution_claim": {
    "path": "/v1/security/executions/claim",
    "method": "POST",
    "mode": "json",
    "idempotency_max": 120
  },
  "security_execution_report": {
    "path": "/v1/security/executions/report",
    "method": "POST",
    "mode": "json",
    "idempotency_max": 120
  },
  "security_fee_capabilities": {
    "path": "/v1/security/fees/capabilities",
    "method": "GET",
    "mode": "json",
    "idempotency_max": 120
  },
  "security_fee_quote": {
    "path": "/v1/security/fees/quote",
    "method": "POST",
    "mode": "json",
    "idempotency_max": 120
  },
  "security_fee_settle": {
    "path": "/v1/security/fees/settle",
    "method": "POST",
    "mode": "json",
    "idempotency_max": 120
  },
  "testing_browser": {
    "path": "/v1/compute/rentals/{id}/browser",
    "method": "GET",
    "mode": "json",
    "idempotency_max": 120
  },
  "testing_capabilities": {
    "path": "/v1/compute/capabilities",
    "method": "GET",
    "mode": "json",
    "idempotency_max": 120
  },
  "testing_catalog": {
    "path": "/v1/compute/catalog",
    "method": "GET",
    "mode": "json",
    "idempotency_max": 120
  },
  "testing_domains": {
    "path": "/v1/compute/targets/domains",
    "method": "GET",
    "mode": "json",
    "idempotency_max": 120
  },
  "testing_finding_update": {
    "path": "/v1/compute/findings/{id}",
    "method": "PATCH",
    "mode": "json",
    "idempotency_max": 120
  },
  "testing_findings": {
    "path": "/v1/compute/findings",
    "method": "GET",
    "mode": "json",
    "idempotency_max": 120
  },
  "testing_fix_export": {
    "path": "/v1/compute/rentals/{id}/fix.md",
    "method": "GET",
    "mode": "text",
    "idempotency_max": 120
  },
  "testing_history": {
    "path": "/v1/compute/registry/history",
    "method": "GET",
    "mode": "json",
    "idempotency_max": 120
  },
  "testing_identities": {
    "path": "/v1/compute/identities",
    "method": "GET",
    "mode": "json",
    "idempotency_max": 120
  },
  "testing_identity_add": {
    "path": "/v1/compute/identities",
    "method": "POST",
    "mode": "json",
    "idempotency_max": 120
  },
  "testing_identity_revoke": {
    "path": "/v1/compute/identities/{id}",
    "method": "DELETE",
    "mode": "json",
    "idempotency_max": 120
  },
  "testing_jobs": {
    "path": "/v1/compute/registry/jobs",
    "method": "GET",
    "mode": "json",
    "idempotency_max": 120
  },
  "testing_quote": {
    "path": "/v1/compute/quotes",
    "method": "POST",
    "mode": "json",
    "idempotency_max": 120
  },
  "testing_refresh": {
    "path": "/v1/compute/rentals/{id}/refresh",
    "method": "POST",
    "mode": "json",
    "idempotency_max": 120
  },
  "testing_registry": {
    "path": "/v1/compute/registry/targets",
    "method": "GET",
    "mode": "json",
    "idempotency_max": 120
  },
  "testing_remediation": {
    "path": "/v1/compute/rentals/{id}/remediation",
    "method": "GET",
    "mode": "json",
    "idempotency_max": 120
  },
  "testing_start": {
    "path": "/v1/compute/rentals/{id}/start",
    "method": "POST",
    "mode": "json",
    "idempotency_max": 120
  },
  "testing_status": {
    "path": "/v1/compute/rentals/status",
    "method": "GET",
    "mode": "json",
    "idempotency_max": 120
  },
  "testing_stop": {
    "path": "/v1/compute/rentals/{id}/stop",
    "method": "POST",
    "mode": "json",
    "idempotency_max": 120
  },
  "testing_target_add": {
    "path": "/v1/compute/targets",
    "method": "POST",
    "mode": "json",
    "idempotency_max": 120
  },
  "testing_target_authorize": {
    "path": "/v1/compute/targets/{id}/authorize",
    "method": "POST",
    "mode": "json",
    "idempotency_max": 120
  },
  "testing_target_get": {
    "path": "/v1/compute/targets/{id}",
    "method": "GET",
    "mode": "json",
    "idempotency_max": 120
  },
  "testing_target_overview": {
    "path": "/v1/compute/targets/overview",
    "method": "GET",
    "mode": "json",
    "idempotency_max": 120
  },
  "testing_target_remove": {
    "path": "/v1/compute/targets/{id}",
    "method": "DELETE",
    "mode": "json",
    "idempotency_max": 120
  },
  "testing_target_verify": {
    "path": "/v1/compute/targets/{id}/verify",
    "method": "POST",
    "mode": "json",
    "idempotency_max": 120
  },
  "testing_targets": {
    "path": "/v1/compute/targets",
    "method": "GET",
    "mode": "json",
    "idempotency_max": 120
  },
  "testing_template_remove": {
    "path": "/v1/testing/templates",
    "method": "DELETE",
    "mode": "json",
    "idempotency_max": 120
  },
  "testing_templates": {
    "path": "/v1/testing/templates",
    "method": "GET",
    "mode": "json",
    "idempotency_max": 120
  },
  "testing_templates_import": {
    "path": "/v1/testing/templates",
    "method": "POST",
    "mode": "json",
    "idempotency_max": 120
  },
  "testing_test_get": {
    "path": "/v1/compute/rentals/{id}",
    "method": "GET",
    "mode": "json",
    "idempotency_max": 120
  },
  "testing_tests": {
    "path": "/v1/compute/rentals",
    "method": "GET",
    "mode": "json",
    "idempotency_max": 120
  },
  "tools_call": {
    "path": "/v1/tools/call",
    "method": "POST",
    "mode": "json",
    "idempotency_max": 120
  },
  "tools_list": {
    "path": "/v1/tools",
    "method": "GET",
    "mode": "json",
    "idempotency_max": 120
  },
  "web_session": {
    "path": "/v1/web/session",
    "method": "POST",
    "mode": "json",
    "idempotency_max": 128
  },
  "workspace_billing_agent_profile": {
    "path": "/v1/workspace/billing/agent-profile",
    "method": "POST",
    "mode": "json",
    "idempotency_max": 120
  },
  "workspace_billing_authorization_action": {
    "path": "/v1/workspace/billing/authorizations/{id}/action",
    "method": "POST",
    "mode": "json",
    "idempotency_max": 120
  },
  "workspace_billing_authorize": {
    "path": "/v1/workspace/billing/authorizations",
    "method": "POST",
    "mode": "json",
    "idempotency_max": 120
  },
  "workspace_billing_get": {
    "path": "/v1/workspace/billing",
    "method": "GET",
    "mode": "json",
    "idempotency_max": 120
  },
  "workspace_billing_hub": {
    "path": "/v1/workspace/billing/hub",
    "method": "GET",
    "mode": "json",
    "idempotency_max": 120
  },
  "workspace_billing_invoice_pay": {
    "path": "/v1/workspace/billing/jobs/{id}/pay",
    "method": "POST",
    "mode": "json",
    "idempotency_max": 120
  },
  "workspace_billing_limits": {
    "path": "/v1/workspace/billing/limits",
    "method": "PATCH",
    "mode": "json",
    "idempotency_max": 120
  },
  "workspace_billing_renewal_pay": {
    "path": "/v1/workspace/billing/subscription/pay",
    "method": "POST",
    "mode": "json",
    "idempotency_max": 120
  },
  "workspace_billing_revoke_confirm": {
    "path": "/v1/workspace/billing/authorizations/{id}/revoke-confirm",
    "method": "POST",
    "mode": "json",
    "idempotency_max": 120
  },
  "workspace_billing_revoke_prepare": {
    "path": "/v1/workspace/billing/authorizations/{id}/revoke",
    "method": "POST",
    "mode": "json",
    "idempotency_max": 120
  },
  "workspace_billing_wallet_confirm": {
    "path": "/v1/workspace/billing/authorizations/{id}/confirm",
    "method": "POST",
    "mode": "json",
    "idempotency_max": 120
  },
  "workspace_billing_wallet_prepare": {
    "path": "/v1/workspace/billing/authorizations/{id}/prepare",
    "method": "POST",
    "mode": "json",
    "idempotency_max": 120
  },
  "workspace_billing_wallet_submit": {
    "path": "/v1/workspace/billing/authorizations/{id}/submit",
    "method": "POST",
    "mode": "json",
    "idempotency_max": 120
  },
  "workspace_billing_x402": {
    "path": "/v1/workspace/billing/x402",
    "method": "POST",
    "mode": "json",
    "idempotency_max": 120
  },
  "workspace_bridge_close": {
    "path": "/v1/workspace/wallets/bridges/{id}/close",
    "method": "POST",
    "mode": "json",
    "idempotency_max": 120
  },
  "workspace_bridge_continue": {
    "path": "/v1/workspace/wallets/bridges/{id}/continue",
    "method": "POST",
    "mode": "json",
    "idempotency_max": 120
  },
  "workspace_bridge_get": {
    "path": "/v1/workspace/wallets/bridges/{id}",
    "method": "GET",
    "mode": "json",
    "idempotency_max": 120
  },
  "workspace_bridge_prepare": {
    "path": "/v1/workspace/wallets/bridges/{id}/prepare",
    "method": "POST",
    "mode": "json",
    "idempotency_max": 120
  },
  "workspace_bridge_quote": {
    "path": "/v1/workspace/wallets/bridges",
    "method": "POST",
    "mode": "json",
    "idempotency_max": 120
  },
  "workspace_case_action": {
    "path": "/v1/workspace/cases/{id}/actions",
    "method": "POST",
    "mode": "json",
    "idempotency_max": 120
  },
  "workspace_case_events": {
    "path": "/v1/workspace/cases/{id}/events",
    "method": "GET",
    "mode": "json",
    "idempotency_max": 120
  },
  "workspace_cases_create": {
    "path": "/v1/workspace/cases",
    "method": "POST",
    "mode": "json",
    "idempotency_max": 120
  },
  "workspace_cases_get": {
    "path": "/v1/workspace/cases/{id}",
    "method": "GET",
    "mode": "json",
    "idempotency_max": 120
  },
  "workspace_cases_list": {
    "path": "/v1/workspace/cases",
    "method": "GET",
    "mode": "json",
    "idempotency_max": 120
  },
  "workspace_cases_update": {
    "path": "/v1/workspace/cases/{id}",
    "method": "PATCH",
    "mode": "json",
    "idempotency_max": 120
  },
  "workspace_checkout_create": {
    "path": "/v1/workspace/billing/checkouts",
    "method": "POST",
    "mode": "json",
    "idempotency_max": 120
  },
  "workspace_checkout_get": {
    "path": "/v1/workspace/billing/checkouts/{id}",
    "method": "GET",
    "mode": "json",
    "idempotency_max": 120
  },
  "workspace_checkout_prepare": {
    "path": "/v1/workspace/billing/checkouts/{id}/transaction",
    "method": "POST",
    "mode": "json",
    "idempotency_max": 120
  },
  "workspace_checkout_refresh": {
    "path": "/v1/workspace/billing/checkouts/{id}/refresh",
    "method": "POST",
    "mode": "json",
    "idempotency_max": 120
  },
  "workspace_checkout_submit": {
    "path": "/v1/workspace/billing/checkouts/{id}/submissions",
    "method": "POST",
    "mode": "json",
    "idempotency_max": 120
  },
  "workspace_conversation_archive": {
    "path": "/v1/workspace/conversations/{id}/archive",
    "method": "POST",
    "mode": "json",
    "idempotency_max": 120
  },
  "workspace_conversation_get": {
    "path": "/v1/workspace/conversations/{id}",
    "method": "GET",
    "mode": "json",
    "idempotency_max": 120
  },
  "workspace_conversation_rename": {
    "path": "/v1/workspace/conversations/{id}",
    "method": "PATCH",
    "mode": "json",
    "idempotency_max": 120
  },
  "workspace_conversation_share": {
    "path": "/v1/workspace/conversations/{id}/sharing",
    "method": "POST",
    "mode": "json",
    "idempotency_max": 120
  },
  "workspace_conversations_list": {
    "path": "/v1/workspace/conversations",
    "method": "GET",
    "mode": "json",
    "idempotency_max": 120
  },
  "workspace_file_get": {
    "path": "/v1/workspace/runs/{id}/files/{file_id}",
    "method": "GET",
    "mode": "json",
    "idempotency_max": 120
  },
  "workspace_file_version": {
    "path": "/v1/workspace/runs/{id}/files/{file_id}/versions",
    "method": "POST",
    "mode": "json",
    "idempotency_max": 120
  },
  "workspace_files_list": {
    "path": "/v1/workspace/conversations/{id}/files",
    "method": "GET",
    "mode": "json",
    "idempotency_max": 120
  },
  "workspace_instance_command": {
    "path": "/v1/workspace/instances/{id}/commands",
    "method": "POST",
    "mode": "json",
    "idempotency_max": 120
  },
  "workspace_instance_command_get": {
    "path": "/v1/workspace/instances/{id}/commands/{command_id}",
    "method": "GET",
    "mode": "json",
    "idempotency_max": 120
  },
  "workspace_instance_details": {
    "path": "/v1/workspace/instances/{id}/details",
    "method": "GET",
    "mode": "json",
    "idempotency_max": 120
  },
  "workspace_instance_events": {
    "path": "/v1/workspace/instances/{id}/events",
    "method": "GET",
    "mode": "json",
    "idempotency_max": 120
  },
  "workspace_instance_extend": {
    "path": "/v1/workspace/instances/{id}/extend",
    "method": "POST",
    "mode": "json",
    "idempotency_max": 120
  },
  "workspace_instance_extension": {
    "path": "/v1/workspace/instances/{id}/extension",
    "method": "GET",
    "mode": "json",
    "idempotency_max": 120
  },
  "workspace_instance_logs": {
    "path": "/v1/workspace/instances/{id}/logs",
    "method": "GET",
    "mode": "json",
    "idempotency_max": 120
  },
  "workspace_instance_offers": {
    "path": "/v1/workspace/instances/offers",
    "method": "GET",
    "mode": "json",
    "idempotency_max": 120
  },
  "workspace_instance_quote": {
    "path": "/v1/workspace/instances/quotes",
    "method": "POST",
    "mode": "json",
    "idempotency_max": 120
  },
  "workspace_instance_readiness": {
    "path": "/v1/workspace/instances/{id}/readiness",
    "method": "POST",
    "mode": "json",
    "idempotency_max": 120
  },
  "workspace_instance_refresh": {
    "path": "/v1/workspace/instances/{id}/refresh",
    "method": "POST",
    "mode": "json",
    "idempotency_max": 120
  },
  "workspace_instance_start": {
    "path": "/v1/workspace/instances/{id}/start",
    "method": "POST",
    "mode": "json",
    "idempotency_max": 120
  },
  "workspace_instance_status": {
    "path": "/v1/workspace/instances/{id}/status",
    "method": "GET",
    "mode": "json",
    "idempotency_max": 120
  },
  "workspace_instance_stop": {
    "path": "/v1/workspace/instances/{id}/stop",
    "method": "POST",
    "mode": "json",
    "idempotency_max": 120
  },
  "workspace_instance_terminal": {
    "path": "/v1/workspace/instances/{id}/terminal",
    "method": "POST",
    "mode": "json",
    "idempotency_max": 120
  },
  "workspace_instance_terminal_close": {
    "path": "/v1/workspace/instances/{id}/terminal-close",
    "method": "POST",
    "mode": "json",
    "idempotency_max": 120
  },
  "workspace_instances_list": {
    "path": "/v1/workspace/instances",
    "method": "GET",
    "mode": "json",
    "idempotency_max": 120
  },
  "workspace_integration_secret_rotate": {
    "path": "/v1/workspace/integrations/{id}/secret",
    "method": "POST",
    "mode": "json",
    "idempotency_max": 120
  },
  "workspace_integration_test": {
    "path": "/v1/workspace/integrations/{id}/test",
    "method": "POST",
    "mode": "json",
    "idempotency_max": 120
  },
  "workspace_integrations_create": {
    "path": "/v1/workspace/integrations",
    "method": "POST",
    "mode": "json",
    "idempotency_max": 120
  },
  "workspace_integrations_delete": {
    "path": "/v1/workspace/integrations/{id}",
    "method": "DELETE",
    "mode": "json",
    "idempotency_max": 120
  },
  "workspace_integrations_get": {
    "path": "/v1/workspace/integrations/{id}",
    "method": "GET",
    "mode": "json",
    "idempotency_max": 120
  },
  "workspace_integrations_list": {
    "path": "/v1/workspace/integrations",
    "method": "GET",
    "mode": "json",
    "idempotency_max": 120
  },
  "workspace_integrations_update": {
    "path": "/v1/workspace/integrations/{id}",
    "method": "PATCH",
    "mode": "json",
    "idempotency_max": 120
  },
  "workspace_keys_create": {
    "path": "/v1/workspace/keys",
    "method": "POST",
    "mode": "json",
    "idempotency_max": 120
  },
  "workspace_keys_delete": {
    "path": "/v1/workspace/keys/{id}",
    "method": "DELETE",
    "mode": "json",
    "idempotency_max": 120
  },
  "workspace_keys_get": {
    "path": "/v1/workspace/keys/{id}",
    "method": "GET",
    "mode": "json",
    "idempotency_max": 120
  },
  "workspace_keys_list": {
    "path": "/v1/workspace/keys",
    "method": "GET",
    "mode": "json",
    "idempotency_max": 120
  },
  "workspace_keys_update": {
    "path": "/v1/workspace/keys/{id}",
    "method": "PATCH",
    "mode": "json",
    "idempotency_max": 120
  },
  "workspace_members_create": {
    "path": "/v1/workspace/members",
    "method": "POST",
    "mode": "json",
    "idempotency_max": 120
  },
  "workspace_members_delete": {
    "path": "/v1/workspace/members/{id}",
    "method": "DELETE",
    "mode": "json",
    "idempotency_max": 120
  },
  "workspace_members_get": {
    "path": "/v1/workspace/members/{id}",
    "method": "GET",
    "mode": "json",
    "idempotency_max": 120
  },
  "workspace_members_list": {
    "path": "/v1/workspace/members",
    "method": "GET",
    "mode": "json",
    "idempotency_max": 120
  },
  "workspace_members_update": {
    "path": "/v1/workspace/members/{id}",
    "method": "PATCH",
    "mode": "json",
    "idempotency_max": 120
  },
  "workspace_wallet_create": {
    "path": "/v1/workspace/wallets",
    "method": "POST",
    "mode": "json",
    "idempotency_max": 120
  },
  "workspace_wallet_request": {
    "path": "/v1/workspace/wallets/requests",
    "method": "POST",
    "mode": "json",
    "idempotency_max": 120
  },
  "workspace_wallet_request_cancel": {
    "path": "/v1/workspace/wallets/requests/{id}/cancel",
    "method": "POST",
    "mode": "json",
    "idempotency_max": 120
  },
  "workspace_wallet_request_prepare": {
    "path": "/v1/workspace/wallets/requests/{id}/prepare",
    "method": "POST",
    "mode": "json",
    "idempotency_max": 120
  },
  "workspace_wallet_request_refresh": {
    "path": "/v1/workspace/wallets/requests/{id}/refresh",
    "method": "POST",
    "mode": "json",
    "idempotency_max": 120
  },
  "workspace_wallets_list": {
    "path": "/v1/workspace/wallets",
    "method": "GET",
    "mode": "json",
    "idempotency_max": 120
  },
  "xray_assess": {
    "path": "/v1/xray/knowledge",
    "method": "POST",
    "mode": "json",
    "idempotency_max": 120
  },
  "xray_check": {
    "path": "/v1/xray/checks",
    "method": "POST",
    "mode": "json",
    "idempotency_max": 120
  },
  "xray_checks": {
    "path": "/v1/xray/checks",
    "method": "GET",
    "mode": "json",
    "idempotency_max": 120
  },
  "xray_collection": {
    "path": "/v1/xray/collection",
    "method": "GET",
    "mode": "json",
    "idempotency_max": 120
  },
  "xray_history": {
    "path": "/v1/xray/history",
    "method": "GET",
    "mode": "json",
    "idempotency_max": 120
  },
  "xray_knowledge": {
    "path": "/v1/xray/knowledge",
    "method": "GET",
    "mode": "json",
    "idempotency_max": 120
  },
  "xray_live_collection": {
    "path": "/v1/xray/scans/{id}/collection",
    "method": "GET",
    "mode": "json",
    "idempotency_max": 120
  },
  "xray_pause": {
    "path": "/v1/xray/scans/{id}/pause",
    "method": "POST",
    "mode": "json",
    "idempotency_max": 120
  },
  "xray_progress": {
    "path": "/v1/xray/scans/{id}",
    "method": "GET",
    "mode": "json",
    "idempotency_max": 120
  },
  "xray_publish": {
    "path": "/v1/xray/publish",
    "method": "POST",
    "mode": "json",
    "idempotency_max": 120
  },
  "xray_report": {
    "path": "/v1/xray/report",
    "method": "GET",
    "mode": "json",
    "idempotency_max": 120
  },
  "xray_resources": {
    "path": "/v1/xray/resources",
    "method": "GET",
    "mode": "json",
    "idempotency_max": 120
  },
  "xray_resume": {
    "path": "/v1/xray/scans/{id}/resume",
    "method": "POST",
    "mode": "json",
    "idempotency_max": 120
  },
  "xray_scan": {
    "path": "/v1/xray/scans",
    "method": "POST",
    "mode": "json",
    "idempotency_max": 120
  }
} as const;
