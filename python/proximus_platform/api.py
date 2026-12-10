# Generated. Do not edit.
from . import types as T
from typing import Iterator, TYPE_CHECKING
if TYPE_CHECKING:
    from .client import Client
class AccessService:
    def __init__(self, client: "Client"):
        self._client = client
    def activate(self, params: T.ChatAccessActivateParams, **options) -> T.ChatAccessActivateResponse:
        """Purchase chat access for the API key owner using workspace credits. Costs 30 credits per hour, minimum 5 hours. Reuse body.id and the exact body on retries. Continuous access starts with 24 hours and renews at 720 credits per day. Pass purchases and renewals are separate from metered API-key spending caps."""
        return self._client.request('chat_access_activate', params, **options)
    def renewal(self, params: T.ChatAccessRenewalParams, **options) -> T.ChatAccessRenewalResponse:
        """Enable or stop daily renewal of the key owner's chat pass. Enabling requires an existing paid pass and acceptance of daily_credits. Stopping preserves paid time. Renewal charges workspace credits separately from metered API-key spending caps."""
        return self._client.request('chat_access_renewal', params, **options)
class AssessmentsService:
    def __init__(self, client: "Client"):
        self._client = client
    def action(self, params: T.AssessmentActionParams, **options) -> T.AssessmentActionResponse:
        """Create, start, step, cancel or complete a bounded assessment."""
        return self._client.request('assessment_action', params, **options)
    def get(self, params: T.AssessmentGetParams, **options) -> T.AssessmentGetResponse:
        """Read an assessment, its investigations and retests."""
        return self._client.request('assessment_get', params, **options)
    def import_(self, params: T.AssessmentImportParams, **options) -> T.AssessmentImportResponse:
        """Import a SARIF report tied to a saved target and source revision."""
        return self._client.request('assessment_import', params, **options)
    def list(self, params: T.AssessmentListParams, **options) -> T.AssessmentListResponse:
        """List multi-step assessments."""
        return self._client.request('assessment_list', params, **options)
    def report_export(self, params: T.AssessmentReportExportParams, **options) -> T.AssessmentReportExportResponse:
        """Download assessment evidence as NDJSON"""
        return self._client.request('assessment_report_export', params, **options)
    def step_get(self, params: T.AssessmentStepGetParams, **options) -> T.AssessmentStepGetResponse:
        """Read one investigation with its saved evidence."""
        return self._client.request('assessment_step_get', params, **options)
class ChatService:
    def __init__(self, client: "Client"):
        self._client = client
    def account(self, params: T.ChatAccountParams, **options) -> T.ChatAccountResponse:
        """Read chat access, assigned model and available workspace context."""
        return self._client.request('chat_account', params, **options)
    def archive(self, params: T.ChatArchiveParams, **options) -> T.ChatArchiveResponse:
        """Archive an integration conversation. Supply runtime when the same client ID exists in both local and server runtimes."""
        return self._client.request('chat_archive', params, **options)
    def complete(self, params: T.ChatCompleteParams, **options) -> T.ChatCompleteResponse:
        """Generate a Proxy AI red teaming reply using OpenAI Chat Completions messages and optional client function tools. Set body.store=false for ZDR. Account or API key settings can require ZDR."""
        return self._client.request('chat_complete', params, **options)
    def completion_context(self, params: T.ChatCompletionContextParams, **options) -> T.ChatCompletionContextResponse:
        """Read exact retained context after automatic compaction. Follow next_offset until null."""
        return self._client.request('chat_completion_context', params, **options)
    def completion_get(self, params: T.ChatCompletionGetParams, **options) -> T.ChatCompletionGetResponse:
        """Retrieve a saved API completion. A running completion returns 409."""
        return self._client.request('chat_completion_get', params, **options)
    def context_get(self, params: T.ChatContextGetParams, **options) -> T.ChatContextGetResponse:
        """Read one scoped workspace context record with its source."""
        return self._client.request('chat_context_get', params, **options)
    def context_search(self, params: T.ChatContextSearchParams, **options) -> T.ChatContextSearchResponse:
        """Search workspace findings, pentests, cases or evidence. Use query.catalog=1 for source-aware references."""
        return self._client.request('chat_context_search', params, **options)
    def knowledge(self, params: T.ChatKnowledgeParams, **options) -> T.ChatKnowledgeResponse:
        """Query Proxy AI red teaming knowledge, advisories and retained evidence."""
        return self._client.request('chat_knowledge', params, **options)
    def models(self, params: T.ChatModelsParams, **options) -> T.ChatModelsResponse:
        """List available OpenAI-compatible model aliases for this account."""
        return self._client.request('chat_models', params, **options)
    def research(self, params: T.ChatResearchParams, **options) -> T.ChatResearchResponse:
        """Use the account's authorized research service."""
        return self._client.request('chat_research', params, **options)
    def settings_get(self, params: T.ChatSettingsGetParams, **options) -> T.ChatSettingsGetResponse:
        """Read account chat defaults and revision. Device permissions remain locally enforced."""
        return self._client.request('chat_settings_get', params, **options)
    def settings_update(self, params: T.ChatSettingsUpdateParams, **options) -> T.ChatSettingsUpdateResponse:
        """Update account chat defaults using the latest version. Local command approvals require confirmation on the device. Does not change existing tasks or harness instructions."""
        return self._client.request('chat_settings_update', params, **options)
class EvidenceService:
    def __init__(self, client: "Client"):
        self._client = client
    def commit(self, params: T.EvidenceCommitParams, **options) -> T.EvidenceCommitResponse:
        """Save an evidence commitment."""
        return self._client.request('evidence_commit', params, **options)
    def get(self, params: T.EvidenceGetParams, **options) -> T.EvidenceGetResponse:
        """Retrieve scoped evidence."""
        return self._client.request('evidence_get', params, **options)
class GraphService:
    def __init__(self, client: "Client"):
        self._client = client
    def query(self, params: T.GraphQueryParams, **options) -> T.GraphQueryResponse:
        """Query the evidence graph."""
        return self._client.request('graph_query', params, **options)
class McpService:
    def __init__(self, client: "Client"):
        self._client = client
    def request(self, params: T.McpRequestParams, **options) -> T.McpRequestResponse:
        """Stateless MCP Streamable HTTP endpoint"""
        return self._client.request('mcp_request', params, **options)
