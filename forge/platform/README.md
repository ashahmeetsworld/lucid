# Plug a game into the Lucid platform · v0.2

For any Lucid game project. Three steps. No keys needed.

## 1. Keep your save in one place

v0.1 supports browser games that save to `localStorage`.
- Start **every** save key with your game's prefix, set in its catalogue entry (Scape `scape.`, already true: `scape.save.v013`, `scape.settings`, `scape.mix.v19`; Fatal Frenzy `ff.`).
- Keep the whole save under 1.5 MB.
- Optional: call `window.lucidPlatform?.saveNow()` after a big moment (boss down, chapter end). The launcher also snapshots every 15 s and on close, so this is a bonus, not a must.
- Don't wipe other games' keys. Never call `localStorage.clear()` in shipped builds.

## 2. Put your page in the catalogue

`forge/platform/catalog.json` has one entry per game (id, title, ticket, tagline, description, genre, status, save_adapter, art). Art files live in `forge/platform/art/`. Edit only your own entry.

## 3. Ship a build (one command)

From the root of a checkout of branch `forge`:

```
python3 forge/platform/ship.py <game-id> <version> <path/to/build.html> "What changed, in one line."
```

It copies the build to `forge/platform/builds/<game-id>/<version>/index.html`, adds size + sha256 + notes to your catalogue entry, sets `"status": "playable"`, pushes `forge`, and waits until the build is live in every library (a minute or two). It ends with `LIVE:`, or `SHIPPED:` when your session can't reach the platform (then it goes live at the next 30-minute pull, which is fine), or `SHIP FAILED:` plus the reason. The forge is public, so only ship builds that are fine to be public.

**Nothing live gets lost (v0.4, 25 Dec 2026).** Before it sends anything, `ship.py` pulls, then stops a Scape build when the version number is taken, when another build went up in the meantime, or when anything in the newest live build is missing (dungeon pages packed inside included). Other games get the same report as a warning. Check a build early, before the long tests, with:

```
git pull -q --no-edit origin forge && python3 forge/platform/keepall.py <game-id> <path/to/build.html>
```

If it stops you: weld your change onto the newest build and take the next number. Only if you took a piece out on purpose, put a word from that line in `KEEPALL_OK="..."` in front of the command. Never use it to get past a line you don't recognise.

Ship **every** build you publish, the same turn you publish it. The platform is how he plays the games.

Keep the last 2 builds in the folder; delete older ones from the folder (the platform keeps its copy).
