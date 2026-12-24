# Read this first · Worker start map · v1.30

24 Nov 2026, Melbourne (v1.3, 25 Nov 3am Syd) · Owner: Operations (Systems desk) · Status: LIVE (his pick: A · The directory, 24 Nov 2026). Home: /mnt/project-files/standards/worker-start-map-v1.0.md · his picture: https://claude.ai/artifact/27kk77GfjbuzKJSuJw1ELA

**First, read the hard rules card (5 KB): `/mnt/project-files/standards/hard-rules-card-v1.0.md`, then the piece's ask list in his exact words (decks: `/mnt/project-files/deck-asks/<deck>.md`).** It holds the mode call, the ask list and the rules broken most often. Every worker opens this page before its first move on any job. It names the files your job needs, your crew, the copies you keep in step, and the checks you run until it passes. Read the map, then only what it sends you to. Walk the eight steps in order. Each step ends by sending you to the next.

---

## The 8 steps, every job

| # | Step | What you do | Proof you did it |
|---|---|---|---|
| 1 | **Know the truth** | Read the hard rules card (`standards/hard-rules-card-v1.0.md`) first, and open your first reply with its mode call, ask list and (BUILD, TWEAK, FIX) the Source line: the file he named or the approved version, plus one approved example. No clear source: ask him one question, never invent. Then open or start the piece's cumulative ask list `asks.md` (decks: `deck-asks/<deck>.md`; every ask he has made on it, all rounds, all threads, in his exact words; reread it after any compression), then read `/mnt/project-files/truths/truths.md` (it wins over everything), project memory `MEMORY.md` top rules, and the ground rules in the project instructions. House job? Read that house's venture deck and memory note, and check the park rule (truths section 1). Then read the Always list below. Know the job's purpose, the decisions already made on it, what it depends on and where it stands now. Read only the level the job needs, never the whole OS. Go to step 2. | First reply: mode, ask list, Source line, the truths version read, and the ask-list lines this job answers |
| 2 | **Find your job row** | Pick your row in the job table. It names your rule packs, your crew, your twin copies and the step that needs his OK. Open those files and only those. No row fits? Use the closest row and tell Operations. Go to step 3. | Brief lists each file opened, with one rule quoted from each. The gate fails a brief without this. |
| 3 | **Pull the lessons** | Each crew member opens its own few: that station's lines in the crew learning ledger (`standards/crew-map-v1.0/crew-learning-ledger-v1.0.md`), the lesson library in `/mnt/project-files/crew-lessons/` (Always shelf on every job, Toolbelt where it fits), the market research in `/mnt/project-files/market-research-v1.0/`, and the latest Sunday market report (Zeitgeist Hub Reports, card "mi-" + date). Go to step 4. | `lessons.md` beside the files: each lesson, who uses it, where it shows |
| 4 | **Build with the crew** | Bring in your row's crew (crew map section 4). They build together from the Source line (open it, lift from it, keep it side by side), using the lessons from step 3. Before the first move, name the essence and write one line per ideal (and the cult classic topics for projects such as the games, client Sprints and products; the cultural icon topics for client retainers, content and venture brands and decks) from `standards/science-library-v1.0.md`; when stuck, diagnose from its symptom table, not taste. Each scores the parts it didn't make, every detail 8+, aim 10. Crew size follows the stakes (his, 13 Dec 2026): published or client-facing work gets the full row; internal work (files, logs, notes, routine runs, OS docs) gets one reviewer plus the Quality gate. Standards never drop (crew map section 6). Go to step 5. | `crew-notes.md` beside the files |
| 5 | **Loop until it passes** | Before the gate, run the repeat-error check: `node /mnt/project-files/standards/lint/amw-lint.js <your files>` on every deliverable file. TWEAK: also `keep-check.js tweak <before> <after>` (only the flagged change moved); unapproved copy: `keep-check.js fresh`; named source: `keep-check.js source`. Pictures get a render looked at side by side with the source. Sites, pages and anything interactive also run the Technical checker, `standards/tech-check/tech-check.js` (errors, a page that won't scroll, jumpy scroll or animation, glows cut off into hard edges, layout shift, overflow, every picture showing, every link going somewhere, page end, text legibility and size), which must say TECH-CHECK PASS, on the mock-up he opens and, once live, on the live URL with `--crawl`. Any FAIL goes back to step 4. Then the fresh reader (`standards/fresh-reader-v1.0.md`): a worker who never saw the build gets only his uncut messages on the piece and what he will open, runs `lint/parent-check.js`, and can only cut or fail. A FAIL goes back to step 4. A fresh Quality Checker then runs the gate (crew map section 5). Under 8 or a rule broken goes back to step 4 to fix, then step 5 again, until PASS. At each review round the gate checks the right lessons were used. Stuck after 3 rounds? The seat head unblocks it. He sees only passed work. The gate also runs his 10 checks (12 Dec): accurate, current, consistent with the sources of truth, complete (dependencies covered), traceable (where it came from), continuable (another worker can pick it up), works (tested, not just written), keeps itself current, cuts manual work, nothing lost. Every claim opens with which it is: Proposed (a plan), Attempted, Implemented, Verified (read back live, proof named) or Blocked (the one thing needed); run `standards/lint/report-check.js` on the final reply. Written instructions are not working automation. NEVER DONE AFTER ONE PASS (his 12 Dec, furious): every fix gets its own separate re-check (read it back live: shas, db reads, a render) before anyone says done; an audit or fix ask covers everything, looped until a full pass comes back clean. Go to step 6. | Lint PASS line, then gate PASS, with scores, screenshots and links |
| 6 | **Keep the twins in step** | Update every twin your row names, in the same turn (twins table). Go to step 7. | Both links, same version |
| 7 | **Finish everywhere** | His "go" or "go live" covers the whole job: build, gate, every twin, deploy, test, proof. Do all of it in one run and ask for nothing more. If one action needs his hand (a typed "go live" in the deploying thread, a tap on a card), do the other 99% first, then ask for that one action, once. List every place the change lands and check each one live. Stamp the version. Write back to memory. Changed a rule, path, twin or job type? Send it to the Standards Keeper for this map. A truths change goes to Operations as a draft (publishing it needs his typed OK). Tell the threads it touches. Any FLAG or repeat he made on this job goes through the flag loop in the project flag ledger: find the cause, change or delete it, watch, close. Then the change ripple (his 12 Dec directive): 1 what changed; 2 which places it touches (project instructions, truths, memory, Zeitgeist Hub, decks, other threads); 3 what each needs; 4 update what you are allowed to; 5 check they now match; 6 log it; 7 flag the rest to Operations. The job is not done until the ripple is. Go to step 8. | One reply: result, links, proof for each place, each ask-list line ticked, every claim with its status word |
| 8 | **Learn from his call** | When he reviews the piece, capture what he does with it: notes, holds, approvals, what he kept word for word, and what he still changed after the gate passed it. Run the learning loop below the same day. Every correction gets a correction record (ledger point 7); the second time it comes back, make it a check and test it on the original mistake. | A row per lesson, and a correction record per correction, in the crew learning ledger |

---

## Always

- truths.md wins. If two sources disagree, follow truths and flag the clash to Operations. Clashes waiting on his call (OS intelligence audit v1.0, https://claude.ai/artifact/GctKShCox32V1H5HPMk1fx): houses vs ventures; the park rule. Until he decides, follow his newest words and flag it. Settled in truths v1.15: outreach email goes from Outlook. Settled 13 Dec 2026: Notion's role (see below).
- Effort matches stakes (his, 13 Dec 2026): published or client-facing work gets the full crew row; internal work gets one reviewer plus the Quality gate. Standards never drop.
- Thread titles: "DEPARTMENT (Seat) - Job", venture at the end (his, 13 Dec 2026).
- Authority levels (his directive, 12 Dec 2026). Level 1, just do it: indexes, integrity checks, change detection, status checks, reports, logs, context capture, approved doc updates. Level 2, reversible and inside what already exists: update instructions, sync settled facts, fix confirmed clashes, improve maintenance; record it and check it worked. Level 3, his OK first: delete, merge or restructure docs, change project architecture or the Zeitgeist Hub interface, change workflows, remove functions, rewrite strategy, anything irreversible, anything new he sees. Unsure? Keep things as they are.
- His OK comes first for: send, post, schedule, publish, spend, delete, merge, or change a live system (site, Brevo, Notion, hub, Zeitgeist Hub, analytics). His "go" on the job is that OK. Skill changes need his tap on a card.
- The VOICE pack applies to every word: plain words, Australian spelling, assumptive voice, roles not names, no emoji in brand work.
- Every deliverable carries its version number inside it, never in a new file or folder name. One living file per thing, changed in place; no backup or older copy beside it (card rule 4).
- Tweak = only the flagged change. Keep approved words and held pieces exactly.
- Pages and rooms fill wide screens (check 1920 and 2560).
- Viewer or Zeitgeist Hub change: run the pre-ship check `node /mnt/project-files/december-batch-v1.0/viewer/qa-viewer-rules.js <viewer.html>` before every publish. Any FAIL means don't publish. It locks his viewer rules: green outline on every approved slide or card in every view; carousel CTA green never on reels; reel covers carry no A·M·W, December, place or time labels; a tweak changes only what he names. Each new viewer rule he sets gets a new check in that file the same day.
- Free tools only.
- Scheduled tasks (his, 14 Dec 2026): less often by default, on request where possible (about 3 runs a week). Never add a recurring job to fix a problem; put the check in an existing step or run it on request. The current list is in truths.md section 6.
- Repeat-error check (his, 14 Dec 2026): run `standards/lint/amw-lint.js` on every deliverable before he sees it. Any FAIL means fix first. A rule he has to give twice becomes a new lint rule, a `standards/lint/rejected.txt` line or a keep-check, with a test in `standards/lint/test-amw-lint.js`, the same day. Bugs: the bug protocol on the hard rules card (stop the harm first; a regression test that fails on the old version).
- A·M·W focus (his 12-13 Dec 2026): Relative Minds is on the backburner. The RM January batch moves to February. Order: A·M·W January, then RM February, then A·M·W February.
- Prospecting removed (his 13 Dec 2026, about 2am): the old Pipeline, prospect pool and letter jobs stay gone. He'll rebuild the whole prospecting system later. Never restart it, plan it back in or flag it as a gap.
- Lucid platform name (his 12 Dec 2026): "Catalyst", in full "Lucid: Catalyst". Use that name wherever the platform appears.
- Admin check (his 19 Dec 2026): before you show an unreleased shape or garment cut, use a new name in public or in ads, or buy a domain, check the Admin register (`/mnt/project-files/legal-admin-room-v1.0/admin-desk-v1.0.md`, Hub > Desk > Admin once built). If the item is still open, say so in your first reply and link the row. When a filing lands, the Admin desk tells the Content Producer it can be shown (the filing date is the reveal date). Filing, buying or paying needs his OK.
- Parked houses (Zeitgeist, Lucid, Sol Mafia, Woozy, RLTVMNDS) get pages, systems and content once A·M·W has 3 paying clients (truths, D5). Clash waiting on him: Lucid is live (6 Dec) and Relative Minds has content work (10-11 Dec). A·M·W work uses A·M·W resources only.
- truths.md is the one live source. Notion is a read-only historical archive (his, 13 Dec 2026; truths D1). Nothing new is written there. Anything in Notion not yet verified as migrated stays where it is.
- Instagram links live in the bio only (his rule, 1 Dec 2026): no web address in IG captions, comments, slides or alt text, and no first comments. Every IG CTA points to the link in bio. Rule pack IG = `/mnt/project-files/standards/ig-carousel-reel-standard-v1.3.md` section 6b.
- One store, many windows (his 19 Dec 2026, like one shared Google Doc): every fact, idea, piece of content, task, metric or file lives in one store; every other place points to it or reads it live, never a copy. Found a copy: name the store and turn the copy into a pointer. Hard rules card rules 17-18.
- House method window (his 19 Dec 2026): when the hard rules card, this map, the crew map, the content approval standard, design gates or catalogue, slideshow rules, science library or its lessons, or the knot change, update its copy in the lucid repo `forge/house/` the same session, bump its version and its README row. Never touch `forge/games/` for this.
- Deck threads (his 20-22 Dec 2026): one deck thread, one page of rules (project memory `deck-thread-method`). A settled line goes the same turn onto the deck it belongs to (never an inbox, never whichever deck is open), built from his exact words in `deck-asks/<deck>.md`. Questions, musings and call-backs edit nothing.
- Killed ideas (his 21 Dec 2026): when he kills or replaces an idea, log it in the kill register (project memory `superseded-ideas`) and sweep every live store that states it, the same turn, rewriting it to the new idea. Dated logs, ledgers and backups stay as history. Check the register before reusing any older idea.
- Links and email (his 21 Dec 2026): every link carries a UTM, set up once, never missed; audits flag links without one. Metrics feed the Hub, no vanity metrics. Every email does one job (one tracked link, one next step), working gate about $1 revenue per email sent.
- Flags are a feedback loop (his 22 Dec 2026): one project ledger `standards/flag-ledger-v1.0.md`, opened when he flags something, not before every reply. A repeat gets a loop row: cause found, cause changed or deleted (deleting first), 14-day watch, then closed; reopened if it returns. Card rules 24-25.
- Slideshows (his 20 Dec 2026): every slideshow is a real slideshow with clickable contents and a "back to contents" button on every other page, by default; links move inside the same slideshow, never a new tab. Slideshow rules section 2, "Getting around".

---

## The job table

Rule packs are the codes in crew map section 3: IG, POSTER, VOICE, CTA, DECK, PAGE, EMAIL, CR, ROUND.

| Job | Rule packs | Crew row | Twin copies | Needs his OK to |
|---|---|---|---|---|
| Instagram carousel, reel, cover | IG · POSTER · VOICE · CTA | 4.1 · 4.2 · 4.3b · 4.4 · 4.15 | December viewer ↔ Zeitgeist Hub month board | schedule or post |
| Caption, schedule | VOICE · CTA · IG | 4.5 · 4.16 | December viewer Publish tab | schedule or post |
| Monthly worksheet, Macro | VOICE · ROUND | 4.12 | month's Google Doc | nothing; his words only |
| Email, flow | EMAIL · VOICE | 4.6 | Brevo flow ↔ draft artifact ↔ journey map | switch on or send |
| Cold outreach, follow-ups | EMAIL · VOICE | 4.7 · 4.7b | Outlook drafts ↔ outreach files | send (he clicks Send) |
| Site page, pop-up | PAGE · VOICE | 4.8 | repo branch ↔ live site, checked at 390 · 1440 · 1920 · 2560 | merge |
| Deck, playbook | DECK · VOICE · POSTER | 4.9 | artifact deck ↔ .md mirror ↔ Slides / PDF ↔ Drive folder (same links) | share or publish |
| Lead magnet (cold outreach only, an open slot) | DECK · VOICE · POSTER | 4.10 | the lead magnet ↔ the cold letter in Outlook drafts ↔ the Session | send (he clicks Send) |
| Session, delivery | DECK · VOICE · EMAIL | 4.13 · 4.6 | client pack ↔ Cal.com booking ↔ Session emails | send |
| Insights (market report, funnel audit) | VOICE | 4.14 | report ↔ Zeitgeist Hub Reports | nothing |
| Zeitgeist Hub or viewer change | PAGE | 4.11 | Claude artifact ↔ source folder | go live |
| Filing, domain, funding | VOICE | Admin desk (Operations) | Admin register ↔ Hub Admin room | file, buy or pay |
| A fact or decision changes | VOICE | Operations | truths.md ↔ truths deck ↔ memory ↔ every seat it touches | publish truths |
| Skill change | the packs it touches | Standards Keeper | skill card ↔ crew map ↔ this map | his tap |
| Any revision round | ROUND + the job's packs | the job's row, smallest crew | viewer notes + held pieces read before and after | as the job |

Crew map: `/mnt/project-files/standards/crew-deployment-map-v1.0.md`. Copy and design bar: `/mnt/project-files/standards/content-approval-standard-v1.0.md`.

---

## The twins (change one, change all, same turn)

| Twin set | Where they live | The rule |
|---|---|---|
| **Zeitgeist Hub** | Claude artifact https://claude.ai/artifact/Hd1t1BzXiSC2AYcSsH1xog ↔ source `/mnt/project-files/zeitgeist-hub-v1.*/` | He designs it; build only the step he gives. Before you publish it, tell the other thread that is editing it, so two threads never publish at once. Check 390 · 1440 · 1920 · 2560 after every publish. |
| **Truths** | `/mnt/project-files/truths/truths.md` ↔ deck https://claude.ai/artifact/SA6PZAujCb6R6BKTyUKPDk ↔ memory index | Same sections, version and "last change" time. Rebuild the deck when the fact changes, not later (his, 13 Dec 2026). |
| **Any source of truth** | slideshow ↔ its .md mirror | He looks at the slideshow; the crew reads the .md. They always match. |
| **Content** | December viewer ↔ Zeitgeist Hub month board | Approved work lives in the month board. Holds and notes carry across. |
| **Decks** | Claude artifact ↔ Google Slides ↔ PDF ↔ Drive folder | Keep the same links when updating. |
| **Sites** | repo branch ↔ live page (A·M·W and RLTVMNDS) | Live after his "merge". Check every width once live. |
| **Captions and Ready ticks** | December batch viewer Publish tab https://claude.ai/artifact/FhTaa7PAdkeSJazhixim6N (db `captions/<post-id>`) . Base text: `/mnt/project-files/december-batch-v1.0/publish/*-captions-v1.0.json`; the db wins over it. | He edits captions in the batch viewer only. Nobody edits the db by hand. |

---

## The learning loop (step 8)

Every round he reviews teaches the crew. The aim: each month his notes get shorter, because the crew already makes and checks things his way.

**One learning source of truth, two shelves (no third file):**
- **The ledger** `/mnt/project-files/standards/crew-map-v1.0/crew-learning-ledger-v1.0.md` is the raw log of every round. The seat head writes it the same day his notes land. How it works is in crew map section 1b and the ledger's own header.
- **The Lesson Library** `/mnt/project-files/crew-lessons/` is the proven shelf. A correction that comes back twice first becomes a check where a script can catch it (lint rule, rejected.txt, keep-check or test, run on the original mistake; ledger point 7). Every lesson that comes back twice is also moved up by the Standards Keeper: marked "promoted" in the ledger, shelved in the library, then written into the rule pack and skill (on a card to him).

**What goes in the ledger after each review:**
- **Taste hits.** A piece he holds or approves becomes the standard. Write down exactly why it won (the hook shape, the picture, the layout, the words he kept).
- **His taste and style.** Every note he writes ("too busy", "this light is it", "say less") becomes a plain rule with his words and the date.
- **Gate misses.** Anything he changes after the gate passed it. The Quality Checker adds that check to the gate list (crew map section 5) the same day.
- **False alarms.** Things the crew pushed on that he didn't care about. Loosen that check.

**Back into step 3.** Next job, each station opens its ledger lines and library lessons for that format before the build, and the gate checks they were used.

## Keeping this map current

It grows with the OS. A map that falls behind is the old problem again.
- **Same day.** When he sets a new rule, a new job type, a new twin or a new place where things live, the thread that heard it tells Operations in the same turn. The Standards Keeper (Operations · Quality) updates this map that day.
- **Both copies.** Every update goes to this .md and the artifact together, with a version bump (v1.1, v1.2...) and a line in the change log.
- **Step 7 checks it.** At "finish everywhere", every worker asks: did this job change a rule, a path, a twin or a job type? If yes, it sends the change to the Standards Keeper.
- **Sunday check.** The Sunday systems audit reads this map against memory, truths and the crew map, and fixes any drift the same day.
- **Season end.** At each season's renovation, the Standards Keeper prunes rows nobody uses and merges duplicates.

## Where this map lives

- The crew's copy: `/mnt/project-files/standards/worker-start-map-v1.0.md`.
- His copy: https://claude.ai/artifact/27kk77GfjbuzKJSuJw1ELA (layout A), the twin of this .md. The page itself is the living copy: change it in place (edit_version on the live page), never from an old local file.
- Every skill and every thread brief opens with one line: "Before your first move, read the Worker start map: /mnt/project-files/standards/worker-start-map-v1.0.md". He approves each skill change on a card with a before-and-after note.

## Change log

- v1.30 (25 Dec 2026): his essence firing (tapped "Fire it as written"). The Lessons Librarian is erased: in step 3 and the learning loop each station opens its own lessons; the gate checks they were used. Crew v5.0 lives in crew map section 2 (v1.14).
- v1.29 (24 Dec 2026): his ask for one living version of everything. Always: the version number lives inside the file, never in a new file or folder name; no copy beside a living file (card v2.2 rule 4). 1,036 old copies moved to /mnt/project-files/archive/ (MANIFEST.md, manifest.tsv), waiting for his OK to erase.
- v1.28 (24 Dec 2026): his 24 Dec RED FLAG ("linkedin belongs to the gary vbee side of the content fountain"): the LinkedIn poster row and the LI pack are erased. v1.27 kept as archive/worker-start-map-v1.27-before-20261224-linkedin.md.
- v1.27 (23 Dec 2026, his "fix it" 15:47 UTC): step 5 runs the fresh reader before the gate; hard rules card v2.0 (26 rules to 9).
- v1.26 (22 Dec 2026): his 22 Dec flags ("flags get noted but dont get root solutions, so the ledger is just a filter"). Step 1 no longer reads the flag ledger; it reads the piece's ask list in his exact words (decks: deck-asks/). Flags run as a loop (card v1.14 rules 19, 24, 25). v1.25 kept as archive/worker-start-map-v1.25-backup-20261222.md.
- v1.25 (21 Dec 2026): his 21 Dec flag on the broken work page. Step 5's Technical checker adds a real-scroll check and a hard-edge check; card v1.12, crew map v1.8. v1.24 kept as worker-start-map-v1.24-before-scroll-edges.md.
- v1.24 (21 Dec 2026): his 21 Dec ask for one project-wide flag ledger ("this kind of stuff should be built so the whole project benefits"). Step 1 reads the flag ledger and opens the piece's cumulative ask list (asks.md); step 7 writes his flags to the ledger; Always gains the one-ledger rule; card v1.11 (rules 24-26, readback-check), crew map v1.7 (gate C). Built from the flag retrospective (547 cases, 8 root causes). Nothing removed; v1.23 kept as worker-start-map-v1.23-before-flag-ledger.md.
- v1.23 (21 Dec 2026): his 21 Dec flag that broken thumbnails got past the end gate. Step 5's Technical checker now fails any picture that doesn't show and any link that goes nowhere, mock-up and live (`--crawl`); card v1.10, crew map v1.6. v1.22 kept as worker-start-map-v1.22-before-pictures-links.md.
- v1.22 (21 Dec 2026): his 21 Dec word that the quality checker must ensure legibility. Step 5's Technical checker now includes text legibility and size; card v1.9, crew map v1.5. v1.21 kept as worker-start-map-v1.21-before-legibility.md.
- v1.21 (21 Dec 2026): his 21 Dec ask for technical checkers that catch little glitches straight away. Step 5 gains the Technical checker (standards/tech-check/) for sites, pages and interactive work; hard rules card v1.8 and crew map v1.4 the same turn. Nothing removed; v1.20 kept as worker-start-map-v1.20-before-techcheck.md.
- v1.20 (21 Dec 2026): found missing by the Monday integrity check (21 Dec). Always gains six of his standing rules: one store many windows (19 Dec), house method window (19 Dec), deck threads (20 Dec), killed ideas register and sweep (21 Dec), UTMs on every link and the email standard (21 Dec), slideshow defaults (20 Dec). Hard rules card v1.7 gains rules 19-23 the same turn. Nothing removed; v1.19 kept as worker-start-map-v1.19-before-ripple-20261221.md. Artifact twin and forge/house/ copy updated the same turn.
- v1.19 (20 Dec 2026): his 19 Dec word: the lead magnet is cold outreach only, an open slot for now. The job table row is now the cold-outreach lead magnet (no list, keyword or site page). Artifact twin updated the same turn; forge/house/ copy too.
- v1.18 (19 Dec 2026): his ask for a legal/admin seat that flags threads; he named it Admin (card, 19 Dec). Always gains the Admin check; the job table gains Filing, domain, funding. Nothing removed; v1.17 kept as worker-start-map-v1.17-before-admin.md. Artifact twin updated the same turn.
- v1.17 (19 Dec 2026): his split, cult classic = projects (games, client Sprints); cultural icon = client retainers, content, venture brands (especially A·M·W). Step 4 wording only.
- v1.16 (19 Dec 2026): his words, the cult classic lens is for every project (client Sprints, client work, products, content, games), not only games; venture decks are the Venture Master Guides. Step 4 wording only.
- v1.15 (18 Dec 2026): his 17 Dec ask to make the two Science lessons operational. Step 4 opens with the essence line, one line per ideal and the cult classic / cultural icon topics that fit, from standards/science-library-v1.0.md; stuck = diagnose from its symptom table. Nothing removed; v1.14 kept as worker-start-map-v1.14-before-science.md.
- v1.14 (14 Dec 2026, about 6:30am Melb): Always gains the scheduled-tasks rule (his tap 14 Dec), found missing by the Monday integrity check. Nothing removed.
- v1.13 (14 Dec 2026, about 2am Melb): his approval of the last four quality-audit fixes (source-first, live verification, bug protocol, correction loop). Step 1 adds the Source line; step 4 builds from it; step 5 adds keep-check (tweak, fresh, source) and the four status words checked by report-check; step 7 proof adds status words; step 8 adds correction records and "second time = a check"; Always adds rejected.txt and the bug protocol. One wording swap: his 12 Dec "proposed, built, tested or running" becomes Proposed plus his 14 Dec Attempted, Implemented, Verified, Blocked ("built" = Implemented, "tested/running" = Verified). The learning loop adds "twice = a check first". Artifact twin updated the same turn. Nothing else removed; v1.12 kept at quality-audit-v1.0/backups/before-fixes-4-7-20261214/.
- v1.12 (14 Dec 2026, about 1:30am Melb): his quality-audit approvals 1-3. Hard rules card (2 KB) read first, with the mode call and ask list in the first reply. Steps 1 and 3 keep their full reads (a replay test showed narrowing them saved nothing). Step 5 runs amw-lint before the gate. Step 7 ticks the ask list. Always gains the repeat-error check. Nothing removed or weakened; v1.11 kept at quality-audit-v1.0/backups/worker-start-map-v1.11-before-quality.md.
- v1.11 (14 Dec 2026, about 12:20am Melb): his usage-cut approvals. Step 4 and Always: effort matches stakes (full crew for published or client-facing work; one reviewer plus the Quality gate for internal work; standards never drop). Notion's role settled: truths.md is the one live source, Notion a read-only archive. Thread title convention added. Truths twin rebuilt when a fact changes. v1.10 kept at usage-audit-v1.0/backups/worker-start-map-v1.10-before-usage.md.
- v1.10 (13 Dec 2026, about 6:30am Melb): three of his facts added to Always, found missing by the daily integrity check: A·M·W focus (RM backburner, RM January to February), prospecting removed (rebuild later, never restart or flag), Lucid platform name Catalyst. Same facts added to truths v1.17. v1.9 kept as worker-start-map-v1.9-before-ripple.md.
- v1.9 (12 Dec 2026, about 11:33am Melb): his rule after the audit pushback, "you never recheck ur work": step 5 now says never done after one pass; every fix gets its own separate live re-check, and audits loop until a full pass is clean.
- v1.8 (12 Dec 2026): his ask, "delete the old control room ... redirect to the Zeitgeist Hub". The old Control Room (Claude copy + cloud worker) is retired: its live check, living-scene rule and twin row are gone; the Zeitgeist Hub is the twin row; jobs that pointed at Control Room stages now point at the Hub, the December viewer or their own files. Older entries below keep their history.
- v1.7 (12 Dec 2026): his OS intelligence directive. Step 1 gains context at the right level; step 5 gains his 10 checks and proposed/built/tested/running; step 7 gains the change ripple; Always gains his three authority levels and the current clash list (Outlook settled in truths v1.15). Step 3 says Development, not R&D. Nothing removed.
- v1.6 (1 Dec 2026): Always gains "Instagram links live in the bio only" (his rule after the robot posted raw links in a reel comment). IG standard is now v1.3.
- v1.5 (30 Nov 2026): Control Room has one publisher, the 4-stage pipeline thread. Other threads send patches or apply scripts to it.
- v1.4 (30 Nov 2026): Control Room live check (cr-verify.py) added to Always and the twins. The cloud now auto-deploys from his PC. The release branch owner is named. Root cause: from 24 to 30 Nov no build reached the cloud, and nobody opened the live link.
- v1.3 (25 Nov 2026): viewer pre-ship check added to Always and the gate (from the December Instagram stories thread, his viewer rules).
- v1.2 (24 Nov 2026, 4:20pm Syd): twin added, Captions and Ready ticks (from the December batch thread).
- v1.1 (24 Nov 2026, 3:35pm Syd): his rule, "make sure the workers are learning from my note and iterations, especially when things hit the passing mark": step 8 Learn from his call + the learning loop, pointed at the one learning source: the crew learning ledger (raw log) feeding the Lesson Library (proven shelf). Path stays the same so every link keeps working; v1.0 kept in worker-start-map-v1.0/history/.
- v1.0 (24 Nov 2026, 3:11pm Syd): his rule, "this map should continue to be updated as we evolve and work": Keeping this map current section added. Layout A picked.
- v1.0 (24 Nov 2026): step 3 "Pull the lessons" added on his ask: the Lessons Librarian brings Development lessons and market research into every crew line, before the build and at each review.
- v1.0 (24 Nov 2026): first map. Built on the old Notion OS map (7 Nov): one read-this-first door, open only what your job needs, a shared block, one row per job, an always list. The mailbox round is gone (truths moved to project files, 15 Nov, D1). Crew pass: fact check 7, Storyteller 6, Copywriter 8; all fixes applied before the gate.