class ModelsService:
    def __init__(self, client: "Client"):
        self._client = client
    def get(self, params: T.ModelGetParams, **options) -> T.ModelGetResponse:
        """Read an available model"""
        return self._client.request('model_get', params, **options)
class MonitoringService:
    def __init__(self, client: "Client"):
        self._client = client
    def configuration(self, params: T.MonitorConfigurationParams, **options) -> T.MonitorConfigurationResponse:
        """Read monitoring policy and detector capabilities for a linked integration."""
        return self._client.request('monitor_configuration', params, **options)
    def evaluate(self, params: T.MonitorEvaluateParams, **options) -> T.MonitorEvaluateResponse:
        """Inspect a request before application execution. Returns an observation, block or challenge decision."""
        return self._client.request('monitor_evaluate', params, **options)
    def event(self, params: T.MonitorEventParams, **options) -> T.MonitorEventResponse:
        """Submit an integration event."""
        return self._client.request('monitor_event', params, **options)
    def traffic(self, params: T.MonitorTrafficParams, **options) -> T.MonitorTrafficResponse:
        """Record 1-25 traffic events. Inspect each receipt for retryable failures."""
        return self._client.request('monitor_traffic', params, **options)
class PolicyService:
    def __init__(self, client: "Client"):
        self._client = client
    def evaluate(self, params: T.PolicyEvaluateParams, **options) -> T.PolicyEvaluateResponse:
        """Evaluate the workspace policy for an action."""
        return self._client.request('policy_evaluate', params, **options)
class ProtocolsService:
    def __init__(self, client: "Client"):
        self._client = client
    def chains(self, params: T.ProtocolChainsParams, **options) -> T.ProtocolChainsResponse:
        """Read configured chains and simulation availability."""
        return self._client.request('protocol_chains', params, **options)
    def discover(self, params: T.ProtocolDiscoverParams, **options) -> T.ProtocolDiscoverResponse:
        """Find protocol deployments by query.q."""
        return self._client.request('protocol_discover', params, **options)
    def run(self, params: T.ProtocolRunParams, **options) -> T.ProtocolRunResponse:
        """Queue deployment checks and source surface discovery."""
        return self._client.request('protocol_run', params, **options)
    def run_get(self, params: T.ProtocolRunGetParams, **options) -> T.ProtocolRunGetResponse:
        """Read deployment check results."""
        return self._client.request('protocol_run_get', params, **options)
    def runs(self, params: T.ProtocolRunsParams, **options) -> T.ProtocolRunsResponse:
        """List protocol deployment checks."""
        return self._client.request('protocol_runs', params, **options)
    def simulate(self, params: T.ProtocolSimulateParams, **options) -> T.ProtocolSimulateResponse:
        """Queue isolated protocol scenarios and wrong-input tests."""
        return self._client.request('protocol_simulate', params, **options)
    def simulation_cancel(self, params: T.ProtocolSimulationCancelParams, **options) -> T.ProtocolSimulationCancelResponse:
        """Cancel a simulation."""
        return self._client.request('protocol_simulation_cancel', params, **options)
    def simulation_get(self, params: T.ProtocolSimulationGetParams, **options) -> T.ProtocolSimulationGetResponse:
        """Read simulation evidence and reproducible failures."""
        return self._client.request('protocol_simulation_get', params, **options)
    def simulations(self, params: T.ProtocolSimulationsParams, **options) -> T.ProtocolSimulationsResponse:
        """List isolated simulation jobs."""
        return self._client.request('protocol_simulations', params, **options)
    def surface(self, params: T.ProtocolSurfaceParams, **options) -> T.ProtocolSurfaceResponse:
        """Read source and interface discovery progress."""
        return self._client.request('protocol_surface', params, **options)
    def surface_cancel(self, params: T.ProtocolSurfaceCancelParams, **options) -> T.ProtocolSurfaceCancelResponse:
        """Cancel source discovery."""
        return self._client.request('protocol_surface_cancel', params, **options)
    def surface_chunks(self, params: T.ProtocolSurfaceChunksParams, **options) -> T.ProtocolSurfaceChunksResponse:
        """Read discovered surfaces with query.after and query.revision."""
        return self._client.request('protocol_surface_chunks', params, **options)
    def surface_resume(self, params: T.ProtocolSurfaceResumeParams, **options) -> T.ProtocolSurfaceResumeResponse:
        """Resume source discovery."""
        return self._client.request('protocol_surface_resume', params, **options)
    def target_add(self, params: T.ProtocolTargetAddParams, **options) -> T.ProtocolTargetAddResponse:
        """Save a protocol deployment for Blackout checks."""
        return self._client.request('protocol_target_add', params, **options)
    def target_get(self, params: T.ProtocolTargetGetParams, **options) -> T.ProtocolTargetGetResponse:
        """Read a saved protocol deployment."""
        return self._client.request('protocol_target_get', params, **options)
    def targets(self, params: T.ProtocolTargetsParams, **options) -> T.ProtocolTargetsResponse:
        """List saved protocol targets."""
        return self._client.request('protocol_targets', params, **options)
    def verification_cancel(self, params: T.ProtocolVerificationCancelParams, **options) -> T.ProtocolVerificationCancelResponse:
        """Cancel a verification job."""
        return self._client.request('protocol_verification_cancel', params, **options)
    def verification_get(self, params: T.ProtocolVerificationGetParams, **options) -> T.ProtocolVerificationGetResponse:
        """Read verification results. Use query.source=1 to include the saved input."""
        return self._client.request('protocol_verification_get', params, **options)
    def verification_replay(self, params: T.ProtocolVerificationReplayParams, **options) -> T.ProtocolVerificationReplayResponse:
        """Replay the immutable saved verification bundle."""
        return self._client.request('protocol_verification_replay', params, **options)
    def verification_resume(self, params: T.ProtocolVerificationResumeParams, **options) -> T.ProtocolVerificationResumeResponse:
        """Resume a verification job."""
        return self._client.request('protocol_verification_resume', params, **options)
    def verifications(self, params: T.ProtocolVerificationsParams, **options) -> T.ProtocolVerificationsResponse:
        """List saved verifications using query.target."""
        return self._client.request('protocol_verifications', params, **options)
    def verify(self, params: T.ProtocolVerifyParams, **options) -> T.ProtocolVerifyResponse:
        """Queue source verification, fuzzing or formal checks using the selected suite."""
        return self._client.request('protocol_verify', params, **options)
