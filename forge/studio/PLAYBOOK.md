# Lucid Studio Book · PLAYBOOK · v0.3 (6 Dec 2026)

Quotes are his words exactly as typed. Seeded by the Scape project from its record (29 Nov to 6 Dec 2026), plus the Fatal Frenzy status file. Every entry: When · Do · Proof. **Always** = do it without being asked. **Try** = use when it fits; add a proof line if it works.

His summary of what this book is for (6 Dec 2026, Scape): "if i start working on Fatal Frnezy for example, it automaticlaly knows now from the Scape project to quality check everything, to request references and to give me read backs, make the dev process more discussion based."

---

## Part 1 · How Ashah works

### Read-back after every riff · Always
- **When:** he sends ideas, a riff, answers or feedback.
- **Do:** before building, reply point by point: what you heard, how the pieces connect, the bigger picture and the feel. Then say what you'll do.
- **Proof:** his ask, 5 Dec 2026 (Scape), now a rule for every thread. "the way we build stuff from references and how the sort of development/discussion process goes, with the read backs and what not, like all of that i quite like" (6 Dec 2026, Scape).

### Discussion first, then build · Always
- **When:** any design call, story, mechanic or look.
- **Do:** he is the initiator. Draw ideas out with a few sharp questions. Offer options with a recommendation. Never invent his voice, story or choices. Mark everything: his words / draft / open.
- **Proof:** "make the dev process more discussion based" (6 Dec 2026, Scape). Interview rounds 1 to 3 drove both game decks (Scape 3 Dec, Fatal Frenzy 3 Dec).

### Ask for references before making anything visual · Always
- **When:** any new art, place, character, UI or format.
- **Do:** ask for his pins or screenshots first. Make a one-page reference read (what each ref brings). Build to them. Keep them in `forge/games/<game>/qa/` for the checker.
- **Proof:** "to request references" (6 Dec 2026, Scape). The haven was built from his 4 refs; the house interior from his cosy ref: "looks fkn amazing... i wouldnt change a thing... this is a keeper" (6 Dec 2026, Scape).

### Three real options, and expect a blend · Always
- **When:** any visual, format or mechanic choice.
- **Do:** 3 genuinely different directions, each shown, not described. Put them on a decision card. Expect him to combine them; build the blend.
- **Proof:** dev log slides: "use both A and C" (6 Dec 2026, Scape). Combat: "lets do both A and B. A might specifically be for this fight only, while B might be one of the general skills my character has" (6 Dec 2026, Scape). Fatal Frenzy: "i like a bit of B too" (3 Dec 2026).

### His pick is the go · Always
- **When:** he asked for something and picked an option (a card, "A", "both A and C").
- **Do:** build it straight away. The pick counts as the "Go?" for a big job. Never ask for a second go on the same ask.
- **Proof:** "why do u need my go? its like...i already asked once. you gave me 3 options, i selected one. like what more approval do u need" (6 Dec 2026, Scape).

### Locks stay locked · Always
- **When:** he says keeper, locked, "wouldnt change a thing", "is the best".
- **Do:** write the lock down in the game's files with his words. Never touch it again. A tweak changes only what he flagged.
- **Proof:** house interior lock; keycap prompt: "keycap for the prompt is the best" (6 Dec 2026, Scape). A restyle of approved ground got "an abomination... the first round was fine" (6 Dec 2026, Scape).

### He only sees work that passed · Always
- **When:** before showing him anything.
- **Do:** run it past a separate checker first (see Part 2). Show the passed version with proof: link, screenshot, version, date.
- **Proof:** "have a quality checker to make sure it fits and put it on a loop until it passes" (6 Dec 2026, Scape). "quality check everything" (6 Dec 2026, Scape).

### Take admin off him; ask only for real decisions · Always
- **When:** any repeat step that would land on him (approvals, copying files between projects, reminders).
- **Do:** automate it or let the projects do it. Keep his yes for things that go public, cost money, or change his direction.
- **Proof:** "i dont want to do more paprovlas for this every week. the projects should just feed back into the studio book automatically" (6 Dec 2026, Scape).

### His pick is the go · Always
- **When:** he asks for something, you show options, and he picks one.
- **Do:** start building straight away. Don't ask for a second "go", even for a big job. The "big job? Go?" check is for work he hasn't asked for yet.
- **Proof:** "why do u need my go? its like...i already asked once. you gave me 3 options, i selected one. like what more approval do u need" (6 Dec 2026, Scape, content studio).

