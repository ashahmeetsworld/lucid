# Lucid platform · architecture · v0.1 (11 Dec 2026)

The platform is its own product. Games plug into it; it is not built around any one game.

## The pieces

| Piece | What it is | Where |
|---|---|---|
| **Service** | One Cloudflare Worker (free plan) + D1 database + KV file store | `platform/service/` |
| **Browser edition** | The same screens at one web address, served by the Worker. Games download into the browser (IndexedDB) and play in a full-screen frame. First thing he uses (his ask, 12 Dec). | `platform/web/` (+ shared `launcher/ui/`) |
| **Launcher** | Desktop app (Electron, Windows first). Built and tested; the next step after the browser edition. | `platform/launcher/` |
| **Forge shelf** | Where game projects drop builds + their library page | `forge/platform/` on branch `forge` |

Inside the one Worker, the routes keep to service lines so each can split out later if it ever needs to:

- **Platform Core** `/v1/auth/*`, `/v1/me`, `/v1/devices`: accounts, sign-in, sessions, computers.
- **Distribution** `/v1/library`, `/v1/games/*`, `/v1/publish/*`: catalogue, ownership, builds.
- **Player Services** `/v1/saves/*`: cloud saves (achievements, stats, friends later).

## Decisions (and why)

1. **Cloudflare Worker + D1 + KV.** Free, already how the Control Room runs, no server to babysit. KV holds game builds in 20 MB parts (its limit per value is 25 MB).
2. **Electron launcher.** Our games are HTML today, so the launcher runs them in their own window with Chromium, offline, from files on disk. A real desktop app (installer, Start menu, works with no browser). A `runtime: "native"` field is already in the catalogue for .exe games later.
3. **Passwords are stretched on the computer** (PBKDF2-SHA256, 310,000 rounds, salted with the email). The service salts and hashes that again. This keeps the Worker inside the free plan's CPU budget without weak hashing. Passwords never leave the computer.
4. **Sessions** are random 256-bit tokens; only their hash is stored. 90 days, renewed on use. The token is kept encrypted with the operating system's key store (Windows DPAPI).
5. **Password recovery by recovery code** (shown once at sign-up), not email, so there is no email service to pay for or run yet. Email reset can be added later.
6. **Builds publish from the forge shelf.** Game projects push the build file and a catalogue line to `forge/platform/`. The service pulls it every 30 minutes (or on `POST /v1/publish/pull`). No keys live in game projects. A key-based publish API exists too (`tools/publish.mjs`) for later.
7. **Every install is checked** against the build's sha256 before it can run.

## Cloud saves: the rules

- A game says where its save lives with a **save adapter**. v0.1 has `web-storage`: every localStorage key that starts with a prefix (Scape: `scape.`). Other adapters (a save folder on disk, or the game calling the SDK) slot in beside it.
- **Before play:** the launcher reads what is on this computer, asks the cloud for its newest save, then:
  - cloud moved, this computer did not: take the cloud save
  - this computer moved, cloud did not: upload it
  - both moved: **ask the player**. The one not picked is kept as a backup.
- **During play:** a snapshot every 15 seconds, when the window hides, and when it closes. Upload 20 seconds after a change, and at once on close.
- **Every upload names the cloud version it grew from.** If the cloud moved meanwhile, the service refuses (409). A newer save is never silently replaced.
- **Offline:** play as normal; uploads wait and retry every minute.
- **Backups:** the last 30 snapshots stay on the computer; the cloud keeps the last 20 versions of each save.

## Data

`users`, `sessions`, `devices`, `games`, `builds`, `library`, `saves` (see `service/migrations/0001_init.sql`).

## Browser edition notes
- One set of screens (`launcher/ui/`) serves both: the desktop app talks to its main process, the browser edition to `web/bridge.js`. Same calls, same save rules.
- Games run on the platform's own web address, so their saves sit in the same browser storage the platform reads. Fine for our own games; a game from outside would need its own address first.
- Several people on one browser: each account's game storage is parked when another signs in, and put back when they return.
- Closing the tab mid-game is safe: progress is in the browser and uploads on the next visit (before the next play).