class ReviewsService:
    def __init__(self, client: "Client"):
        self._client = client
    def action(self, params: T.ReviewActionParams, **options) -> T.ReviewActionResponse:
        """Evaluate an action through the security review API."""
        return self._client.request('review_action', params, **options)
    def get(self, params: T.ReviewGetParams, **options) -> T.ReviewGetResponse:
        """Retrieve a saved security review by request ID."""
        return self._client.request('review_get', params, **options)
class ScansService:
    def __init__(self, client: "Client"):
        self._client = client
    def start(self, params: T.ScanStartParams, **options) -> T.ScanStartResponse:
        """Quote and start a bounded website test"""
        return self._client.request('scan_start', params, **options)
class SecurityService:
    def __init__(self, client: "Client"):
        self._client = client
    def capabilities(self, params: T.SecurityCapabilitiesParams, **options) -> T.SecurityCapabilitiesResponse:
        """Read supported transaction checks, configured networks and behavioral model availability."""
        return self._client.request('security_capabilities', params, **options)
    def execution_claim(self, params: T.SecurityExecutionClaimParams, **options) -> T.SecurityExecutionClaimResponse:
        """Claim one execution attempt for an exact, unexpired allow decision. A replay must never execute again."""
        return self._client.request('security_execution_claim', params, **options)
    def execution_report(self, params: T.SecurityExecutionReportParams, **options) -> T.SecurityExecutionReportResponse:
        """Record the application's execution outcome. This does not verify settlement."""
        return self._client.request('security_execution_report', params, **options)
    def fee_capabilities(self, params: T.SecurityFeeCapabilitiesParams, **options) -> T.SecurityFeeCapabilitiesResponse:
        """Read configured fee rails and collection availability."""
        return self._client.request('security_fee_capabilities', params, **options)
    def fee_quote(self, params: T.SecurityFeeQuoteParams, **options) -> T.SecurityFeeQuoteResponse:
        """Quote a native payment fee using an executable review and the operator tariff. No money is transferred."""
        return self._client.request('security_fee_quote', params, **options)
    def fee_settle(self, params: T.SecurityFeeSettleParams, **options) -> T.SecurityFeeSettleResponse:
        """Verify a final fee transfer against the quote using the configured chain RPC."""
        return self._client.request('security_fee_settle', params, **options)
class TasksService:
    def __init__(self, client: "Client"):
        self._client = client
    def activity(self, params: T.ChatTaskActivityParams, **options) -> T.ChatTaskActivityResponse:
        """Read task activity with query.kind and zero-based query.page pagination."""
        return self._client.request('chat_task_activity', params, **options)
    def answer(self, params: T.ChatTaskAnswerParams, **options) -> T.ChatTaskAnswerResponse:
        """Answer a saved question from a durable task."""
        return self._client.request('chat_task_answer', params, **options)
    def artifact(self, params: T.ChatTaskArtifactParams, **options) -> T.ChatTaskArtifactResponse:
        """Read a saved task artifact using query.id."""
        return self._client.request('chat_task_artifact', params, **options)
    def cancel(self, params: T.ChatTaskCancelParams, **options) -> T.ChatTaskCancelResponse:
        """Stop a durable task."""
        return self._client.request('chat_task_cancel', params, **options)
    def events(self, params: T.ChatTaskEventsParams, **options) -> Iterator[dict]:
        """Follow saved task progress"""
        return self._client.events('chat_task_events', params, **options)
    def get(self, params: T.ChatTaskGetParams, **options) -> T.ChatTaskGetResponse:
        """Read a durable task, its saved reply and current state."""
        return self._client.request('chat_task_get', params, **options)
    def resume(self, params: T.ChatTaskResumeParams, **options) -> T.ChatTaskResumeResponse:
        """Resume a failed server task from its saved checkpoint. Keeps the public task ID and does not replay completed actions."""
        return self._client.request('chat_task_resume', params, **options)
    def start(self, params: T.ChatTaskStartParams, **options) -> T.ChatTaskStartResponse:
        """Start or continue a durable Proxy AI red teaming server task with workspace tools. Requires cloud history and is unavailable when ZDR is required. Requires workspace:read and compute:run in addition to assistant:write."""
        return self._client.request('chat_task_start', params, **options)
