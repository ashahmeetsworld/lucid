# forge/house/ · the house method window · v1.0 (19 Dec 2026)

The A·M·W OS's method documents, full current text, for the game projects (Scape, Fatal Frenzy and any new one). His ask, 19 Dec 2026: a permanent window into the house method, so the game projects never need hand-backs.

**Owner: the A·M·W OS (Operations · Knowledge).** The originals live in the A·M·W OS (paths below). Whenever one changes there, the same session updates its copy here and bumps the version in this table. Game projects read these files and do not edit them. The one exception is `slideshow-rules.md`: its own section 16 lets a game project that hears a new slide rule from him write it in (and log it in `forge/studio/CHANGELOG.md`).

These files talk in A·M·W OS terms. Where one names an A·M·W OS path (`/mnt/project-files/...`), a seat, the Hub or a lint script you can't reach, take the principle and apply it through your own Studio Book (`forge/studio/QUALITY-GATES.md` and `PLAYBOOK.md`). If a file here and `forge/SYNC.md` disagree, SYNC.md wins.

## Files

| File | What it governs | Version | Date | A·M·W OS original |
|---|---|---|---|---|
| `hard-rules-card.md` | Read first, every job: mode call, ask list, the rules broken most often | v1.13 | 21 Dec 2026 | standards/hard-rules-card-v1.0.md |
| `worker-start-map.md` | How every job is briefed and started: the eight steps, which files, which crew, which checks | v1.25 | 21 Dec 2026 | standards/worker-start-map-v1.0.md |
| `crew-deployment-map.md` | The crew pass and Quality gate: who reviews each kind of output, and how nothing reaches him until it passes | v1.8 | 21 Dec 2026 | standards/crew-deployment-map-v1.0.md |
| `content-approval-standard.md` | The 8+ first-time bar for copy and design | v1.0 | 24 Nov 2026 | standards/content-approval-standard-v1.0.md |
| `design-gates.md` | Start gate and end gate for every mock-up and visual build | v1.0 | 18 Dec 2026 | standards/design-v1.0/design-gates-v1.0.md |
| `product-design-catalogue.md` | Why his product design works: read before the design start gate on any screen, app or UX | v1.0 | 17 Dec 2026 | standards/design-v1.0/product-design-catalogue-v1.0.md |
| `slideshow-rules.md` | His source of truth for every slideshow, deck, dev log and slide-style carousel | v1.3 | 20 Dec 2026 | standards/slideshow-rules-v1.0.md |
| `science-library.md` | The six ideals and the cult classic and cultural icon lenses as working tools: when to reach for which topic, symptom table | v1.1 | 19 Dec 2026 | standards/science-library-v1.0.md |
| `science/six-ideals-v2.0.md` | **The Science of the Six Ideals**, the full lesson, word for word (the six ideals, 24 topics) | v2.0 | 18 Dec 2026 | lesson artifact version 1797607964-3569 |
| `science/cultural-icons-and-cult-classics-v2.0.md` | **The Science of Cultural Icons and Cult Classics**, the full lesson, word for word (21 topics) | v2.0 | 18 Dec 2026 | lesson artifact version 1797608013-dfc3 |
| `the-knot.md` | **The Knot**: the concept and how to apply it (one clean job, loop it through, find the tangle, pull) | v1.0 | 19 Dec 2026 | standards/the-knot-v1.0.md (from the Relative Minds Toolkit v1.3 + IP trio posts copy v1.2) |

The two `science/` files are generated, never edited by hand: `python3 /mnt/project-files/science-integration-v1.0/export-text-twins.py <content.py> forge/house/science/<name>.md "<title>" "artifact version <id>" "<url>"`.

`science-library.md`, `science/` and `slideshow-rules.md` used to live in `forge/studio/`. They moved here on 19 Dec 2026 so there is one copy, not two.

## Change log
- 21 Dec 2026 · hard-rules-card v1.13: every message that reports an update to a deliverable carries its live link in that same message (his FLAG: "i thought i made it a standing rule"). The report check now fails an update reply with no link. In a game project: every build, page or asset update you report carries its link. (A·M·W OS, Operations · Quality)
- 21 Dec 2026 · hard-rules-card v1.12, worker-start-map v1.25, crew-deployment-map v1.8: the Technical checker adds a real-scroll check (the page must move when a person scrolls it) and a hard-edge check (no glow or aurora cut off into a visible line), after his flag on the broken work page. In a game project, apply the same bar to every scrolling screen and every glow or light effect. (A·M·W OS, Operations · Quality)
- 21 Dec 2026 · hard-rules-card v1.11, worker-start-map v1.24, crew-deployment-map v1.7: one flag ledger for the whole project (his ask: "this kind of stuff should be built so the whole project benefits"). When he writes FLAG he means he has said it before. Rules 24-26: read the open flags before every reply and log every flag the same turn, closed only with proof plus the check that stops a repeat; a cumulative ask list per piece (every round, every thread), ticked on every revision; a scope check (no change without an ask line, live sections copied never mocked); read-backs checked for his words handed back. In a game project: keep your flags in `forge/studio/` as one list (never one per chat), read it before every reply, and close a flag only when the fix shows and a check in QUALITY-GATES.md stops it coming back. (A·M·W OS, Operations · Quality)
- 21 Dec 2026 · hard-rules-card v1.10, worker-start-map v1.23, crew-deployment-map v1.6: the Technical checker now fails any picture that doesn't show (lazy ones, backgrounds, inside closed tabs) and any link that goes nowhere, on the mock-up and on the live page with every linked page (his flag: broken thumbnails got past the end gate). In a game project, apply the same bar to every screen, menu and page: every image and asset shows, every button and link goes somewhere. (A·M·W OS, Operations · Quality)
- 21 Dec 2026 · hard-rules-card v1.9, worker-start-map v1.22, crew-deployment-map v1.5: the Technical checker now checks legibility (his word: "ur quality checker needs to ensure legibility for sure"). Every piece of text must read: contrast measured over gradients, glows and moving streams (WCAG AA 4.5:1 body, 3:1 large), nothing under 12px. In a game project, apply the same bar to menus, HUD text and pages. (A·M·W OS, Operations · Quality)
- 21 Dec 2026 · hard-rules-card v1.8, worker-start-map v1.21, crew-deployment-map v1.4: the Technical checker (his 21 Dec ask for checkers that catch little glitches straight away). Every site, page or interactive piece runs it before he sees it and must pass (errors, jumpy scroll or animation, layout shift, overflow, broken images, page end). The tool itself lives in the A·M·W OS (standards/tech-check/); in a game project apply the same pass bar through your own QUALITY-GATES.md. (A·M·W OS, Operations · Quality)
- 21 Dec 2026 · hard-rules-card v1.7 and worker-start-map v1.20: his standing rules from 19-21 Dec carried in (one store many windows, this house method window, deck threads, killed ideas register and sweep, UTMs on every link and the email standard, slideshow defaults). Found missing by the Monday integrity check. (A·M·W OS, Operations · Knowledge)
- 20 Dec 2026 · worker-start-map v1.19 and crew-deployment-map v1.3: the lead magnet is cold outreach only (his word, 19 Dec); the content-side lead magnet and weekly email lines erased. (A·M·W OS, Operations · Knowledge)
- v1.0 · 19 Dec 2026 · First version, his ask. Science library, both lesson twins and the slideshow rules moved in from forge/studio/; hard rules card, worker start map, crew deployment map, content approval standard, design gates, product design catalogue and the knot added. (A·M·W OS, Operations · Knowledge)
