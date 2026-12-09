# PIKK production status — 2026-12-08

## Live now

| Surface | URL / note |
|---------|------------|
| Frontend | https://scrubdup.github.io/pikk-app/ |
| Worker (current) | https://pikk-engine.pikk-0fa.workers.dev/health |
| `main` tip | includes last-5-days merges + visual evolution |

## Already on `main` (conflicted PRs superseded)

| PR | Feature | Status on main |
|----|---------|----------------|
| #400 | UTF-8 JSON byte limits | `readBoundedText` + http-body-security tests |
| #399 | Vault health in Master Mind | `ops.js` vaultPanel / mapVaultHealth |
| #323 | Music draft deletion | full DELETE path in music-upload.js |
| #324 | Public profiles by handle | accountApi.publicProfile + profile.js |

Close those PRs; do not merge the old branches.

## Still draft (do not merge)

#406 interest preferences, #404 phase1 messaging, #403 explicit worker config, and older drafts.

## Backend production deploy (owner action)

Workers Builds may deploy from `main`. If the live Worker is still the older `pikk-engine` build:

```bash
cd backend
npm ci && npm test
npm run migrate:remote
npm run deploy   # → pikk-api per wrangler.jsonc
```

Set repo variable `PIKK_API_BASE` to the production Worker origin for Pages builds.