class TestingService:
    def __init__(self, client: "Client"):
        self._client = client
    def browser(self, params: T.TestingBrowserParams, **options) -> T.TestingBrowserResponse:
        """Read saved browser evidence for a test."""
        return self._client.request('testing_browser', params, **options)
    def capabilities(self, params: T.TestingCapabilitiesParams, **options) -> T.TestingCapabilitiesResponse:
        """Read available Blackout and Meltdown workers, profiles and limits."""
        return self._client.request('testing_capabilities', params, **options)
    def catalog(self, params: T.TestingCatalogParams, **options) -> T.TestingCatalogResponse:
        """Read compute capacity and pricing."""
        return self._client.request('testing_catalog', params, **options)
    def domains(self, params: T.TestingDomainsParams, **options) -> T.TestingDomainsResponse:
        """Read grouped target domains."""
        return self._client.request('testing_domains', params, **options)
    def finding_update(self, params: T.TestingFindingUpdateParams, **options) -> T.TestingFindingUpdateResponse:
        """Update the tracked status of a saved finding."""
        return self._client.request('testing_finding_update', params, **options)
    def findings(self, params: T.TestingFindingsParams, **options) -> T.TestingFindingsResponse:
        """List workspace findings and remediation status."""
        return self._client.request('testing_findings', params, **options)
    def fix_export(self, params: T.TestingFixExportParams, **options) -> T.TestingFixExportResponse:
        """Download a remediation plan as Markdown"""
        return self._client.request('testing_fix_export', params, **options)
    def history(self, params: T.TestingHistoryParams, **options) -> T.TestingHistoryResponse:
        """Read tests for a grouped target, with scores and progress."""
        return self._client.request('testing_history', params, **options)
    def identities(self, params: T.TestingIdentitiesParams, **options) -> T.TestingIdentitiesResponse:
        """List saved test identities without exposing credentials."""
        return self._client.request('testing_identities', params, **options)
    def identity_add(self, params: T.TestingIdentityAddParams, **options) -> T.TestingIdentityAddResponse:
        """Store a scoped test identity for authenticated checks."""
        return self._client.request('testing_identity_add', params, **options)
    def identity_revoke(self, params: T.TestingIdentityRevokeParams, **options) -> T.TestingIdentityRevokeResponse:
        """Revoke a saved test identity."""
        return self._client.request('testing_identity_revoke', params, **options)
    def jobs(self, params: T.TestingJobsParams, **options) -> T.TestingJobsResponse:
        """Read all available website and protocol test jobs."""
        return self._client.request('testing_jobs', params, **options)
    def quote(self, params: T.TestingQuoteParams, **options) -> T.TestingQuoteResponse:
        """Prepare a priced Blackout or Meltdown test. No traffic starts until testing_start."""
        return self._client.request('testing_quote', params, **options)
    def refresh(self, params: T.TestingRefreshParams, **options) -> T.TestingRefreshResponse:
        """Reconcile a test's current worker state."""
        return self._client.request('testing_refresh', params, **options)
    def registry(self, params: T.TestingRegistryParams, **options) -> T.TestingRegistryResponse:
        """Read the combined website and protocol target registry."""
        return self._client.request('testing_registry', params, **options)
    def remediation(self, params: T.TestingRemediationParams, **options) -> T.TestingRemediationResponse:
        """Read the test's remediation plan."""
        return self._client.request('testing_remediation', params, **options)
    def start(self, params: T.TestingStartParams, **options) -> T.TestingStartResponse:
        """Start the saved test quote with its exact target, request budget and credit ceiling."""
        return self._client.request('testing_start', params, **options)
    def status(self, params: T.TestingStatusParams, **options) -> T.TestingStatusResponse:
        """Read multiple test statuses using query.ids as comma-separated IDs."""
        return self._client.request('testing_status', params, **options)
    def stop(self, params: T.TestingStopParams, **options) -> T.TestingStopResponse:
        """Stop a running test and settle its measured usage."""
        return self._client.request('testing_stop', params, **options)
    def target_add(self, params: T.TestingTargetAddParams, **options) -> T.TestingTargetAddResponse:
        """Register a website target using the account's existing testing policy."""
        return self._client.request('testing_target_add', params, **options)
    def target_authorize(self, params: T.TestingTargetAuthorizeParams, **options) -> T.TestingTargetAuthorizeResponse:
        """Record the operator's target authorization where account policy permits attestation."""
        return self._client.request('testing_target_authorize', params, **options)
    def target_get(self, params: T.TestingTargetGetParams, **options) -> T.TestingTargetGetResponse:
        """Read target authorization and verification instructions."""
        return self._client.request('testing_target_get', params, **options)
    def target_overview(self, params: T.TestingTargetOverviewParams, **options) -> T.TestingTargetOverviewResponse:
        """Read grouped targets and test counts."""
        return self._client.request('testing_target_overview', params, **options)
    def target_remove(self, params: T.TestingTargetRemoveParams, **options) -> T.TestingTargetRemoveResponse:
        """Remove a saved target."""
        return self._client.request('testing_target_remove', params, **options)
    def target_verify(self, params: T.TestingTargetVerifyParams, **options) -> T.TestingTargetVerifyResponse:
        """Check an existing DNS TXT or HTTP ownership proof."""
        return self._client.request('testing_target_verify', params, **options)
    def targets(self, params: T.TestingTargetsParams, **options) -> T.TestingTargetsResponse:
        """List saved website targets."""
        return self._client.request('testing_targets', params, **options)
    def template_remove(self, params: T.TestingTemplateRemoveParams, **options) -> T.TestingTemplateRemoveResponse:
        """Remove a workspace test template."""
        return self._client.request('testing_template_remove', params, **options)
    def templates(self, params: T.TestingTemplatesParams, **options) -> T.TestingTemplatesResponse:
        """List built-in and workspace test templates."""
        return self._client.request('testing_templates', params, **options)
    def templates_import(self, params: T.TestingTemplatesImportParams, **options) -> T.TestingTemplatesImportResponse:
        """Preview or import OpenAPI JSON or YAML as test templates."""
        return self._client.request('testing_templates_import', params, **options)
    def test_get(self, params: T.TestingTestGetParams, **options) -> T.TestingTestGetResponse:
        """Read a test result, runtime, evidence and achieved throughput."""
        return self._client.request('testing_test_get', params, **options)
    def tests(self, params: T.TestingTestsParams, **options) -> T.TestingTestsResponse:
        """List test jobs with workload, target, search and pagination filters."""
        return self._client.request('testing_tests', params, **options)
class ToolsService:
    def __init__(self, client: "Client"):
        self._client = client
    def call(self, params: T.ToolsCallParams, **options) -> T.ToolsCallResponse:
        """Call one discovered operation"""
        return self._client.request('tools_call', params, **options)
    def list(self, params: T.ToolsListParams, **options) -> T.ToolsListResponse:
        """Discover authorized OpenAI function tools and HTTP operations"""
        return self._client.request('tools_list', params, **options)
class WebService:
    def __init__(self, client: "Client"):
        self._client = client
    def session(self, params: T.WebSessionParams, **options) -> T.WebSessionResponse:
        """Review submitted website and session context. Enforcement remains in the application."""
        return self._client.request('web_session', params, **options)
