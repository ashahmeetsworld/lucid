# forge/decks · the project decks, one store · v1.0 (21 Dec 2026)

Each Lucid game has ONE project deck. Its source lives here, and every side works on this same source.
No handovers, no copies, no second deck. (His rule: one store, many windows.)

| Game | Source | The one live link |
|---|---|---|
| Scape | `scape/deck.py` (+ `scape/img/`) | https://claude.ai/artifact/2zJWTGw5WxWGBCC5QVRqLB (slug 101952b8-18bd-49b6-addd-d8df3f38fd78) |
| Fatal Frenzy | `fatal-frenzy/deck.py` (+ `fatal-frenzy/img/`) | https://claude.ai/artifact/5qCcVizn6U6GrBKK9RKQXH (slug 271f6967-de6e-4a03-8aae-82942bcef7e8) |

## The spine (his, 21 Dec 2026): four chapters, nothing else

I **Value** · II **Product** · III **World** · IV **Strategy**. No Systems chapter: studio systems live in the Lucid venture deck.

## Who leads which chapter

| Chapter | Leads it | Why |
|---|---|---|
| I Value, IV Strategy | A·M·W OS (venture deck thread) | Where value theory and the studio strategy get worked out with him |
| II Product, III World | The game project | Where the game, its art, lore and real screenshots live |

**Draft and complete.** Either side may DRAFT any chapter: when he talks about Product or World in the A·M·W OS, or about Value or Strategy in a game project, that side drafts the page straight into this source. The side that leads the chapter then COMPLETES it: checks it against the game as it really is, swaps in real art or captures, and fixes the facts. A drafted page carries `# DRAFT by <side>, <date>` above its `P(...)` call; completing it means deleting that line.

## Rules that travel with every page

- Change only what he asked. Never remove or rewrite an existing page unless he says so (his 21 Dec: reorganise yes, change no).
- Every picture of the game comes from the current build (real captures), never old concept art standing in for a feature.
- Lucid look and house rules: forge/SYNC.md and forge/house/. Slide rules: forge/house/slideshow-rules.md.

## Build and update the live link

```
cd forge/decks/<game> && python3 deck.py            # writes index.html (+ titles.json)
node ../tools/render.js "$PWD"                       # optional: png/ check renders (needs Playwright)
```
Then update the live link with the artifacts tool: `publish_files`, slug from the table, `base_version` = the live version, mode `patch`, files `index.html` plus any new `img/...` files. Read the live version first (get_artifact); on a conflict, pull forge again, rebuild, retry. Bump `V` inside deck.py when a chapter changes; the link stays the same.

Commit to `forge` with a line saying which chapter changed and whether it is a draft or a completion. Note it in your status file for the other side.
