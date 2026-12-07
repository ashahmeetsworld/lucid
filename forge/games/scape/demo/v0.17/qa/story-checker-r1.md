# Scape · demo v0.17 · Act 1 as built · separate narrative checker · round 1

7 Dec 2026 · checks the build in `demo/v0.17-src/` (and the compiled page `demo/the-ranch-v0.17.html`, t6) against `qa/narrative-qa-v0.1.md` (the LOCKED keep-list, the Outlanders read and the KEPT lenses override everything earlier in it), `story/act1-build-spec-v1.md` and `story/act1-spec-checker-r1.md`. I did not make this build and I have not edited any game file.

**Overall: FAIL (round 1 of 3).** Parts A, B and E are the best Scape writing in the project so far and sit close to a pass. The fail comes from a handful of hard-rule breaks and continuity errors, almost all in **text left over from v0.13–v0.16 that the v0.17 layer did not retire**: a "to break the rune" prompt at the stones, journal lines that give directions, a Kindlewick that is full of music while its whole crisis is that the music stopped, a Ranger who is still "sitting by the pond" in two people's mouths, two different Grocers in the first haven, and a debug changelog that names "the deeper Hearing" on a screen a player can open. Two structural items are on top of that: the mound can be reached about a minute after the Ranger joins, and Kindlewick plays as a pit stop. None of the fixes needs a new system. Most are one-line text changes or one flag check.

Method note: I read the dialogue in the v0.17 source files, then grepped the compiled page (base64 stripped) for every player-facing string, because the base `r16.js`/`story13.js`/`story.js` lines still run under the v0.17 layer. Line numbers are approximate (±3).

---

## Step 1 · Context

- Scope as built (PROGRESS.md and the earlier checker's cut): Parts A–E fully playable; F–H stubbed as a corridor to an end card. I judge A–E as finished work and F–H as stubs. A stub still may not break a hard rule.
- The earlier checker's six must-fixes were all built: B1 the live-in chit (`haven17.js:68`), E1 "down in the Hollow" (`haven17.js:294`), G1 the grille jammed half-open (`stubs17.js:33, 54`), E2 "since the night of the stones" (`stubs17.js:17`), A1 hold-to-stay (`story17.js:208–220`), A2 the voice stops pointing and the token is on the table (`story17.js:273–279`). Nice-to-fixes A3 (tomatoes, not eggs), A5 (calmed spirits sink into the reeds), B2 (two board nights), B4, C1, E3 (root bulge), H2 (the Landing "kept by the city over the water") are also in. Credit where due: the maker followed the checker closely.
- Bot evidence: `qa/bot17.log` 137/137 and the 81 bot shots; I looked at `d2-07`, `b-01`, `b-04`, `c-02`, `c-08`, `haven_visit3_grey`.

## Step 2 · Continuity audit

**Confirmed contradictions (a player will see these)**
1. **Two Grocers.** On day 2 the eggs are sold to the square's `vendor`, labelled "Grocer" (`story13.js:367`, `r16.js:1657`), while the gate-stall `grocer17`, also "Grocer", calls him "Egg lad!" from outside the wall (`haven17.js:62`). On visits 2 and 3 the square "Grocer" is still there saying "Take your time. No rush here." while the real grocer is his landlady.
2. **The haven square never moves on.** The square's sweeper says "Petals everywhere this time of year." and "Hall's shut, so I'm sweeping the steps for nobody." (`story13.js:370`) on every visit. That contradicts the haven's own crisis ("Never in my life… Out of season", `haven17.js:93`) and the hall that is open to him from visit 2 (`haven17.js:107`).
3. **The Ranger is still at the pond.** "Someone is sitting by the water." (`r16.js:4116` / `systems.js:283`, fires after the voice and before the Ranger joins) and the kid's "There's a man sitting by the pond up there. He doesn't talk." (`story13.js:303`). He is now met at the haven gate. Nobody is at the pond.
4. **The Ranger's old-gate line has two owners.** The farmer says "The old gate up the trail's hanging open. Wasn't me. Wasn't anyone, apparently." (`story13.js:302`) before the Ranger says it in Part F (`stubs17.js:17`). His line arrives second-hand.
5. **Kindlewick's crisis contradicts itself.** The spec's premise is that nobody has heard music since spring (1.48, 1.54). As built: "Kindlewick. Walls, a gatehouse, and past it, music." on arrival (`story13.js:412`); the fiddler, a dancer ("Everyone dances in Kindlewick"), the porter ("Band's on at dusk") (`story13.js:346–352`); the Old Square's dancer, busker, bar musician and regular (`story.js:312–318`, still reachable, `stubs17.js:79`). Then the busker says "there used to be music every night", and the music "comes back" in 1.54. The payoff has no setup.
6. **The big one comes from the wrong place.** The presence is set at the woods' edge (`story17.js:250, 299–300`, the spec's "something stands that wasn't there"), but wave 2 comes "up out of the water" (`story13.js:233`) and the big one "The water humps up" (`story13.js:267`). The signs point at the treeline and the payoff comes from the dam.
7. **"Fire. Now."** The Ranger says it when the letterboxes come (`night17.js:30`), but camp can't be made with a pack within 200 px (`night17.js:68`) and he never lights one himself. The line asks for an action the game refuses.
8. **Kindlewick has two gate officials with one joke.** The stub captain: "State your business. ...Any business. Business is business." (`stubs17.js:20`). The old sergeant beside him: "Kindlewick. State your business. ...Any business. We're not fussy." (`story13.js:343`). Also `SPK.sergeant = SPK.guard17b` (`haven17.js:29`) moves the Kindlewick sergeant's speech bubble to the first haven's gate.