class WorkspaceService:
    def __init__(self, client: "Client"):
        self._client = client
    def billing_agent_profile(self, params: T.WorkspaceBillingAgentProfileParams, **options) -> T.WorkspaceBillingAgentProfileResponse:
        """Confirm billing details and terms for agent purchases. Location verification uses the calling connection."""
        return self._client.request('workspace_billing_agent_profile', params, **options)
    def billing_authorization_action(self, params: T.WorkspaceBillingAuthorizationActionParams, **options) -> T.WorkspaceBillingAuthorizationActionResponse:
        """Pause, resume or cancel future collection without ending already-paid access."""
        return self._client.request('workspace_billing_authorization_action', params, **options)
    def billing_authorize(self, params: T.WorkspaceBillingAuthorizeParams, **options) -> T.WorkspaceBillingAuthorizeResponse:
        """Create an explicit payment authorization. A wallet signature is required before collection starts."""
        return self._client.request('workspace_billing_authorize', params, **options)
    def billing_get(self, params: T.WorkspaceBillingGetParams, **options) -> T.WorkspaceBillingGetResponse:
        """Read workspace-wide billing balances and recent purchases. Billing is shared across environments."""
        return self._client.request('workspace_billing_get', params, **options)
    def billing_hub(self, params: T.WorkspaceBillingHubParams, **options) -> T.WorkspaceBillingHubResponse:
        """Read subscriptions, payment authorizations, spending limits and payment status."""
        return self._client.request('workspace_billing_hub', params, **options)
    def billing_invoice_pay(self, params: T.WorkspaceBillingInvoicePayParams, **options) -> T.WorkspaceBillingInvoicePayResponse:
        """Hand an unpaid subscription invoice to manual wallet checkout. Rejects any unresolved automatic transfer."""
        return self._client.request('workspace_billing_invoice_pay', params, **options)
    def billing_limits(self, params: T.WorkspaceBillingLimitsParams, **options) -> T.WorkspaceBillingLimitsResponse:
        """Update workspace and payment-method spending limits using the current settings version."""
        return self._client.request('workspace_billing_limits', params, **options)
    def billing_renewal_pay(self, params: T.WorkspaceBillingRenewalPayParams, **options) -> T.WorkspaceBillingRenewalPayResponse:
        """Open manual wallet checkout for an overdue renewal, including an expired or revoked automatic approval."""
        return self._client.request('workspace_billing_renewal_pay', params, **options)
    def billing_revoke_confirm(self, params: T.WorkspaceBillingRevokeConfirmParams, **options) -> T.WorkspaceBillingRevokeConfirmResponse:
        """Verify on-chain revocation of a wallet authorization."""
        return self._client.request('workspace_billing_revoke_confirm', params, **options)
    def billing_revoke_prepare(self, params: T.WorkspaceBillingRevokePrepareParams, **options) -> T.WorkspaceBillingRevokePrepareResponse:
        """Prepare an on-chain revocation after cancelling collection."""
        return self._client.request('workspace_billing_revoke_prepare', params, **options)
    def billing_wallet_confirm(self, params: T.WorkspaceBillingWalletConfirmParams, **options) -> T.WorkspaceBillingWalletConfirmResponse:
        """Verify a finalized wallet approval and activate automatic collection."""
        return self._client.request('workspace_billing_wallet_confirm', params, **options)
    def billing_wallet_prepare(self, params: T.WorkspaceBillingWalletPrepareParams, **options) -> T.WorkspaceBillingWalletPrepareResponse:
        """Prepare the wallet transaction approving a bounded USDC allowance."""
        return self._client.request('workspace_billing_wallet_prepare', params, **options)
    def billing_wallet_submit(self, params: T.WorkspaceBillingWalletSubmitParams, **options) -> T.WorkspaceBillingWalletSubmitResponse:
        """Persist and relay the exact wallet-signed approval. Repeated submissions reuse the same signature."""
        return self._client.request('workspace_billing_wallet_submit', params, **options)
    def billing_x402(self, params: T.WorkspaceBillingX402Params, **options) -> T.WorkspaceBillingX402Response:
        """Purchase credits with x402 v2. Returns 402 PAYMENT-REQUIRED, accepts PAYMENT-SIGNATURE, and returns 202 while finalized settlement is pending. Reuse request_id until completion."""
        return self._client.request('workspace_billing_x402', params, **options)
    def bridge_close(self, params: T.WorkspaceBridgeCloseParams, **options) -> T.WorkspaceBridgeCloseResponse:
        """close a manual bridge using the existing approval state. Unsigned or unconfirmed bridges require owner approval."""
        return self._client.request('workspace_bridge_close', params, **options)
    def bridge_continue(self, params: T.WorkspaceBridgeContinueParams, **options) -> T.WorkspaceBridgeContinueResponse:
        """continue a manual bridge using the existing approval state. Unsigned or unconfirmed bridges require owner approval."""
        return self._client.request('workspace_bridge_continue', params, **options)
    def bridge_get(self, params: T.WorkspaceBridgeGetParams, **options) -> T.WorkspaceBridgeGetResponse:
        """Read manual bridge status and its current review."""
        return self._client.request('workspace_bridge_get', params, **options)
    def bridge_prepare(self, params: T.WorkspaceBridgePrepareParams, **options) -> T.WorkspaceBridgePrepareResponse:
        """prepare a manual bridge using the existing approval state. Unsigned or unconfirmed bridges require owner approval."""
        return self._client.request('workspace_bridge_prepare', params, **options)
    def bridge_quote(self, params: T.WorkspaceBridgeQuoteParams, **options) -> T.WorkspaceBridgeQuoteResponse:
        """Quote a manual EVM bridge. Reuse body.id and the exact body. Source and destination remain restricted by existing bridge policy."""
        return self._client.request('workspace_bridge_quote', params, **options)
    def case_action(self, params: T.WorkspaceCaseActionParams, **options) -> T.WorkspaceCaseActionResponse:
        """Add a note, assign a member, resolve, escalate, export or attach same-environment evidence. Notes and events are appended, reconcile before retrying."""
        return self._client.request('workspace_case_action', params, **options)
    def case_events(self, params: T.WorkspaceCaseEventsParams, **options) -> T.WorkspaceCaseEventsResponse:
        """Read case events, newest first, 50 per page."""
        return self._client.request('workspace_case_events', params, **options)
    def cases_create(self, params: T.WorkspaceCasesCreateParams, **options) -> T.WorkspaceCasesCreateResponse:
        """Create a cases record. A lost response must be reconciled by listing records before retrying. New keys cannot exceed the calling key's scopes or expiry."""
        return self._client.request('workspace_cases_create', params, **options)
    def cases_get(self, params: T.WorkspaceCasesGetParams, **options) -> T.WorkspaceCasesGetResponse:
        """Read a scoped cases record."""
        return self._client.request('workspace_cases_get', params, **options)
    def cases_list(self, params: T.WorkspaceCasesListParams, **options) -> T.WorkspaceCasesListResponse:
        """List workspace cases. Pages are zero-based, with 50 rows per page. Secrets are omitted."""
        return self._client.request('workspace_cases_list', params, **options)
    def cases_update(self, params: T.WorkspaceCasesUpdateParams, **options) -> T.WorkspaceCasesUpdateResponse:
        """Update a scoped cases record. Immutable fields are rejected."""
        return self._client.request('workspace_cases_update', params, **options)
    def checkout_create(self, params: T.WorkspaceCheckoutCreateParams, **options) -> T.WorkspaceCheckoutCreateResponse:
        """Create a USDC checkout invoice. Supply current terms and billing details. Existing location, discount and tax checks apply. Reuse request_id and the exact body."""
        return self._client.request('workspace_checkout_create', params, **options)
    def checkout_get(self, params: T.WorkspaceCheckoutGetParams, **options) -> T.WorkspaceCheckoutGetResponse:
        """Read checkout status scoped to this workspace. A pending invoice is not a successful payment."""
        return self._client.request('workspace_checkout_get', params, **options)
    def checkout_prepare(self, params: T.WorkspaceCheckoutPrepareParams, **options) -> T.WorkspaceCheckoutPrepareResponse:
        """Prepare a Solana invoice transaction for a public payer address. Your wallet must approve and sign it."""
        return self._client.request('workspace_checkout_prepare', params, **options)
    def checkout_refresh(self, params: T.WorkspaceCheckoutRefreshParams, **options) -> T.WorkspaceCheckoutRefreshResponse:
        """Reconcile checkout payment status without initiating another payment."""
        return self._client.request('workspace_checkout_refresh', params, **options)
    def checkout_submit(self, params: T.WorkspaceCheckoutSubmitParams, **options) -> T.WorkspaceCheckoutSubmitResponse:
        """Submit an independently signed invoice transaction or transaction hash. The existing invoice binding and duplicate-payment checks apply."""
        return self._client.request('workspace_checkout_submit', params, **options)
    def conversation_archive(self, params: T.WorkspaceConversationArchiveParams, **options) -> T.WorkspaceConversationArchiveResponse:
        """Set the archive state of an owned dashboard conversation."""
        return self._client.request('workspace_conversation_archive', params, **options)
    def conversation_get(self, params: T.WorkspaceConversationGetParams, **options) -> T.WorkspaceConversationGetResponse:
        """Read a dashboard conversation and paginated history using current membership and sharing rules."""
        return self._client.request('workspace_conversation_get', params, **options)
    def conversation_rename(self, params: T.WorkspaceConversationRenameParams, **options) -> T.WorkspaceConversationRenameResponse:
        """Rename a dashboard conversation owned by the key owner without changing model or harness settings."""
        return self._client.request('workspace_conversation_rename', params, **options)
    def conversation_share(self, params: T.WorkspaceConversationShareParams, **options) -> T.WorkspaceConversationShareResponse:
        """Change visibility for an existing shared dashboard conversation owned by the key owner. Private-compute chats cannot be converted to shared chats by this operation."""
        return self._client.request('workspace_conversation_share', params, **options)
    def conversations_list(self, params: T.WorkspaceConversationsListParams, **options) -> T.WorkspaceConversationsListResponse:
        """List dashboard conversations visible to the key owner. IDE and API task histories retain their existing private namespace."""
        return self._client.request('workspace_conversations_list', params, **options)
    def file_get(self, params: T.WorkspaceFileGetParams, **options) -> T.WorkspaceFileGetResponse:
        """Read an artifact owned by the key owner. Returns metadata and base64 content, subject to existing artifact limits."""
        return self._client.request('workspace_file_get', params, **options)
    def file_version(self, params: T.WorkspaceFileVersionParams, **options) -> T.WorkspaceFileVersionResponse:
        """Save a UTF-8 text version up to 256 KiB. expected_sha256 prevents overwriting a changed base. The same source and content produce a stable version ID."""
        return self._client.request('workspace_file_version', params, **options)
    def files_list(self, params: T.WorkspaceFilesListParams, **options) -> T.WorkspaceFilesListResponse:
        """List the key owner's files in a visible dashboard conversation. Pages cover up to 50 runs."""
        return self._client.request('workspace_files_list', params, **options)
    def instance_command(self, params: T.WorkspaceInstanceCommandParams, **options) -> T.WorkspaceInstanceCommandResponse:
        """Submit an AWS command using a stable request_id. Reuse the same ID and command when retrying."""
        return self._client.request('workspace_instance_command', params, **options)
    def instance_command_get(self, params: T.WorkspaceInstanceCommandGetParams, **options) -> T.WorkspaceInstanceCommandGetResponse:
        """Read an AWS command result after instance authorization."""
        return self._client.request('workspace_instance_command_get', params, **options)
    def instance_details(self, params: T.WorkspaceInstanceDetailsParams, **options) -> T.WorkspaceInstanceDetailsResponse:
        """Read instance details. Ownership is checked before provider access."""
        return self._client.request('workspace_instance_details', params, **options)
    def instance_events(self, params: T.WorkspaceInstanceEventsParams, **options) -> T.WorkspaceInstanceEventsResponse:
        """Read instance events. Ownership is checked before provider access."""
        return self._client.request('workspace_instance_events', params, **options)
    def instance_extend(self, params: T.WorkspaceInstanceExtendParams, **options) -> T.WorkspaceInstanceExtendResponse:
        """Request instance extend. Start and extension require billing.write permission. Refresh status after uncertain responses."""
        return self._client.request('workspace_instance_extend', params, **options)
    def instance_extension(self, params: T.WorkspaceInstanceExtensionParams, **options) -> T.WorkspaceInstanceExtensionResponse:
        """Read instance extension. Ownership is checked before provider access."""
        return self._client.request('workspace_instance_extension', params, **options)
    def instance_logs(self, params: T.WorkspaceInstanceLogsParams, **options) -> T.WorkspaceInstanceLogsResponse:
        """Read instance logs. Ownership is checked before provider access."""
        return self._client.request('workspace_instance_logs', params, **options)
    def instance_offers(self, params: T.WorkspaceInstanceOffersParams, **options) -> T.WorkspaceInstanceOffersResponse:
        """Read live VM and GPU offers and availability."""
        return self._client.request('workspace_instance_offers', params, **options)
    def instance_quote(self, params: T.WorkspaceInstanceQuoteParams, **options) -> T.WorkspaceInstanceQuoteResponse:
        """Create an instance quote. Reuse request_id and the exact configuration on retries. Quoting does not start a rental."""
        return self._client.request('workspace_instance_quote', params, **options)
    def instance_readiness(self, params: T.WorkspaceInstanceReadinessParams, **options) -> T.WorkspaceInstanceReadinessResponse:
        """Request instance readiness. Start and extension require billing.write permission. Refresh status after uncertain responses."""
        return self._client.request('workspace_instance_readiness', params, **options)
    def instance_refresh(self, params: T.WorkspaceInstanceRefreshParams, **options) -> T.WorkspaceInstanceRefreshResponse:
        """Request instance refresh. Start and extension require billing.write permission. Refresh status after uncertain responses."""
        return self._client.request('workspace_instance_refresh', params, **options)
    def instance_start(self, params: T.WorkspaceInstanceStartParams, **options) -> T.WorkspaceInstanceStartResponse:
        """Request instance start. Start and extension require billing.write permission. Refresh status after uncertain responses."""
        return self._client.request('workspace_instance_start', params, **options)
    def instance_status(self, params: T.WorkspaceInstanceStatusParams, **options) -> T.WorkspaceInstanceStatusResponse:
        """Read instance status. Ownership is checked before provider access."""
        return self._client.request('workspace_instance_status', params, **options)
    def instance_stop(self, params: T.WorkspaceInstanceStopParams, **options) -> T.WorkspaceInstanceStopResponse:
        """Request instance stop. Start and extension require billing.write permission. Refresh status after uncertain responses."""
        return self._client.request('workspace_instance_stop', params, **options)
    def instance_terminal(self, params: T.WorkspaceInstanceTerminalParams, **options) -> T.WorkspaceInstanceTerminalResponse:
        """Create a short-lived terminal grant for a funded running instance with unrestricted-compute access. Keep the returned grant secret."""
        return self._client.request('workspace_instance_terminal', params, **options)
    def instance_terminal_close(self, params: T.WorkspaceInstanceTerminalCloseParams, **options) -> T.WorkspaceInstanceTerminalCloseResponse:
        """Close an AWS terminal session belonging to this user and instance."""
        return self._client.request('workspace_instance_terminal_close', params, **options)
    def instances_list(self, params: T.WorkspaceInstancesListParams, **options) -> T.WorkspaceInstancesListResponse:
        """List workspace VM and GPU instances, 100 per page."""
        return self._client.request('workspace_instances_list', params, **options)
    def integration_secret_rotate(self, params: T.WorkspaceIntegrationSecretRotateParams, **options) -> T.WorkspaceIntegrationSecretRotateResponse:
        """Rotate the webhook secret and return it once. Immediately invalidates the previous secret. Do not retry automatically."""
        return self._client.request('workspace_integration_secret_rotate', params, **options)
    def integration_test(self, params: T.WorkspaceIntegrationTestParams, **options) -> T.WorkspaceIntegrationTestResponse:
        """Queue a webhook test for a live integration after destination validation."""
        return self._client.request('workspace_integration_test', params, **options)
    def integrations_create(self, params: T.WorkspaceIntegrationsCreateParams, **options) -> T.WorkspaceIntegrationsCreateResponse:
        """Create a integrations record. A lost response must be reconciled by listing records before retrying. New keys cannot exceed the calling key's scopes or expiry."""
        return self._client.request('workspace_integrations_create', params, **options)
    def integrations_delete(self, params: T.WorkspaceIntegrationsDeleteParams, **options) -> T.WorkspaceIntegrationsDeleteResponse:
        """Remove a scoped integrations record. API keys are revoked, not physically deleted."""
        return self._client.request('workspace_integrations_delete', params, **options)
    def integrations_get(self, params: T.WorkspaceIntegrationsGetParams, **options) -> T.WorkspaceIntegrationsGetResponse:
        """Read a scoped integrations record."""
        return self._client.request('workspace_integrations_get', params, **options)
    def integrations_list(self, params: T.WorkspaceIntegrationsListParams, **options) -> T.WorkspaceIntegrationsListResponse:
        """List workspace integrations. Pages are zero-based, with 50 rows per page. Secrets are omitted."""
        return self._client.request('workspace_integrations_list', params, **options)
    def integrations_update(self, params: T.WorkspaceIntegrationsUpdateParams, **options) -> T.WorkspaceIntegrationsUpdateResponse:
        """Update a scoped integrations record. Immutable fields are rejected."""
        return self._client.request('workspace_integrations_update', params, **options)
    def keys_create(self, params: T.WorkspaceKeysCreateParams, **options) -> T.WorkspaceKeysCreateResponse:
        """Create a keys record. A lost response must be reconciled by listing records before retrying. New keys cannot exceed the calling key's scopes or expiry."""
        return self._client.request('workspace_keys_create', params, **options)
    def keys_delete(self, params: T.WorkspaceKeysDeleteParams, **options) -> T.WorkspaceKeysDeleteResponse:
        """Remove a scoped keys record. API keys are revoked, not physically deleted."""
        return self._client.request('workspace_keys_delete', params, **options)
    def keys_get(self, params: T.WorkspaceKeysGetParams, **options) -> T.WorkspaceKeysGetResponse:
        """Read a scoped keys record."""
        return self._client.request('workspace_keys_get', params, **options)
    def keys_list(self, params: T.WorkspaceKeysListParams, **options) -> T.WorkspaceKeysListResponse:
        """List workspace keys. Pages are zero-based, with 50 rows per page. Secrets are omitted."""
        return self._client.request('workspace_keys_list', params, **options)
    def keys_update(self, params: T.WorkspaceKeysUpdateParams, **options) -> T.WorkspaceKeysUpdateResponse:
        """Update a scoped keys record. Immutable fields are rejected."""
        return self._client.request('workspace_keys_update', params, **options)
    def members_create(self, params: T.WorkspaceMembersCreateParams, **options) -> T.WorkspaceMembersCreateResponse:
        """Create a members record. A lost response must be reconciled by listing records before retrying. New keys cannot exceed the calling key's scopes or expiry."""
        return self._client.request('workspace_members_create', params, **options)
    def members_delete(self, params: T.WorkspaceMembersDeleteParams, **options) -> T.WorkspaceMembersDeleteResponse:
        """Remove a scoped members record. API keys are revoked, not physically deleted."""
        return self._client.request('workspace_members_delete', params, **options)
    def members_get(self, params: T.WorkspaceMembersGetParams, **options) -> T.WorkspaceMembersGetResponse:
        """Read a scoped members record."""
        return self._client.request('workspace_members_get', params, **options)
    def members_list(self, params: T.WorkspaceMembersListParams, **options) -> T.WorkspaceMembersListResponse:
        """List workspace members. Pages are zero-based, with 50 rows per page. Secrets are omitted."""
        return self._client.request('workspace_members_list', params, **options)
    def members_update(self, params: T.WorkspaceMembersUpdateParams, **options) -> T.WorkspaceMembersUpdateResponse:
        """Update a scoped members record. Immutable fields are rejected."""
        return self._client.request('workspace_members_update', params, **options)
    def wallet_create(self, params: T.WorkspaceWalletCreateParams, **options) -> T.WorkspaceWalletCreateResponse:
        """Create an agent wallet using existing owner or administrator approval requirements."""
        return self._client.request('workspace_wallet_create', params, **options)
    def wallet_request(self, params: T.WorkspaceWalletRequestParams, **options) -> T.WorkspaceWalletRequestResponse:
        """Create a transaction or funding request. Reuse body.id and the exact body. This does not bypass signing approval."""
        return self._client.request('workspace_wallet_request', params, **options)
    def wallet_request_cancel(self, params: T.WorkspaceWalletRequestCancelParams, **options) -> T.WorkspaceWalletRequestCancelResponse:
        """cancel a wallet request. Preparing returns a preview for approval, it does not sign."""
        return self._client.request('workspace_wallet_request_cancel', params, **options)
    def wallet_request_prepare(self, params: T.WorkspaceWalletRequestPrepareParams, **options) -> T.WorkspaceWalletRequestPrepareResponse:
        """prepare a wallet request. Preparing returns a preview for approval, it does not sign."""
        return self._client.request('workspace_wallet_request_prepare', params, **options)
    def wallet_request_refresh(self, params: T.WorkspaceWalletRequestRefreshParams, **options) -> T.WorkspaceWalletRequestRefreshResponse:
        """refresh a wallet request. Preparing returns a preview for approval, it does not sign."""
        return self._client.request('workspace_wallet_request_refresh', params, **options)
    def wallets_list(self, params: T.WorkspaceWalletsListParams, **options) -> T.WorkspaceWalletsListResponse:
        """Read agent wallet inventory, balances, requests and approvals using existing wallet role checks."""
        return self._client.request('workspace_wallets_list', params, **options)
