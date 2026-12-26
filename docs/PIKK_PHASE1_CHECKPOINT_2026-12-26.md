# Phase 1 — production readiness checkpoint (2026-12-26)

Scope: authentication, owner controls, Vault and email. Preserve approved visual design; no production mutation, paid activation, or real account creation. Source base: `6284908bff1e7b33fb154c93990f5ce9eca8ccdb`.

## Observed
- The deployed public `/health` returned `ok: true`, service pikk-api, database/auth/email-verification capability present.
- Primary media and backup storage bindings configured; binding presence is not an upload, backup or restore test.
- Email delivery missing its credential and verified sender; Vault signing credential absent. Membership billing disabled, payment webhook absent. No credential values collected.
- Visiting the deployed Master Mind page as a guest showed "Not signed in"; no owner panel rendered. Direct unauthenticated browser requests to /auth/me, /admin/ops/summary, /vault/health and /admin/audit all returned the JSON error code unauthenticated (Sign in required). A normal authenticated non-owner and owner test, response-header checks and CORS still need verification.
- The Dec 21 GitHub Pages deployment passed 724 frontend tests and its CDN verification step (run 50892989473).
- Repository's agent execution flag is disabled; live patrol/job settings and emergency controls require owner-authorized readback.

## New read-only public preflight
Run with Node 20+ from the repository root:

```sh
PIKK_API_URL=https://your-worker-origin.example PIKK_APP_ORIGIN=https://your-app-origin.example node scripts/phase1-readiness.mjs
node --test tests/phase1-readiness.test.mjs
```

Use the actual published Worker and Pages origins. The script does not send credentials or cookies, follow redirects, issue POSTs, or print raw server bodies. It checks public health, guest denial on four protected API routes and CORS preflight behavior. Expected operational rate-limit bookkeeping may occur on GET. Output 0 means the public preflight passed, 1 means failed/unverified, 2 means required configuration blocked, 64 means invalid input. Payment settings are reported but deferred. It never certifies launch readiness. Nine mocked tests passed locally; no real production call from the CLI was claimed.

## Required next action and acceptance
1. In the actual Cloudflare Worker dashboard, provision Resend with a verified owner-controlled sender domain and set its API key and EMAIL_FROM as protected dashboard configuration (never commit keys). Confirm email verification and password recovery with two designated test accounts.
2. Provision a new high-entropy Vault signing secret in Worker secrets (never paste into GitHub or chat); if there are any existing keys or signed URLs, assess rotation impact first. Verify signed URL expiry and owner access, upload/playback/delete with disposable test media, backup success and restore into an isolated test target. Do not manipulate real user media.
3. Verify applied D1 schema and owner-only Master Mind live data, patrol freshness, agent disable controls and audit logs. No pending migration or job activation without review and owner authorization.
4. Confirm cross-device account sessions, logout/revocation, owner vs non-owner permissions and account recovery. Record evidence without credentials or personal data.
5. Keep billing, external copyright claims, and unsupervised agent execution out of this phase. No public beta gate until the above acceptance checks pass.
