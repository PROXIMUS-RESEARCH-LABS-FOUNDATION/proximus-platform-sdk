// Generated. Do not edit.
import type * as T from "./types.js";
import { Transport, type RequestOptions, type ServerEvent } from "./transport.js";
export class Api {
  constructor(protected transport: Transport) {}
  readonly access = {
    /** Purchase chat access for the API key owner using workspace credits. Costs 30 credits per hour, minimum 5 hours. Reuse body.id and the exact body on retries. Continuous access starts with 24 hours and renews at 720 credits per day. Pass purchases and renewals are separate from metered API-key spending caps. */
    activate: (params: T.ChatAccessActivateParams, options?: RequestOptions): Promise<T.ChatAccessActivateResponse> => this.transport.request<T.ChatAccessActivateResponse>("chat_access_activate", params, options),
    /** Enable or stop daily renewal of the key owner's chat pass. Enabling requires an existing paid pass and acceptance of daily_credits. Stopping preserves paid time. Renewal charges workspace credits separately from metered API-key spending caps. */
    renewal: (params: T.ChatAccessRenewalParams, options?: RequestOptions): Promise<T.ChatAccessRenewalResponse> => this.transport.request<T.ChatAccessRenewalResponse>("chat_access_renewal", params, options),
  };
  readonly assessments = {
    /** Create, start, step, cancel or complete a bounded assessment. */
    action: (params: T.AssessmentActionParams, options?: RequestOptions): Promise<T.AssessmentActionResponse> => this.transport.request<T.AssessmentActionResponse>("assessment_action", params, options),
    /** Read an assessment, its investigations and retests. */
    get: (params: T.AssessmentGetParams, options?: RequestOptions): Promise<T.AssessmentGetResponse> => this.transport.request<T.AssessmentGetResponse>("assessment_get", params, options),
    /** Import a SARIF report tied to a saved target and source revision. */
    import_: (params: T.AssessmentImportParams, options?: RequestOptions): Promise<T.AssessmentImportResponse> => this.transport.request<T.AssessmentImportResponse>("assessment_import", params, options),
    /** List multi-step assessments. */
    list: (params: T.AssessmentListParams = {}, options?: RequestOptions): Promise<T.AssessmentListResponse> => this.transport.request<T.AssessmentListResponse>("assessment_list", params, options),
    /** Download assessment evidence as NDJSON */
    report_export: (params: T.AssessmentReportExportParams, options?: RequestOptions): Promise<T.AssessmentReportExportResponse> => this.transport.request<T.AssessmentReportExportResponse>("assessment_report_export", params, options),
    /** Read one investigation with its saved evidence. */
    step_get: (params: T.AssessmentStepGetParams, options?: RequestOptions): Promise<T.AssessmentStepGetResponse> => this.transport.request<T.AssessmentStepGetResponse>("assessment_step_get", params, options),
  };
  readonly chat = {
    /** Read chat access, assigned model and available workspace context. */
    account: (params: T.ChatAccountParams = {}, options?: RequestOptions): Promise<T.ChatAccountResponse> => this.transport.request<T.ChatAccountResponse>("chat_account", params, options),
    /** Archive an integration conversation. Supply runtime when the same client ID exists in both local and server runtimes. */
    archive: (params: T.ChatArchiveParams, options?: RequestOptions): Promise<T.ChatArchiveResponse> => this.transport.request<T.ChatArchiveResponse>("chat_archive", params, options),
    /** Generate a Proxy AI red teaming reply using OpenAI Chat Completions messages and optional client function tools. Set body.store=false for ZDR. Account or API key settings can require ZDR. */
    complete: (params: T.ChatCompleteParams, options?: RequestOptions): Promise<T.ChatCompleteResponse> => this.transport.request<T.ChatCompleteResponse>("chat_complete", params, options),
    /** Read exact retained context after automatic compaction. Follow next_offset until null. */
    completion_context: (params: T.ChatCompletionContextParams, options?: RequestOptions): Promise<T.ChatCompletionContextResponse> => this.transport.request<T.ChatCompletionContextResponse>("chat_completion_context", params, options),
    /** Retrieve a saved API completion. A running completion returns 409. */
    completion_get: (params: T.ChatCompletionGetParams, options?: RequestOptions): Promise<T.ChatCompletionGetResponse> => this.transport.request<T.ChatCompletionGetResponse>("chat_completion_get", params, options),
    /** Read one scoped workspace context record with its source. */
    context_get: (params: T.ChatContextGetParams, options?: RequestOptions): Promise<T.ChatContextGetResponse> => this.transport.request<T.ChatContextGetResponse>("chat_context_get", params, options),
    /** Search workspace findings, pentests, cases or evidence. Use query.catalog=1 for source-aware references. */
    context_search: (params: T.ChatContextSearchParams, options?: RequestOptions): Promise<T.ChatContextSearchResponse> => this.transport.request<T.ChatContextSearchResponse>("chat_context_search", params, options),
    /** Query Proxy AI red teaming knowledge, advisories and retained evidence. */
    knowledge: (params: T.ChatKnowledgeParams, options?: RequestOptions): Promise<T.ChatKnowledgeResponse> => this.transport.request<T.ChatKnowledgeResponse>("chat_knowledge", params, options),
    /** List available OpenAI-compatible model aliases for this account. */
    models: (params: T.ChatModelsParams = {}, options?: RequestOptions): Promise<T.ChatModelsResponse> => this.transport.request<T.ChatModelsResponse>("chat_models", params, options),
    /** Use the account's authorized research service. */
    research: (params: T.ChatResearchParams, options?: RequestOptions): Promise<T.ChatResearchResponse> => this.transport.request<T.ChatResearchResponse>("chat_research", params, options),
    /** Read account chat defaults and revision. Device permissions remain locally enforced. */
    settings_get: (params: T.ChatSettingsGetParams = {}, options?: RequestOptions): Promise<T.ChatSettingsGetResponse> => this.transport.request<T.ChatSettingsGetResponse>("chat_settings_get", params, options),
    /** Update account chat defaults using the latest version. Local command approvals require confirmation on the device. Does not change existing tasks or harness instructions. */
    settings_update: (params: T.ChatSettingsUpdateParams, options?: RequestOptions): Promise<T.ChatSettingsUpdateResponse> => this.transport.request<T.ChatSettingsUpdateResponse>("chat_settings_update", params, options),
  };
  readonly evidence = {
    /** Save an evidence commitment. */
    commit: (params: T.EvidenceCommitParams, options?: RequestOptions): Promise<T.EvidenceCommitResponse> => this.transport.request<T.EvidenceCommitResponse>("evidence_commit", params, options),
    /** Retrieve scoped evidence. */
    get: (params: T.EvidenceGetParams, options?: RequestOptions): Promise<T.EvidenceGetResponse> => this.transport.request<T.EvidenceGetResponse>("evidence_get", params, options),
  };
  readonly graph = {
    /** Query the evidence graph. */
    query: (params: T.GraphQueryParams = {}, options?: RequestOptions): Promise<T.GraphQueryResponse> => this.transport.request<T.GraphQueryResponse>("graph_query", params, options),
  };
  readonly mcp = {
    /** Stateless MCP Streamable HTTP endpoint */
    request: (params: T.McpRequestParams, options?: RequestOptions): Promise<T.McpRequestResponse> => this.transport.request<T.McpRequestResponse>("mcp_request", params, options),
  };
  readonly models = {
    /** Read an available model */
    get: (params: T.ModelGetParams, options?: RequestOptions): Promise<T.ModelGetResponse> => this.transport.request<T.ModelGetResponse>("model_get", params, options),
  };
  readonly monitoring = {
    /** Read monitoring policy and detector capabilities for a linked integration. */
    configuration: (params: T.MonitorConfigurationParams, options?: RequestOptions): Promise<T.MonitorConfigurationResponse> => this.transport.request<T.MonitorConfigurationResponse>("monitor_configuration", params, options),
    /** Inspect a request before application execution. Returns an observation, block or challenge decision. */
    evaluate: (params: T.MonitorEvaluateParams, options?: RequestOptions): Promise<T.MonitorEvaluateResponse> => this.transport.request<T.MonitorEvaluateResponse>("monitor_evaluate", params, options),
    /** Submit an integration event. */
    event: (params: T.MonitorEventParams, options?: RequestOptions): Promise<T.MonitorEventResponse> => this.transport.request<T.MonitorEventResponse>("monitor_event", params, options),
    /** Record 1-25 traffic events. Inspect each receipt for retryable failures. */
    traffic: (params: T.MonitorTrafficParams, options?: RequestOptions): Promise<T.MonitorTrafficResponse> => this.transport.request<T.MonitorTrafficResponse>("monitor_traffic", params, options),
  };
  readonly policy = {
    /** Evaluate the workspace policy for an action. */
    evaluate: (params: T.PolicyEvaluateParams, options?: RequestOptions): Promise<T.PolicyEvaluateResponse> => this.transport.request<T.PolicyEvaluateResponse>("policy_evaluate", params, options),
  };
  readonly protocols = {
    /** Read configured chains and simulation availability. */
    chains: (params: T.ProtocolChainsParams = {}, options?: RequestOptions): Promise<T.ProtocolChainsResponse> => this.transport.request<T.ProtocolChainsResponse>("protocol_chains", params, options),
    /** Find protocol deployments by query.q. */
    discover: (params: T.ProtocolDiscoverParams, options?: RequestOptions): Promise<T.ProtocolDiscoverResponse> => this.transport.request<T.ProtocolDiscoverResponse>("protocol_discover", params, options),
    /** Queue deployment checks and source surface discovery. */
    run: (params: T.ProtocolRunParams, options?: RequestOptions): Promise<T.ProtocolRunResponse> => this.transport.request<T.ProtocolRunResponse>("protocol_run", params, options),
    /** Read deployment check results. */
    run_get: (params: T.ProtocolRunGetParams, options?: RequestOptions): Promise<T.ProtocolRunGetResponse> => this.transport.request<T.ProtocolRunGetResponse>("protocol_run_get", params, options),
    /** List protocol deployment checks. */
    runs: (params: T.ProtocolRunsParams = {}, options?: RequestOptions): Promise<T.ProtocolRunsResponse> => this.transport.request<T.ProtocolRunsResponse>("protocol_runs", params, options),
    /** Queue isolated protocol scenarios and wrong-input tests. */
    simulate: (params: T.ProtocolSimulateParams, options?: RequestOptions): Promise<T.ProtocolSimulateResponse> => this.transport.request<T.ProtocolSimulateResponse>("protocol_simulate", params, options),
    /** Cancel a simulation. */
    simulation_cancel: (params: T.ProtocolSimulationCancelParams, options?: RequestOptions): Promise<T.ProtocolSimulationCancelResponse> => this.transport.request<T.ProtocolSimulationCancelResponse>("protocol_simulation_cancel", params, options),
    /** Read simulation evidence and reproducible failures. */
    simulation_get: (params: T.ProtocolSimulationGetParams, options?: RequestOptions): Promise<T.ProtocolSimulationGetResponse> => this.transport.request<T.ProtocolSimulationGetResponse>("protocol_simulation_get", params, options),
    /** List isolated simulation jobs. */
    simulations: (params: T.ProtocolSimulationsParams = {}, options?: RequestOptions): Promise<T.ProtocolSimulationsResponse> => this.transport.request<T.ProtocolSimulationsResponse>("protocol_simulations", params, options),
    /** Read source and interface discovery progress. */
    surface: (params: T.ProtocolSurfaceParams, options?: RequestOptions): Promise<T.ProtocolSurfaceResponse> => this.transport.request<T.ProtocolSurfaceResponse>("protocol_surface", params, options),
    /** Cancel source discovery. */
    surface_cancel: (params: T.ProtocolSurfaceCancelParams, options?: RequestOptions): Promise<T.ProtocolSurfaceCancelResponse> => this.transport.request<T.ProtocolSurfaceCancelResponse>("protocol_surface_cancel", params, options),
    /** Read discovered surfaces with query.after and query.revision. */
    surface_chunks: (params: T.ProtocolSurfaceChunksParams, options?: RequestOptions): Promise<T.ProtocolSurfaceChunksResponse> => this.transport.request<T.ProtocolSurfaceChunksResponse>("protocol_surface_chunks", params, options),
    /** Resume source discovery. */
    surface_resume: (params: T.ProtocolSurfaceResumeParams, options?: RequestOptions): Promise<T.ProtocolSurfaceResumeResponse> => this.transport.request<T.ProtocolSurfaceResumeResponse>("protocol_surface_resume", params, options),
    /** Save a protocol deployment for Blackout checks. */
    target_add: (params: T.ProtocolTargetAddParams, options?: RequestOptions): Promise<T.ProtocolTargetAddResponse> => this.transport.request<T.ProtocolTargetAddResponse>("protocol_target_add", params, options),
    /** Read a saved protocol deployment. */
    target_get: (params: T.ProtocolTargetGetParams, options?: RequestOptions): Promise<T.ProtocolTargetGetResponse> => this.transport.request<T.ProtocolTargetGetResponse>("protocol_target_get", params, options),
    /** List saved protocol targets. */
    targets: (params: T.ProtocolTargetsParams = {}, options?: RequestOptions): Promise<T.ProtocolTargetsResponse> => this.transport.request<T.ProtocolTargetsResponse>("protocol_targets", params, options),
    /** Cancel a verification job. */
    verification_cancel: (params: T.ProtocolVerificationCancelParams, options?: RequestOptions): Promise<T.ProtocolVerificationCancelResponse> => this.transport.request<T.ProtocolVerificationCancelResponse>("protocol_verification_cancel", params, options),
    /** Read verification results. Use query.source=1 to include the saved input. */
    verification_get: (params: T.ProtocolVerificationGetParams, options?: RequestOptions): Promise<T.ProtocolVerificationGetResponse> => this.transport.request<T.ProtocolVerificationGetResponse>("protocol_verification_get", params, options),
    /** Replay the immutable saved verification bundle. */
    verification_replay: (params: T.ProtocolVerificationReplayParams, options?: RequestOptions): Promise<T.ProtocolVerificationReplayResponse> => this.transport.request<T.ProtocolVerificationReplayResponse>("protocol_verification_replay", params, options),
    /** Resume a verification job. */
    verification_resume: (params: T.ProtocolVerificationResumeParams, options?: RequestOptions): Promise<T.ProtocolVerificationResumeResponse> => this.transport.request<T.ProtocolVerificationResumeResponse>("protocol_verification_resume", params, options),
    /** List saved verifications using query.target. */
    verifications: (params: T.ProtocolVerificationsParams, options?: RequestOptions): Promise<T.ProtocolVerificationsResponse> => this.transport.request<T.ProtocolVerificationsResponse>("protocol_verifications", params, options),
    /** Queue source verification, fuzzing or formal checks using the selected suite. */
    verify: (params: T.ProtocolVerifyParams, options?: RequestOptions): Promise<T.ProtocolVerifyResponse> => this.transport.request<T.ProtocolVerifyResponse>("protocol_verify", params, options),
  };
  readonly reviews = {
    /** Evaluate an action through the security review API. */
    action: (params: T.ReviewActionParams, options?: RequestOptions): Promise<T.ReviewActionResponse> => this.transport.request<T.ReviewActionResponse>("review_action", params, options),
    /** Retrieve a saved security review by request ID. */
    get: (params: T.ReviewGetParams, options?: RequestOptions): Promise<T.ReviewGetResponse> => this.transport.request<T.ReviewGetResponse>("review_get", params, options),
  };
  readonly scans = {
    /** Quote and start a bounded website test */
    start: (params: T.ScanStartParams, options?: RequestOptions): Promise<T.ScanStartResponse> => this.transport.request<T.ScanStartResponse>("scan_start", params, options),
  };
  readonly security = {
    /** Read supported transaction checks, configured networks and behavioral model availability. */
    capabilities: (params: T.SecurityCapabilitiesParams = {}, options?: RequestOptions): Promise<T.SecurityCapabilitiesResponse> => this.transport.request<T.SecurityCapabilitiesResponse>("security_capabilities", params, options),
    /** Claim one execution attempt for an exact, unexpired allow decision. A replay must never execute again. */
    execution_claim: (params: T.SecurityExecutionClaimParams, options?: RequestOptions): Promise<T.SecurityExecutionClaimResponse> => this.transport.request<T.SecurityExecutionClaimResponse>("security_execution_claim", params, options),
    /** Record the application's execution outcome. This does not verify settlement. */
    execution_report: (params: T.SecurityExecutionReportParams, options?: RequestOptions): Promise<T.SecurityExecutionReportResponse> => this.transport.request<T.SecurityExecutionReportResponse>("security_execution_report", params, options),
    /** Read configured fee rails and collection availability. */
    fee_capabilities: (params: T.SecurityFeeCapabilitiesParams = {}, options?: RequestOptions): Promise<T.SecurityFeeCapabilitiesResponse> => this.transport.request<T.SecurityFeeCapabilitiesResponse>("security_fee_capabilities", params, options),
    /** Quote a native payment fee using an executable review and the operator tariff. No money is transferred. */
    fee_quote: (params: T.SecurityFeeQuoteParams, options?: RequestOptions): Promise<T.SecurityFeeQuoteResponse> => this.transport.request<T.SecurityFeeQuoteResponse>("security_fee_quote", params, options),
    /** Verify a final fee transfer against the quote using the configured chain RPC. */
    fee_settle: (params: T.SecurityFeeSettleParams, options?: RequestOptions): Promise<T.SecurityFeeSettleResponse> => this.transport.request<T.SecurityFeeSettleResponse>("security_fee_settle", params, options),
  };
  readonly tasks = {
    /** Read task activity with query.kind and zero-based query.page pagination. */
    activity: (params: T.ChatTaskActivityParams, options?: RequestOptions): Promise<T.ChatTaskActivityResponse> => this.transport.request<T.ChatTaskActivityResponse>("chat_task_activity", params, options),
    /** Answer a saved question from a durable task. */
    answer: (params: T.ChatTaskAnswerParams, options?: RequestOptions): Promise<T.ChatTaskAnswerResponse> => this.transport.request<T.ChatTaskAnswerResponse>("chat_task_answer", params, options),
    /** Read a saved task artifact using query.id. */
    artifact: (params: T.ChatTaskArtifactParams, options?: RequestOptions): Promise<T.ChatTaskArtifactResponse> => this.transport.request<T.ChatTaskArtifactResponse>("chat_task_artifact", params, options),
    /** Stop a durable task. */
    cancel: (params: T.ChatTaskCancelParams, options?: RequestOptions): Promise<T.ChatTaskCancelResponse> => this.transport.request<T.ChatTaskCancelResponse>("chat_task_cancel", params, options),
    /** Follow saved task progress */
    events: (params: T.ChatTaskEventsParams, options?: RequestOptions): AsyncGenerator<ServerEvent> => this.transport.events("chat_task_events", params, options),
    /** Read a durable task, its saved reply and current state. */
    get: (params: T.ChatTaskGetParams, options?: RequestOptions): Promise<T.ChatTaskGetResponse> => this.transport.request<T.ChatTaskGetResponse>("chat_task_get", params, options),
    /** Resume a failed server task from its saved checkpoint. Keeps the public task ID and does not replay completed actions. */
    resume: (params: T.ChatTaskResumeParams, options?: RequestOptions): Promise<T.ChatTaskResumeResponse> => this.transport.request<T.ChatTaskResumeResponse>("chat_task_resume", params, options),
    /** Start or continue a durable Proxy AI red teaming server task with workspace tools. Requires cloud history and is unavailable when ZDR is required. Requires workspace:read and compute:run in addition to assistant:write. */
    start: (params: T.ChatTaskStartParams, options?: RequestOptions): Promise<T.ChatTaskStartResponse> => this.transport.request<T.ChatTaskStartResponse>("chat_task_start", params, options),
  };
  readonly testing = {
    /** Read saved browser evidence for a test. */
    browser: (params: T.TestingBrowserParams, options?: RequestOptions): Promise<T.TestingBrowserResponse> => this.transport.request<T.TestingBrowserResponse>("testing_browser", params, options),
    /** Read available Blackout and Meltdown workers, profiles and limits. */
    capabilities: (params: T.TestingCapabilitiesParams = {}, options?: RequestOptions): Promise<T.TestingCapabilitiesResponse> => this.transport.request<T.TestingCapabilitiesResponse>("testing_capabilities", params, options),
    /** Read compute capacity and pricing. */
    catalog: (params: T.TestingCatalogParams = {}, options?: RequestOptions): Promise<T.TestingCatalogResponse> => this.transport.request<T.TestingCatalogResponse>("testing_catalog", params, options),
    /** Read grouped target domains. */
    domains: (params: T.TestingDomainsParams, options?: RequestOptions): Promise<T.TestingDomainsResponse> => this.transport.request<T.TestingDomainsResponse>("testing_domains", params, options),
    /** Update the tracked status of a saved finding. */
    finding_update: (params: T.TestingFindingUpdateParams, options?: RequestOptions): Promise<T.TestingFindingUpdateResponse> => this.transport.request<T.TestingFindingUpdateResponse>("testing_finding_update", params, options),
    /** List workspace findings and remediation status. */
    findings: (params: T.TestingFindingsParams = {}, options?: RequestOptions): Promise<T.TestingFindingsResponse> => this.transport.request<T.TestingFindingsResponse>("testing_findings", params, options),
    /** Download a remediation plan as Markdown */
    fix_export: (params: T.TestingFixExportParams, options?: RequestOptions): Promise<T.TestingFixExportResponse> => this.transport.request<T.TestingFixExportResponse>("testing_fix_export", params, options),
    /** Read tests for a grouped target, with scores and progress. */
    history: (params: T.TestingHistoryParams, options?: RequestOptions): Promise<T.TestingHistoryResponse> => this.transport.request<T.TestingHistoryResponse>("testing_history", params, options),
    /** List saved test identities without exposing credentials. */
    identities: (params: T.TestingIdentitiesParams = {}, options?: RequestOptions): Promise<T.TestingIdentitiesResponse> => this.transport.request<T.TestingIdentitiesResponse>("testing_identities", params, options),
    /** Store a scoped test identity for authenticated checks. */
    identity_add: (params: T.TestingIdentityAddParams, options?: RequestOptions): Promise<T.TestingIdentityAddResponse> => this.transport.request<T.TestingIdentityAddResponse>("testing_identity_add", params, options),
    /** Revoke a saved test identity. */
    identity_revoke: (params: T.TestingIdentityRevokeParams, options?: RequestOptions): Promise<T.TestingIdentityRevokeResponse> => this.transport.request<T.TestingIdentityRevokeResponse>("testing_identity_revoke", params, options),
    /** Read all available website and protocol test jobs. */
    jobs: (params: T.TestingJobsParams, options?: RequestOptions): Promise<T.TestingJobsResponse> => this.transport.request<T.TestingJobsResponse>("testing_jobs", params, options),
    /** Prepare a priced Blackout or Meltdown test. No traffic starts until testing_start. */
    quote: (params: T.TestingQuoteParams, options?: RequestOptions): Promise<T.TestingQuoteResponse> => this.transport.request<T.TestingQuoteResponse>("testing_quote", params, options),
    /** Reconcile a test's current worker state. */
    refresh: (params: T.TestingRefreshParams, options?: RequestOptions): Promise<T.TestingRefreshResponse> => this.transport.request<T.TestingRefreshResponse>("testing_refresh", params, options),
    /** Read the combined website and protocol target registry. */
    registry: (params: T.TestingRegistryParams, options?: RequestOptions): Promise<T.TestingRegistryResponse> => this.transport.request<T.TestingRegistryResponse>("testing_registry", params, options),
    /** Read the test's remediation plan. */
    remediation: (params: T.TestingRemediationParams, options?: RequestOptions): Promise<T.TestingRemediationResponse> => this.transport.request<T.TestingRemediationResponse>("testing_remediation", params, options),
    /** Start the saved test quote with its exact target, request budget and credit ceiling. */
    start: (params: T.TestingStartParams, options?: RequestOptions): Promise<T.TestingStartResponse> => this.transport.request<T.TestingStartResponse>("testing_start", params, options),
    /** Read multiple test statuses using query.ids as comma-separated IDs. */
    status: (params: T.TestingStatusParams, options?: RequestOptions): Promise<T.TestingStatusResponse> => this.transport.request<T.TestingStatusResponse>("testing_status", params, options),
    /** Stop a running test and settle its measured usage. */
    stop: (params: T.TestingStopParams, options?: RequestOptions): Promise<T.TestingStopResponse> => this.transport.request<T.TestingStopResponse>("testing_stop", params, options),
    /** Register a website target using the account's existing testing policy. */
    target_add: (params: T.TestingTargetAddParams, options?: RequestOptions): Promise<T.TestingTargetAddResponse> => this.transport.request<T.TestingTargetAddResponse>("testing_target_add", params, options),
    /** Record the operator's target authorization where account policy permits attestation. */
    target_authorize: (params: T.TestingTargetAuthorizeParams, options?: RequestOptions): Promise<T.TestingTargetAuthorizeResponse> => this.transport.request<T.TestingTargetAuthorizeResponse>("testing_target_authorize", params, options),
    /** Read target authorization and verification instructions. */
    target_get: (params: T.TestingTargetGetParams, options?: RequestOptions): Promise<T.TestingTargetGetResponse> => this.transport.request<T.TestingTargetGetResponse>("testing_target_get", params, options),
    /** Read grouped targets and test counts. */
    target_overview: (params: T.TestingTargetOverviewParams, options?: RequestOptions): Promise<T.TestingTargetOverviewResponse> => this.transport.request<T.TestingTargetOverviewResponse>("testing_target_overview", params, options),
    /** Remove a saved target. */
    target_remove: (params: T.TestingTargetRemoveParams, options?: RequestOptions): Promise<T.TestingTargetRemoveResponse> => this.transport.request<T.TestingTargetRemoveResponse>("testing_target_remove", params, options),
    /** Check an existing DNS TXT or HTTP ownership proof. */
    target_verify: (params: T.TestingTargetVerifyParams, options?: RequestOptions): Promise<T.TestingTargetVerifyResponse> => this.transport.request<T.TestingTargetVerifyResponse>("testing_target_verify", params, options),
    /** List saved website targets. */
    targets: (params: T.TestingTargetsParams = {}, options?: RequestOptions): Promise<T.TestingTargetsResponse> => this.transport.request<T.TestingTargetsResponse>("testing_targets", params, options),
    /** Remove a workspace test template. */
    template_remove: (params: T.TestingTemplateRemoveParams, options?: RequestOptions): Promise<T.TestingTemplateRemoveResponse> => this.transport.request<T.TestingTemplateRemoveResponse>("testing_template_remove", params, options),
    /** List built-in and workspace test templates. */
    templates: (params: T.TestingTemplatesParams = {}, options?: RequestOptions): Promise<T.TestingTemplatesResponse> => this.transport.request<T.TestingTemplatesResponse>("testing_templates", params, options),
    /** Preview or import OpenAPI JSON or YAML as test templates. */
    templates_import: (params: T.TestingTemplatesImportParams, options?: RequestOptions): Promise<T.TestingTemplatesImportResponse> => this.transport.request<T.TestingTemplatesImportResponse>("testing_templates_import", params, options),
    /** Read a test result, runtime, evidence and achieved throughput. */
    test_get: (params: T.TestingTestGetParams, options?: RequestOptions): Promise<T.TestingTestGetResponse> => this.transport.request<T.TestingTestGetResponse>("testing_test_get", params, options),
    /** List test jobs with workload, target, search and pagination filters. */
    tests: (params: T.TestingTestsParams = {}, options?: RequestOptions): Promise<T.TestingTestsResponse> => this.transport.request<T.TestingTestsResponse>("testing_tests", params, options),
  };
  readonly tools = {
    /** Call one discovered operation */
    call: (params: T.ToolsCallParams, options?: RequestOptions): Promise<T.ToolsCallResponse> => this.transport.request<T.ToolsCallResponse>("tools_call", params, options),
    /** Discover authorized OpenAI function tools and HTTP operations */
    list: (params: T.ToolsListParams = {}, options?: RequestOptions): Promise<T.ToolsListResponse> => this.transport.request<T.ToolsListResponse>("tools_list", params, options),
  };
  readonly web = {
    /** Review submitted website and session context. Enforcement remains in the application. */
    session: (params: T.WebSessionParams, options?: RequestOptions): Promise<T.WebSessionResponse> => this.transport.request<T.WebSessionResponse>("web_session", params, options),
  };
  readonly workspace = {
    /** Confirm billing details and terms for agent purchases. Location verification uses the calling connection. */
    billing_agent_profile: (params: T.WorkspaceBillingAgentProfileParams, options?: RequestOptions): Promise<T.WorkspaceBillingAgentProfileResponse> => this.transport.request<T.WorkspaceBillingAgentProfileResponse>("workspace_billing_agent_profile", params, options),
    /** Pause, resume or cancel future collection without ending already-paid access. */
    billing_authorization_action: (params: T.WorkspaceBillingAuthorizationActionParams, options?: RequestOptions): Promise<T.WorkspaceBillingAuthorizationActionResponse> => this.transport.request<T.WorkspaceBillingAuthorizationActionResponse>("workspace_billing_authorization_action", params, options),
    /** Create an explicit payment authorization. A wallet signature is required before collection starts. */
    billing_authorize: (params: T.WorkspaceBillingAuthorizeParams, options?: RequestOptions): Promise<T.WorkspaceBillingAuthorizeResponse> => this.transport.request<T.WorkspaceBillingAuthorizeResponse>("workspace_billing_authorize", params, options),
    /** Read workspace-wide billing balances and recent purchases. Billing is shared across environments. */
    billing_get: (params: T.WorkspaceBillingGetParams = {}, options?: RequestOptions): Promise<T.WorkspaceBillingGetResponse> => this.transport.request<T.WorkspaceBillingGetResponse>("workspace_billing_get", params, options),
    /** Read subscriptions, payment authorizations, spending limits and payment status. */
    billing_hub: (params: T.WorkspaceBillingHubParams = {}, options?: RequestOptions): Promise<T.WorkspaceBillingHubResponse> => this.transport.request<T.WorkspaceBillingHubResponse>("workspace_billing_hub", params, options),
    /** Hand an unpaid subscription invoice to manual wallet checkout. Rejects any unresolved automatic transfer. */
    billing_invoice_pay: (params: T.WorkspaceBillingInvoicePayParams, options?: RequestOptions): Promise<T.WorkspaceBillingInvoicePayResponse> => this.transport.request<T.WorkspaceBillingInvoicePayResponse>("workspace_billing_invoice_pay", params, options),
    /** Update workspace and payment-method spending limits using the current settings version. */
    billing_limits: (params: T.WorkspaceBillingLimitsParams, options?: RequestOptions): Promise<T.WorkspaceBillingLimitsResponse> => this.transport.request<T.WorkspaceBillingLimitsResponse>("workspace_billing_limits", params, options),
    /** Open manual wallet checkout for an overdue renewal, including an expired or revoked automatic approval. */
    billing_renewal_pay: (params: T.WorkspaceBillingRenewalPayParams, options?: RequestOptions): Promise<T.WorkspaceBillingRenewalPayResponse> => this.transport.request<T.WorkspaceBillingRenewalPayResponse>("workspace_billing_renewal_pay", params, options),
    /** Verify on-chain revocation of a wallet authorization. */
    billing_revoke_confirm: (params: T.WorkspaceBillingRevokeConfirmParams, options?: RequestOptions): Promise<T.WorkspaceBillingRevokeConfirmResponse> => this.transport.request<T.WorkspaceBillingRevokeConfirmResponse>("workspace_billing_revoke_confirm", params, options),
    /** Prepare an on-chain revocation after cancelling collection. */
    billing_revoke_prepare: (params: T.WorkspaceBillingRevokePrepareParams, options?: RequestOptions): Promise<T.WorkspaceBillingRevokePrepareResponse> => this.transport.request<T.WorkspaceBillingRevokePrepareResponse>("workspace_billing_revoke_prepare", params, options),
    /** Verify a finalized wallet approval and activate automatic collection. */
    billing_wallet_confirm: (params: T.WorkspaceBillingWalletConfirmParams, options?: RequestOptions): Promise<T.WorkspaceBillingWalletConfirmResponse> => this.transport.request<T.WorkspaceBillingWalletConfirmResponse>("workspace_billing_wallet_confirm", params, options),
    /** Prepare the wallet transaction approving a bounded USDC allowance. */
    billing_wallet_prepare: (params: T.WorkspaceBillingWalletPrepareParams, options?: RequestOptions): Promise<T.WorkspaceBillingWalletPrepareResponse> => this.transport.request<T.WorkspaceBillingWalletPrepareResponse>("workspace_billing_wallet_prepare", params, options),
    /** Persist and relay the exact wallet-signed approval. Repeated submissions reuse the same signature. */
    billing_wallet_submit: (params: T.WorkspaceBillingWalletSubmitParams, options?: RequestOptions): Promise<T.WorkspaceBillingWalletSubmitResponse> => this.transport.request<T.WorkspaceBillingWalletSubmitResponse>("workspace_billing_wallet_submit", params, options),
    /** Purchase credits with x402 v2. Returns 402 PAYMENT-REQUIRED, accepts PAYMENT-SIGNATURE, and returns 202 while finalized settlement is pending. Reuse request_id until completion. */
    billing_x402: (params: T.WorkspaceBillingX402Params, options?: RequestOptions): Promise<T.WorkspaceBillingX402Response> => this.transport.request<T.WorkspaceBillingX402Response>("workspace_billing_x402", params, options),
    /** close a manual bridge using the existing approval state. Unsigned or unconfirmed bridges require owner approval. */
    bridge_close: (params: T.WorkspaceBridgeCloseParams, options?: RequestOptions): Promise<T.WorkspaceBridgeCloseResponse> => this.transport.request<T.WorkspaceBridgeCloseResponse>("workspace_bridge_close", params, options),
    /** continue a manual bridge using the existing approval state. Unsigned or unconfirmed bridges require owner approval. */
    bridge_continue: (params: T.WorkspaceBridgeContinueParams, options?: RequestOptions): Promise<T.WorkspaceBridgeContinueResponse> => this.transport.request<T.WorkspaceBridgeContinueResponse>("workspace_bridge_continue", params, options),
    /** Read manual bridge status and its current review. */
    bridge_get: (params: T.WorkspaceBridgeGetParams, options?: RequestOptions): Promise<T.WorkspaceBridgeGetResponse> => this.transport.request<T.WorkspaceBridgeGetResponse>("workspace_bridge_get", params, options),
    /** prepare a manual bridge using the existing approval state. Unsigned or unconfirmed bridges require owner approval. */
    bridge_prepare: (params: T.WorkspaceBridgePrepareParams, options?: RequestOptions): Promise<T.WorkspaceBridgePrepareResponse> => this.transport.request<T.WorkspaceBridgePrepareResponse>("workspace_bridge_prepare", params, options),
    /** Quote a manual EVM bridge. Reuse body.id and the exact body. Source and destination remain restricted by existing bridge policy. */
    bridge_quote: (params: T.WorkspaceBridgeQuoteParams, options?: RequestOptions): Promise<T.WorkspaceBridgeQuoteResponse> => this.transport.request<T.WorkspaceBridgeQuoteResponse>("workspace_bridge_quote", params, options),
    /** Add a note, assign a member, resolve, escalate, export or attach same-environment evidence. Notes and events are appended, reconcile before retrying. */
    case_action: (params: T.WorkspaceCaseActionParams, options?: RequestOptions): Promise<T.WorkspaceCaseActionResponse> => this.transport.request<T.WorkspaceCaseActionResponse>("workspace_case_action", params, options),
    /** Read case events, newest first, 50 per page. */
    case_events: (params: T.WorkspaceCaseEventsParams, options?: RequestOptions): Promise<T.WorkspaceCaseEventsResponse> => this.transport.request<T.WorkspaceCaseEventsResponse>("workspace_case_events", params, options),
    /** Create a cases record. A lost response must be reconciled by listing records before retrying. New keys cannot exceed the calling key's scopes or expiry. */
    cases_create: (params: T.WorkspaceCasesCreateParams, options?: RequestOptions): Promise<T.WorkspaceCasesCreateResponse> => this.transport.request<T.WorkspaceCasesCreateResponse>("workspace_cases_create", params, options),
    /** Read a scoped cases record. */
    cases_get: (params: T.WorkspaceCasesGetParams, options?: RequestOptions): Promise<T.WorkspaceCasesGetResponse> => this.transport.request<T.WorkspaceCasesGetResponse>("workspace_cases_get", params, options),
    /** List workspace cases. Pages are zero-based, with 50 rows per page. Secrets are omitted. */
    cases_list: (params: T.WorkspaceCasesListParams = {}, options?: RequestOptions): Promise<T.WorkspaceCasesListResponse> => this.transport.request<T.WorkspaceCasesListResponse>("workspace_cases_list", params, options),
    /** Update a scoped cases record. Immutable fields are rejected. */
    cases_update: (params: T.WorkspaceCasesUpdateParams, options?: RequestOptions): Promise<T.WorkspaceCasesUpdateResponse> => this.transport.request<T.WorkspaceCasesUpdateResponse>("workspace_cases_update", params, options),
    /** Create a USDC checkout invoice. Supply current terms and billing details. Existing location, discount and tax checks apply. Reuse request_id and the exact body. */
    checkout_create: (params: T.WorkspaceCheckoutCreateParams, options?: RequestOptions): Promise<T.WorkspaceCheckoutCreateResponse> => this.transport.request<T.WorkspaceCheckoutCreateResponse>("workspace_checkout_create", params, options),
    /** Read checkout status scoped to this workspace. A pending invoice is not a successful payment. */
    checkout_get: (params: T.WorkspaceCheckoutGetParams, options?: RequestOptions): Promise<T.WorkspaceCheckoutGetResponse> => this.transport.request<T.WorkspaceCheckoutGetResponse>("workspace_checkout_get", params, options),
    /** Prepare a Solana invoice transaction for a public payer address. Your wallet must approve and sign it. */
    checkout_prepare: (params: T.WorkspaceCheckoutPrepareParams, options?: RequestOptions): Promise<T.WorkspaceCheckoutPrepareResponse> => this.transport.request<T.WorkspaceCheckoutPrepareResponse>("workspace_checkout_prepare", params, options),
    /** Reconcile checkout payment status without initiating another payment. */
    checkout_refresh: (params: T.WorkspaceCheckoutRefreshParams, options?: RequestOptions): Promise<T.WorkspaceCheckoutRefreshResponse> => this.transport.request<T.WorkspaceCheckoutRefreshResponse>("workspace_checkout_refresh", params, options),
    /** Submit an independently signed invoice transaction or transaction hash. The existing invoice binding and duplicate-payment checks apply. */
    checkout_submit: (params: T.WorkspaceCheckoutSubmitParams, options?: RequestOptions): Promise<T.WorkspaceCheckoutSubmitResponse> => this.transport.request<T.WorkspaceCheckoutSubmitResponse>("workspace_checkout_submit", params, options),
    /** Set the archive state of an owned dashboard conversation. */
    conversation_archive: (params: T.WorkspaceConversationArchiveParams, options?: RequestOptions): Promise<T.WorkspaceConversationArchiveResponse> => this.transport.request<T.WorkspaceConversationArchiveResponse>("workspace_conversation_archive", params, options),
    /** Read a dashboard conversation and paginated history using current membership and sharing rules. */
    conversation_get: (params: T.WorkspaceConversationGetParams, options?: RequestOptions): Promise<T.WorkspaceConversationGetResponse> => this.transport.request<T.WorkspaceConversationGetResponse>("workspace_conversation_get", params, options),
    /** Rename a dashboard conversation owned by the key owner without changing model or harness settings. */
    conversation_rename: (params: T.WorkspaceConversationRenameParams, options?: RequestOptions): Promise<T.WorkspaceConversationRenameResponse> => this.transport.request<T.WorkspaceConversationRenameResponse>("workspace_conversation_rename", params, options),
    /** Change visibility for an existing shared dashboard conversation owned by the key owner. Private-compute chats cannot be converted to shared chats by this operation. */
    conversation_share: (params: T.WorkspaceConversationShareParams, options?: RequestOptions): Promise<T.WorkspaceConversationShareResponse> => this.transport.request<T.WorkspaceConversationShareResponse>("workspace_conversation_share", params, options),
    /** List dashboard conversations visible to the key owner. IDE and API task histories retain their existing private namespace. */
    conversations_list: (params: T.WorkspaceConversationsListParams = {}, options?: RequestOptions): Promise<T.WorkspaceConversationsListResponse> => this.transport.request<T.WorkspaceConversationsListResponse>("workspace_conversations_list", params, options),
    /** Read an artifact owned by the key owner. Returns metadata and base64 content, subject to existing artifact limits. */
    file_get: (params: T.WorkspaceFileGetParams, options?: RequestOptions): Promise<T.WorkspaceFileGetResponse> => this.transport.request<T.WorkspaceFileGetResponse>("workspace_file_get", params, options),
    /** Save a UTF-8 text version up to 256 KiB. expected_sha256 prevents overwriting a changed base. The same source and content produce a stable version ID. */
    file_version: (params: T.WorkspaceFileVersionParams, options?: RequestOptions): Promise<T.WorkspaceFileVersionResponse> => this.transport.request<T.WorkspaceFileVersionResponse>("workspace_file_version", params, options),
    /** List the key owner's files in a visible dashboard conversation. Pages cover up to 50 runs. */
    files_list: (params: T.WorkspaceFilesListParams, options?: RequestOptions): Promise<T.WorkspaceFilesListResponse> => this.transport.request<T.WorkspaceFilesListResponse>("workspace_files_list", params, options),
    /** Submit an AWS command using a stable request_id. Reuse the same ID and command when retrying. */
    instance_command: (params: T.WorkspaceInstanceCommandParams, options?: RequestOptions): Promise<T.WorkspaceInstanceCommandResponse> => this.transport.request<T.WorkspaceInstanceCommandResponse>("workspace_instance_command", params, options),
    /** Read an AWS command result after instance authorization. */
    instance_command_get: (params: T.WorkspaceInstanceCommandGetParams, options?: RequestOptions): Promise<T.WorkspaceInstanceCommandGetResponse> => this.transport.request<T.WorkspaceInstanceCommandGetResponse>("workspace_instance_command_get", params, options),
    /** Read instance details. Ownership is checked before provider access. */
    instance_details: (params: T.WorkspaceInstanceDetailsParams, options?: RequestOptions): Promise<T.WorkspaceInstanceDetailsResponse> => this.transport.request<T.WorkspaceInstanceDetailsResponse>("workspace_instance_details", params, options),
    /** Read instance events. Ownership is checked before provider access. */
    instance_events: (params: T.WorkspaceInstanceEventsParams, options?: RequestOptions): Promise<T.WorkspaceInstanceEventsResponse> => this.transport.request<T.WorkspaceInstanceEventsResponse>("workspace_instance_events", params, options),
    /** Request instance extend. Start and extension require billing.write permission. Refresh status after uncertain responses. */
    instance_extend: (params: T.WorkspaceInstanceExtendParams, options?: RequestOptions): Promise<T.WorkspaceInstanceExtendResponse> => this.transport.request<T.WorkspaceInstanceExtendResponse>("workspace_instance_extend", params, options),
    /** Read instance extension. Ownership is checked before provider access. */
    instance_extension: (params: T.WorkspaceInstanceExtensionParams, options?: RequestOptions): Promise<T.WorkspaceInstanceExtensionResponse> => this.transport.request<T.WorkspaceInstanceExtensionResponse>("workspace_instance_extension", params, options),
    /** Read instance logs. Ownership is checked before provider access. */
    instance_logs: (params: T.WorkspaceInstanceLogsParams, options?: RequestOptions): Promise<T.WorkspaceInstanceLogsResponse> => this.transport.request<T.WorkspaceInstanceLogsResponse>("workspace_instance_logs", params, options),
    /** Read live VM and GPU offers and availability. */
    instance_offers: (params: T.WorkspaceInstanceOffersParams = {}, options?: RequestOptions): Promise<T.WorkspaceInstanceOffersResponse> => this.transport.request<T.WorkspaceInstanceOffersResponse>("workspace_instance_offers", params, options),
    /** Create an instance quote. Reuse request_id and the exact configuration on retries. Quoting does not start a rental. */
    instance_quote: (params: T.WorkspaceInstanceQuoteParams, options?: RequestOptions): Promise<T.WorkspaceInstanceQuoteResponse> => this.transport.request<T.WorkspaceInstanceQuoteResponse>("workspace_instance_quote", params, options),
    /** Request instance readiness. Start and extension require billing.write permission. Refresh status after uncertain responses. */
    instance_readiness: (params: T.WorkspaceInstanceReadinessParams, options?: RequestOptions): Promise<T.WorkspaceInstanceReadinessResponse> => this.transport.request<T.WorkspaceInstanceReadinessResponse>("workspace_instance_readiness", params, options),
    /** Request instance refresh. Start and extension require billing.write permission. Refresh status after uncertain responses. */
    instance_refresh: (params: T.WorkspaceInstanceRefreshParams, options?: RequestOptions): Promise<T.WorkspaceInstanceRefreshResponse> => this.transport.request<T.WorkspaceInstanceRefreshResponse>("workspace_instance_refresh", params, options),
    /** Request instance start. Start and extension require billing.write permission. Refresh status after uncertain responses. */
    instance_start: (params: T.WorkspaceInstanceStartParams, options?: RequestOptions): Promise<T.WorkspaceInstanceStartResponse> => this.transport.request<T.WorkspaceInstanceStartResponse>("workspace_instance_start", params, options),
    /** Read instance status. Ownership is checked before provider access. */
    instance_status: (params: T.WorkspaceInstanceStatusParams, options?: RequestOptions): Promise<T.WorkspaceInstanceStatusResponse> => this.transport.request<T.WorkspaceInstanceStatusResponse>("workspace_instance_status", params, options),
    /** Request instance stop. Start and extension require billing.write permission. Refresh status after uncertain responses. */
    instance_stop: (params: T.WorkspaceInstanceStopParams, options?: RequestOptions): Promise<T.WorkspaceInstanceStopResponse> => this.transport.request<T.WorkspaceInstanceStopResponse>("workspace_instance_stop", params, options),
    /** Create a short-lived terminal grant for a funded running instance with unrestricted-compute access. Keep the returned grant secret. */
    instance_terminal: (params: T.WorkspaceInstanceTerminalParams, options?: RequestOptions): Promise<T.WorkspaceInstanceTerminalResponse> => this.transport.request<T.WorkspaceInstanceTerminalResponse>("workspace_instance_terminal", params, options),
    /** Close an AWS terminal session belonging to this user and instance. */
    instance_terminal_close: (params: T.WorkspaceInstanceTerminalCloseParams, options?: RequestOptions): Promise<T.WorkspaceInstanceTerminalCloseResponse> => this.transport.request<T.WorkspaceInstanceTerminalCloseResponse>("workspace_instance_terminal_close", params, options),
    /** List workspace VM and GPU instances, 100 per page. */
    instances_list: (params: T.WorkspaceInstancesListParams = {}, options?: RequestOptions): Promise<T.WorkspaceInstancesListResponse> => this.transport.request<T.WorkspaceInstancesListResponse>("workspace_instances_list", params, options),
    /** Rotate the webhook secret and return it once. Immediately invalidates the previous secret. Do not retry automatically. */
    integration_secret_rotate: (params: T.WorkspaceIntegrationSecretRotateParams, options?: RequestOptions): Promise<T.WorkspaceIntegrationSecretRotateResponse> => this.transport.request<T.WorkspaceIntegrationSecretRotateResponse>("workspace_integration_secret_rotate", params, options),
    /** Queue a webhook test for a live integration after destination validation. */
    integration_test: (params: T.WorkspaceIntegrationTestParams, options?: RequestOptions): Promise<T.WorkspaceIntegrationTestResponse> => this.transport.request<T.WorkspaceIntegrationTestResponse>("workspace_integration_test", params, options),
    /** Create a integrations record. A lost response must be reconciled by listing records before retrying. New keys cannot exceed the calling key's scopes or expiry. */
    integrations_create: (params: T.WorkspaceIntegrationsCreateParams, options?: RequestOptions): Promise<T.WorkspaceIntegrationsCreateResponse> => this.transport.request<T.WorkspaceIntegrationsCreateResponse>("workspace_integrations_create", params, options),
    /** Remove a scoped integrations record. API keys are revoked, not physically deleted. */
    integrations_delete: (params: T.WorkspaceIntegrationsDeleteParams, options?: RequestOptions): Promise<T.WorkspaceIntegrationsDeleteResponse> => this.transport.request<T.WorkspaceIntegrationsDeleteResponse>("workspace_integrations_delete", params, options),
    /** Read a scoped integrations record. */
    integrations_get: (params: T.WorkspaceIntegrationsGetParams, options?: RequestOptions): Promise<T.WorkspaceIntegrationsGetResponse> => this.transport.request<T.WorkspaceIntegrationsGetResponse>("workspace_integrations_get", params, options),
    /** List workspace integrations. Pages are zero-based, with 50 rows per page. Secrets are omitted. */
    integrations_list: (params: T.WorkspaceIntegrationsListParams = {}, options?: RequestOptions): Promise<T.WorkspaceIntegrationsListResponse> => this.transport.request<T.WorkspaceIntegrationsListResponse>("workspace_integrations_list", params, options),
    /** Update a scoped integrations record. Immutable fields are rejected. */
    integrations_update: (params: T.WorkspaceIntegrationsUpdateParams, options?: RequestOptions): Promise<T.WorkspaceIntegrationsUpdateResponse> => this.transport.request<T.WorkspaceIntegrationsUpdateResponse>("workspace_integrations_update", params, options),
    /** Create a keys record. A lost response must be reconciled by listing records before retrying. New keys cannot exceed the calling key's scopes or expiry. */
    keys_create: (params: T.WorkspaceKeysCreateParams, options?: RequestOptions): Promise<T.WorkspaceKeysCreateResponse> => this.transport.request<T.WorkspaceKeysCreateResponse>("workspace_keys_create", params, options),
    /** Remove a scoped keys record. API keys are revoked, not physically deleted. */
    keys_delete: (params: T.WorkspaceKeysDeleteParams, options?: RequestOptions): Promise<T.WorkspaceKeysDeleteResponse> => this.transport.request<T.WorkspaceKeysDeleteResponse>("workspace_keys_delete", params, options),
    /** Read a scoped keys record. */
    keys_get: (params: T.WorkspaceKeysGetParams, options?: RequestOptions): Promise<T.WorkspaceKeysGetResponse> => this.transport.request<T.WorkspaceKeysGetResponse>("workspace_keys_get", params, options),
    /** List workspace keys. Pages are zero-based, with 50 rows per page. Secrets are omitted. */
    keys_list: (params: T.WorkspaceKeysListParams = {}, options?: RequestOptions): Promise<T.WorkspaceKeysListResponse> => this.transport.request<T.WorkspaceKeysListResponse>("workspace_keys_list", params, options),
    /** Update a scoped keys record. Immutable fields are rejected. */
    keys_update: (params: T.WorkspaceKeysUpdateParams, options?: RequestOptions): Promise<T.WorkspaceKeysUpdateResponse> => this.transport.request<T.WorkspaceKeysUpdateResponse>("workspace_keys_update", params, options),
    /** Create a members record. A lost response must be reconciled by listing records before retrying. New keys cannot exceed the calling key's scopes or expiry. */
    members_create: (params: T.WorkspaceMembersCreateParams, options?: RequestOptions): Promise<T.WorkspaceMembersCreateResponse> => this.transport.request<T.WorkspaceMembersCreateResponse>("workspace_members_create", params, options),
    /** Remove a scoped members record. API keys are revoked, not physically deleted. */
    members_delete: (params: T.WorkspaceMembersDeleteParams, options?: RequestOptions): Promise<T.WorkspaceMembersDeleteResponse> => this.transport.request<T.WorkspaceMembersDeleteResponse>("workspace_members_delete", params, options),
    /** Read a scoped members record. */
    members_get: (params: T.WorkspaceMembersGetParams, options?: RequestOptions): Promise<T.WorkspaceMembersGetResponse> => this.transport.request<T.WorkspaceMembersGetResponse>("workspace_members_get", params, options),
    /** List workspace members. Pages are zero-based, with 50 rows per page. Secrets are omitted. */
    members_list: (params: T.WorkspaceMembersListParams = {}, options?: RequestOptions): Promise<T.WorkspaceMembersListResponse> => this.transport.request<T.WorkspaceMembersListResponse>("workspace_members_list", params, options),
    /** Update a scoped members record. Immutable fields are rejected. */
    members_update: (params: T.WorkspaceMembersUpdateParams, options?: RequestOptions): Promise<T.WorkspaceMembersUpdateResponse> => this.transport.request<T.WorkspaceMembersUpdateResponse>("workspace_members_update", params, options),
    /** Create an agent wallet using existing owner or administrator approval requirements. */
    wallet_create: (params: T.WorkspaceWalletCreateParams, options?: RequestOptions): Promise<T.WorkspaceWalletCreateResponse> => this.transport.request<T.WorkspaceWalletCreateResponse>("workspace_wallet_create", params, options),
    /** Create a transaction or funding request. Reuse body.id and the exact body. This does not bypass signing approval. */
    wallet_request: (params: T.WorkspaceWalletRequestParams, options?: RequestOptions): Promise<T.WorkspaceWalletRequestResponse> => this.transport.request<T.WorkspaceWalletRequestResponse>("workspace_wallet_request", params, options),
    /** cancel a wallet request. Preparing returns a preview for approval, it does not sign. */
    wallet_request_cancel: (params: T.WorkspaceWalletRequestCancelParams, options?: RequestOptions): Promise<T.WorkspaceWalletRequestCancelResponse> => this.transport.request<T.WorkspaceWalletRequestCancelResponse>("workspace_wallet_request_cancel", params, options),
    /** prepare a wallet request. Preparing returns a preview for approval, it does not sign. */
    wallet_request_prepare: (params: T.WorkspaceWalletRequestPrepareParams, options?: RequestOptions): Promise<T.WorkspaceWalletRequestPrepareResponse> => this.transport.request<T.WorkspaceWalletRequestPrepareResponse>("workspace_wallet_request_prepare", params, options),
    /** refresh a wallet request. Preparing returns a preview for approval, it does not sign. */
    wallet_request_refresh: (params: T.WorkspaceWalletRequestRefreshParams, options?: RequestOptions): Promise<T.WorkspaceWalletRequestRefreshResponse> => this.transport.request<T.WorkspaceWalletRequestRefreshResponse>("workspace_wallet_request_refresh", params, options),
    /** Read agent wallet inventory, balances, requests and approvals using existing wallet role checks. */
    wallets_list: (params: T.WorkspaceWalletsListParams = {}, options?: RequestOptions): Promise<T.WorkspaceWalletsListResponse> => this.transport.request<T.WorkspaceWalletsListResponse>("workspace_wallets_list", params, options),
  };
  readonly xray = {
    /** Record a website assessment or relationship with supporting evidence. */
    assess: (params: T.XrayAssessParams, options?: RequestOptions): Promise<T.XrayAssessResponse> => this.transport.request<T.XrayAssessResponse>("xray_assess", params, options),
    /** Queue a check of a recorded page, wallet or download from an existing scan. */
    check: (params: T.XrayCheckParams, options?: RequestOptions): Promise<T.XrayCheckResponse> => this.transport.request<T.XrayCheckResponse>("xray_check", params, options),
    /** Read page, wallet and download checks using query.resource_id and query.scan_id. */
    checks: (params: T.XrayChecksParams, options?: RequestOptions): Promise<T.XrayChecksResponse> => this.transport.request<T.XrayChecksResponse>("xray_checks", params, options),
    /** Read saved map, component and network evidence using query.scan_id, query.batch and query.part. */
    collection: (params: T.XrayCollectionParams, options?: RequestOptions): Promise<T.XrayCollectionResponse> => this.transport.request<T.XrayCollectionResponse>("xray_collection", params, options),
    /** Read scan history using query.resource_id and query.offset. */
    history: (params: T.XrayHistoryParams, options?: RequestOptions): Promise<T.XrayHistoryResponse> => this.transport.request<T.XrayHistoryResponse>("xray_history", params, options),
    /** Search the public website graph with query.q or read a website with query.website. */
    knowledge: (params: T.XrayKnowledgeParams = {}, options?: RequestOptions): Promise<T.XrayKnowledgeResponse> => this.transport.request<T.XrayKnowledgeResponse>("xray_knowledge", params, options),
    /** Read live page evidence using query.batch, query.part and query.path. */
    live_collection: (params: T.XrayLiveCollectionParams, options?: RequestOptions): Promise<T.XrayLiveCollectionResponse> => this.transport.request<T.XrayLiveCollectionResponse>("xray_live_collection", params, options),
    /** Pause background collection. */
    pause: (params: T.XrayPauseParams, options?: RequestOptions): Promise<T.XrayPauseResponse> => this.transport.request<T.XrayPauseResponse>("xray_pause", params, options),
    /** Read a workspace scan's current stage and saved result. */
    progress: (params: T.XrayProgressParams, options?: RequestOptions): Promise<T.XrayProgressResponse> => this.transport.request<T.XrayProgressResponse>("xray_progress", params, options),
    /** Publish a completed report's conclusive verdict and evidence receipt. */
    publish: (params: T.XrayPublishParams, options?: RequestOptions): Promise<T.XrayPublishResponse> => this.transport.request<T.XrayPublishResponse>("xray_publish", params, options),
    /** Read the public report using query.resource_id and optional query.scan_id. */
    report: (params: T.XrayReportParams, options?: RequestOptions): Promise<T.XrayReportResponse> => this.transport.request<T.XrayReportResponse>("xray_report", params, options),
    /** Search Xray resources and workspace scan activity. */
    resources: (params: T.XrayResourcesParams = {}, options?: RequestOptions): Promise<T.XrayResourcesResponse> => this.transport.request<T.XrayResourcesResponse>("xray_resources", params, options),
    /** Resume background collection. */
    resume: (params: T.XrayResumeParams, options?: RequestOptions): Promise<T.XrayResumeResponse> => this.transport.request<T.XrayResumeResponse>("xray_resume", params, options),
    /** Look up or scan a website. New scans reserve five credits and run in the background. */
    scan: (params: T.XrayScanParams, options?: RequestOptions): Promise<T.XrayScanResponse> => this.transport.request<T.XrayScanResponse>("xray_scan", params, options),
  };
}
