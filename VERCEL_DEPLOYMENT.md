# Deploy Toko API on Vercel

## Vercel project settings

- Root Directory: repository root (`.`)
- Framework Preset: Express (or leave Auto-detect)
- Install Command: `npm install --no-audit --no-fund`
- Build Command: `npm run build:vercel`
- Output Directory: leave empty / unset (this is an Express API, not a static site)
- Node.js: 20 or newer

The build creates `dist/bundle.js` and copies the runtime bundle to `api/dist/bundle.cjs`. The Express application is exported from the root `server.js`; Vercel manages the HTTP listener. Do not configure `public` or `dist` as the Output Directory.

## Health check

After deployment, open `/api/v3/health`. A healthy response has `ok: true` and `toko: true`. If `toko` is false, inspect Vercel Function Logs for a bundle-loading error.

## Runtime constraints

Vercel Functions are request-scoped serverless instances. In-memory caches are best-effort and are not shared across instances. Long-running or browser-dependent scrapers can exceed function duration or require a browser runtime that Vercel does not provide by default. Cloudflare browser bypass and local Chrome auto-install are therefore disabled automatically on Vercel; plain HTTP providers continue to run, while sites requiring a real browser may report unavailable. Do not set `CF_BYPASS_ENABLED=true` on Vercel unless a compatible browser runtime has separately been provisioned and verified.

## Local run

```bash
npm install
npm run build:vercel
npm start
```

The local API listens on port 8099 by default.
