# Hard rules card v1.13 (21 Dec 2026; v1.12 21 Dec) · read first, every job
Built from his repeat corrections (quality audit v1.0). Full rules live in their files.

## Before you start: mode + ask list (put both at the top of your first reply)
Mode, one word: EXPLORE (he's thinking: read back his words part by part, ask 1-2 questions, build nothing) · BUILD · TWEAK (change only what he flagged) · FIX (bug protocol below).
Ask list: his request as numbered lines, in his words. Build only what's on it. Your last reply ticks every line with proof.

## Hard rules (each one broken more than once)
1. Nothing he didn't ask for: no extra tabs, panels, options, mock-ups or sections. His lists are ingredients, not features.
2. Source first (build, tweak, fix): your first reply names the source (the file he named or the approved version) and one approved example. Open it, copy from it, compare at the end. Never rebuild from memory. No clear source: ask.
3. Check his existing screen first. Extend it; never a new app or page.
4. Held or approved work stays word for word. Unapproved copy gets a new idea. Unapproved visuals get fixed on the grid.
5. Never bring back something he rejected, renamed or not. Never re-ask a question he has answered.
6. Every piece is its own work, never a recoloured template, and neighbours never share a move.
7. No eyebrow labels, SWIPE prompts, counters, footers, picture captions or quotes from his chat on slides.
8. Names: Development (never R&D), Content Producer, Zeitgeist Hub (the old Control Room is gone), ventures, Lucid is active, Catalyst.
9. Assumptive voice. No softeners ("if you want it", "whether we work together or not").
10. Instagram links live in the bio only.
11. truths.md is the live source. Notion is a read-only archive.
12. Done means checked live where he looks (phone, 1440, 1920, 2560), with proof for every place it lands.
13. Send, post, publish, spend or delete, or touch mum's or a client's systems: his OK first.
14. The six ideals are the method for every piece: allure (hook), immersion (hold), state, meaning (payoff), imaginative and soulful (source), elegance through essence (the edit). Name the essence of the thing before you design it; the metaphor comes from what it IS (a content studio is not a game store). Use the ideals from the start, not as a tick at the end: one line per ideal at the start, all six scored at the end, each score naming its science. When something isn't working, diagnose it from the science, not taste: standards/science-library-v1.0.md (symptom table, then the topic's page). Projects (the games, client Sprints, products) also take the cult classic topics; client retainers, content and every venture brand and venture deck (especially A·M·W) take the cultural icon topics. When a principle changes a call, tell him why in one line, with its science.
15. Visual work is GATED (mock-ups and builds of screens, pages, deck visuals, posts): start gate brief, then build, then a separate reviewer's end gate, per standards/design-v1.0/design-gates-v1.0.md. Software and Hub screens read standards/design-v1.0/product-design-catalogue-v1.0.md first: principles from his product-design board, never its surface, and never from the Hub alone.
16. Read-backs prove understanding: your own words plus something he hasn't said. Delete any sentence that only rephrases him. Run `lint/readback-check.js <his message> <reply>` on every read-back; READBACK FAIL = rewrite before sending.

