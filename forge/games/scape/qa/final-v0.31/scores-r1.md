# Scape Act 1 · independent scores, round 1 · v0.31

Reviewer: separate checker. I didn't build any of this, and I read it all read-only. My lens: the cult-classic vision v1.0 (including §10 and the addendum), the Cult Classic Guide v1.0, narrative-qa v0.1 (the five headline checks and the dimensions that matter), the reset ledger v1.0, play notes v0.26, booklet v0.9, and the build itself (/tmp/v21/src). The bar is his: 9.0 or more, or more work is needed.

Not scored as open, because another helper is fixing them: everything in season-story.md (S1-1..S3, including "in spring", "the thing from the dam", the wick line, "Hasn't been for years"), season-run.md (B1 bell reset, B2 quest text, S3 a-h) and world-sweep.md. Where one of these touches a score, I mark it **being fixed** and score as if the fix has landed.

Scoring per episode: the episode bar (one secret feeling, one strange image carrying it, a lesson learned with him; the task is only a vehicle; it stands alone as a fable), the vision (wonder, strange-but-ordinary people, mood shifts nobody announces, time felt, symbolism never explained, "a childhood memory that never happened", "a little life lived"), the relevant narrative questions, and his notes.

| Ep | Title | Score | Why, in one line |
|---|---|---|---|
| 1 | Three days at the ranch (d1-2) | 8.8 | Warm, ordinary, the strange leaks in (violet light, bus woman). The dog is lovable but mostly scripted; the player has few ways to love him back. |
| 2 | The spirit wood | 8.5 | The stone breaking under his hand is a great image. Inside, the dungeon is a combat lesson more than a fable. |
| 3 | When things get crazy | 9.4 | Peak. Magpie with bus tickets, the 19-year bucket, rolling in something dead, porch afternoon, then the dam. Earned. |
| 4 | Visiting Hour | 8.8 | The hour as a rule is pure Scape, and "You've got her hands" lands. But the hour itself is three short "nobody knows her" lines; there's no image of searching. |
| 5 | The Tree on the Line | 9.2 | Funny, sad and exact. Forty years of notes, soup and salt. |
| 6 | The Night Bus | 9.3 | The best ghost in the season, and a real choice. The arrows hand off cleanly. (B1 being fixed.) |
| 7 | The Arrow Tree | 9.3 | Arrows that get higher as he grew; "She never once asked my name." A whole life in one image. |
| 8 | The Humming Dark | 9.0 | The dungeon bends the rules (hearing). The Ranger steps in front, a rhyme with the dog nobody says. Her lamp, cold. |
| 9 | The Cut | 9.3 | The founding tree, her line's arm cut, a shoot nobody planted. Lineage told by images, with no answers given. |
| 10 | Rain | 9.5 | The best episode for "time felt" and "a little life". Mars said once, his name gone over twice, a dog scratched under it. |
| 11 | Outlander Law | 9.1 | The car-door law, "It won't come out just to be thrown away", a fridge that bites. A coherent outland culture. |
| 12 | The Lighthouse | 9.2 | Lighting it for nobody; the logbook; lights on the fells. Slight risk of drag across the stair loops. |
| 13 | The Wax Carts | 9.0 | Under the cart, the star in the glass, her usual on his shelf. "She's late this year." The makers' row reads a bit like a list. |
| 14 | Lantern Night | 9.3 | Lanterns as an audience, a play with no last page, the heckler. Whimsy with sorrow under it. |
| 15 | The Grey Orchard | 8.6 | A strong feeling (tending something afraid), but it repeats 16's verb (sit till the light goes), and the keeper's lines loop word for word. |
| 16 | The Old One | 8.9 | A brave format break and a great creature. Blunted by 15's sit; the vision panel is a hard dithered rectangle. |
| 17 | Under the Square | 9.1 | Her kitchen as the lure that leads him wrong: "Your chair's pulled out for you." Grief as a dungeon rule. |
| 18 | Bad Papers | 8.7 | "The wet name comes off on your thumb" is great, but the town turning on him is mostly told (council, runner), not felt through anyone he knows. |
| 19 | Daylight | 9.4 | Tiny smugglers arguing about the sky; the littlest one's hand in the daylight. A pure fable. |
| 20 | The Port | 9.1 | "...You do it too." The chalk "comes off for her. It always would have." The debt pays out cleanly. |
| 21 | Across Anyway | 9.2 | Her lamp lit on the bow with the keeper's measure; steered by his light; a dog on the shore, then not. Lands. |
| **Season** | **Act 1** | **8.8** | It reads like a real season, and the finale lands. It fails the world-memory test between episodes, and the dog-love in M1 is thinner than the loss asks for. |

