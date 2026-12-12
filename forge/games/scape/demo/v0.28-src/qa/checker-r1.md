# Scape v0.28 · Milestone 1 · independent checker, round 1

Scope: day 3 chain (k31.js dialogue and flow), the dream slip (k30.js), the 8 screenshots in qa/m1-v0.28/. I did not play the build. What I read: the code, the test scripts in v0.28-src/qa/, and the screenshots.
Note: d3c.js teleports the boy home ("the way home is tested in the bot") and pokes the hour, and slip.js injects story state. So the walk home, the held dusk light and the walk to the dam have **not** been shown with real keys in this milestone.

**VERDICT: FAIL (close).** Nothing blocks play. But one line breaks locked rule 3 (it foreshadows), the Q prompt is drawn as a HOLD badge when the slip is a PRESS (rule 5), and day 3 still plays as one fetch with a good gag, not as a day of wandering (rule 2). All three are small fixes. Fix S2-1 to S2-6, then re-check with one real-key run from the morning talk to the dam.

---

## Locked rules

| # | Rule | Result | Why |
|---|------|--------|-----|
| 1 | Days 1-3 locked; only the named fixes change | PASS | k31 only acts when `story.day === 3` (gate rule, hour hold, quest text, `d3Step28` removed). The global changes are the named ones (invisible walls, the slip). Her original first line is kept word for word. |
| 2 | Day 3 = a day well spent with the dog: a chain, errands mixed with fun, teaches wander and come back | PARTIAL | The cause and effect is good: gate, then farm, then bucket, then roll, then smell, then the grandfather's dog, then the swim. Each beat hands on to the next. But you only go to one place, on a fixed lead path. The whole outing is about 20 game minutes (07:40 at the talk, 08:01 at the shed in d3-roll.png) and then a card skips the afternoon. Nothing invites you to wander off and come back. See S2-5. |
| 3 | Grandma: more character, no hints, no warnings, no orders pointing anywhere; suggests the swim after a long week | FAIL (one line) | "He's not getting any younger, and neither am I." Talking about her own age on the night she vanishes is foreshadowing. Everything else passes: no warnings, the bucket is a light errand, and "Long week, that was" / "You've both earned it" is the swim exactly as briefed. |
| 4 | Time holds at dusk after the swim line, until the dam | PASS (code) | `hour` is capped at 16.9 before her dusk talk and at 17.9 after it, until `DAM27.ready`. The card bumps the hour to 17.1. Only shown with a state poke (`hour = 17.85`), not with a real walk to the dam. |
| 5 | Slip: prompted at the dam; boy doesn't know how; Q is a PRESS; can't switch off at the dam; drains; big one comes; not his fault; bar visible and empty after; refills only on peril in the next dungeon; Act 1 dungeons only | PARTIAL | The logic is right. The prompt slows the world, Q turns it on (and it comes on by itself after 14 s), it can't be turned off, `hearts` can't drop below 2, the finale waits for the slip to run dry, the bar shows empty after (dam-empty.png), it refills in the mound at half health (d2-refill.png), and it stays hidden before the dam (d1-noslip.png). But the badge is drawn as a **hold** badge (S2-2). "Not his fault" is not readable yet (S2-3). |
| 6 | No invisible walls where a way through is visible; no walking on trees | PASS with a note | pair-f2.png is clean: red only on logs, rocks, trunk bases and the cliff. But the new 56 px solid strip along the map edge applies on **all** ground, not just woods (S3-5). |
| 7 | No "press X to do Y"; keycaps only; no names; Australian spelling; no references | PASS with a note | No breaches on screen. The shed interaction carries `label: 'to look in the shed'`. Confirm it never renders. The "G" initial is a half-name (S3-2). |
| 8 | Heartstring, one strange image, the task only a vehicle | PASS | Heartstring: the grandfather's dog at shearing, and the porch afternoon. Strange image: "a calendar from a year nobody wrote on". The bucket is clearly just the vehicle. |

---

## Your questions, answered

