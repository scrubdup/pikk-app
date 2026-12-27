# PIKK consolidated release gate

Owner direction: finish software first, deploy individually passing changes only. No new paid services; dedicated INFINITY hardware and live public AI are last. Preserve the approved PIKK logo/player and seven-tab navigation.

## One command

From the repository root with Node/npm and dependencies installed:
```sh
npm run release:check
```
For a clean checkout use `npm run release:check -- --install` (requires npm registry access). It checks frontend regression, builds the production frontend, runs Worker tests against local D1, and prints a non-certifying release report. It runs all tests even if one fails, exits nonzero on failure, never deploys or migrates. It does not send messages, create user accounts against production, upload media, enable agents, change billing or launch beta.

Optional read-only deployment preflight (PowerShell, after setting explicit origins):
```powershell
$env:PIKK_API_URL = 'https://pikk-api.pikk-0fa.workers.dev'
$env:PIKK_APP_ORIGIN = 'https://scrubdup.github.io'
npm run release:check -- --live
```
Checks actual API identity, readiness codes, guest access denials and allowed/unapproved CORS. No secrets or cookies; GET rate limit bookkeeping may occur. Configured is not connected; a passing preflight never substitutes for authenticated staging tests.

## Six release tracks / acceptance gates
| Area | Existing foundation / route | Remaining acceptance |
|---|---|---|
| Account and permissions | `#/profile`, `#/mastermind`, `/auth/me`, `/admin/agents` | real independent owner and ordinary member, verify logout/recovery/revocation, account-verification delivery and denied role escalation; agent credentials/kill-switch in isolated tests only; remove retired bootstrap credential |
| Profile, messages, social | `#/profile`, `#/messages`, `#/posts`, `#/user?handle=...` | two-account DM, block/report, follow and post persistence across devices; no guest/private access |
| Design and mobile | Homepage plus seven tabs, account and creator routes | actual 360/390/430/768/1440 screenshots, keyboard and touch, no unintended clipping, test scroll, preserve approved assets and player |
| Creator Studio and media | `#/camera-studio`, `#/posts?type=video`, `#/music?view=upload`, `#/vault` | local creation is not upload; verify disposable authorized media upload/playback/delete, signed URL expiry, storage isolation and backup restore; rights intake and role enforcement |
| Live and Broadcast | `#/live`, `#/restream` (demo) | isolated relay and actual provider consent/streaming, real remote viewer and stream health, reconnect/end, moderation; no fake live status |
| Final beta | `#/sign-in`, invite-only signup foundation | approved 18+ enrollment, independent verified email delivery, recovery, real devices, tester feedback, storage and moderation verification; no invitation enforcement by default |

For each change use independent PR from current main, verify exact head and CI, review screenshots on impacted routes, merge only safe approved change, confirm Pages artifact and deployed Worker version (when affected). Record pass/fail/blocked for each feature; do not equate automated checks with launch approval. Keep live public AI and provider changes out of release until independently authorized and tested.
