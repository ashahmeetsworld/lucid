# Scape Act 1 · final pass, check 2 · the season as one story · v0.31

Separate narrative checker. Read: narrative-qa-v0.1 (bank, memory test, LOCKED list), season-map-v0.2, story-beats-v0.9, the four milestone checker reports (M2, M3M4, M5M6, M7M8), and every say2/card/caption string in k31-k48 (dumped per file and read in episode order). Source not edited. Nothing that an earlier checker already fixed is repeated here.

## Verdict: PASS as one story. Three continuity breaks to fix before the playthrough.

As one story, the 21 episodes work. Every hand-off has a cause, and none relies on a nudge. The pull (where she went) and the push (the night getting worse behind him) escalate together: pale things on the highway (6), "more every night" (7), the ring of eyes round the lighthouse (12), night things through the orchard fence (15), a square full of them (17). Then the season ends on leaving, as he asked.

**His locked calls all hold:**
- **Grandma.** Every witness agrees about her, and none of them gives a hint or an order. "Didn't ask. You didn't, with her." (5), "She never once asked my name." (7), "Always paid in coin, never in talk." (13), and "She's late this year." (13), which is the best proof in the season that she never meant to leave.
- **The hidden frame is never said.** "The one that broke" is already gone from 17. "rot" is never spoken in game. "Root" is gone.
- **Mars.** He is named once, in 10, and nobody names the frame.
- **Names and spelling.** No person names, Australian spelling throughout, and no hidden-frame words.
- **The ending.** It leaves on a light "they know about that over there".

**Rhythm.** The spread is good: funny in 5, 11, 14 and 19; heavy in 6, 9, 12 and 18; quiet in 10 and 16. Two soft spots:
- 9, 10 and 12 lean heavy, with only 11 as a breath between them.
- 15 and 16 both end on the same verb, sitting with someone till the light goes. That blunts 16's format break (see the observations below).

**Set-ups and pay-offs.**
- Lamp: 8 → 9 → 13 → 21. Paid.
- Measure: 12 → 21. Paid.
- Arrow: 7 → 20, cargo branch. Paid.
- Chalk: 11 → 20. Paid.
- Papers: 4 → 9 → 18 → 20 → 21. Paid.
- Stones: 2 → 16 → 17. Seeded, never explained. Correct.
- Her name-wall absence (4) → her cut arm of the tree (9): a quiet, earned pay-off.
- **One loose end:** the lampwright's parcel (her usual: a tin of oil and two wicks, "Tell her the wicks are better this year") is carried from 13 and never touched again (S2-2).

**Voices.**
- The Ranger is the same man across all eight makers: dry, short, fond.
- The witch is the same girl from the heckle (14) to "I don't like boats" (21).
- Grandma speaks only in M1 and in remembered lines ("A long wick only makes smoke, she said."). Everyone else's picture of her matches.

**World memory test: YES for the episodes, NOT YET for 20 idle hours.**
- Kindlewick (makers, Low Lanes, stage, orchard) and the port (shed, cook, favour house, net mender) would hold a player.
- The outlands between the havens don't yet. The arrow tree, the container, the overpass, the lighthouse and the bus stop are each one-shot. The booklet's drafted webs (surveyor, lost-property tree, roadhouse, south forest, night drover) are the ground that would carry the test, and they're still unbuilt. See O1.

---

## S1 · Continuity breaks (fix)

**S1-1 · 17 → 18: the square fills with night things, then 18 says it was water.**
Ep 17 shows "Night things, dozens, drifting between the stalls". There is no water. The season map's "flooded by night things" was a figure of speech, and the 18 maker took it literally.
- k45.js:120 now: `['papermaker', 'I heard about the square. Water up to the stalls, and everyone saying it came up after you lot did.'],`
  Replace with: `['papermaker', 'I heard about the square. Night things up to the stalls, and everyone saying they came up after you lot did.'],`
- k45.js:158 now: `'(He reads it twice.) ...Every gate. Till the square\'s dry. In or out.'`
  Replace with: `'(He reads it twice.) ...Every gate. Till the square\'s clear. In or out.'`

**S1-2 · 13: the quest text still describes the placeholder gift, and it misreads as lineage.**
The settled gift is a parcel (her usual). The quest line still says "Her line", which was the old order-book placeholder. In a season where "your line" means family (9: "your gran's lot"; 18: "Your line's got nothing on paper"), "Her line, folded in your pocket" reads as if the lampwright handed him her family.
- k40.js:533 now: `'Kindlewick. Her line, folded in your pocket.'`
  Replace with: `'Kindlewick. Her usual, wrapped, in your pack.'`
