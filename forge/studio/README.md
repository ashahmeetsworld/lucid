# Lucid Studio Book · v0.2 (6 Dec 2026)

How Lucid makes games, learned from the games themselves. Every Lucid game project reads it at the start of every session and writes to it as it learns. **No approvals:** his call, 6 Dec 2026, his words: "the projects should just feed back into the studio book automatically...what it learns from my ideas, suggestions and feedback."

| File | What it holds |
|---|---|
| `TRANSFER.md` | Cross-game transfer of knowledge: principles, practices and pitfalls each game learned, with reasoning, plus per-game translation notes. One store; each game reads it through its readiness pack (its window). |
| `WORLD-AND-CAST-FROM-THE-OS.md` | Lessons on building a world and a cast from the A·M·W OS (brand worlds, visual codes, references, light as the house theme), put in game terms. |
| `MEME-COMMERCE.md` | What Ashah means by "meme commerce", in his words, with our reading and a game application kept apart. |
| `new-game/READINESS-TEMPLATE.md` | The window every game builds on day one: its readiness pack, read first by every build run. |
| `ESSENCE.md` | How to find the essence of a character, place or system: his definition and tests, how a line should read, and a draft method for dissecting a fighter. |
| `COHESIVE-SET.md` | How to make a cast or a set of places feel like one set: what Scape did with its dungeons, havens and party, what he turned down, the recipe and the set tests. |
| `SET-FROM-THE-CHAT.md` | What Scape's chat adds to `COHESIVE-SET.md`: the real order things were built in, what Ashah turned down and why, unwritten lessons, and a proposal for Fatal Frenzy's nine. |
| `PLAYLIST-STUDY.md` | First principles and game theory from two game design playlists (91 of 94 videos read), in our own words, with what they mean for Scape and Fatal Frenzy. |
| `FEEL-TEST.md` | The feel test every game runs with its play tests: unwanted feelings, wanted feelings, player profiles, marks 0 to 3. Each game keeps its own wanted list and players in its window. |
| `TEAM.md` | The build crew: which agents build, judge and check, how work moves between them, and how the checkers are tested against Ashah's past calls. Section 6 is the overview of every game's crew. Paste-ready briefs in `team/BRIEFS.md`. |
| `QUALITY-GATES.md` | Start, middle and end gates for every job: the job card, checks while building, the honest end score, usage rules. |
| `PLAYBOOK.md` | Part 1: how Ashah works. Part 2: how we build. Each entry is a recipe any project can copy. |
| `CAPTURE.md` | How a project spots a lesson and writes it in. Read it before you write. |
| `new-game/START-HERE.md` | What a brand-new game project pastes and does on day one. |
| `new-game/session-starter-prompt-v1.0.md` | The prompt he pastes to restart an existing game project and bring it in step with the Book. |
| `CHANGELOG.md` | One line per change: date · project · what changed. |
| `vision-guides/` | His **Cult Classic Vision Guide** picture for Scape + Fatal Frenzy (v1.0, 13 Dec 2026). His reference for each game's essence, not canon: your game's own decisions win. |
| `../house/science-library.md` | **The Science Library** (moved to `forge/house/` on 19 Dec 2026): when to reach for which page of his two Science lessons (The Six Ideals; Cultural Icons and Cult Classics), with a symptom table for when something isn’t working, plus word-for-word text twins of both lessons in `forge/house/science/`. Used on every job card (line 5b) and in the end gate. Same file as /mnt/project-files/standards/science-library-v1.0.md in the A·M·W OS. |
| `../house/slideshow-rules.md` | **Slideshow Rules v1.2** (moved to `forge/house/` on 19 Dec 2026), his source of truth for every slideshow, deck, dev log and story walkthrough. Read it before building any slides. Same file as /mnt/project-files/standards/slideshow-rules-v1.0.md in the A·M·W OS (the old Notion page is a read-only archive) |

## Every session, every game

1. **Start:** `git pull origin forge`. Read `forge/SYNC.md`, then `PLAYBOOK.md`, `CAPTURE.md` and `QUALITY-GATES.md`. Follow every **Always** entry without being asked. Use **Try** entries when they fit. His words in this session beat anything in the Book.
2. **Checkpoint:** each time he reacts to how we work (praise, a lock, a rejection, a blend, a repeated or process ask), run `CAPTURE.md` then. Sessions have no clear end, so don't save it all for later.
3. **Status:** in your `forge/status/<game>.md` entry, add a line `Studio Book: <what you added>` or `Studio Book: checked, nothing new`.

## Rules

- Branch `forge` only. Never push or merge to `main` (it is the live Lucid site).
- Game facts (names, story, a game's locked art) stay in `forge/games/<game>/`. Only what another game could use comes here.
- `forge/SYNC.md` wins over the Book if they disagree. `forge/studio/` is the one shared folder game projects may write to; SYNC.md stays read-only for them.
- His words are the proof. Quote them exactly, with the date and the project.
- The A·M·W OS (Operations seat) tidies this folder once a month: merges duplicates, keeps `PLAYBOOK.md` under about 30 entries and 3 proof lines each. It never removes one of his rules; it only merges.