**Possible (check)**
- The scavenger's loop still has "And that dog. Tell him sorry from me." after the dog is dead (`story17.js:163`; index 2 isn't conditional, only index 3 is).
- The guard greets him as "Morning, egg lad" on his first ever arrival, before he has sold an egg (`haven17.js:39`).
- The old woman's bed: "People in the street look at her funny." (`stubs17.js:47`) only lands if Kindlewick's "nothing given free" law exists. It isn't built, and two locals give fruit away ("Take an apple. Take two.", `story13.js:355`; "Windfalls are free.", `story13.js:348`).
- The finale can fire in wave 2 on hearts ≤ 2 (`story13.js:250`, `amb.stage >= 2`), skipping the cornering (wave 3, the closing reeds).

**Open questions for him**
- "Dream slip" is a mechanic name on the controls screen and the key strip (`r20_head.html:146, 161`). "Dream" is one of the three layers (land/mind/dream). The spec uses the term (1.14), so it may be his. Confirm whether it's allowed on screen.

## Hard-rule sweep

| Rule | Result | Evidence |
|---|---|---|
| No "press X" text | **PASS** (with a note) | Prompts use the `cap` style (`PROMPT = 2`), which hides the "Press" span and shows a keycap plus a verb ("Enter · to talk"). `tip()` is rewritten into a keycap badge (`story17.js:357`). The canvas `badge()` with "Press A to enter" (`r16.js` ~1073) is dead code: it is never called. Keep it dead. |
| No "don't go there" warnings; the stones are a discovery | **FAIL** | No one warns about the stones (good). But during the chase the stone itself shows a keycap labelled **"to break the rune"** (`r16.js:680` `RUNE_PROMPT`, shown when `runeMay()` = chasing, `story13.js:196`). Enter there, or a punch on the stone, breaks it directly and **skips the A1 hold beat and its lines** (`r16.js` ~1262). The label tells the player what the stone is and what to do to it before he has stumbled on anything. Borderline, not a fail: the bus woman's "Mind how you go past that farm" (`story17.js:128`) and the heath camper's "Mind the stones on the heath" (`v15.js:306`). |
| No hidden-frame words | **FAIL** | The "?" help panel shows `#dials` with the version note, which contains **"the deeper Hearing"** (`make_r17.py:170`, page line 166). "Rune" in the label above. "Dream slip" is open (see above). The scenes are named `sacral`, `hear`, `v17SacralGate` (`stubs17.js:79`), but those are internal and never shown, so they are fine. |
| No real reference work names | PASS | Grepped every title in the touchstone set and common neighbours: zero hits. |
| No person names in labels; role tags | PASS | All `ROLES` are roles ("Bus woman", "The Chair", "Wall carver", "Witch", "Ranger"). Names appear only inside lines (Dez, Bess, Gerald the lizard, "Oi" the goat), which is fine. |
| Australian spelling | PASS (minor) | No US spellings in any player string. "alright" ×3 (`haven17.js:77, 174, 176`) against the spec's "all right": tidy it for consistency. |
| No nudges back to the plot | **FAIL** | The journal gives directions: "Follow the dripping." (`story17.js:92`), "Back to the papermaker." (`story17.js:102`), and a mechanic explanation, "Out and back. The haven keeps the gate open for the shed lad." (`story17.js:90`, on screen in `c-08`, `c-02`). NPC pointers: "Talk to the grocer, if she'll have you." (`haven17.js:43`), "Lantern Square's straight up the high street. Follow the music." (`story13.js:343`). |
| Havens never pit stops | **FAIL (Kindlewick)** / PASS (first haven, with fixes 1–2 above) | The first haven is a lived-in episode: crisis, chit, form in the tray, shed base, petals per day, notices per day, the watchman, the Ranger at the boards. Kindlewick as built: a gate coin, one clerk, the papermaker twice (one forced night), the Undercroft, papers, gone. No out-and-back, no change on return, and its crisis is contradicted (item 5). The stub status explains it but doesn't excuse a hard rule. |
| Dog's death a tense build, not sudden | PASS (one fix) | Presence at the wood's edge after D1 → in the yard on night 2 → on the way down on day 3 → four timed signs → trigger needs sitting or 4+ throws AND 180 s AND 2 signs (`story17.js:238–253`) → three waves → shrinking reeds → the charge → the dog → a played, slow carry. This is his shape. The fix is the payoff's origin (item 6) and the wave-2 shortcut. |
| Ranger met after some haven plot; time together before any dungeon | **PARTIAL FAIL** | Met after the haven plot: yes (seen turned away at the gate → grocer job → Chair → inn → shed → two board nights → joins). Time before the dungeon: **not guaranteed.** `humGo` needs only the Ranger beside him at the shack keeper (`haven17.js:249`), so the mound is about a minute's walk after he joins. The search, the first night, camp, the stalk and the mall are all skippable. |
| Witch joins mid-dungeon | PASS (thin) | She joins in `under2`, the middle of three rooms (`stubs17.js:52–55`). After joining she does nothing but refuse to dance, so the join is mid-dungeon in position only. |