- k40.js:535 now: `return 'Her line, in your hand.';`
  Replace with: `return 'Her usual, in your hands.';`

**S1-3 · 21: "Hasn't been for years" contradicts 41 years of it lit every night.**
The player has just spent two nights hearing that the lighthouse is always lit, so "Hasn't been for years" reads as an error. "Never has been" keeps the magic (the light only reached the sea the night he kept it) without the contradiction. "Last month" is also loose: eps 12 to 21 cover about a week, and the payoff needs to land unmistakably on his night.
- k48.js:137 now: `['hand48', 'There\'s no light up there. Hasn\'t been for years.'],`
  Replace with: `['hand48', 'There\'s no light up there. Never has been.'],`
- k48.js:135 now: `['hand48', 'Had a night last month, black as the hold. No moon. Lost the shore altogether.'],`
  Replace with: `['hand48', 'Had a night not long back, black as the hold. No moon. Lost the shore altogether.'],`

## S2 · Season-level weak spots (fix)

**S2-1 · 8 and 17: "The thing from the dam" reads as the creature that killed Mars.**
Both lines mean the dream slip waking. In 17, though, the line plays mid-fight with her pale stove, straight after "That's what's been coming up". A player will reasonably read it as: the thing that killed my dog is the leak. That welds Mars's death to the rot in words, which nobody should do.
- k34.js:161 now: `say('The thing from the dam. It\'s woken up.', 3.2)`
  Replace with: `say('Like at the dam. It\'s woken up.', 3.2)`
- k44.js:227 now: `say('The thing from the dam. It\'s back.', 3)`
  Replace with: `say('Like at the dam. Again.', 3)`

**S2-2 · 21: her usual is never opened, and the wick thread is left hanging.**
The season builds a wick thread three times:
- Her wick, "trimmed short and square" (8).
- The keeper's "trim it square, not too short" (12).
- The lampwright's "the wicks are better this year" (13).

The finale lights her old wick. One line closes all three and pays off the parcel without suggesting she planned anything. It's a pure addition.
- k48.js lamp48(), now: `['boy', 'The wick takes it slowly. Then all at once.'],`
  Insert immediately before it: `...(items.has('line40') ? [['boy', 'One of her new wicks, out of the waxed paper. Better this year, he said. You trim it square, not too short.']] : []),`

**S2-3 · 15: "in spring" dates the grey to before the stones broke.**
His frame is that it got out when the stones broke under his hand. The ranch days are high summer (dam swim, tomatoes, plums). The hive-keeper's "in spring" tells a careful player the rot was already out months earlier, so the frame quietly stops adding up. Drop the date and keep the image.
- k42.js:177 now: `['mend26', 'It came over from the far trees in spring. Not dead. Grey. Like it\'s finished with being anything.'],`
  Replace with: `['mend26', 'It came over from the far trees. Not dead. Grey. Like it\'s finished with being anything.'],`
- Booklet story-beats-v0.9.md:258 now: `The grey came in spring, a row closer every morning.`
  Replace with: `The grey came over from the far trees, a row closer every morning.`

**S2-4 · 9 spends the finale's last beat, and 9 borrows Grandma's joke.**
- The finale's "The wick takes it slowly. Then all at once." is the season's last sensory beat. Ep 9 has already used it ("one at a time, then all at once"), and so has 10, in reverse.
  k35.js:67 now: `'You sit under the fig with your backs to the wall. He sleeps sitting up. The stars come out one at a time, then all at once.'`
  Replace with: `'You sit under the fig with your backs to the wall. He sleeps sitting up. The stars come out one at a time.'`
- "like the grass owed her money" echoes Grandma's own day-3 line ("looking at me like I owe him money"), which is locked. Two makers reaching for the same joke reads as a tic, not a rhyme.
  k35.js:97 now: `with a hook, like the grass owed her money. Then one week she didn\'t.`
  Replace with: `with a hook, like the grass had cheeked her. Then one week she didn\'t.`

## S3 · Small (fix if cheap)

- **"Everyone does" is a season tic (10, 11 ×2, 14, 20 ×2).** Keep 10 ("Put your name on. Everyone does."), which is the rule of the door. Two trims:
  - k47.js:182 now: `'Thought you\'d come through here. Everyone does, in the end.'`. Replace with: `'Thought you\'d turn up here, sooner or later.'`
  - k37.js:171 now: `'Tinned peaches. Fingers. Everyone does.'`. Replace with: `'Tinned peaches. Fingers. No spoons, we\'ve got a Spoon.'`. Only use this if the Spoon gag plays before it (see the M3M4 line-order note). Otherwise just use `'Tinned peaches. Fingers.'`