**One flowing day with the dog, or a fetch quest?** Under the surface it is a fetch quest: go west, get the bucket, bring it back. The dog's lead and the roll make it feel nicer than that. The chain logic is the best part, because the roll gives the swim a real reason (he stinks), and her grandfather's story turns that reason into a tradition. What's missing is the "day": a second playful stop on the way and some freedom on the way back. Right now you walk a fixed line for about a minute, and then a card skips six hours.

**Too much backstory for a "no hints" day?** About the right *kind*, but said too often. Three seeds (the neighbours' girl, the bucket, the grandfather) is fine for "a bit more of her". "Nineteen years" comes up three times (morning, a nag line, and at home), and that is what makes it feel loaded. Say it twice at most. The girl plus "a calendar from a year nobody wrote on" plus "the empty place" does add up to *people go missing from farms out here*. That fits the keep-list ("a buried past under a gentle surface"). But on the night she vanishes it sits close to a hint. I would keep it, but don't add anything more to it.

**Anything foreshadow her vanishing?** Yes: "neither am I" (fix S2-1). These are borderline and can stay: "Sit with me a minute first" (tender, earned), "Long week, that was" (the past tense sounds like an ending, but it's natural speech) and "I'd given up on her" (it could mean the bucket or the girl; I'd keep the ambiguity). On a replay, the grandfather's dog going "down the dam" will sting. That's the heartstring, not a hint. Keep it.

**Is the roll funny and in keeping?** Yes. It's a real farm-dog thing, and it pays off three times: "He is delighted", "Don't you come near my steps", and "sleeps on your foot and smells terrible". Two problems. The line tells the joke *before* the animation plays (the roll only starts after the dialogue closes). And the narration is spoken under the boy's name (S2-4).

**One consistent old outback grandmother, matching days 1-2?** Mostly. On days 1-2 she is terse ("Love. The sheep haven't come up from the dam paddock." / "Roast's on at six."). On day 3 she is chattier and wittier, which fits "a bit more character" but is a step change. Good Australian voice markers: "looking at me like I owe him money", "before tea", "You're pink. Sun's been at you", "down the dam", "my good bucket". To tie it back to days 1-2: use "love" once, and cut the longest line (the grandfather line is 27 words; her day 1-2 lines are under 12).

**Does the slip moment read on screen?** The prompt is readable: the world slows and a Q badge sits over the boy (dam-prompt.png). The forced-on state reads too (purple world, bar draining, dam-slip.png). But: (a) the badge has the hold underline (S2-2). (b) The fight's opening narration "Hackles up..." is still on screen during both the prompt and the slip, so it competes with the prompt (S2-6). (c) An enemy health bar sits right on top of the Q badge (S3-3). **"Not his fault" does not read yet.** In code, the big one only comes *once the slip runs dry*, so the player sees press Q, the bar empties, the monster arrives, the dog dies. The natural reading is "I used it up" (S2-3).

---

## Findings

### S1 (blocker)
None found.

### S2 (breaks the feel / breaks a locked rule)

**S2-1 · Foreshadowing line (rule 3).** In the `granTalk13` nag lines: `'Go on. He's not getting any younger, and neither am I.'`
Replace with: `'Go on. He's wearing a groove in that gate.'`

**S2-2 · Q badge drawn as HOLD (rule 5: the slip is a PRESS).** In k30.js, `kcShow('Q', ..., true)` and `kcPlace` both pass `hold: true`, and the underline shows in dam-prompt.png and d2-refill.png. The game already uses that underline to mean "hold" (see `'Space+hold'` in the bot).
Fix: in both places use `kcShow('Q', hero.x, hero.y - 34)` and `kcWant = {key: 'Q', x: hero.x, y: hero.y - 34}` with no `hold`.

**S2-3 · "Not the player's fault" doesn't read.** `ambFinale` waits for the slip to drain, so to the player the drain looks like the cause.
Fix: make the big one *arrive on its own*, with cues the player can see during the prompt. When the dam goes to state 1, start a ground tremor and a low sound, and have the pack pull back and look past the boy. When the slip comes on, the giant's shadow or eyes are already rising out of the water while the bar drains. Then the bar running out lines up with it arriving instead of causing it. Also, pressing Q again while the slip is forced should get a small strain or fizz (call `slip30Fizz()` in the empty `dam === 2` branch). Right now the press is silently ignored, which reads as a bug rather than "it won't let go".

**S2-4 · Narration spoken as the boy.** All three shed lines are `['boy', ...]`, including "Behind you, a happy grunt", which is second-person narration in his mouth.
Fix: show them as narration (the same banner as "Hackles up..."), and play the roll *before* the last line:
- `Dust. A bike with no wheels. A calendar from a year nobody wrote on.`
- `Her good tin bucket, hung up neat. Scratched in the bottom: MINE.` (see S3-2)
- then start `D3C.rollT = 0`, wait about 1.5 s, then: `Behind you, a happy grunt. He's found something dead, and he's rolling in it. He is delighted.`

**S2-5 · Day 3 is one stop, not a day (rule 2).** The route is a fixed lead line with one place on it, and the 'fork' stop on it doesn't do anything you can see. Two small changes, no new systems:
(a) At the car wrecks, the dog stops and won't move until you look (Enter): a lizard sunning on a bonnet, or a wreck with grass growing up through the steering wheel. The boy gets one line and the dog gets one bark. That is play and a second strange image.
(b) After the roll, drop the lead. The dog runs a loose loop home (to the trough, or through the sprinkler by the house) and the boy is free to follow or wander. The quest line "Home. Her bucket, and the state of him." already pulls him back. That teaches wander-then-anchor.

**S2-6 · The fight's opening banner sits under the Q prompt.** "Hackles up. A sound in his chest you've never heard him make." is still up in dam-prompt.png *and* dam-slip.png, about 10 s apart. Either it's stuck as a "stays till Enter" line, or it's a test artifact. Check it with real keys.
Fix: clear the banner (`say('')` or the PLOT27 clear) when the dam goes to state 1, so the only thing on screen is the world slowing and the Q badge.

### S3 (polish)

**S3-1 · Her line contradicts the screen.** She says "He's been sat at the low gate since sun-up", but the dog only goes to the gate *after* her talk, and in d3-gate.png he is lying by the kennel. The gate also doesn't read as a gate: the left fence is unbroken posts.
Fix: run the gate-sit from `story.d3am` being shown, before the talk, and draw a gap or a swung gate at D3_GATE.

**S3-2 · "A G scratched in the bottom".** This is half a name (rule 7), and it hints at a lore fact (her name) the story never needs.
Replace with: `Scratched in the bottom: MINE.` It's funnier, it's her character, and it's no name.

**S3-3 · UI over UI in the dam fight.** Enemy health bars stack on top of each other (two or three deep around x 400-500 in dam-prompt and dam-slip). One sits directly over the Q badge, and another overlaps the bottom edge of the narration banner.
Fix: hide enemy bars within 40 px above the Q badge while the dam is in state 1, and offset stacked bars by row.

**S3-4 · The "empty place out west" doesn't look empty.** In d3-roll.png the farmhouse is tidy with a **lit** lantern by the door, a neat mailbox and a clean path, so it doesn't read as nineteen years abandoned. The car wrecks on the route aren't in any shot.
Fix (art pass, same rulebook): unlit lantern, a board over one window, grass up the path, a leaning or rusted mailbox, the shed door ajar.

**S3-5 · Edge strip is solid on any ground (rule 6).** `wlBlock` blocks everything within 56 px of the map edge unless there's a road, but the comment justifies it with "the woods drawn along the very edge". On open edges this is a 56 px invisible wall in front of visible ground.
Fix: also require `wlForest(x, y, wlBiome(x, y)) > .07` (or a drawn canopy) for the strip.

**S3-6 · A "!" badge is still showing next to the shed after the bucket is taken** (d3-roll.png, on the barrel by the shed door, state 2). If that's the shed's badge, the `when()` guard isn't hiding the badge. If it's another interaction, it pulls attention at the wrong moment. Check it.

**S3-7 · The slip can end before it starts.** When the dam is in state 2, if `slip.on` hasn't come on within 0.3 s (for example a convo or cut opening at that moment), the finale fires at once and the slip is skipped. Fix: run the 0.3 s timer only while `slip.on`, or force `slip.on` at the dam 1→2 change.

**S3-8 · The test screenshots aren't clean evidence.** d1-noslip, d2-refill and pair-f2 all show a stale "Morning. Grandma is out in the yard. [Enter]" banner (in a night dungeon, in the mound, in the desert), left over from the state teleports. In real play Enter clears it, but those three shots can't be used to check for glitches.
Fix: retake d1, d2 and the pair shots after clearing `say`. Also do one real-key run of home, the porch card, the walk to the dam, and the dam fight.

### S4 (nits)

**S4-1** The `dogStep` gate-sit wrapper appears **twice** in k31.js (at the top, and again after `dogLead`). It's harmless (the outer copy returns first), but it reads `D3C` and `D3_GATE` before their `const` lines. Delete the top copy.

**S4-2** The nag lines rotate `[(++n) % 3]`, so the first nag is line index 1, not 0. That's fine if intended, but with S2-1 fixed, check the order you want.

**S4-3** Refill only fires in `hear`/`hear2`. If the player goes back into the spirit wood (`dungeon`) or `under1` after the dam and gets hurt, the bar stays empty there. That matches "the next dungeon", as long as the mound really is next. Confirm the dungeon order.

**S4-4** Trim the grandfather line to match her day 1-2 length:
`'Your grandfather's dog did that every shearing. Straight in the dam after, the pair of them, pleased as anything.'`

**S4-5** Tie her back to days 1-2 with "love" once:
`'Sit with me a minute first, love. You're pink. Sun's been at you.'`

**S4-6** Swap the remaining "nineteen years" nag line so the number comes up only twice:
`'Out west, love. Follow his nose.'`

---

## Line sheet (exact replacements)

| Where | Current | Replace with |
|---|---|---|
| nag 1 | Go on. He's not getting any younger, and neither am I. | Go on. He's wearing a groove in that gate. |
| nag 2 | Out west. The bucket. Nineteen years. | Out west, love. Follow his nose. |
| shed 1 (boy → narration) | Dust, a bike with no wheels, a calendar from a year nobody wrote on. | Dust. A bike with no wheels. A calendar from a year nobody wrote on. |
| shed 2 (boy → narration) | And a good tin bucket, hung up neat. A G scratched in the bottom. | Her good tin bucket, hung up neat. Scratched in the bottom: MINE. |
| shed 3 (narration, after the roll starts) | Behind you, a happy grunt. He's found something dead to roll in. He is delighted. | Behind you, a happy grunt. He's found something dead, and he's rolling in it. He is delighted. |
| home 3 | Your grandfather's dog did that every shearing. Then the two of them would go down the dam and come back cleaner and twice as pleased with themselves. | Your grandfather's dog did that every shearing. Straight in the dam after, the pair of them, pleased as anything. |
| home 4 | Sit with me a minute first. You're pink. Sun's been at you. | Sit with me a minute first, love. You're pink. Sun's been at you. |

Keep as is: "No errands today..." · "...like I owe him money." · "Wherever he says. He's the one with the plans." · "Nineteen years ago. I've been meaning to ask." · "My bucket! Nineteen years. I'd given up on her." · "Don't you come near my steps." · the porch card · "Light's going gold. Long week, that was." · "Take him down the dam for a swim before tea. You've both earned it."

## What works (protect this)
- Each beat causes the next: the roll leads to the smell, the smell to the grandfather's dog, and that to the swim. The swim is no longer an order, it's a family habit. That is exactly the "spontaneous" swim the brief asked for.
- "Looking at me like I owe him money", "Nineteen years ago. I've been meaning to ask.", and the porch card are the best writing on the day.
- The slip logic is sound: the player can't die there (hearts floored at 2), it comes on by itself after 14 s so "doesn't know how" holds, the bar is visibly empty in dam-empty.png, and it comes back under real threat in d2-refill.png.
