# PIKK AI — INFINITY public assistant integration

The public-facing PIKK AI remains distinct from the private MASTER AI X INFINITY desktop and Master Mind owner dashboard. The owner requested INFINITY as the intelligence engine for PIKK AI.

## Prepared code, not connected
The `/pikk-ai/chat` endpoint retains verified accounts, access flags, per-user and platform rate limits, bounded prompts and history. It calls a separate Worker service binding `INFINITY_PUBLIC_AI` for generation. No direct Cloudflare model fallback, no direct browser-to-Windows requests, no owner memory or API secrets are sent. An unbound or unavailable service fails closed with a truthful message. PIKK web mode still uses its explicit source search and supplies public excerpts, never grants unrestricted tools; image mode uses the same dedicated service contract.

Contract: POST /v1/pikk/assist to the bound service, JSON version 1, scope pikk-public, mode, bounded role/content messages, max_tokens, allow_tools false, allow_owner_memory false. Service returns JSON version 1/scope pikk-public and response (text) or image (bounded base64 JPEG). The flags are not a sandbox: the recipient must enforce isolation independently. Never implement the recipient as a proxy to private owner chat or NEXUS/admin/publisher endpoints.

## Activation acceptance
1. Build a dedicated public INFINITY inference process with separate public configuration, storage, quotas and no private ATLAS, SHIELD, NEXUS, user files, desktop controls, or posting permissions. Keep Windows private and use an authenticated outbound-only bridge or hosted isolated model; no exposed Ollama port.
2. Deploy the dedicated transport Worker with no public ingress, enforce fixed request contract, redact logging, enforce quotas/timeouts and retain no prompts by default. To connect, configure PIKK's Worker binding to the dedicated service (Cloudflare's HTTP service-binding docs: https://developers.cloudflare.com/workers/runtime-apis/bindings/service-bindings/http/).
3. Confirm the bridge is real with test responses, privacy isolation, rate limits, service-offline, ordinary user versus owner, and malicious prompt tests. User must explicitly choose infrastructure and consent to public traffic; do not connect the desktop owner service.
4. Activate PIKK_AI_ENABLED only after acceptance; web/image feature flags separately after their own tests. No paid infrastructure or production settings changed by this code.