- **"Mind ..." in eps 4, 5 and 10.** Later checkers trimmed it in 9 to 19, but it was never trimmed here, and these three episodes carry 8 of the remaining 18.
  - k32.js:90 now: `'Visiting, are you? Lovely. Mind the bell, love.'`. Replace with: `'Visiting, are you? Lovely. Bell\'s at one, love.'`
  - k36.js:409 now: `'Mind how you go, you two.'`. Replace with: `'Go careful, you two.'`
- **9 and 10 repeat the same quest text.** "East, then. I know the road. Mostly." (9) is followed by the quest line "East, then. He knows the road. Mostly." (10). k36.js:481 `'East, then. He knows the road. Mostly.'` becomes: `'East. He knows the road.'`
- **Still open from M5M6 S2-4 (not applied).**
  - k40.js:497: `['boy', 'Nobody stops. Nobody looks.']` should become `['boy', 'Nobody stops.']`.
  - k40.js:522 still carries "Nobody looks." The garbled k40 line `'Mind the skein. She\'s mind the skein.'` is also still there.
- **The booklet contradicts the build.** These are text fixes in story-beats-v0.9.md only:
  - :202 and :204 say `a little flame in a ring` / `'A little flame in a ring, stamped in.'`. Change both to `a little lamp with a star in its glass` / `'A little lamp with a star in its glass, stamped in.'` (as built in k35, and as 13 pays it off).
  - :282 `Up top: the square flooded.` should become `Up top: the square full of night things.`
  - :291 `'Every gate. Till the square's dry. In or out.'` should become `'Every gate. Till the square's clear. In or out.'`
  - :312 `'Not me, pet. Him.'` should become `'Don't thank me, pet. I only rub things off.'`
  - :319 `'All that rot. Them things that come out at night. Over there they know all about it. They built the whole city against it.'` should become `'Them things that come out at night. Over there they know all about that, love.'`
  - :71 `Ranger · HIS · Act 1 · by the rain pond.` should become `Ranger · HIS · Act 1 · under the arrow tree (ep 7).` Region pages 05 to 07 still describe the old road (the man by the pond, "since the outpost", camp 3 "after the bells", the ute radio as "the Undercroft's lost music"). Mark those pages superseded by the season.
- **Dead code, safe to delete.** The old ep-6 Ranger meet in k32.js:275-277 ("I'll walk with you. It's just... worse, alone.") is disabled by k33 (`meet32 = function () {}`). It's the theme-stating line that M2 cut, so delete it before anyone re-enables it.

---

## Bigger observations for him (ideas, not fixes)

- **O1 · The memory test lives in the gaps.** Each episode is a strong one-shot, but the land between them empties once its episode is done. Three or four of the drafted outland homes, each with a day line and a night line, would turn the road into a place: the surveyor ("four miles last spring, five now"), the lost-property tree, the halfway roadhouse, the night drover. These are the "odd lone homes in the space between" from his kept lenses.
- **O2 · Sitting is the season's verb.** Players wait or sit in 4, 6, 9, 10, 12, 15, 16, 19 and 20. That is the Scape stillness, and it's lovely. But 15's "sit with her till the light goes" lands right before 16's wordless dusk-to-dark. Consider letting 15 end on the walk with the hive and keeping the sit for 16 alone.
- **O3 · Fathers everywhere.** The Ranger's dad (8, 10, 18 ×2), the keeper's dad (12), the farmers' dads (5), the baby's absent dad (10), the smuggler dad (19), "grandad's grandad" (19). It fits the first haven's idea (who you come from), but it's now dense enough to read as a tic. Meanwhile mothers and grandmothers carry the mystery, and the boy's own parents are never touched (only 9's "your mother's name, and her mother's"). Decide whether that silence is a seed for later or a gap.
- **O4 · The Ranger's fear never shows on screen.** The booklet's Ranger "flinches at loud noise", but in 10 the thunder makes the box "ring like a bell" and he takes the baby, steady. One beat of the flinch somewhere in 7 to 12, which the boy covers, would plant his feeling without naming it.
- **O5 · The walker on the fells (16).** "Grass bending behind someone walking away fast", seen right after stones are set, can be read as Grandma leaving on purpose. That would break "she never meant to leave". Visually, the picture could age the walker (old-world clothes, a different light) so it reads as long ago, not last month.
- **O6 · Rule motifs are the hidden spine.** The visiting hour, the door "rule" (10), the car-door law (11), "We had one rule. Papers." (17), rule three (20). Havens and outlands each run on rules, and the boy keeps choosing his name over the rule. It's already there. Worth protecting in Act 2 so it isn't spelled out.