## Steps 3–4 · Evaluation by part (his five checks as the spine, dimensions as diagnosis)

Five checks = 1 Touchstone RPG beats · 2 Cartoon episode/season · 3 Spirit-film aura · 4 Scape coherence · 5 Natural unfolding. Scores are as built; "→" is after the must-fixes.

**Part A · Three days at the ranch.** Checks: yes / yes / yes / mostly (the rune label) / yes.
Emotion 5 · Tone 5 · Progression 4 · World cohesion 3→4 · Gameplay 4.
Exactly the small-town-surreal opening: chores before smoko, jam to a woman who lives in a bus and calls her washing spirit "the help", wires that sing at dawn and are joined to nothing, a scavenger who "was shouting? Sorry. Long week." The carry home at half speed with no prompts, "You carried him home.", "Good boy.", and the roast "She was going to put it in at four" are the act's emotional floor and they hold. "...still awake?" / "Me neither." plus the token on the table is a better bridge than the spec's first draft. Generic spots: the signs are told in text instead of shown ("A growl, low, at nothing you can see.", "For a few seconds the shadows lean the wrong way.", `story17.js:247–248`). The spec asked for the growl with no text, and the "lean" is only a purple tint. Missing but not required: Grandma's "Did she say thank you? She never says thank you. That's how you know." (1.04), the best line in the spec, isn't built.