Average across the episodes: 9.07. Under 9.0: eps 1, 2, 4, 15, 16, 18, and the season.

---

## Per-episode notes

### E01 · Three days at the ranch (days 1-2) · 8.8 · LOCKED, flag only
- **Works.**
  - Grandma calls from the yard.
  - Chores teach the hands.
  - The rooster quick-time moment.
  - The bus woman's tomatoes in tins (story17.js:128).
  - The violet light and the dog going stiff (story13.js:155-157).
  - The dog leading the errands.
- **What holds it under 9 (the vision's "make players actually love that dog through ordinary little interactions"):**
  - **Patting.** The player can only pat him when he's asleep at the fire (story13.js:146; two lines).
  - **Fetch.** It's three rotating lines (story13.js:132), and only at two spots (story13.js:142-143: the yard at 150,172, and the dam).
  - **No care ritual.** There's no feeding him, no water bowl, nothing he does back to the boy unprompted during the day (no nose under the hand, no stealing his spot).
  - **No name until ep 10.** The kennel-sign naming (booklet 1.05) is still "part built" (no paint interaction in the code). Ep 10's "Mars" carries this beautifully, but only for players who already loved him.
- **Recommendations for the owner (locked, so his call):**
  1. Let the player pat him any time by day, with a handful of varied reactions (leans in; rolls over; ignores you for the rooster).
  2. One tiny care ritual on days 1-2: his bowl by the kennel, filled at the pump, or him waiting at the bedroom door in the morning.
  3. Decide the kennel-sign naming. A faded sign the boy never repaints is also a valid, sadder choice.

### E02 · The spirit wood · 8.5 · LOCKED, flag only
- **Works.**
  - The ring of stones, found and not warned about.
  - "You pulled away. It broke anyway. It's warm now." (story17.js:261) is the season's best hidden-frame image.
  - The dog too scared to follow.
- **Under 9.** Inside the wood it's a tutorial ("read it, then hit it", "X is calm" hints, story.js:442). There's no strange-but-ordinary moment down there and no image that carries the guilt. It is the one episode a player wouldn't retell.
- **Flag (his call):**
  - one wordless beat in the wood after the last calm: a spirit sinking into the ground the way the dam ones do into the reeds (story17.js:407 already has the language);
  - or the dog's bark heard from above, faint, the whole time.

### E03 · When things get crazy · 9.4
- All in k31.js plus the dam.
- What lifts it is the ordinary day before the loss: "looking at me like I owe him money" (k31.js:19), "He and the magpie look at each other for a long time" (k31.js:65), and "He sleeps on your foot and smells terrible" (k31.js:74).
- The magpie's bus tickets pay off in Act 1 texture.
- Protect it.

### E04 · Visiting Hour · 8.8
- **Works.**
  - "Nothing personal. It's the same for everyone with no name on the wall." (k32.js:52)
  - The bench sleep: "a cart goes past and the driver nods, like you live there" (k32.js:65).
  - The button seller: "You've got her hands" (k32.js:74).
  - The bell, with people stepping into doorways "like it's weather" (k32.js:78).
- **Under 9.** The hour itself (VHF32, k32.js:89-92) is three people answering the same question with "no". There's no image of him looking for her. The haven's carved family wall exists (haven17.js:116-118, hall17), but it isn't part of the hour. So the secret feeling (not belonging, a clock running out) is told by the guards, not found by the player.
- **Fixes:**
  1. During the hour, let him reach the name wall (or a public panel of it by the gate) and look for her. Something like "You don't know which branch to look on". Then the bell. This plants the ep 9 cut-arm payoff by image. Where: k32.js near VHF32, a look interaction gated on `m2On() && vhOpen()`.
  2. Make the hour felt as time: a shadow, or the handbell-ringer visibly walking her round while he talks. Each talk already costs 0.17h (k32.js:92); show it.
  3. (Being fixed: B1, and "Mind the bell" at k32.js:90.)

### E05 · The Tree on the Line · 9.2
- The insult relay escalates (k32.js:94-101), "Our dads didn't. Seemed rude to stop." (k32.js:134), and the soup-and-salt turn (k32.js:120-144).
- Exactly the vision's "funny moment you think about later". B2 (quest text) is being fixed.

### E06 · The Night Bus · 9.3
- The quiet wait, people "who don't quite touch the seats" (k32.js:177), and the choice.
- "He always did say I'd catch my death out here." (k32.js:183)
- The arrows. Mood shifts with no announcement.

### E07 · The Arrow Tree · 9.3
- "like whoever shot them got taller" (k33.js:293), "Don't count them" (k33.js:305), "She never once asked my name" (k33.js:308), and the blue cloth knotted "the way she knots everything" (k33.js:329).
- A Ranger introduction built from the world. It answers his note 23 well.

### E08 · The Humming Dark · 9.0
- The dungeon bends the rule (hearing). Wobble means scared and climbing means hunting (k34.js:125-129), and the final lunge comes from behind with the Ranger in front (k34.js:113). That rhymes with the dog without saying so.
- The lamp: "A long wick only makes smoke, she said." (k34.js:166)
- At the floor of 9. One nit: the bell "off to the north" (k34.js:144) reads as a nudge, but it's diegetic, so it's fine.
- ("The thing from the dam" line being fixed.)

### E09 · The Cut · 9.3
- The room under the founding tree (k35.js:77-97), the cut arm, the shoot "nobody planted", and "You put one finger next to the shoot. Not on it." (k35.js:98)
- The lineage mystery he asked for (note 5), all in images.
- (Trims being fixed: "then all at once", "owed her money".)

### E10 · Rain · 9.5
- The season's heart:
  - the hand going down "to where a head always was in a storm" (k36.js:402);
  - "It sounds smaller than he was." (k36.js:403);
  - the name gone over twice "so the rain can't have it", and "Last time you saw it written anywhere, somebody had cut it through" (k36.js:383);
  - the dog scratched under it (k36.js:384).
- Time is felt (the kettle, the chair, then its cushion).

### E11 · Outlander Law · 9.1
- The car-door law (k37.js:163-164), names left on the road, "It won't come out just to be thrown away" (k37.js:179), "Debt's not a bad thing. Means somebody's expecting you." (k37.js:155)
- A real outland culture. (drum37 being fixed.)

### E12 · The Lighthouse · 9.2
- "Ships'd think there was nothing here. Can't have that." (k38.js:133)
- The logbook "No ships again" (k38.js:175-177), "My dad lit her for nobody too" (k38.js:140), and the measure "For your own light" (k38.js:162).
- Watch the pacing: three fills on night one plus night two is a lot of stairs. The rotating step lines (k38.js:180-181) help.

### E13 · The Wax Carts · 9.0
- The lampwright scene (k40.js:503-517) is one of the season's best: "Haggled me down... Then left the difference in my till", "She's late this year", "You open your mouth to tell him."
- What keeps it at 9.0 rather than higher is the makers' row (k40.js:460-468), which plays as a list of one-liners. (The "Nobody looks", "Mind the skein" garble and "Her line" text are being fixed.)

### E14 · Lantern Night · 9.3
- Lanterns as the audience (k41.js:198-199), the heckler, the three improvised endings, and "...Wrong ending. She says it quieter than the rest." (k41.js:223)
- "They used to come back. All of them." (k41.js:238) Whimsy with sorrow under it, done right.

### E15 · The Grey Orchard · 8.6
- **Works.**
  - "a photo of an orchard someone left out in the sun" (k42.js:165).
  - Lanterns "like people sitting by a bed in a hospital" (k42.js:170).
  - The carry-and-hum mechanic, a real callback to the scared hum of ep 8.
  - "My nan built that" (k42.js:185).
  - "You had the tune wrong." "There's no tune." "Still wrong." (k42.js:186)
- **Under 9.**
  1. The keeper's lines repeat word for word. "A row closer. Same as yesterday, only greyer. / I don't mind the grey... / Birds don't sing in it." is the same triplet at k42.js:173, 175 and 180. It reads as a loop, not a person.
  2. The sit at k42.js:182 ("You sit with her... the light goes off the fells") hands off straight into ep 16's dusk-to-dark sit. That spends 16's format break.
  3. The secret feeling (tending something afraid) is strong, but the lesson isn't marked by any change in him. Nothing in the end beat shows he's learned to be still.
- **Fixes:**
  1. Give the keeper one changed line per state (before the hive, while you carry it, after it's in the wall) instead of the repeated triplet (k42.js:173-180).
  2. Shorten the dusk sit to one line and go straight to the night (k42.js:182). Keep the long sit for 16 alone. (Season-story O2 agrees.)
  3. At dawn, a tiny wordless after-image: the boy standing still by the wall with his hand on the stone, and the Ranger copying him. Where: the dawn card near k42.js:188-191.

### E16 · The Old One · 8.9
- **Works.** The creature (shot qa/m6-ep16/03-eye-shore.png) is the season's strongest pure-wonder image. No words. The eye opening on the boy. A sea it remembers, which rhymes with the ferry.
- **Under 9.**
  - It follows 15's sit (above).
  - The vision panel is a hard-edged dithered rectangle floating over the grass (same shot). It reads as a UI window, not as the creature's memory.
  - The walker after the stones (season-story O5) can be read as Grandma leaving on purpose. That reading is allowed but risky; see flags.
- **Fixes:**
  1. Fix 15's sit (above).
  2. Shape the vision panel. Let the pictures rise in the water by its head, or inside its translucent body, instead of in a rectangle (k43.js:111-154, the mask canvas). Nothing new, just a different mask shape and position.

### E17 · Under the Square · 9.1
- Warm arches that lead wrong, her kitchen: "The kettle ticks. And ticks. It doesn't come to the boil." (k44.js:193), "The cardigan sits up." (k44.js:194), "Not hers. It never was." (k44.js:201)
- The stone ring cut round the lid: "Same as the ring on the hill at home." (k44.js:217), never explained.
- The square full of night things, with blame. ("The thing from the dam" line being fixed.)

### E18 · Bad Papers · 8.7
- **Works.**
  - The wet sheets.
  - "Somebody who's not using it." (k45.js:129)
  - "The wet name comes off on your thumb." (k45.js:137)
  - The number tag.
  - The witch's ribbon crate with the badge unpicked (k45.js:163-169), and "Dad got one of those. A crate. Smaller." (k45.js:167)
- **Under 9.** The town that welcomed him (13-14) turns on him through institutions: the council runner, "Shut's shut" (k45.js:150-160). Nobody he met says or does anything. The feeling of being made a stranger by a place you started to love isn't put in anyone's hands. It's also the most plot-carrying episode (ferry, papers, gates). (The after-midnight timing and "dry" to "clear" are being fixed.)
- **Fixes:**
  1. On the walk to the south gate, one known face turns away. For example, the lantern-lighter skips the hook nearest them, or the troupe wagon is shut with the stranger's coat (k41.js:178 "The coat's on the hook") gone from its hook. One look line, no dialogue. Where: k45.js, a look interaction on the route.
  2. Let the papers choice echo once at the gate. With the name, the captain reads it and the boy almost doesn't answer to it. With the tag, the captain says the number out loud. Where: k45.js:147-148.

### E19 · Daylight · 9.4
- The sky toll (k46.js:131-152), "Fog's a cloud that's come down for a sit", "And you all go inside" (k46.js:151), the painted sky with a handle (k46.js:182-189), and the littlest one's hand in the light (k46.js:219-220).
- The season's best fable. Strange people treating their existence as ordinary.

### E20 · The Port · 9.1
- The haven couple waiting since noon, mirroring his ep 4 (k47.js:171-177).
- The kid in the rope: "...You do it too." (k47.js:197)
- "It comes off for her. It always would have." (k47.js:226)
- The arrow in the rafters "like it's always been there" (k47.js:221).
- (The plank and jetty fixes are being done.)

### E21 · Across Anyway · 9.2
- "A dog, somewhere on the shore. Then not." (k48.js:123)
- Steered by his light (k48.js:135-137, being fixed).
- The city hint stays light (k48.js:141).
- The lamp lit with the measure (k48.js:146-152).
- Six panels of time at sea (shot m8-ep21/cargo-18-cross-3.png: one lamp, a big sea, a dusk sky).
- It lands, and it explains the five years.
- The deck look-back (k48.js:158-165) is the right length.

---

## Season · 8.8

- **Like a real season of a show? Yes.**
  - Each episode has its own premise, played straight.
  - Two strands escalate together: where she went (the pull), and the night getting worse (the push).
  - Set-ups pay off: lamp 8→9→13→21, measure 12→21, arrow 7→20, chalk 11→20, papers 4→9→18→20.
  - The mood swings well: funny in 5/11/14/19, heavy in 6/9/12/18, quiet in 10/16.
- **Does the finale land? Yes.**
- **Hidden frame:** never said.
- **Grandma:** never hints.
- **What keeps the season under 9:**
  1. **The world-memory test fails between episodes.** The bus stop, the arrow tree, the container, the overpass and the lighthouse are each one-shots. After their episode, the land between them goes quiet. "Would 20 idle hours be worth it?" is a yes inside Kindlewick and the port, and a no on the road. Within scope, the fix is after-states, not new places: each one-shot gets one changed look line and one changed person line for later passes. Examples: flowers or the greyer woman on the bench; the arrow gap where his came out; his name on the container door, with a new name under it; the keeper's "lit again, every night"; the overpass fire with a new hubcap. (k32/k33/k36/k37/k38, after the done flags.)
  2. **The dog after day 3 is carried by two moments** (10, 21). The Act 2 embrace needs him present in the middle of the season as absence. One wordless reflex in a middle episode would do it: the boy's hand dropping beside his knee at the Kindlewick bells or the lanterns, the gesture from k36.js:402, without the name. Where: k41 (the lanterns sitting down) or k44 (her kitchen: "the rug by the stove, nothing on it").
  3. **The Ranger's fear never shows** (season-story O4). It was built: k25.js:68-72 has him under the wall with his hands over his ears at the bells, and the boy standing with him in silence. k40.js:568 then marks it done so it never plays in the rebuilt season. **Restore that existing beat** once, on the ep 13 dusk bell or on any later Kindlewick night. It costs nothing new and plants his feeling without naming it.
  4. Episodes 15 and 16 share a verb (see 15).

**The world-memory test:** yes for Kindlewick and the port, not yet for the road. That's the single biggest lift for the season score.

---

## Fix list (under 9.0, smallest changes, all within locks and scope)

| Ep | Change | Where |
|---|---|---|
| 4 | Let him search the name wall during the hour ("which branch?"), then the bell | k32.js by VHF32 (:89) |
| 4 | Make the hour visibly run: the bell-ringer or a shadow moves as he talks | k32.js:92 |
| 15 | Vary the keeper's lines per state, no repeated triplet | k42.js:173-180 |
| 15 | Cut the dusk sit to one line; keep the long sit for 16 | k42.js:182 |
| 15 | Dawn after-image: his hand on the warm stone, still; the Ranger copies him | k42.js:188-191 |
| 16 | Show the visions in the water or its body, not a dithered rectangle | k43.js:111-154 |
| 18 | One known Kindlewick face or object turns away on the walk to the gate | k45.js, look on the route |
| 18 | The name or number echoes at the gate (he almost doesn't answer to it) | k45.js:147-148 |
| Season | After-state lines for the road's one-shots (bus stop, arrow tree, container, overpass, lighthouse) | k32/k33/k36/k37/k38 |
| Season | Restore the Ranger bells beat already built in k25 (it's switched off at k40:568) | k25.js:67-72, k40.js:568 |
| Season | One wordless dog-absence reflex in 14 or 17 (hand to the knee; the empty rug by her stove) | k41 or k44 |

Eps 1-2 are under 9, but they're locked. See the flags.

---

## Flag to the owner, not fix

1. **Love the dog (days 1-2, locked).** The ordinary interactions are thin: a pat only at the fire (story13.js:146), fetch with three lines (:132), no care ritual, and no name until ep 10. Options: daytime pat reactions; one ritual (his bowl, or waiting at the door); decide the kennel-sign naming (booklet 1.05, part built). His call.
2. **Spirit wood inner beat (ep 2, locked).** The dungeon plays as a tutorial. One wordless image inside it would make it a fable. His call.
3. **The walker in ep 16** (season-story O5) can be read as Grandma leaving on purpose. It's never said, so it's within the lock, but it narrows the readings. Decide whether the picture should read as long ago (old-world clothes, a different light).
4. **Kindlewick Low Lanes at night** (k40.js:584-586): a bare shoulder, a ribbon, hair let down "pin by pin". It fits the appetite haven, but the hero is about 13, and this is the most adult note in Act 1. His call on tone.
5. **Animal names.** Dawn the hen (k32.js:97, 132), BESS the mare (interact13.js:70), and Gerald the lizard (story13.js:312, in an older road-folk set gated on `story.called`; check whether it's still live). These aren't person names, but check them against the "no names" rule.
6. **Stale lore in old road folk** (story13.js:311: "a lady by the mound who trims the lanterns"). If that set can still trigger, it contradicts the season. Confirm it's dead.
7. **"Fathers everywhere"** (season-story O3) and the boy's own parents' silence: is it a seed or a gap? His call.
8. **Pacing in 9-12** (heavy, heavy, light, heavy) is acceptable, but it's the season's longest stretch without a laugh. If he feels a dip there in play, ep 11's fridge and the Spoon gag are where to lean.
9. **The ending idea (ledger 27)** is still a TALK item. The Act 1 finale doesn't block it.

## Memory note
Nothing came from memory. All facts here are from the files listed at the top.