class XrayService:
    def __init__(self, client: "Client"):
        self._client = client
    def assess(self, params: T.XrayAssessParams, **options) -> T.XrayAssessResponse:
        """Record a website assessment or relationship with supporting evidence."""
        return self._client.request('xray_assess', params, **options)
    def check(self, params: T.XrayCheckParams, **options) -> T.XrayCheckResponse:
        """Queue a check of a recorded page, wallet or download from an existing scan."""
        return self._client.request('xray_check', params, **options)
    def checks(self, params: T.XrayChecksParams, **options) -> T.XrayChecksResponse:
        """Read page, wallet and download checks using query.resource_id and query.scan_id."""
        return self._client.request('xray_checks', params, **options)
    def collection(self, params: T.XrayCollectionParams, **options) -> T.XrayCollectionResponse:
        """Read saved map, component and network evidence using query.scan_id, query.batch and query.part."""
        return self._client.request('xray_collection', params, **options)
    def history(self, params: T.XrayHistoryParams, **options) -> T.XrayHistoryResponse:
        """Read scan history using query.resource_id and query.offset."""
        return self._client.request('xray_history', params, **options)
    def knowledge(self, params: T.XrayKnowledgeParams, **options) -> T.XrayKnowledgeResponse:
        """Search the public website graph with query.q or read a website with query.website."""
        return self._client.request('xray_knowledge', params, **options)
    def live_collection(self, params: T.XrayLiveCollectionParams, **options) -> T.XrayLiveCollectionResponse:
        """Read live page evidence using query.batch, query.part and query.path."""
        return self._client.request('xray_live_collection', params, **options)
    def pause(self, params: T.XrayPauseParams, **options) -> T.XrayPauseResponse:
        """Pause background collection."""
        return self._client.request('xray_pause', params, **options)
    def progress(self, params: T.XrayProgressParams, **options) -> T.XrayProgressResponse:
        """Read a workspace scan's current stage and saved result."""
        return self._client.request('xray_progress', params, **options)
    def publish(self, params: T.XrayPublishParams, **options) -> T.XrayPublishResponse:
        """Publish a completed report's conclusive verdict and evidence receipt."""
        return self._client.request('xray_publish', params, **options)
    def report(self, params: T.XrayReportParams, **options) -> T.XrayReportResponse:
        """Read the public report using query.resource_id and optional query.scan_id."""
        return self._client.request('xray_report', params, **options)
    def resources(self, params: T.XrayResourcesParams, **options) -> T.XrayResourcesResponse:
        """Search Xray resources and workspace scan activity."""
        return self._client.request('xray_resources', params, **options)
    def resume(self, params: T.XrayResumeParams, **options) -> T.XrayResumeResponse:
        """Resume background collection."""
        return self._client.request('xray_resume', params, **options)
    def scan(self, params: T.XrayScanParams, **options) -> T.XrayScanResponse:
        """Look up or scan a website. New scans reserve five credits and run in the background."""
        return self._client.request('xray_scan', params, **options)