**Part B · The haven, second visit.** Checks: yes / yes / yes / yes / mostly.
Character 5 · Spirit-film aura 5 · Tone 5 · World cohesion 3→4 · Natural unfolding 4.
"Can't let you in on a question.", the guards reading LIVE-IN HELP three times, "Sit. No, stand, it's quicker.", the form with page two greyed, the watchman's shoulder spirit ("Something on my shoulder? No there isn't."), "You can't play. You haven't got one." This is haven bureaucracy as comedy with a cut underneath, which is exactly his lens. What holds it back is the static square (two Grocers, the wrong sweeper). One line is too explicit: the kids' "You have to say 'I have no family'. That's your line." (`haven17.js:102`) states the theme where the game itself should carry it.

**Part C · The road with the Ranger.** Checks: yes / yes / yes / yes / no (the journal is mechanical, the mound is skippable to).
Character 4 · Wonder 4 · Gameplay 3→4 · Natural unfolding 3→4.
The letterbox pack ("Was. Is. Depends what time it is."), the letter inside ("Dear whoever. The hens are fine. Come home. No name."), the map of crosses ("There's a lot of nothing left."), and the stalk where "something low and grey that isn't a rabbit" looks at you: all strong. The mall is one room and a trade menu. The small people have their doubled words but no lives, so the "village among the shop fronts" isn't there yet. The campfire queue runs out after five, then repeats "He pokes the fire" forever (`haven17.js:176–177`).

