# Lucid ID · v0.2 (Catalyst)

One account for every Lucid and Zeitgeist app: Catalyst, the Zeitgeist Hub, a future Lucid hub.
The account lives in Catalyst's own database (Cloudflare D1). Google and Discord are only doors into it.

Base URL: `https://lucid-platform.ashahpeters.workers.dev` (Catalyst serves both the screens and the API).

## How another app signs a player in

1. **Register the app** (once, on the PC with wrangler):
   ```
   npx wrangler d1 execute lucid-platform --remote --command "INSERT INTO apps (id,name,return_urls,secret_hash,created_at) VALUES ('zeitgeist-hub','Zeitgeist Hub','[\"https://<hub>/auth/lucid\"]','<sha256 hex of the app secret>',0)"
   ```
   Keep the app secret only in the app's own Worker secrets (`wrangler secret put LUCID_APP_SECRET`). Return URLs must match exactly.
2. **Send the player to Catalyst**: `https://lucid-platform.ashahpeters.workers.dev/?app=zeitgeist-hub&return=<exact return URL, URL-encoded>`
   Catalyst signs them in (email + password, Google or Discord), shows "Continue to Zeitgeist Hub?" and sends them to `<return URL>?code=<one-time code>`.
3. **Swap the code on the app's server** (within 2 minutes, works once):
   ```
   POST /v1/id/token
   x-app-secret: <app secret>
   {"app":"zeitgeist-hub","code":"<code>"}
   -> 200 {"user":{"id","email","handle","display_name","avatar","created_at"},"roles":["owner", ...]}
   ```
   The app then keeps its own session cookie. `user.id` (24 hex) is the stable Lucid ID: key everything on it, never on email.
4. **Re-check a player later** (roles changed, still exists): `GET /v1/id/apps/zeitgeist-hub/users/<user id>` with `x-app-secret`. Same shape.

Errors are `{"error": code, "message": plain words}`: `bad_app` 401, `bad_code` 400, `no_player` 404.

A service binding from the Hub Worker to `lucid-platform` works with the same paths (free, same account); the `x-app-secret` header is still required.

## Roles (per app, held by the ID)

Table `app_roles(user_id, app, role)`. Roles are free text per app; the Hub uses `owner`, `admin`, `member`.
- `owner` can grant and remove anyone, including `owner` and `admin`. An app always keeps at least one owner.
- `admin` can grant and remove other roles.
- Every grant and removal goes into `role_log`.
- Screens: Catalyst > Account > Access · <app>. API (signed in with a Catalyst session): `GET|POST|DELETE /v1/id/apps/<app>/roles` with `{"handle","role"}`.
- The first owner is set by user id on the PC, never by whoever signs up first.

## Sign-in doors

`GET /v1/config` -> `{"doors":{"google":bool,"discord":bool}, "discord_invite": ""}`. A door switches on when its two secrets are set:
`GOOGLE_CLIENT_ID` + `GOOGLE_CLIENT_SECRET`, `DISCORD_CLIENT_ID` + `DISCORD_CLIENT_SECRET`.
Redirect URIs to register with each provider: `https://lucid-platform.ashahpeters.workers.dev/v1/auth/oauth/google/callback` and `.../discord/callback`.
A Google or Discord account with the same verified email opens the existing Lucid ID instead of making a second one.

## Medals

- Definitions: platform + cross-game in `service/src/id.js`; each game lists its own in its catalogue entry: `"achievements": [{"id":"first-steps","title":"First steps","description":"…","tier":"common|rare|epic|legendary","secret":false}]`. Extra cross-game ones can go in the catalogue's top-level `"cross_achievements"` (`"requires": ["scape:first-steps", "any:fatal-frenzy"]`).
- A game awards its own: `window.lucidPlatform.medal('first-steps')` inside Catalyst. It can only award medals of its own game.
- Earned medals are append-only (no route deletes them), backed up every night, and restorable from Account > Backups / `POST /v1/admin/restore {"handle","day"}`.

## Protection

- Nightly backup at 3:17am Melbourne: accounts, sign-in doors, apps, roles, medals, libraries, computers, store interest and the newest save of every slot. Gzipped in KV, kept 35 days.
- Cloudflare D1 Time Travel: the whole database can go back to any minute of the last 7 days (30 on the paid plan).
- Recovery code per account; Google/Discord as extra doors; profiles are never hard-deleted.
- Next step (needs a yes): a weekly copy of the backup to a drive off Cloudflare.
