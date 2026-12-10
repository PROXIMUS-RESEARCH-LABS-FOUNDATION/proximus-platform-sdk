// Generated. Do not edit.
use crate::{Client, Error, types::*};
pub struct AccessService<'a> { client: &'a Client }
impl Client { pub fn access(&self) -> AccessService<'_> { AccessService { client: self } } }
impl AccessService<'_> {
    pub fn activate(&self, params: &ChatAccessActivateParams) -> Result<ChatAccessActivateResponse, Error> { self.client.request("chat_access_activate", params) }
    pub fn renewal(&self, params: &ChatAccessRenewalParams) -> Result<ChatAccessRenewalResponse, Error> { self.client.request("chat_access_renewal", params) }
}
pub struct AssessmentsService<'a> { client: &'a Client }
impl Client { pub fn assessments(&self) -> AssessmentsService<'_> { AssessmentsService { client: self } } }
impl AssessmentsService<'_> {
    pub fn action(&self, params: &AssessmentActionParams) -> Result<AssessmentActionResponse, Error> { self.client.request("assessment_action", params) }
    pub fn get(&self, params: &AssessmentGetParams) -> Result<AssessmentGetResponse, Error> { self.client.request("assessment_get", params) }
    pub fn import_(&self, params: &AssessmentImportParams) -> Result<AssessmentImportResponse, Error> { self.client.request("assessment_import", params) }
    pub fn list(&self, params: &AssessmentListParams) -> Result<AssessmentListResponse, Error> { self.client.request("assessment_list", params) }
    pub fn report_export(&self, params: &AssessmentReportExportParams) -> Result<AssessmentReportExportResponse, Error> { self.client.request("assessment_report_export", params) }
    pub fn step_get(&self, params: &AssessmentStepGetParams) -> Result<AssessmentStepGetResponse, Error> { self.client.request("assessment_step_get", params) }
}
pub struct ChatService<'a> { client: &'a Client }
impl Client { pub fn chat(&self) -> ChatService<'_> { ChatService { client: self } } }
impl ChatService<'_> {
    pub fn account(&self, params: &ChatAccountParams) -> Result<ChatAccountResponse, Error> { self.client.request("chat_account", params) }
    pub fn archive(&self, params: &ChatArchiveParams) -> Result<ChatArchiveResponse, Error> { self.client.request("chat_archive", params) }
    pub fn complete(&self, params: &ChatCompleteParams) -> Result<ChatCompleteResponse, Error> { self.client.request("chat_complete", params) }
    pub fn completion_context(&self, params: &ChatCompletionContextParams) -> Result<ChatCompletionContextResponse, Error> { self.client.request("chat_completion_context", params) }
    pub fn completion_get(&self, params: &ChatCompletionGetParams) -> Result<ChatCompletionGetResponse, Error> { self.client.request("chat_completion_get", params) }
    pub fn context_get(&self, params: &ChatContextGetParams) -> Result<ChatContextGetResponse, Error> { self.client.request("chat_context_get", params) }
    pub fn context_search(&self, params: &ChatContextSearchParams) -> Result<ChatContextSearchResponse, Error> { self.client.request("chat_context_search", params) }
    pub fn knowledge(&self, params: &ChatKnowledgeParams) -> Result<ChatKnowledgeResponse, Error> { self.client.request("chat_knowledge", params) }
    pub fn models(&self, params: &ChatModelsParams) -> Result<ChatModelsResponse, Error> { self.client.request("chat_models", params) }
    pub fn research(&self, params: &ChatResearchParams) -> Result<ChatResearchResponse, Error> { self.client.request("chat_research", params) }
    pub fn settings_get(&self, params: &ChatSettingsGetParams) -> Result<ChatSettingsGetResponse, Error> { self.client.request("chat_settings_get", params) }
    pub fn settings_update(&self, params: &ChatSettingsUpdateParams) -> Result<ChatSettingsUpdateResponse, Error> { self.client.request("chat_settings_update", params) }
}
pub struct EvidenceService<'a> { client: &'a Client }
impl Client { pub fn evidence(&self) -> EvidenceService<'_> { EvidenceService { client: self } } }
impl EvidenceService<'_> {
    pub fn commit(&self, params: &EvidenceCommitParams) -> Result<EvidenceCommitResponse, Error> { self.client.request("evidence_commit", params) }
    pub fn get(&self, params: &EvidenceGetParams) -> Result<EvidenceGetResponse, Error> { self.client.request("evidence_get", params) }
}
pub struct GraphService<'a> { client: &'a Client }
impl Client { pub fn graph(&self) -> GraphService<'_> { GraphService { client: self } } }
impl GraphService<'_> {
    pub fn query(&self, params: &GraphQueryParams) -> Result<GraphQueryResponse, Error> { self.client.request("graph_query", params) }
}
pub struct McpService<'a> { client: &'a Client }
impl Client { pub fn mcp(&self) -> McpService<'_> { McpService { client: self } } }
impl McpService<'_> {
    pub fn request(&self, params: &McpRequestParams) -> Result<McpRequestResponse, Error> { self.client.request("mcp_request", params) }
}
pub struct ModelsService<'a> { client: &'a Client }
impl Client { pub fn models(&self) -> ModelsService<'_> { ModelsService { client: self } } }
impl ModelsService<'_> {
    pub fn get(&self, params: &ModelGetParams) -> Result<ModelGetResponse, Error> { self.client.request("model_get", params) }
}
pub struct MonitoringService<'a> { client: &'a Client }
impl Client { pub fn monitoring(&self) -> MonitoringService<'_> { MonitoringService { client: self } } }
impl MonitoringService<'_> {
    pub fn configuration(&self, params: &MonitorConfigurationParams) -> Result<MonitorConfigurationResponse, Error> { self.client.request("monitor_configuration", params) }
    pub fn evaluate(&self, params: &MonitorEvaluateParams) -> Result<MonitorEvaluateResponse, Error> { self.client.request("monitor_evaluate", params) }
    pub fn event(&self, params: &MonitorEventParams) -> Result<MonitorEventResponse, Error> { self.client.request("monitor_event", params) }
    pub fn traffic(&self, params: &MonitorTrafficParams) -> Result<MonitorTrafficResponse, Error> { self.client.request("monitor_traffic", params) }
}
pub struct PolicyService<'a> { client: &'a Client }
impl Client { pub fn policy(&self) -> PolicyService<'_> { PolicyService { client: self } } }
impl PolicyService<'_> {
    pub fn evaluate(&self, params: &PolicyEvaluateParams) -> Result<PolicyEvaluateResponse, Error> { self.client.request("policy_evaluate", params) }
}
pub struct ProtocolsService<'a> { client: &'a Client }
impl Client { pub fn protocols(&self) -> ProtocolsService<'_> { ProtocolsService { client: self } } }
impl ProtocolsService<'_> {
    pub fn chains(&self, params: &ProtocolChainsParams) -> Result<ProtocolChainsResponse, Error> { self.client.request("protocol_chains", params) }
    pub fn discover(&self, params: &ProtocolDiscoverParams) -> Result<ProtocolDiscoverResponse, Error> { self.client.request("protocol_discover", params) }
    pub fn run(&self, params: &ProtocolRunParams) -> Result<ProtocolRunResponse, Error> { self.client.request("protocol_run", params) }
    pub fn run_get(&self, params: &ProtocolRunGetParams) -> Result<ProtocolRunGetResponse, Error> { self.client.request("protocol_run_get", params) }
    pub fn runs(&self, params: &ProtocolRunsParams) -> Result<ProtocolRunsResponse, Error> { self.client.request("protocol_runs", params) }
    pub fn simulate(&self, params: &ProtocolSimulateParams) -> Result<ProtocolSimulateResponse, Error> { self.client.request("protocol_simulate", params) }
    pub fn simulation_cancel(&self, params: &ProtocolSimulationCancelParams) -> Result<ProtocolSimulationCancelResponse, Error> { self.client.request("protocol_simulation_cancel", params) }
    pub fn simulation_get(&self, params: &ProtocolSimulationGetParams) -> Result<ProtocolSimulationGetResponse, Error> { self.client.request("protocol_simulation_get", params) }
    pub fn simulations(&self, params: &ProtocolSimulationsParams) -> Result<ProtocolSimulationsResponse, Error> { self.client.request("protocol_simulations", params) }
    pub fn surface(&self, params: &ProtocolSurfaceParams) -> Result<ProtocolSurfaceResponse, Error> { self.client.request("protocol_surface", params) }
    pub fn surface_cancel(&self, params: &ProtocolSurfaceCancelParams) -> Result<ProtocolSurfaceCancelResponse, Error> { self.client.request("protocol_surface_cancel", params) }
    pub fn surface_chunks(&self, params: &ProtocolSurfaceChunksParams) -> Result<ProtocolSurfaceChunksResponse, Error> { self.client.request("protocol_surface_chunks", params) }
    pub fn surface_resume(&self, params: &ProtocolSurfaceResumeParams) -> Result<ProtocolSurfaceResumeResponse, Error> { self.client.request("protocol_surface_resume", params) }
    pub fn target_add(&self, params: &ProtocolTargetAddParams) -> Result<ProtocolTargetAddResponse, Error> { self.client.request("protocol_target_add", params) }
    pub fn target_get(&self, params: &ProtocolTargetGetParams) -> Result<ProtocolTargetGetResponse, Error> { self.client.request("protocol_target_get", params) }
    pub fn targets(&self, params: &ProtocolTargetsParams) -> Result<ProtocolTargetsResponse, Error> { self.client.request("protocol_targets", params) }
    pub fn verification_cancel(&self, params: &ProtocolVerificationCancelParams) -> Result<ProtocolVerificationCancelResponse, Error> { self.client.request("protocol_verification_cancel", params) }
    pub fn verification_get(&self, params: &ProtocolVerificationGetParams) -> Result<ProtocolVerificationGetResponse, Error> { self.client.request("protocol_verification_get", params) }
    pub fn verification_replay(&self, params: &ProtocolVerificationReplayParams) -> Result<ProtocolVerificationReplayResponse, Error> { self.client.request("protocol_verification_replay", params) }
    pub fn verification_resume(&self, params: &ProtocolVerificationResumeParams) -> Result<ProtocolVerificationResumeResponse, Error> { self.client.request("protocol_verification_resume", params) }
    pub fn verifications(&self, params: &ProtocolVerificationsParams) -> Result<ProtocolVerificationsResponse, Error> { self.client.request("protocol_verifications", params) }
    pub fn verify(&self, params: &ProtocolVerifyParams) -> Result<ProtocolVerifyResponse, Error> { self.client.request("protocol_verify", params) }
}
pub struct ReviewsService<'a> { client: &'a Client }
impl Client { pub fn reviews(&self) -> ReviewsService<'_> { ReviewsService { client: self } } }
impl ReviewsService<'_> {
    pub fn action(&self, params: &ReviewActionParams) -> Result<ReviewActionResponse, Error> { self.client.request("review_action", params) }
    pub fn get(&self, params: &ReviewGetParams) -> Result<ReviewGetResponse, Error> { self.client.request("review_get", params) }
}
pub struct ScansService<'a> { client: &'a Client }
impl Client { pub fn scans(&self) -> ScansService<'_> { ScansService { client: self } } }
impl ScansService<'_> {
    pub fn start(&self, params: &ScanStartParams) -> Result<ScanStartResponse, Error> { self.client.request("scan_start", params) }
}
pub struct SecurityService<'a> { client: &'a Client }
impl Client { pub fn security(&self) -> SecurityService<'_> { SecurityService { client: self } } }
impl SecurityService<'_> {
    pub fn capabilities(&self, params: &SecurityCapabilitiesParams) -> Result<SecurityCapabilitiesResponse, Error> { self.client.request("security_capabilities", params) }
    pub fn execution_claim(&self, params: &SecurityExecutionClaimParams) -> Result<SecurityExecutionClaimResponse, Error> { self.client.request("security_execution_claim", params) }
    pub fn execution_report(&self, params: &SecurityExecutionReportParams) -> Result<SecurityExecutionReportResponse, Error> { self.client.request("security_execution_report", params) }
    pub fn fee_capabilities(&self, params: &SecurityFeeCapabilitiesParams) -> Result<SecurityFeeCapabilitiesResponse, Error> { self.client.request("security_fee_capabilities", params) }
    pub fn fee_quote(&self, params: &SecurityFeeQuoteParams) -> Result<SecurityFeeQuoteResponse, Error> { self.client.request("security_fee_quote", params) }
    pub fn fee_settle(&self, params: &SecurityFeeSettleParams) -> Result<SecurityFeeSettleResponse, Error> { self.client.request("security_fee_settle", params) }
}
pub struct TasksService<'a> { client: &'a Client }
impl Client { pub fn tasks(&self) -> TasksService<'_> { TasksService { client: self } } }
impl TasksService<'_> {
    pub fn activity(&self, params: &ChatTaskActivityParams) -> Result<ChatTaskActivityResponse, Error> { self.client.request("chat_task_activity", params) }
    pub fn answer(&self, params: &ChatTaskAnswerParams) -> Result<ChatTaskAnswerResponse, Error> { self.client.request("chat_task_answer", params) }
    pub fn artifact(&self, params: &ChatTaskArtifactParams) -> Result<ChatTaskArtifactResponse, Error> { self.client.request("chat_task_artifact", params) }
    pub fn cancel(&self, params: &ChatTaskCancelParams) -> Result<ChatTaskCancelResponse, Error> { self.client.request("chat_task_cancel", params) }
    pub fn events(&self, params: &ChatTaskEventsParams, receive: impl FnMut(crate::Event) -> Result<(), Error>) -> Result<(), Error> { self.client.events("chat_task_events", params, receive) }
    pub fn get(&self, params: &ChatTaskGetParams) -> Result<ChatTaskGetResponse, Error> { self.client.request("chat_task_get", params) }
    pub fn resume(&self, params: &ChatTaskResumeParams) -> Result<ChatTaskResumeResponse, Error> { self.client.request("chat_task_resume", params) }
    pub fn start(&self, params: &ChatTaskStartParams) -> Result<ChatTaskStartResponse, Error> { self.client.request("chat_task_start", params) }
}
pub struct TestingService<'a> { client: &'a Client }
impl Client { pub fn testing(&self) -> TestingService<'_> { TestingService { client: self } } }
impl TestingService<'_> {
    pub fn browser(&self, params: &TestingBrowserParams) -> Result<TestingBrowserResponse, Error> { self.client.request("testing_browser", params) }
    pub fn capabilities(&self, params: &TestingCapabilitiesParams) -> Result<TestingCapabilitiesResponse, Error> { self.client.request("testing_capabilities", params) }
    pub fn catalog(&self, params: &TestingCatalogParams) -> Result<TestingCatalogResponse, Error> { self.client.request("testing_catalog", params) }
    pub fn domains(&self, params: &TestingDomainsParams) -> Result<TestingDomainsResponse, Error> { self.client.request("testing_domains", params) }
    pub fn finding_update(&self, params: &TestingFindingUpdateParams) -> Result<TestingFindingUpdateResponse, Error> { self.client.request("testing_finding_update", params) }
    pub fn findings(&self, params: &TestingFindingsParams) -> Result<TestingFindingsResponse, Error> { self.client.request("testing_findings", params) }
    pub fn fix_export(&self, params: &TestingFixExportParams) -> Result<TestingFixExportResponse, Error> { self.client.request("testing_fix_export", params) }
    pub fn history(&self, params: &TestingHistoryParams) -> Result<TestingHistoryResponse, Error> { self.client.request("testing_history", params) }
    pub fn identities(&self, params: &TestingIdentitiesParams) -> Result<TestingIdentitiesResponse, Error> { self.client.request("testing_identities", params) }
    pub fn identity_add(&self, params: &TestingIdentityAddParams) -> Result<TestingIdentityAddResponse, Error> { self.client.request("testing_identity_add", params) }
    pub fn identity_revoke(&self, params: &TestingIdentityRevokeParams) -> Result<TestingIdentityRevokeResponse, Error> { self.client.request("testing_identity_revoke", params) }
    pub fn jobs(&self, params: &TestingJobsParams) -> Result<TestingJobsResponse, Error> { self.client.request("testing_jobs", params) }
    pub fn quote(&self, params: &TestingQuoteParams) -> Result<TestingQuoteResponse, Error> { self.client.request("testing_quote", params) }
    pub fn refresh(&self, params: &TestingRefreshParams) -> Result<TestingRefreshResponse, Error> { self.client.request("testing_refresh", params) }
    pub fn registry(&self, params: &TestingRegistryParams) -> Result<TestingRegistryResponse, Error> { self.client.request("testing_registry", params) }
    pub fn remediation(&self, params: &TestingRemediationParams) -> Result<TestingRemediationResponse, Error> { self.client.request("testing_remediation", params) }
    pub fn start(&self, params: &TestingStartParams) -> Result<TestingStartResponse, Error> { self.client.request("testing_start", params) }
    pub fn status(&self, params: &TestingStatusParams) -> Result<TestingStatusResponse, Error> { self.client.request("testing_status", params) }
    pub fn stop(&self, params: &TestingStopParams) -> Result<TestingStopResponse, Error> { self.client.request("testing_stop", params) }
    pub fn target_add(&self, params: &TestingTargetAddParams) -> Result<TestingTargetAddResponse, Error> { self.client.request("testing_target_add", params) }
    pub fn target_authorize(&self, params: &TestingTargetAuthorizeParams) -> Result<TestingTargetAuthorizeResponse, Error> { self.client.request("testing_target_authorize", params) }
    pub fn target_get(&self, params: &TestingTargetGetParams) -> Result<TestingTargetGetResponse, Error> { self.client.request("testing_target_get", params) }
    pub fn target_overview(&self, params: &TestingTargetOverviewParams) -> Result<TestingTargetOverviewResponse, Error> { self.client.request("testing_target_overview", params) }
    pub fn target_remove(&self, params: &TestingTargetRemoveParams) -> Result<TestingTargetRemoveResponse, Error> { self.client.request("testing_target_remove", params) }
    pub fn target_verify(&self, params: &TestingTargetVerifyParams) -> Result<TestingTargetVerifyResponse, Error> { self.client.request("testing_target_verify", params) }
    pub fn targets(&self, params: &TestingTargetsParams) -> Result<TestingTargetsResponse, Error> { self.client.request("testing_targets", params) }
    pub fn template_remove(&self, params: &TestingTemplateRemoveParams) -> Result<TestingTemplateRemoveResponse, Error> { self.client.request("testing_template_remove", params) }
    pub fn templates(&self, params: &TestingTemplatesParams) -> Result<TestingTemplatesResponse, Error> { self.client.request("testing_templates", params) }
    pub fn templates_import(&self, params: &TestingTemplatesImportParams) -> Result<TestingTemplatesImportResponse, Error> { self.client.request("testing_templates_import", params) }
    pub fn test_get(&self, params: &TestingTestGetParams) -> Result<TestingTestGetResponse, Error> { self.client.request("testing_test_get", params) }
    pub fn tests(&self, params: &TestingTestsParams) -> Result<TestingTestsResponse, Error> { self.client.request("testing_tests", params) }
}
pub struct ToolsService<'a> { client: &'a Client }
impl Client { pub fn tools(&self) -> ToolsService<'_> { ToolsService { client: self } } }
impl ToolsService<'_> {
    pub fn call(&self, params: &ToolsCallParams) -> Result<ToolsCallResponse, Error> { self.client.request("tools_call", params) }
    pub fn list(&self, params: &ToolsListParams) -> Result<ToolsListResponse, Error> { self.client.request("tools_list", params) }
}
pub struct WebService<'a> { client: &'a Client }
impl Client { pub fn web(&self) -> WebService<'_> { WebService { client: self } } }
impl WebService<'_> {
    pub fn session(&self, params: &WebSessionParams) -> Result<WebSessionResponse, Error> { self.client.request("web_session", params) }
}
pub struct WorkspaceService<'a> { client: &'a Client }
impl Client { pub fn workspace(&self) -> WorkspaceService<'_> { WorkspaceService { client: self } } }
impl WorkspaceService<'_> {
    pub fn billing_agent_profile(&self, params: &WorkspaceBillingAgentProfileParams) -> Result<WorkspaceBillingAgentProfileResponse, Error> { self.client.request("workspace_billing_agent_profile", params) }
    pub fn billing_authorization_action(&self, params: &WorkspaceBillingAuthorizationActionParams) -> Result<WorkspaceBillingAuthorizationActionResponse, Error> { self.client.request("workspace_billing_authorization_action", params) }
    pub fn billing_authorize(&self, params: &WorkspaceBillingAuthorizeParams) -> Result<WorkspaceBillingAuthorizeResponse, Error> { self.client.request("workspace_billing_authorize", params) }
    pub fn billing_get(&self, params: &WorkspaceBillingGetParams) -> Result<WorkspaceBillingGetResponse, Error> { self.client.request("workspace_billing_get", params) }
    pub fn billing_hub(&self, params: &WorkspaceBillingHubParams) -> Result<WorkspaceBillingHubResponse, Error> { self.client.request("workspace_billing_hub", params) }
    pub fn billing_invoice_pay(&self, params: &WorkspaceBillingInvoicePayParams) -> Result<WorkspaceBillingInvoicePayResponse, Error> { self.client.request("workspace_billing_invoice_pay", params) }
    pub fn billing_limits(&self, params: &WorkspaceBillingLimitsParams) -> Result<WorkspaceBillingLimitsResponse, Error> { self.client.request("workspace_billing_limits", params) }
    pub fn billing_renewal_pay(&self, params: &WorkspaceBillingRenewalPayParams) -> Result<WorkspaceBillingRenewalPayResponse, Error> { self.client.request("workspace_billing_renewal_pay", params) }
    pub fn billing_revoke_confirm(&self, params: &WorkspaceBillingRevokeConfirmParams) -> Result<WorkspaceBillingRevokeConfirmResponse, Error> { self.client.request("workspace_billing_revoke_confirm", params) }
    pub fn billing_revoke_prepare(&self, params: &WorkspaceBillingRevokePrepareParams) -> Result<WorkspaceBillingRevokePrepareResponse, Error> { self.client.request("workspace_billing_revoke_prepare", params) }
    pub fn billing_wallet_confirm(&self, params: &WorkspaceBillingWalletConfirmParams) -> Result<WorkspaceBillingWalletConfirmResponse, Error> { self.client.request("workspace_billing_wallet_confirm", params) }
    pub fn billing_wallet_prepare(&self, params: &WorkspaceBillingWalletPrepareParams) -> Result<WorkspaceBillingWalletPrepareResponse, Error> { self.client.request("workspace_billing_wallet_prepare", params) }
    pub fn billing_wallet_submit(&self, params: &WorkspaceBillingWalletSubmitParams) -> Result<WorkspaceBillingWalletSubmitResponse, Error> { self.client.request("workspace_billing_wallet_submit", params) }
    pub fn billing_x402(&self, params: &WorkspaceBillingX402Params) -> Result<WorkspaceBillingX402Response, Error> { self.client.request("workspace_billing_x402", params) }
    pub fn bridge_close(&self, params: &WorkspaceBridgeCloseParams) -> Result<WorkspaceBridgeCloseResponse, Error> { self.client.request("workspace_bridge_close", params) }
    pub fn bridge_continue(&self, params: &WorkspaceBridgeContinueParams) -> Result<WorkspaceBridgeContinueResponse, Error> { self.client.request("workspace_bridge_continue", params) }
    pub fn bridge_get(&self, params: &WorkspaceBridgeGetParams) -> Result<WorkspaceBridgeGetResponse, Error> { self.client.request("workspace_bridge_get", params) }
    pub fn bridge_prepare(&self, params: &WorkspaceBridgePrepareParams) -> Result<WorkspaceBridgePrepareResponse, Error> { self.client.request("workspace_bridge_prepare", params) }
    pub fn bridge_quote(&self, params: &WorkspaceBridgeQuoteParams) -> Result<WorkspaceBridgeQuoteResponse, Error> { self.client.request("workspace_bridge_quote", params) }
    pub fn case_action(&self, params: &WorkspaceCaseActionParams) -> Result<WorkspaceCaseActionResponse, Error> { self.client.request("workspace_case_action", params) }
    pub fn case_events(&self, params: &WorkspaceCaseEventsParams) -> Result<WorkspaceCaseEventsResponse, Error> { self.client.request("workspace_case_events", params) }
    pub fn cases_create(&self, params: &WorkspaceCasesCreateParams) -> Result<WorkspaceCasesCreateResponse, Error> { self.client.request("workspace_cases_create", params) }
    pub fn cases_get(&self, params: &WorkspaceCasesGetParams) -> Result<WorkspaceCasesGetResponse, Error> { self.client.request("workspace_cases_get", params) }
    pub fn cases_list(&self, params: &WorkspaceCasesListParams) -> Result<WorkspaceCasesListResponse, Error> { self.client.request("workspace_cases_list", params) }
    pub fn cases_update(&self, params: &WorkspaceCasesUpdateParams) -> Result<WorkspaceCasesUpdateResponse, Error> { self.client.request("workspace_cases_update", params) }
    pub fn checkout_create(&self, params: &WorkspaceCheckoutCreateParams) -> Result<WorkspaceCheckoutCreateResponse, Error> { self.client.request("workspace_checkout_create", params) }
    pub fn checkout_get(&self, params: &WorkspaceCheckoutGetParams) -> Result<WorkspaceCheckoutGetResponse, Error> { self.client.request("workspace_checkout_get", params) }
    pub fn checkout_prepare(&self, params: &WorkspaceCheckoutPrepareParams) -> Result<WorkspaceCheckoutPrepareResponse, Error> { self.client.request("workspace_checkout_prepare", params) }
    pub fn checkout_refresh(&self, params: &WorkspaceCheckoutRefreshParams) -> Result<WorkspaceCheckoutRefreshResponse, Error> { self.client.request("workspace_checkout_refresh", params) }
    pub fn checkout_submit(&self, params: &WorkspaceCheckoutSubmitParams) -> Result<WorkspaceCheckoutSubmitResponse, Error> { self.client.request("workspace_checkout_submit", params) }
    pub fn conversation_archive(&self, params: &WorkspaceConversationArchiveParams) -> Result<WorkspaceConversationArchiveResponse, Error> { self.client.request("workspace_conversation_archive", params) }
    pub fn conversation_get(&self, params: &WorkspaceConversationGetParams) -> Result<WorkspaceConversationGetResponse, Error> { self.client.request("workspace_conversation_get", params) }
    pub fn conversation_rename(&self, params: &WorkspaceConversationRenameParams) -> Result<WorkspaceConversationRenameResponse, Error> { self.client.request("workspace_conversation_rename", params) }
    pub fn conversation_share(&self, params: &WorkspaceConversationShareParams) -> Result<WorkspaceConversationShareResponse, Error> { self.client.request("workspace_conversation_share", params) }
    pub fn conversations_list(&self, params: &WorkspaceConversationsListParams) -> Result<WorkspaceConversationsListResponse, Error> { self.client.request("workspace_conversations_list", params) }
    pub fn file_get(&self, params: &WorkspaceFileGetParams) -> Result<WorkspaceFileGetResponse, Error> { self.client.request("workspace_file_get", params) }
    pub fn file_version(&self, params: &WorkspaceFileVersionParams) -> Result<WorkspaceFileVersionResponse, Error> { self.client.request("workspace_file_version", params) }
    pub fn files_list(&self, params: &WorkspaceFilesListParams) -> Result<WorkspaceFilesListResponse, Error> { self.client.request("workspace_files_list", params) }
    pub fn instance_command(&self, params: &WorkspaceInstanceCommandParams) -> Result<WorkspaceInstanceCommandResponse, Error> { self.client.request("workspace_instance_command", params) }
    pub fn instance_command_get(&self, params: &WorkspaceInstanceCommandGetParams) -> Result<WorkspaceInstanceCommandGetResponse, Error> { self.client.request("workspace_instance_command_get", params) }
    pub fn instance_details(&self, params: &WorkspaceInstanceDetailsParams) -> Result<WorkspaceInstanceDetailsResponse, Error> { self.client.request("workspace_instance_details", params) }
    pub fn instance_events(&self, params: &WorkspaceInstanceEventsParams) -> Result<WorkspaceInstanceEventsResponse, Error> { self.client.request("workspace_instance_events", params) }
    pub fn instance_extend(&self, params: &WorkspaceInstanceExtendParams) -> Result<WorkspaceInstanceExtendResponse, Error> { self.client.request("workspace_instance_extend", params) }
    pub fn instance_extension(&self, params: &WorkspaceInstanceExtensionParams) -> Result<WorkspaceInstanceExtensionResponse, Error> { self.client.request("workspace_instance_extension", params) }
    pub fn instance_logs(&self, params: &WorkspaceInstanceLogsParams) -> Result<WorkspaceInstanceLogsResponse, Error> { self.client.request("workspace_instance_logs", params) }
    pub fn instance_offers(&self, params: &WorkspaceInstanceOffersParams) -> Result<WorkspaceInstanceOffersResponse, Error> { self.client.request("workspace_instance_offers", params) }
    pub fn instance_quote(&self, params: &WorkspaceInstanceQuoteParams) -> Result<WorkspaceInstanceQuoteResponse, Error> { self.client.request("workspace_instance_quote", params) }
    pub fn instance_readiness(&self, params: &WorkspaceInstanceReadinessParams) -> Result<WorkspaceInstanceReadinessResponse, Error> { self.client.request("workspace_instance_readiness", params) }
    pub fn instance_refresh(&self, params: &WorkspaceInstanceRefreshParams) -> Result<WorkspaceInstanceRefreshResponse, Error> { self.client.request("workspace_instance_refresh", params) }
    pub fn instance_start(&self, params: &WorkspaceInstanceStartParams) -> Result<WorkspaceInstanceStartResponse, Error> { self.client.request("workspace_instance_start", params) }
    pub fn instance_status(&self, params: &WorkspaceInstanceStatusParams) -> Result<WorkspaceInstanceStatusResponse, Error> { self.client.request("workspace_instance_status", params) }
    pub fn instance_stop(&self, params: &WorkspaceInstanceStopParams) -> Result<WorkspaceInstanceStopResponse, Error> { self.client.request("workspace_instance_stop", params) }
    pub fn instance_terminal(&self, params: &WorkspaceInstanceTerminalParams) -> Result<WorkspaceInstanceTerminalResponse, Error> { self.client.request("workspace_instance_terminal", params) }
    pub fn instance_terminal_close(&self, params: &WorkspaceInstanceTerminalCloseParams) -> Result<WorkspaceInstanceTerminalCloseResponse, Error> { self.client.request("workspace_instance_terminal_close", params) }
    pub fn instances_list(&self, params: &WorkspaceInstancesListParams) -> Result<WorkspaceInstancesListResponse, Error> { self.client.request("workspace_instances_list", params) }
    pub fn integration_secret_rotate(&self, params: &WorkspaceIntegrationSecretRotateParams) -> Result<WorkspaceIntegrationSecretRotateResponse, Error> { self.client.request("workspace_integration_secret_rotate", params) }
    pub fn integration_test(&self, params: &WorkspaceIntegrationTestParams) -> Result<WorkspaceIntegrationTestResponse, Error> { self.client.request("workspace_integration_test", params) }
    pub fn integrations_create(&self, params: &WorkspaceIntegrationsCreateParams) -> Result<WorkspaceIntegrationsCreateResponse, Error> { self.client.request("workspace_integrations_create", params) }
    pub fn integrations_delete(&self, params: &WorkspaceIntegrationsDeleteParams) -> Result<WorkspaceIntegrationsDeleteResponse, Error> { self.client.request("workspace_integrations_delete", params) }
    pub fn integrations_get(&self, params: &WorkspaceIntegrationsGetParams) -> Result<WorkspaceIntegrationsGetResponse, Error> { self.client.request("workspace_integrations_get", params) }
    pub fn integrations_list(&self, params: &WorkspaceIntegrationsListParams) -> Result<WorkspaceIntegrationsListResponse, Error> { self.client.request("workspace_integrations_list", params) }
    pub fn integrations_update(&self, params: &WorkspaceIntegrationsUpdateParams) -> Result<WorkspaceIntegrationsUpdateResponse, Error> { self.client.request("workspace_integrations_update", params) }
    pub fn keys_create(&self, params: &WorkspaceKeysCreateParams) -> Result<WorkspaceKeysCreateResponse, Error> { self.client.request("workspace_keys_create", params) }
    pub fn keys_delete(&self, params: &WorkspaceKeysDeleteParams) -> Result<WorkspaceKeysDeleteResponse, Error> { self.client.request("workspace_keys_delete", params) }
    pub fn keys_get(&self, params: &WorkspaceKeysGetParams) -> Result<WorkspaceKeysGetResponse, Error> { self.client.request("workspace_keys_get", params) }
    pub fn keys_list(&self, params: &WorkspaceKeysListParams) -> Result<WorkspaceKeysListResponse, Error> { self.client.request("workspace_keys_list", params) }
    pub fn keys_update(&self, params: &WorkspaceKeysUpdateParams) -> Result<WorkspaceKeysUpdateResponse, Error> { self.client.request("workspace_keys_update", params) }
    pub fn members_create(&self, params: &WorkspaceMembersCreateParams) -> Result<WorkspaceMembersCreateResponse, Error> { self.client.request("workspace_members_create", params) }
    pub fn members_delete(&self, params: &WorkspaceMembersDeleteParams) -> Result<WorkspaceMembersDeleteResponse, Error> { self.client.request("workspace_members_delete", params) }
    pub fn members_get(&self, params: &WorkspaceMembersGetParams) -> Result<WorkspaceMembersGetResponse, Error> { self.client.request("workspace_members_get", params) }
    pub fn members_list(&self, params: &WorkspaceMembersListParams) -> Result<WorkspaceMembersListResponse, Error> { self.client.request("workspace_members_list", params) }
    pub fn members_update(&self, params: &WorkspaceMembersUpdateParams) -> Result<WorkspaceMembersUpdateResponse, Error> { self.client.request("workspace_members_update", params) }
    pub fn wallet_create(&self, params: &WorkspaceWalletCreateParams) -> Result<WorkspaceWalletCreateResponse, Error> { self.client.request("workspace_wallet_create", params) }
    pub fn wallet_request(&self, params: &WorkspaceWalletRequestParams) -> Result<WorkspaceWalletRequestResponse, Error> { self.client.request("workspace_wallet_request", params) }
    pub fn wallet_request_cancel(&self, params: &WorkspaceWalletRequestCancelParams) -> Result<WorkspaceWalletRequestCancelResponse, Error> { self.client.request("workspace_wallet_request_cancel", params) }
    pub fn wallet_request_prepare(&self, params: &WorkspaceWalletRequestPrepareParams) -> Result<WorkspaceWalletRequestPrepareResponse, Error> { self.client.request("workspace_wallet_request_prepare", params) }
    pub fn wallet_request_refresh(&self, params: &WorkspaceWalletRequestRefreshParams) -> Result<WorkspaceWalletRequestRefreshResponse, Error> { self.client.request("workspace_wallet_request_refresh", params) }
    pub fn wallets_list(&self, params: &WorkspaceWalletsListParams) -> Result<WorkspaceWalletsListResponse, Error> { self.client.request("workspace_wallets_list", params) }
}
pub struct XrayService<'a> { client: &'a Client }
impl Client { pub fn xray(&self) -> XrayService<'_> { XrayService { client: self } } }
impl XrayService<'_> {
    pub fn assess(&self, params: &XrayAssessParams) -> Result<XrayAssessResponse, Error> { self.client.request("xray_assess", params) }
    pub fn check(&self, params: &XrayCheckParams) -> Result<XrayCheckResponse, Error> { self.client.request("xray_check", params) }
    pub fn checks(&self, params: &XrayChecksParams) -> Result<XrayChecksResponse, Error> { self.client.request("xray_checks", params) }
    pub fn collection(&self, params: &XrayCollectionParams) -> Result<XrayCollectionResponse, Error> { self.client.request("xray_collection", params) }
    pub fn history(&self, params: &XrayHistoryParams) -> Result<XrayHistoryResponse, Error> { self.client.request("xray_history", params) }
    pub fn knowledge(&self, params: &XrayKnowledgeParams) -> Result<XrayKnowledgeResponse, Error> { self.client.request("xray_knowledge", params) }
    pub fn live_collection(&self, params: &XrayLiveCollectionParams) -> Result<XrayLiveCollectionResponse, Error> { self.client.request("xray_live_collection", params) }
    pub fn pause(&self, params: &XrayPauseParams) -> Result<XrayPauseResponse, Error> { self.client.request("xray_pause", params) }
    pub fn progress(&self, params: &XrayProgressParams) -> Result<XrayProgressResponse, Error> { self.client.request("xray_progress", params) }
    pub fn publish(&self, params: &XrayPublishParams) -> Result<XrayPublishResponse, Error> { self.client.request("xray_publish", params) }
    pub fn report(&self, params: &XrayReportParams) -> Result<XrayReportResponse, Error> { self.client.request("xray_report", params) }
    pub fn resources(&self, params: &XrayResourcesParams) -> Result<XrayResourcesResponse, Error> { self.client.request("xray_resources", params) }
    pub fn resume(&self, params: &XrayResumeParams) -> Result<XrayResumeResponse, Error> { self.client.request("xray_resume", params) }
    pub fn scan(&self, params: &XrayScanParams) -> Result<XrayScanResponse, Error> { self.client.request("xray_scan", params) }
}
