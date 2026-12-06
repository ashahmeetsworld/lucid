# Scape · Story beats v0.1 · narrative check, round 1

7 Dec 2026 · separate checker (not the maker) · spec: /mnt/project-files/scape/qa/narrative-qa-v0.1.md
Read: story-beats-v0.1.md (+ PDF), story-bible-v0.12.md, his locked calls (memory: scape-story), demo v0.14 sources (story.js, story13.js, chores14.js, world.js, plus interact13.js and systems.js where beats live), act1-map-v0.14-small.png.
HIS calls are treated as fixed. Everything below works inside them. Touchstones are named by description only.

---

## 0 · Verdict on one page

**Overall: FAIL (round 1). The bones are strong. It fails on three Act 1 regions in the world memory test and three fixable beats.**

The ranch days, the haven road and Kindlewick are the best thing Scape has written: ordinary jobs, dry warm lines ("She'll know I don't mean it", "Mm. Nothing, is it."), and a death that comes out of a game of fetch. The hidden layer stays hidden in every beat title and story line. There are no warnings about the stones. The dog stays autonomous and is never in the party.

It fails for four reasons:
1. **The world memory test is a NO for the long road east and the big south forest, and borderline for the mound and the outskirts.** Act 1 needs a yes for every region.
2. **The ending of Act 1 (1.47, a letter in Grandma's hand) is too neat.** It answers the act's question with a coincidence and a postmark.
3. **Grandma's mystery gets too many clues too early** (1.18 photo, 1.S6 photo corner, 1.41 old woman goes quiet, 1.47 letter). The player is solving her before they miss her.
4. **Day 3 morning is too short in the build** (two stick throws, about a minute, then a jump to 5:20 pm). On paper it is right; in play the shock has nothing to land on.

Fix those, plus the build bugs in section 6, and Act 1 should pass in round 2.

### His five headline checks

| # | Check | Answer |
|---|---|---|
| 1 | Against his two touchstone RPGs' story beats | **Close on the lifetime-journey RPG**: growing up on screen, early loss, a pet that comes back changed, full-circle payoffs carried forward because you can't go back (whistle, collar, porch lamp, cairn stone). **Short of the small-town surreal RPG** in one way: in that kind of opening the hometown's people *change* each time you pass, and their small reactions to the hero's trouble carry the story. Here most locals are three-line loops. The rule is written down ("the land remembers you") but only about four beats use it (1.29 bowl, 1.S3 frog, 1.S9 flowers, the mended fence). |
| 2 | Episode/season of his cartoon touchstone | **Yes for Act 1 as a season.** Each day and each place has its own odd premise treated sincerely (a rooster boss fight, a frog sitting on a coin, a crier who "just likes saying it", a mound that hums since someone's nan's day). Day 3 is a true "the episode that stops being funny". Weakest: the mound and the long road, which play as corridors, not episodes. |
| 3 | Spirit-world film aura | **Yes, strongly.** Spirits are upset, not evil. Offerings at stumps, lanterns trimmed at a mound nobody enters, pale silent cattle at night, a town whose music lives in its cellar. The world existed before him. Risk: the Act 2 list of the gone that "nobody in charge wants to talk about" (2.03) drifts to genre conspiracy and away from this aura. |
| 4 | Coherence with world, lore and meaning | **Mostly coherent.** Confirmed contradictions are small and listed in section 2 (the stones are "forgotten" but the trail has ribbons, fresh flowers and cairns; every cairn in the build says BESS; the cabin letter is "a year old" in the beats and "years old, sun-bleached" in the build). The meaning layer is coherent and well hidden. Two build leaks: "The hearing ruin" on screen and the map label "the Hearing". |
| 5 | Events unfold naturally | **Days 1 to 3 and the road: yes.** Each step has a reason a boy would take it (errands, a dog bolting, a voice in the dark, asking around). **The end of Act 1: no.** The post rider finding him in Kindlewick with a letter from the city is a coincidence that does the story's job for it. |

### The maker's three flags

1. **Is Grandma's letter (1.47) too neat? Yes.** Three problems. *Logistics:* she vanished on day 3, and a few days later a letter in her hand arrives from a city that is "truly far from home". *Mystery:* it tells the player she is alive, well enough to write, and in the city, so Act 2 becomes "go and fetch her". *Theme:* the post rider was set up (1.12) as the man whose letters never reach anyone; having him deliver exactly the right letter at exactly the right time spends that. Fixes in 1.47 below.
2. **Does young Grandma's photo in the hall (1.18) say too much too early? Yes, as written.** It comes on day 2, before she is gone, so it answers a question the player hasn't asked. "A dog that looks a lot like his" also hints the dog is more than a dog a day before he dies, which softens the shock. Keep the hall and the photo wall; move the recognition later (see 1.18).
3. **Is the day 3 morning long enough before the shock? On paper yes, in the build no.** The sheet gives it two beats and the right tone ("No errands today", the roast, the bed for winter). The build fires the fight after the second throw (story13.js: `dam.n >= 2`), so it lasts about a minute, then jumps the clock to 17.3. The player needs 3 to 5 minutes of nothing happening, with one or two callbacks, so the calm feels like it will go on. Fixes in 1.20/1.21 below.

---

## 1 · Scores by region (dimensions used only)

Scored on the sheet as written. Where the build differs, the build score is in brackets. Pass = 4+ on every dimension used and a yes on the world memory test.

| Act 1 region | Beats | Dimensions used and scores | World memory | Verdict |
|---|---|---|---|---|
| The ranch, days 1 to 3 | 1.01–1.09, 1.19–1.26 | Progression 5 · Emotion 5 (build 3, day 3 too short) · Gameplay 5 · Tone 5 · Character 4 · Masterpiece 5 | **YES** | **Pass on paper.** Build fails Emotion until day 3 is fixed. |
| Haven road and first haven | 1.10–1.14, 1.18, 1.S1–S3, S6, S7, S10 | World 5 · Wonder 4 · Character 4 · Tone 5 · Theme (trusts the player) 3 | **YES** | **Fail on one beat**: 1.18 over-tells. Pass once it's moved. |
| The old stones and the spirit wood | 1.15–1.17, 1.S9, 1.S17, 1.S18 | Progression 5 · Wonder 5 · Emotion 4 · World cohesion 3 · Gameplay 5 | **YES, thin** (offering stump, bell, signpost, woodcutter; the big middle forest is empty) | **Fail on cohesion**: "forgotten" vs ribbons, fresh flowers, cairns. Easy fix. |
| The road after, and the Ranger | 1.27–1.33 | Character 5 · Emotion 5 · Progression 4 · Gameplay 4 (build 3: 1.27, 1.29, 1.33 not built; "press E" tip) | **YES** (it reuses the haven-road country, changed) | **Pass on paper.** |
| The mound | 1.34–1.37 | Gameplay 4 · Wonder 4 · Originality 4 · Theme 4 (build 3: "The hearing ruin" on screen) | **BORDERLINE**: the shack keeper, the bowls and the pond. Little to do outside the door. | **Conditional**: add one reason to come back (see 1.34). |
| The long road east | 1.38, 1.S14, 1.S16 | Progression 3 · Wonder 3 · World 4 | **NO** (build: nothing built; paper: three things on the longest walk in Act 1) | **Fail.** |
| Kindlewick and the Undercroft | 1.39–1.44 | World 5 · Tone 5 · Character 4 · Wonder 4 · Gameplay 4 (build: square only) | **YES** for the town | **Pass on paper.** |
| The outskirts, the door closes | 1.45–1.47 | Progression 4 · Theme 3 · Emotion 3 · Naturalness 3 | **NO yet** (three beats, no place) | **Fail**: 1.47 and thin ground. |
| The south forest (map, no beats) | none | n/a | **NO**: about a third of the Act 1 map with nothing in it | **Fail.** |

| Acts 2 and 3 (major beats only) | Coherence 4 · Progression 4 · Originality 3 (2.03 is a genre conspiracy; 2.11 open) | not judged for pass at this depth |
|---|---|---|

---

## 2 · Continuity audit

**Confirmed contradictions**

1. **Every cairn says BESS.** interact13.js gives every `cairn*` prop the same two lines, alternating by object id: "BESS. A GOOD MARE." and "People add a stone when they pass." There are about 15 cairns (the lookout, the stones trail, the mound, the heath). 1.S5 needs one grave and 1.S4 needs one cairn you add to. Right now there are about seven Besses, including on the way to the stones.
2. **The stones are "forgotten" (HIS), but the trail to them is cared for.** world.js places "warning cairns", a signboard, ribbons in the trees and an offering stump with fresh flowers along the overgrown trail. A forgotten place doesn't get fresh flowers. It can work as a mystery (one unknown person still remembers: 1.S9 "who keeps it fresh?"), but the sheet has to choose it on purpose, and "warning" cairns must not read as warnings.
3. **The cabin letter.** 1.12 says the post rider hands you a letter "a year old". The build's cabin mailbox already holds "a letter, years old, sun-bleached past reading". So there are two letters, and the sheet only knows about one.
4. **Day 3 clock.** Grandma says "back for tea" in the morning. The fight forces the hour to 17.3 right after two throws, and home is 18.9. The afternoon vanishes without a beat.

**Possible contradictions (need his eye)**

5. **Haven 1 and dungeon 1 "in either order" (HIS, round 5)** against **the dog bolting on the way home from the haven (HIS, 7 Dec)**. The chase needs the haven first. The later call probably replaces the earlier one, but the sheet should say so, so nobody rebuilds the free order.
6. **The Ranger and bells.** The first haven's bells "do the hour, slightly out of time" (interact13.js). If the Ranger ever walks into the first haven (1.27 asking around happens after he joins in some orders), he should react to those bells too, or 1.40 loses its "first night" force.
7. **Three "calls" objects in Act 1**: the brass bell that rings unshaken (1.S17), the bell on the beam (1.35), the carved whistle (1.36). Only the whistle has a payoff. Not wrong, but the brass bell will read as a dropped thread.

**Open questions (not faults)**: Grandma vanishing (Q2), the dog's name (Q1), the witch's reason (Q5), night (F). Leaned answers are consistent with the bible.

**Hidden layer and HIS rules check**: no frame word in any beat title or story line in the sheet or the PDF. No reference titles named. No "don't go there" lines about the stones in the sheet. The dog is never a party member. Leaks are build-side only (section 6).

---

## 3 · Per-beat notes (only where there is a defensible issue)

### 1.18 · The hall opens (DRAFT)
- **Works:** a room of old outland families is a perfect quiet room in the touchstone sense. "Nobody explains the photos" is right.
- **Issue (theme, pacing):** day 2, before she vanishes, the player is shown her young face and a dog like his. That answers questions not yet asked, and it hints the dog is uncanny the day before his death, which takes the edge off the shock.
- **Fixes:**
  1. Keep the photo wall on day 2, but make Grandma not recognisable yet: a young woman at the haven gate, a dog at her feet, faces half turned. No caption.
  2. The recognition comes in 1.27 (asking around after she's gone): one haven local stops at the wall with him and says "That's your gran, that one. Before your time." Same photo, now it hurts.
  3. Drop "a dog that looks a lot like his". Let the cabin corner (two cups, a hand, the tip of an ear) carry the dog thread on its own.

### Grandma's clue stack (1.18, 1.S6, 1.41, 1.47)
- **Issue:** four clues across Act 1, all pointing at "Grandma had a past and it's connected". The touchstones leave mysteries bigger than the story; four converging clues shrink this one.
- **Fix:** keep two in Act 1. Lean: the cabin photo corner (found by curiosity, explains nothing) and the hall photo after she's gone (1.18 fix 2). Move the old woman going quiet (1.41) to Act 2 or Act 3, or make her go quiet at *his* name instead of Grandma's, which is stranger and points nowhere.

### 1.20 / 1.21 · No errands today · Stick, splash, dog
- **Works:** the tone is exactly right. "He's earned it, the old bugger", the roast, the bed before winter. The shake-off "on purpose" is the moment people will remember.
- **Issue (build, emotion):** the fight starts at the second throw. A minute of calm can't sell a long future. The clock jump to evening makes the morning feel cut, not interrupted.
- **Fixes:**
  1. Trigger the fight only after the player has *stopped*: sat on the dam bank (a new 'to sit' spot), or thrown 4 to 6 times, and at least about 3 minutes in. Let the sun move on its own while they play, so it's late afternoon when the windmill stops. No jump.
  2. Two optional day-3-only callbacks on the way, each a few seconds: the windmill's "g'day" plays once without the five looks it usually needs (1.S11, so its silence in 1.22 is felt), and the dog digs up the day-1 stick by the kennel and carries it to the dam (1.04).
  3. One still moment: when you sit, he lies down beside you, head on your boot, favouring the back leg (1.19). No text, or one line. Then the reeds light up.

### 1.24 · The empty house (OPEN)
- **Works:** shawl, boots, cold kettle. Plain and right.
- **Issue (small, emotion through ordinary things):** the roast was set up as the long-future promise in 1.20 and isn't paid.
- **Fix:** the roast is on the bench, prepped, never put in. One look line. It says "she meant to be here" without saying anything.

### 1.16 · The old stones (HIS)
- **Works:** the trespass is born of love, which is the best version of his "dog runs in first".
- **Issue (light, for 2.10's payoff):** the player's input is "to grab the dog", so the touch is pure accident. 2.10 asks him to confess "what he did at the stones"; that needs a sliver of choice.
- **Fix (keeps his call):** one beat after the haul, "You don't take your hand away straight off." The player doesn't choose to break it, but he chose to stay a moment. That's what he'll lie about at 1.19.

### 1.34 · The humming mound (HIS)
- **Works:** offerings at a door nobody enters; "since my nan's day". Fighting by ear is a real mechanic, not a gimmick.
- **Issue (world memory):** outside the door there is little to come back for.
- **Fixes:**
  1. Give the shack keeper a small changing life: the lanterns she trims, a second line after the mound is cleared ("Quiet as anything now. I don't like it."), and her late husband's coat (the anchor button from 1.30 is already pencilled as maybe his, systems.js).
  2. The rain pond gets one thing of its own: something that only surfaces at night or after rain.

### 1.38 · The long road east, and 1.S14 / 1.S16
- **Works:** the ute radio playing music "from somewhere under the ground" is the best plant in Act 1. It ties the road to the Undercroft with no words.
- **Issue (world memory, the biggest one):** the longest walk in Act 1 has three things on paper and none in the build. His own note is "so much space where there's nothing really going on".
- **Fixes:**
  1. Build the three already written (ute radio, lost-property tree, surveyor) first. They're strong.
  2. Use the map's landmarks that exist and say nothing: the heath ruin (a waystation; who kept it?), the ford, the poplar mile. Give each one person or one changing thing, by the sheet's own 20-to-40-second rule.
  3. One place to stop: a camp or a roadhouse halfway, where the Ranger has a line he wouldn't say on the road (it's the natural home for 1.33's first camp).

### South forest (no beat)
- **Issue:** about a third of the Act 1 map, next to the ranch and the dam, has nothing. The maker's suggestion (put the night drover and stock route there) is right, but it depends on night design (section F), which is still open.
- **Fixes:** (1) decide F for Act 1 only, so the forest has a reason to exist; (2) give it one daytime landmark visible from the lookout (smoke from a camp, a fire tower, a fence line that goes in), so it's a mystery before it's content; (3) if neither fits Act 1, shrink it.

### 1.45–1.47 · The outskirts and the door
- **Works:** the grey orchard right after the dance (1.44 → 1.45) is the best contrast cut in the sheet. The travellers who can't agree whether the road is gone or goes on forever (1.46) is pure his-tone surreal.
- **Issue (1.47, naturalness and theme):** see flag 1. A letter in her hand, from the city, found by the right man at the right time.
- **Fixes (pick one):**
  1. **An old letter, not a new one.** The post rider brings a letter in Grandma's hand, but it's decades old, sent *from* the city *to* the empty cabin, and came back undelivered to the ranch, which is now empty too. It says she knew the city and the cabin, not where she is. It points the way without solving anything, and it pays off 1.12 instead of spending it.
  2. **No letter: Q3 B on its own.** Kindlewick has its own gone (the orchardist's son, the busker's uncle), the road west is grey, and everyone who still travels is heading to the city. He goes because everyone goes, and the city keeps the list (2.03). Bigger, quieter, and the Grandma question stays fully open.
  3. **Keep the letter but empty it.** An envelope in her hand, city postmark, nothing inside. Hope with a hook, and no answer.
  - Checker's lean: 1 + the grey road from 1.47. It keeps his full-circle love and the post rider's thread.

### 1.36 / 1.S17 / 1.35 · the whistle and the bells
- **Issue (light):** three call objects, one payoff. The brass bell will read as forgotten.
- **Fix:** either give the brass bell a payoff in Act 2 (it rings once more, unshaken, near the fourth haven before the whistle) or cut it from Act 1. Don't explain it either way.

### 2.03 · The list of the gone (DRAFT)
- **Works:** the cabin owner on the list and Grandma not on it is a great turn.
- **Issue (generic):** "nobody in charge wants to talk about why" is a stock cover-up. The spirit-world aura comes from customs, not conspiracies.
- **Fix:** make the list a custom of the city, not a secret: names read out somewhere at a set hour, a wall people touch on the way past, a clerk who has kept it forty years. The hard part isn't getting the list; it's that the city has made losing people ordinary.

---

## 4 · World memory test, region by region

"If the player spent another 20 hours in this world without progressing the main storyline, would there still be enough to make that time worthwhile?"

| Region | Verdict | Why |
|---|---|---|
| The ranch and home paddocks | **YES** | Chores, rooster, kennel, scarecrow hat, windmill, tin soldier, neighbour's hen, Bess, the dam. It also changes meaning after day 3 (grave, empty house, quiet windmill). |
| Haven road, lookout, well fork, first haven | **YES** | The richest country in Scape: beekeeper, birder, post rider, empty cabin, bread box, the well, the frog, the cairn, Lantern Lane's rooms, the library book nobody borrows, the kid and the grey fence. |
| East woods and the old stones | **YES, thin** | Offering stump, brass bell, signpost's fourth arm, woodcutter, the button. The big middle forest between the stones and the mound is empty. |
| The mound and rain pond | **BORDERLINE** | A dungeon door with a good keeper and not much else. One changing person and one night thing would make it a yes. |
| The long road east | **NO** | The longest walk, the fewest things. Three good written beats, none built. |
| Kindlewick | **YES** | A town with its own customs, music and a cat nobody can find. The Undercroft changing the square (1.44) is a reason to come back. |
| The outskirts | **NO (not yet a place)** | Three story beats, no ground. Needs the orchardist, the grey edge and at least one person who stays. |
| The south forest | **NO** | Empty. |

**Act 1 world memory test: NO** until the long road east, the outskirts and the south forest are yes, and the mound is lifted off the border.

---

## 5 · Benchmark against the reference DNA

- **Small-town surreal RPG** (the extraordinary in the ordinary, mundane moments made memorable): *met* on the ranch and the haven road. *Gap*: hometown people don't change across days. Give 4 or 5 locals a three-day mini-arc (the neighbour, the grocer, the drover, the woodcutter, the birder), one line per day, and a reaction after the dog dies. 1.29 (the woodcutter's bowl) is the model; there should be more like it.
- **Lifetime-journey RPG** (family, time, legacy, payoffs earned): *met*, strongly. The one-way acts make "things are carried" (1.26) a real choice. Keep 1.26 a quiet choice with no meter, as written.
- **Cartoon touchstone** (strange ideas treated sincerely, mysteries beyond the story): *met* in the side beats (frog, well, pots, surveyor, night drover, Oi the goat). Protect them from explanation. The sheet's note on Oi ("None. Leave it alone.") is exactly right.
- **Spirit-world film** (a world before the hero, customs, magic shown naturally): *met* in offerings, lanterns, the mound, Kindlewick's music. Watch 2.03 (see above) and the "dark door hums, you do not want to go in there alone" gate line (section 6).

**Masterpiece candidates** (moments people will talk about): the shake-off "on purpose" → "You carried him home"; the woodcutter's bowl put away; "Thought it'd be worse up close." / "Me too."; music coming up through the floor of the square; the travellers who can't agree whether the road is gone or endless.

---

## 6 · Implementation check (does the build deliver the beats?)

| Item | File | Issue | Fix |
|---|---|---|---|
| "The hearing ruin" on screen | story.js `LOOK_NAMES.hear` | Names a hidden frame (the maker flagged it too) | "The humming mound" |
| Map label "the mound: the Hearing" | act1-map-v0.14 | Internal map, but dev logs and decks use maps | Relabel the map before it's shown anywhere |
| BESS on every cairn | interact13.js `LOOKS.cairn` + `lookKey` | One grave and one cairn become about fifteen | Give the Bess cairn its own id and line; the lookout cairn gets the 'add a stone' line; the others get plain or no lines |
| Day 3 triggers after 2 throws, clock jumps to 17.3 | story13.js `dam.n >= 2`, `ambStart` | Calm too short; afternoon lost | See 1.20/1.21 fixes |
| "In a fight, press E mid-combo: the Ranger finishes it" | story.js Ranger join `tip('pass', ...)` | A "press X" sentence; his rule is that the hands learn without them | Use the keycap-at-the-moment approach from chores14.js the first time an opening appears |
| "The dark door hums. You do not want to go in there alone." / "You would rather not walk it alone." | story.js gate lines | Not a stones warning, but it tells the player a feeling and reads as a soft "don't go" | Make it physical: the boy stops at the door; the hum gets louder; a look line, no feeling word |
| 'warned' variant still in code | story13.js `STORY_VARIANT` | His call dropped warnings | Delete it (the maker flagged it too) |
| Cabin mailbox already holds a letter | story.js mailbox line | Two letters vs one in the sheet | Own it in 1.12: "another one, same hand", so letters pile up |
| Stones trail: ribbons, fresh flowers, "warning cairns" | world.js props | Conflicts with "forgotten" | Keep the stump as one person's mystery (1.S9); no lines that warn; fewer cairns |
| 1.18 hall photos, 1.27, 1.29, 1.33, 1.40 | not built | Fine for now | Build 1.29 and 1.40 early: cheap and high value |

---

## 7 · Prioritised fix list

1. **Rework 1.47** (letter too neat). Checker's lean: an old letter in her hand, sent from the city to the cabin, returned undelivered, plus the grey road west. Or Q3 B alone. *(Act 1's ending, his headline checks 4 and 5)*
2. **Make day 3's morning last** in the build: trigger the fight on sitting or after 4–6 throws and about 3 minutes; let the sun move instead of jumping; add the g'day and stick callbacks and the head-on-the-boot moment. *(his headline beat)*
3. **Fill the long road east** (ute radio, lost-property tree, surveyor first; then one person or changing thing per landmark; a halfway camp for 1.33). *(world memory: NO → YES)*
4. **Decide the south forest**: night content for Act 1 (needs a call on F), plus one daytime landmark seen from the lookout; or shrink it. *(world memory)*
5. **Move the Grandma recognition** from 1.18 (day 2) to 1.27 (after she's gone), drop "a dog that looks like his", and cut the Act 1 clue stack to two. *(theme: trust the player)*
6. **Make the outskirts a place**: the orchardist, the grey edge to walk, one person who stays. *(world memory)*
7. **Fix the BESS cairns** and reconcile the stones trail with "forgotten". *(cohesion, cheap)*
8. **Build-side hidden-layer and rule leaks**: rename "The hearing ruin", relabel the map, delete the 'warned' variant, swap the "press E" tip for a keycap, make the door lines physical. *(his rules)*
9. **Give 4 or 5 locals a three-day mini-arc** and a reaction after day 3, on the model of 1.29. *(small-town benchmark, world memory)*
10. **Small:** pay off the roast in 1.24; add the lingering hand in 1.16; decide the brass bell; turn 2.03's cover-up into a city custom; note in the sheet that the chase replaces "haven and dungeon in either order".

---

## 8 · Not flagged, on purpose

- The pacing of days 1 and 2. Slow is his call, and it earns day 3.
- Sense-based dungeons (sight, ear, scent) a sharp player might notice. That's "intentional, never explicit" working as designed: no names, only play.
- Oi the goat, Gerald, the frog. Absurdity with no meaning is part of the balance he asked for.
- Act 2 and 3 OPEN beats (2.11, 3.05, 3.08). His to shape with you.

*Process note (from memory, his 6 Dec rule "co-create, don't hand over"): the sheet hands over a full Act 1 and many Act 2/3 drafts. It's tagged DRAFT and "bin it freely", which helps. When taking this to him, it may land better one region at a time, starting with the three fails above, than as a 47-beat set.*