**Part D · The mound.** Checks: yes ×5. Gameplay 4 · Wonder 5 · Emotion 4. Visual cues (dust over the landing spot, the Ranger's head-turn) with named audio hooks, as asked. Pass.

**Part E · The haven, third visit.** Checks: yes ×5. Emotion 5 · Theme 5 · World cohesion 4 · Natural unfolding 4.
The carver at dawn ("That one's not old."), the Chair with her hand on the root ("Hold on. Just hold on a bit longer."), the told/lied choice with no meter, the blank notice "pinned very straight", the plum jar. This is the heart of Act 1 and it lands. Pass.

**Part F · The long road east (stub).** Checks: mostly / weak / weak / yes / yes. Progression 3 · Wonder 2.
The roadhouse ("Anyway. Eat your chips.") is right. The lighthouse and the overpass are scenery with a region banner and no look. The banner "The lighthouse with no sea" (`world17.js:179`) tells the joke before you can find it. Acceptable for a stub; it fails the memory test (below).

**Part G · Kindlewick (stub + v0.13 town).** Checks: yes / no (its premise is contradicted) / partly / no / mostly. World cohesion 2 · Progression 3 · Tone 4.
The papermaker ("Costs a bit more, now I've thought about it."), the witch ("I'm not lost. I'm thorough.", "Those wouldn't fool a goat.") and "wet dog" on the false trail (a quiet blade, after the dog) are very good. But the town is a pit stop with music everywhere while it supposedly has none.

**Part H · The Landing (stub).** Checks: yes ×5 at stub level. "Papers aren't made. Papers are issued." and "He's with me." / "Never ask me to do that again." pay off the witch. The end card is fine.

**Creative benchmark (reference DNA, never imitate).** Small-town surreal: strong in A (the extraordinary in errands). Lifetime-journey: the haven revisited three times and changing is the right bones, but the unchanging square undercuts "returning to changed places". Cartoon: each place has its own odd premise played straight (bus, mall, LIVE-IN HELP, the paper economy). Kindlewick's premise needs to be the one thing the town is missing. Spirit film: spirits at work (the help, the shoulder spirit), customs (tokens, chits, carving at dawn), quiet allowed to breathe (the carry, the boards). **Scape:** the hidden layer stays hidden in A–E except for the help-screen "Hearing" and the "rune" label.

## Step 5 · Improvements that keep his intent

Only defensible fixes. No taste rewrites of lines that work. See the line table and the must-fix list.

## Step 6 · Implementation check (spec beat → build)

| Beat | Built? | Note |
|---|---|---|
| 1.01–1.02, 1.05–1.06 | yes (v0.13/14) | |
| 1.03 naming the dog | no | DRAFT; fine to leave |
| 1.04 jam to the bus | yes | Grandma's "Did she say thank you?" missing |
| 1.07 wires, S06 tag | yes | |
| 1.08–1.09 eggs, first gone-off | yes | Dog fights beside him ✓ |
| 1.10 haven visit 1 | partial | Gate is plain, no "it's a token, Dez"; two Grocers; no bread marks or people stepping round him on screen |
| 1.11 lookout, cairn, marble | yes | |
| 1.12–1.14 bolt, stones, D1 | yes | Rune prompt bypass (must-fix 1) |
| 1.15–1.16 | yes | |
| 1.17–1.19 signs, ambush, carry | yes | Origin of the big one; told-not-shown signs |
| 1.20–1.22 | yes | |
| 1.23–1.29 Part B | yes | Two board nights ✓ |
| 1.30–1.36 Part C | yes, small | All skippable before the mound |
| 1.37–1.39 D2 | yes | |
| 1.40–1.44 Part E | yes | |
| 1.45–1.47 F | stub | Old gate line, roadhouse, stair card |
| 1.48–1.55 G | stub | 1.49 the bells (the Ranger and the boy on the wall) not built; "nothing given free" not built |
| 1.56–1.58 H | stub | 1.56 grey orchard not built (listed as later) |

## World memory test, per region (as built)

| Region | Verdict | Why |
|---|---|---|
| Low Plains | **YES** | The bus woman and the help, the wires and the tag, the half-wild hen, the tin soldier, the empty farm, sunk cars (toy car, battery), the scavenger's loop and hubcap trade, the post rider and his letter, v15's ute radio, lost-property tree and Oi poster, the letterbox nights. People are few, but each has a loop and a link. |
| Cherry Terraces + Hollow | **YES** | Three visits, notices per day, petals per day, the carver and her chisel, the kids' game and the drawing, the watchman, the shed and the cat, the boards, the lookout cairn, the stones. The strongest region. It needs the square to move with the rest (must-fix 3). |
| Pond Country | **NO (thin)** | The mall is one room and a trade menu; the shack keeper has three lines; the rain ponds are empty (S23 later); the mound is done once. Twenty hours here would be twenty minutes. Fix later with S21 (the mall sign) and one life detail per small person. |
| Heath + Orchard Step | **NO (thin)** | v15 look-stops (surveyor, camper, drover, signposts, stones) carry some charm, but the lighthouse with no sea has no keeper and no look, and the region exists to be walked through. S30 is the fix (listed later). |
| High Plateau (Kindlewick) | **YES on volume, FAIL on coherence** | Plenty of people (v0.13 town + stubs), but they contradict its crisis, and the overpass and the fells are inert. |
| Sea edge | **NO (a door)** | Two NPCs and a sign. Right-sized for a door, but it fails the test. Fine for a stub. |
| South forest | **NO** | A region banner only. Not in scope. |

Act 1 as built: **the first two steps of the Climb pass; everything above Pond Country is a corridor.** That is expected from the agreed cut, but it is the honest reading.

## Pacing of the beats as built (est. first-play real time)

| Stretch | Beats | Est. time | Read |
|---|---|---|---|
| Day 1 | Gran, chores, jam to the bus, dusk light, bed | 12–18 min | Good. Slow and ordinary on purpose. |
| Day 2 | Eggs, scavenger, haven visit 1, the bolt, the stones (hold), D1, home late, presence in the yard | 20–30 min | Good. The scavenger fight lands the "gone off" idea before the stones. |
| Day 3 | Dam ≥ 3 min with 2+ signs, three waves, the dog, the carry, the grave, the empty house, the voice, the keepsake | 10–15 min | Right weight: the build is about 4–6 min and the aftermath has room. Shortcut: the finale can fire in wave 2. |
| Haven 2 (B) | Turned away (the Ranger seen), job, chit, the Chair and the form, the inn, the shed, night 1 boards, a haven day, night 2 boards | 20–30 min | Good. Two nights before he walks out is the right pace. |
| Road (C) | The search, first night, camp, stalk, mall, back at the shed | **0–30 min** | **The problem stretch.** It can collapse to about one minute (the shack keeper then the mound). The journal pushes the search first, but nothing makes it happen. |
| D2 | The mound | 10–15 min | Good. |
| Haven 3 (E) | Pie, carver at dawn, root crawl, the Chair's question, the jar, leaving | 12–18 min | Good. Dawn and night gating gives it breath. |
| F–H | Old gate, roadhouse, stair, Kindlewick gate, clerk, papermaker ×2 (one night), Undercroft ×3 rooms, witch, music, papers, Landing, end card | 15–20 min | Rushed by design. After roughly two and a half hours of slow, lived-in pace, the last 15 minutes go by at a sprint. The witch has about four minutes with the party before the credits. |

## Exact lines that fail, with rewrites

| # | File : line (approx.) | As built | Why it fails | Rewrite |
|---|---|---|---|---|
| L1 | `r16.js:680` (`RUNE_PROMPT`) | label "to break the rune" | Frames the stone as something to break, names it, and skips the hold beat | Remove the prompt during the chase. Make the only path the "to grab the dog" beat: `runeMay = () => false` once `HOLD17` exists. Drop the punch-break too. |
| L2 | `story17.js:90` | "Out and back. The haven keeps the gate open for the shed lad." | A mechanic explained; reads as a direction | "They know me at the gate now. Shed lad." (outings ≥ 2 keeps "That hum. Nobody up here can sleep.") |
| L3 | `story17.js:92` | "Follow the dripping." | An instruction | "Water, dripping somewhere. Steady, like counting." |
| L4 | `story17.js:102` | "Back to the papermaker." | An instruction | "She said bring her something from down there. I did." |
| L5 | `haven17.js:43` | "Talk to the grocer, if she'll have you. She has a soft spot." | A guard pointing the way | "Still no papers? Still no. ...Stop looking at me like that." |
| L6 | `story13.js:343` | "Lantern Square's straight up the high street. Follow the music." | A nudge, and there is no music | "Square's up the top. Quiet these days. Don't ask me, I only do the gate." |
| L7 | `story13.js:412` | "Kindlewick. Walls, a gatehouse, and past it, music." | Contradicts the crisis | "Kindlewick. Walls, a gatehouse, lanterns on every string. Everyone talking. Nobody playing." |
| L8 | `story13.js:346–347, 352`; `story.js:312–318` | fiddler, dancer2 "Everyone dances in Kindlewick", porter "Band's on at dusk", Old Square dancer, busker, bar musician, regular | Music before the music comes back | Gate all of them on `S17().undercroft`. Before: fiddler "(She tunes. And tunes. She doesn't play.) Not till it comes back up."; porter "Stage is free. Has been since spring."; dancer2 "Shoes on. No point in shoes off any more."; the bar musician sits with the instrument on his knee "(He doesn't play. He winks anyway.)". After: their current lines. |
| L9 | `r16.js:4116` / `systems.js:283` | "Someone is sitting by the water." | He isn't there any more | Delete. |
| L10 | `story13.js:303` | "There's a man sitting by the pond up there. He doesn't talk. I said hello four times." | Same | "There's a lady by the mound who trims the lanterns. She talks to it. I said hello four times." |
| L11 | `story13.js:302` | Farmer: "The old gate up the trail's hanging open. Wasn't me. Wasn't anyone, apparently." | Steals the Ranger's Part F line | Farmer: "The old gate up the trail's hanging open. Wire snapped clean. Nobody's owned up." |
| L12 | `story13.js:370` | Sweeper (square): "Petals everywhere this time of year." / "Hall's shut, so I'm sweeping the steps for nobody." | Contradicts the out-of-season crisis and the open hall | Visit 1: "Blossom's early. Lovely, though." Visits 2+: "Out of season. All of it. Look at it." / "Hall's open early for once. Chair's not sleeping, they say." |
| L13 | `story13.js:367`; `r16.js:1657` | Square `vendor` labelled "Grocer" takes the eggs; a second "Grocer" at the gate stall | Two Grocers | Move the egg sale (`vendorEggs`, `beat('haven1')`) to `grocer17` at the stall. Retag the square vendor "Baker" with the spec's bread marks: "Marked loaves are spoken for. Unmarked at the gate, love." |
| L14 | `story13.js:233, 267` | "More of them, coming up out of the water." / "The water humps up, and keeps coming." | The signs point at the treeline; the payoff comes from the dam | Wave 2: "More of them. Out of the trees, where he was staring." Finale: "Something comes out of the trees. The thing from before. It doesn't stop." (spawn the big one at the presence's last spot) |
| L15 | `haven17.js:102` | Kid: "You have to say 'I have no family'. That's your line." | Says the theme out loud | "You have to knock and say 'Can I come in?' And we say no. That's the game." |
| L16 | `night17.js:30` | Ranger: "Fire. Now. They don't like it." | The game refuses the fire while they're near | "Light. Find a light. They don't like it." (or let him drop a fire on the spot) |
| L17 | `story17.js:247` | "A growl, low, at nothing you can see." | The spec asked for the growl with no text | No text. Dog bark frame + `v17Audio('growl')` + the dog's hackles (one-frame sprite). |
| L18 | `story17.js:248` | "For a few seconds the shadows lean the wrong way." | Told, and the tint doesn't show a lean | No text. Skew the shadow offsets for 4 s (the light already leans with the sun in `r16.js` ~1097–1139). |
| L19 | `story17.js:163` | Scavenger: "...And that dog. Tell him sorry from me." after the dog's death | Continuity | Gate it on `!story.dogGone`. After: "Haven't seen your dog about. ...Oh. Oh, mate." (already line 4) |
| L20 | `haven17.js:39` | Guard on first arrival: "Morning, egg lad." | He isn't the egg lad yet | First time: "Token. ...This is a token. It's a token, Dez." After `haven1`: "Morning, egg lad." |
| L21 | `stubs17.js:20` vs `story13.js:343` | Two "Any business" jokes side by side | Duplicate | Keep the captain's line. Retire the old sergeant (or give him L6). Remove `SPK.sergeant` override at `haven17.js:29`. Give the haven's gate sergeant its own id. |
| L22 | `make_r17.py:170` (page `#dials` note) | "...the deeper Hearing..." | A hidden-frame word on a screen the player can open | Strip the version note and the Debug row from the player build (keep them in PROGRESS.md). |
| L23 | `story17.js:128` | "Mind how you go past that farm." | Reads as a warning about a place | "Farm's empty, if you came past it. They got their papers in the end. Good luck to them." |
| L24 | `v15.js:306` | Camper: "Mind the stones on the heath. They lean toward you when you're not looking." | A stones warning, even if it's a joke | "The stones on the heath lean a bit more every year. Nobody's ever caught them at it." |
| L25 | `world17.js:179` | Region banner "The lighthouse with no sea" | Gives the joke away before you find it | Banner "The heath". The look: "A lighthouse. You turn all the way round. No sea. Not anywhere." |
| L26 | `haven17.js:77, 174, 176` | "alright" | Spelling consistency | "all right" |

## Must-fix (10, in order)

1. **The stones (L1).** Remove "to break the rune" and the Enter/punch break during the chase, so the only path is the grab-the-dog → hold beat (A1). This is a hard rule (discovery, no frame words) and it protects the best-built moment in Part A.
2. **The journal and NPCs stop pointing (L2–L6).** Journal: thoughts only. Guards and gatekeepers: no directions.
3. **One Grocer, and a square that changes (L12, L13).** Move the egg sale to the stall grocer, retag the square vendor, and key the square's sweeper, sitter and gardener by visit (visit 1 / 2 / after the mound), like `gateTalk` already does.
4. **Kindlewick is quiet until the Undercroft (L6–L8).** Gate every music line and the bar musician's animation on `S17().undercroft`. Without this, 1.54 has no meaning.
5. **Kindlewick is not a pit stop (hard rule).** At stub level, the minimum: (a) the crisis said by locals before the grille (the crier and the busker2 lines already exist: keep them, cut the contradicting ones); (b) the papermaker's price across three nights, not two; (c) one change each return (the busker learns a bar; a notice; the fair building); (d) 1.49 the bells on the first night (the Ranger and the boy sitting on the wall; "...Thanks."), which is also campfire queue item 4.
6. **Road time before the mound.** In `haven17.js:249`, require `s.searched && (s.camps || 0) >= 1` before the shack-keeper scene fires. Before that she gives her usual lines and the Ranger gives a refusal ("Not that. Not today."). No pointer is needed; the hum carries it.
7. **The Ranger is no longer at the pond (L9–L11).** Delete or rewrite the three ghost lines.
8. **The help screen shows no frame words (L22).** Strip the changelog note and the debug row from player view.
9. **The dog's death payoff comes from where the signs pointed (L14),** and the finale can't fire before wave 3 (`story13.js:250`: `amb.stage >= 3`).
10. **Meaning stays implicit (L15),** and the day-3 signs are shown, not told (L17–L18).

## Nice-to-fix

- L16 "Fire. Now." · L19 scavenger dog line · L20 "egg lad" · L21 gate-official duplicate and the speech-bubble anchor · L23 bus woman · L24 heath camper · L25 lighthouse banner · L26 "all right".
- Grandma's "Did she say thank you? She never says thank you. That's how you know." on return from the bus (1.04).
- The campfire queue: write items 5–8, so "He pokes the fire" is the fallback, not the loop (`haven17.js:171–177`).
- The witch earns the join: one beat in `under2`/`under3` where she picks the true trail as if it were her idea ("Not that one. That one smells like somebody's nan. Obviously this one.").
- The mall's small people: one life detail each (a shop front they "keep", a price they won't change) so the village exists.
- Kindlewick's "nothing given free" law: cut or turn the free-fruit lines ("Windfalls are a coin. Pickings are two."), so the old woman's bed reads.
- The haven's lineage on screen: the hall wall shows blank panels (`b-04`), and the square's cottages are generic (`haven_visit3_grey`). A carved-names texture on the wall and family marks on doors would let the environment tell it (dimension 9). This is the art pass's job, flagged here because the story leans on it.
- Ask him: is "Dream slip" OK on screen?

## Overall

**FAIL (round 1).** Parts A, B, D and E are Scape: the strange leaking into errands, havens as bureaucracy with a wound under the floor, the dog's death built and grieved properly, the Ranger earned through the boards, the cover story broken at dawn. Fix the ten items and A–E should pass at 4+ on every dimension used, with a YES on the memory test for the two regions that matter this round. F–H stay stubs; must-fixes 4–5 are what keeps Kindlewick from breaking the havens rule while it waits for its full build.