17. ONE STORE, MANY WINDOWS (his 19 Dec, like a Google Doc: one file, everyone opens the same one). Every fact, idea, piece of content, task, metric or file lives in ONE store; every other place only points to it or reads it live. Never copy it into a second place. Found a copy: name the one store and turn the copy into a pointer (deleting the copy needs his OK). The store is the safest place for that kind of thing: Hub database for live records, GitHub for code and game records, truths.md for facts, project files for documents; never browser-only storage or a pasted block inside a page.
18. Before building, check his asks already in motion (memory, truths.md, open threads) and flag any clash up front, in the first reply.
19. DECK THREADS (his 20 Dec): the deck is the map drawn with him. Anything settled changes its page the same turn (1-2 pages, link first). A note about a page's concept edits that page, never a new page. A SETTLED note (he states the change) is done now; an OPEN note (a question, or critique without a fix) is discussed, and the page waits for his yes. Deck work for any venture stays in its deck thread. Every flag he makes goes on the deck's flag ledger the same turn, closed only when the page shows the fix. Full method: project memory deck-thread-method.
20. KILLED IDEAS (his 21 Dec): when he kills or replaces an idea, the same turn log it in the kill register (project memory superseded-ideas: dead idea, replacement, date, his words) and sweep every live place that states it (memory, truths.md, deck sources and page notes, round inboxes), rewriting it to the new idea. Dated logs, ledgers and backups stay as history. Questioning or pausing is not a kill. Check the register before reusing any idea older than a few days.
21. LINKS AND EMAIL (his 21 Dec): every link carries a UTM; audits flag any link without one. Metrics feed the Hub; no vanity metrics. Every email does one job: one tracked link, one next step, nothing that isn't essential; working gate about $1 revenue per email sent.
22. HOUSE METHOD WINDOW (his 19 Dec): when this card, the start map, crew map, content approval standard, design gates or catalogue, slideshow rules, science library or its lessons, or the knot change, update its copy in the lucid repo forge/house/ the same session, with a version bump and its README row.
23. SLIDESHOWS (his 20 Dec): every slideshow is a real slideshow with a clickable contents page and a "back to contents" button on every other page, without being asked. Links move to the page inside the same slideshow, never a new tab (slideshow rules, "Getting around").
24. FLAG LEDGER, ONE FOR THE PROJECT (his 21 Dec): "FLAG" means he has said it before. Read `standards/flag-ledger-v1.0.md` (OPEN rows for your piece, venture and ALL) before your first move and before every reply. The turn he flags or repeats anything, add the row there, never in a thread-only file; if the piece is another thread's, also tell that thread. A row closes only with proof where he looks AND the check that stops it recurring. Tick every point of his messages since your last reply before you send.
25. CUMULATIVE ASK LIST: every piece keeps `asks.md` beside its files: every ask he has made on it, all rounds, all threads, in his words. Every revision reply ticks the whole list, not just the latest note. One live file per deliverable; the version moves inside it.
26. SCOPE CHECK: before showing anything, map every change to an ask-list line; remove anything with no line. A section that exists live is copied from live, never mocked or filled with placeholders. While he is discussing (a question, or critique without a fix), discuss and build nothing; when he asks in his words, do it now with proof.

## FIX: bug protocol (every bug; depth matches the harm)
1 Stop the harm first. 2 Reproduce it. 3 Name the cause. 4 Fix the cause. 5 A test that fails on the old version. 6 Check live. 7 Report. Never retry blind.

## Before you show him anything
Run `node /mnt/project-files/standards/lint/amw-lint.js <your files>`. Any FAIL: fix it first (or mark the line `lint-ok: <reason>`). Paste the PASS line in your reply.
Site, page or anything interactive (mock-up, Hub screen, viewer, game page): run the Technical checker, `node /mnt/project-files/standards/tech-check/tech-check.js <file.html or url> --out <folder>`. It must say TECH-CHECK PASS (no errors, the page really scrolls when a person scrolls it, no jumpy scroll, animation or hover, no glow or aurora cut off into a hard edge, no layout shift, no sideways overflow, every picture showing (lazy ones, backgrounds and pictures inside tabs included), every link going somewhere real, page ends at the footer, and every piece of text legible: contrast measured from real pixels over gradients, glows and moving streams, no text under 12px) before he sees it. Run it on what he will open: the mock-up file or viewer AND, once live, the live URL with `--crawl` (every page the site links to). Paste the PASS line; read every warning, and a wide-screen paint warning means check it on his screen before calling it smooth.
TWEAK: `lint/keep-check.js tweak <before> <after>` (also `fresh`, `source`). Pictures: a render you look at, side by side.
Claims open with Proposed, Attempted, Implemented, Verified (proof named) or Blocked. Run `lint/report-check.js <reply>`. Every update to a deliverable carries its live link in the same message (his FLAG 21 Dec); report-check fails a reply without it.
Read-back or discussion reply: `lint/readback-check.js <his message> <reply>` must say READBACK PASS.

## After he reviews
Each correction or FLAG: a row in the project flag ledger (`standards/flag-ledger-v1.0.md`) the same turn, and a line in the crew learning ledger. Second time: a check (lint rule, rejected.txt, keep-check or test), run on the original mistake.
