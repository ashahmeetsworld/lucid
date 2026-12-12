# Plug a game into the Lucid platform · v0.1

For any Lucid game project. Three steps. No keys needed.

## 1. Keep your save in one place

v0.1 supports browser games that save to `localStorage`.
- Start **every** save key with your game's prefix, set in its catalogue entry (Scape `scape.`, already true: `scape.save.v013`, `scape.settings`, `scape.mix.v19`; Fatal Frenzy `ff.`).
- Keep the whole save under 1.5 MB.
- Optional: call `window.lucidPlatform?.saveNow()` after a big moment (boss down, chapter end). The launcher also snapshots every 15 s and on close, so this is a bonus, not a must.
- Don't wipe other games' keys. Never call `localStorage.clear()` in shipped builds.

## 2. Put your page in the catalogue

`forge/platform/catalog.json` has one entry per game (id, title, ticket, tagline, description, genre, status, save_adapter, art). Art files live in `forge/platform/art/`. Edit only your own entry.

## 3. Ship a build

1. Copy the build to `forge/platform/builds/<game-id>/<version>/index.html` (one self-contained HTML file in v0.1). The forge is public, so only push builds that are fine to be public (the Scape demo already is).
2. Get its size and sha256: `stat -c %s index.html` and `sha256sum index.html`.
3. Add it to your entry's `builds` list: `{ "version": "0.27", "path": "forge/platform/builds/scape/0.27/index.html", "size": 21122064, "sha256": "…", "notes": "What changed, in a line." }`. Newest last.
4. Set `"status": "playable"`.
5. Push branch `forge`. Within 30 minutes the build is in every player's library (or call `curl -X POST https://lucid-platform.ashahpeters.workers.dev/v1/publish/pull` to take it in now).
6. Check: open the launcher, the game shows **Update** or **Install**.

Keep the last 2 builds in the folder; delete older ones from the folder (the platform keeps its copy).