class Api:
    @property
    def access(self) -> AccessService:
        return AccessService(self)
    @property
    def assessments(self) -> AssessmentsService:
        return AssessmentsService(self)
    @property
    def chat(self) -> ChatService:
        return ChatService(self)
    @property
    def evidence(self) -> EvidenceService:
        return EvidenceService(self)
    @property
    def graph(self) -> GraphService:
        return GraphService(self)
    @property
    def mcp(self) -> McpService:
        return McpService(self)
    @property
    def models(self) -> ModelsService:
        return ModelsService(self)
    @property
    def monitoring(self) -> MonitoringService:
        return MonitoringService(self)
    @property
    def policy(self) -> PolicyService:
        return PolicyService(self)
    @property
    def protocols(self) -> ProtocolsService:
        return ProtocolsService(self)
    @property
    def reviews(self) -> ReviewsService:
        return ReviewsService(self)
    @property
    def scans(self) -> ScansService:
        return ScansService(self)
    @property
    def security(self) -> SecurityService:
        return SecurityService(self)
    @property
    def tasks(self) -> TasksService:
        return TasksService(self)
    @property
    def testing(self) -> TestingService:
        return TestingService(self)
    @property
    def tools(self) -> ToolsService:
        return ToolsService(self)
    @property
    def web(self) -> WebService:
        return WebService(self)
    @property
    def workspace(self) -> WorkspaceService:
        return WorkspaceService(self)
    @property
    def xray(self) -> XrayService:
        return XrayService(self)
