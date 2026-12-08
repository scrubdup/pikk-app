import { defineConfig } from 'vite';

// GitHub Pages project site: https://scrubdup.github.io/pikk-app/
// Override with VITE_BASE=/ for root hosts (e.g. workers.dev).
const base = process.env.VITE_BASE || (process.env.NODE_ENV === 'production' ? '/pikk-app/' : '/');

export default defineConfig({
  base,
  root: '.',
  publicDir: 'public',
  server: {
    host: true,
    port: 5173,
  },
  build: {
    // Keep Vite 5's prior browser target instead of narrowing compatibility in the security upgrade.
    target: ['es2020', 'edge88', 'firefox78', 'chrome87', 'safari14'],
    outDir: 'dist',
    emptyOutDir: true,
  },
});