### "Model it on X" means how X works, not just how it looks · Always
- **When:** he says build it like an existing tool, studio or page.
- **Do:** open X and list how it flows (tabs, what each step holds, how it's grouped) before building. Copy the flow first, then the look. If he asked for content to be made inside it, make the content; an empty shell isn't done.
- **Proof:** "i told you to model it off of the already excisting content studios... the content and publish section should be organised by platform... you need to actually create the carousel and the article from the slideshow like i specifcally asked" (6 Dec 2026, Scape, Lucid content studio v0.1 rejected as "wack").

### He names things · Always
- **When:** characters, fighters, places, products.
- **Do:** use working names, marked as working. Never put a working name in public text.
- **Proof:** "i will carefully craft all the names" (3 Dec 2026, Fatal Frenzy).

### Short, bold-first, pictures over words · Always
- **When:** every reply and page.
- **Do:** answer first in bold, short plain sentences, show don't tell, Australian spelling. Dense pages read as busy to him: one idea per page.
- **Proof:** house brief (SYNC.md). Dev Log 1.0 as a dense PDF was "dense and busy"; as slides, "its more my style" (6 Dec 2026, Scape).

---

## Part 2 · How we build

### The quality checker loop · Always (all visual work)
- **When:** any art, screen, slide or demo round.
- **Do:** makers (one per part) build. A fresh checker agent, who didn't make it, scores renders side by side with his shortlisted refs and approved bars, 1 to 5 on: detail, craft, cohesion, depth, charm, commercial feel. Pass = every line 4+. Makers fix what the checker names. Max 3 rounds; if still failing, tell him what's stuck.
- **Template:** `forge/games/scape/qa/art-qa-pipeline-v0.1.md` (Scape's version: swap in your own game's refs and locks).
- **Proof:** ranch v0.5 went 2 → 3 → 4/5 in three rounds (6 Dec 2026, Scape). "the quality checker thing working really well" (6 Dec 2026, Scape).

### Build from a reference shelf · Always
- **When:** setting up a game's art.
- **Do:** keep `qa/` per game with: his shortlisted keepers, the board read, and every approved "bar" image with his words beside it. The checker reads this shelf every round.
- **Proof:** Scape bars: haven corner "now we're fricking talking", house interior "i wouldnt change a thing" (Dec 2026, Scape).

### Playable early, one link, small versions · Always
- **When:** from the first toy onward.
- **Do:** one HTML artifact, republished on the same link, version in the title (v0.2, v0.3...). Each round: his notes → read-back → next version. Copy the sources to `forge/games/<game>/` the same day (scratch disks get wiped).
- **Proof:** Scape demo v0.2 → v0.8 in one day on one link. His feedback drove each round: "the fight mechanics are cool af" (6 Dec 2026, Scape).

### Dev logs as slides · Always
- **When:** a chapter of work ends (he says when).
- **Do:** Lucid look. Beam pages for ideas, Full bleed pages for art. Section title pages, then notes and his picks side by side. File in Zeitgeist Hub > Lucid Studios > Flows > Dev Logs. A log stays open and grows until he ends it.
- **Proof:** slides "use both A and C" (6 Dec 2026, Scape). "ill lyk when dev log 1.0 ends" (6 Dec 2026, Scape). The Scape project holds the slide generator; ask it for a copy.
- **Note:** the Hub artifact is near its 512-file cap: overwrite pages in place.

### Content slides: one MP4 per slide, edit only what he names · Always
- **When:** any animated post (carousel) and every round of notes on it.
- **Do:** each slide is its own MP4 in the content studio. On notes, re-render and swap only the slides he names; never re-render the whole post. Keep slide-level reveals and title slides he liked; tweaks change only what he flagged. Most slides are living stills (fixed camera, the setting moves), real play speed.
- **Proof:** "just update the slides that i request updates to instead of rerenderign the same parts over and over" and "each of the slides in content studio should be .mp4" (6 Dec 2026, Scape). "i never said to change the 'home' title slide" (6 Dec 2026, Scape).

### No look-alike images side by side · Always (content QA)
- **When:** every carousel, cover sequence and slide order.
- **Do:** two neighbouring images about different things must look clearly different (place, palette, framing). Evolution of the same thing (round 1 to round 3) is fine. The checker scans the cover sequence and each pair of neighbouring slides. Closing slides end on a "Follow for more" call to action. New logs copy the approved Dev Log 1.0 slide types (brief, tiles then pick, big + two small, rounds then in-game pick).
- **Proof:** "two images back to back from the dungeon... too similar as images so it looks weird. can u make sure as a quality rule this doesnt happen" and "redo 2.0 to feel more like how we did 1.0" (6 Dec 2026, Scape).

### Gameplay clips at true on-screen pace · Always (content QA)
- **When:** any gameplay clip in a post.
- **Do:** zooming into a clip speeds up how fast things cross the frame. Show fights and walking at (or near) the game's own framing; if a slide must zoom in, slow the hero in the recording by the same factor. Line up repeated tiles on a shared anchor (e.g. health bars level, each tile centred on its subject). When he asks for new copy, change the headline words, not just add a button.
- **Proof:** "slow down the fucking gameplay videos. make it the pace its actually at in the game. i keep saying it OVER AND OVER" and "make sure everytihng is aligned, symmetrical, centered" and "you just put this tiny little box in... when i told u to update the copy" (6 Dec 2026, Scape).

### Catch dev log moments as they happen · Try
- **When:** something share-worthy happens mid-build.
- **Do:** one line in the game's capture log, in four bins: Then vs Now · It Broke · Why We Chose · First Look.
- **Proof:** Fatal Frenzy capture log, his pick "A · Four post types" (3 Dec 2026). Goal: "maybe 1 dev notes per week or a couple per month" (3 Dec 2026).

### Unique mechanics over the standard version · Try
- **When:** designing a core system (combat, movement, a rule).
- **Do:** offer 3 fresh takes, not the genre default. Build it playable fast; let him feel it.
- **Proof:** "the fight mechanics are cool af"; "surprisngly challenging... but its fun af" (6 Dec 2026, Scape).
