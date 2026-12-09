# PIKK production status — 2026-12-09

## Live
- Frontend: https://scrubdup.github.io/pikk-app/
- Worker health: https://pikk-engine.pikk-0fa.workers.dev/health

## Deploy trigger
This commit is intentional: push to `main` to fire GitHub Pages + any Cloudflare Workers Builds hook on production branch.

## Backend (if Workers Builds did not ship pikk-api)
```bash
cd backend && npm ci && npm test && npm run migrate:remote && npm run deploy
```

## Superseded open PRs (safe to close)
#400 #399 #323 #324 — features already on main.
