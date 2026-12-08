# Deploy trigger — 2026-12-08

Last 5 days of merged PIKK work is on `main`.

## Frontend
GitHub Pages deploys automatically from `main` via `.github/workflows/pages.yml`.
Live: https://scrubdup.github.io/pikk-app/

## Backend (manual / Workers Builds)
```bash
cd backend
npm ci && npm test
npm run migrate:remote   # review migrations first
npm run deploy           # wrangler deploy → pikk-api
```

Worker config: `backend/wrangler.jsonc` (name: `pikk-api`).
Live health (older worker): https://pikk-engine.pikk-0fa.workers.dev/health
