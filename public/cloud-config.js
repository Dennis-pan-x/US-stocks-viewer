'use strict';
/**
 * WorkBuddy Cloud Service — public configuration for this application.
 * Copied verbatim from `workbuddy_cloud_service` -> activate -> publicConfig.
 * These are end-user-facing public values only (no secrets); the data plane
 * additionally enforces an exact Origin match against the app's release domain.
 * Do not replace `endpoint` with a guessed domain or a same-origin fallback.
 */
window.WB_CLOUD_PUBLIC_CONFIG = Object.freeze({
  resourceId: 'wbcs_mNgW7zFWxVSCis5qdqMks4',
  endpoint: 'https://wbapp-v2dzfe6nde0dfy0ch2pjds.app.workbuddy.host',
  oauthRelayBaseUrl: 'https://www.workbuddy.cn/v2/as/genie-baas/oauth',
  publishableKey: 'wbpk_v2dzfe6NdE0Dfy0cH2PjDs_KmhO81v8lGJtJ93znHKMLzzCazDPMQTI',
});
