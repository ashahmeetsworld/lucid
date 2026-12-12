# Lucid platform · go-live steps (his PC) · v0.1

Run from the repo folder on the PC that already deploys the Control Room (node + wrangler, signed in to the "ashahpeters" Cloudflare account). All free plan.

1. `cd platform/service && npm ci`
2. `npx wrangler d1 create lucid-platform` and paste the id into `wrangler.toml` (`database_id`).
3. `npx wrangler kv namespace create FILES` and paste the id into `wrangler.toml` (`[[kv_namespaces]] id`).
4. `npx wrangler d1 migrations apply lucid-platform --remote`
5. `npx wrangler deploy`  → https://lucid-platform.ashahpeters.workers.dev
6. Check: `curl https://lucid-platform.ashahpeters.workers.dev/health` and `curl -X POST https://lucid-platform.ashahpeters.workers.dev/v1/publish/pull` (takes in the catalogue from the forge shelf).
7. Launcher installer: `cd ../launcher && npm ci && npx electron-builder --win nsis --x64` → `dist/Lucid-0.1.0-win-x64.exe`. Copy it to `G:\My Drive\Lucid platform\` so any of his computers can install it.

The installer is not code-signed yet, so Windows SmartScreen shows "Windows protected your PC" the first time: More info → Run anyway.

## Browser edition (first, his ask 12 Dec)
The browser edition is served by the same Worker at https://lucid-platform.ashahpeters.workers.dev/ (files in `service/public/`, rebuilt with `bash platform/web/build.sh` after any screen change). Steps 1 to 6 above put it live; step 7 (the desktop installer) is for later.
