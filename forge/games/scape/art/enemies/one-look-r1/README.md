# One look, round 1: one each for Hearing, Smell and Ego (26 Dec 2026)
Ashah, 5:02pm: "if we can get one sprite for hearing smell and ego right, the others will come more naturally"; "like the art style and monster style combined".
Same approved designs and poses, new drawing hand. v0.1 = "These look great! Are they the right proportions though?" then "Make sure u do them to fit one of the 4 height levels. Designs are looking. Better" (5:31pm). Drawing only, nothing in the game changed.
- The hand (`hand.py`): two flat tones of the body's own colour, solid black folds that swell and thin, one bright accent, dark outline. No soft shading, no dot haze.
- Sizes, v0.2, exactly on Ashah's levels: wheel 62 (basic monster), doctor 67 (mini boss), knight 106 (mini boss or boss). Which level each one gets is our pick, not confirmed. `small.py` draws the wheel and doctor again for the size, with fewer folds, never shrunk. `wheel.py` and `doctor.py` = the big v0.1 versions, kept for their colours.
- `python3 -B board.py OUT.png FONT.ttf` saves the three and stands them against the four height levels with the boy and the Ranger.
- Separate checks (on v0.1; v0.2 was only checked by its maker): round 1 = wheel 5, doctor 7, knight 6, one artist 6. Round 2 = 6, 7, 6, one artist 7, nothing demonic, no single reference copied. After round 2 the knight got its starry black neck back and the wheel's under-fire went darker; not scored again.
- Known weak: the wheel's fires share one white streak; the doctor is slimmer than the approved one; the knight's plinth is plain.

## After 5:36pm (Ashah)
- "The plague doctor looks best like potential 10/10 execution 7-8. The wheel is kinda dope too! The horse is there but I think I wanna see some more stuff." Then: Hearing and Smell first; add the wheel and doctor to the big sheet; three new ideas each.
- HEIGHTS, now five, for everything: 21 small (new, the tallest first-dungeon ghost), 62 basic, 67 mini boss, 106 big mini boss (or boss), 129 boss.
- Doctor sharpened (face, brim, far sleeve). Wheel + doctor are on the big sheet (sheet-r1 v0.13), one pose each; attack poses still to draw.
- `new_six.py` + `ideas_board.py`: tick 21, harp 62, horn 106 (Hearing); cone 21, bellows 62, lily 106 (Smell). NEW, NOT JUDGED. A separate check liked the lily (8) and harp (7.5) most; tick, horn, harp, bellows and lily were reworked after it and not rechecked. The first horn looked like a known game's flower, so it's a side-on trumpet now: never put petals round a face.
- PARKED, not sent, not to be shown until Ashah asks for that monster: `hearing.py` (skull-flame, grunt, bell), `smell.py` (grin, mourner, drape, wick), `ego_parked.py` (archer, leaner, judge). Ashah is pinning which ones on the big sheet to redo in this style (5:42pm).

## The pinned redraws (Ashah's pins 6:08 to 6:15pm, then "go")
- Twelve redrawn, resting and attacking: king, acid rain, drape, sitter, mourner, grin (`pins_smell.py`), harp (`pins_hearing.py`), judge, champion, archer (`pins_ego.py`), cat, rabbit hole (`pins_taste.py`). NOT JUDGED.
- `python3 -B pins_out.py` saves them to `pins/` and checks each stands on a height level: 129 king, cat; 106 drape, sitter, rain, judge, rabbit hole; 67 champion; 62 mourner, archer, harp; 21 grin. Sizes are our pick. `python3 -B pins_board.py OUT.png` = the before and after picture.
- Off the sheet: drummer, choir (was a locked mini boss on 24 Dec), juggler, reek, cake, lily. Tick, horn, cone and bellows were never commented on and aren't on it.
- One separate check, then one round of fixes, not scored again. Scores before the fixes: king 6.5, judge 6.5, mourner 6, cat 6, rain 5.5, champion 5.5, drape 5, sitter 5, grin 4.5, archer 4.5, rabbit hole 4.5, harp 4; one artist 6. Nothing demonic. Weakest: harp, rabbit hole.
- `every-judge-and-knight-v0.1.png` (`versions_board.py`): every judge and knight shown so far, numbered 1 to 12, for Ashah to pick from.
- 26 Dec, 7:15pm pins: `champion_iso.py` (no. 7 turned isometric, built from solid blocks so every plate shares one view), `drape_mid.py` (halfway drape), `champion-and-drape-v0.1.png`. Sheet v0.15: judge, archer, mourner, acid rain and big grin are the older drawings again; harp off; rabbit hole = Taste mini boss.
- 7:29pm: Ashah kept the OLD drape (`sheet-r1/spirits/drape-*`) and scrapped the newer and halfway ones. Sheet v0.16.

## The one camera (26 Dec 2026, evening)
Ashah: the monsters are front-on and the rest of the game isn't; everything should work on the same angle. The round floor in the big dungeon room measures about 35 degrees down, so `iso.py` looks down at 35 for every monster. A monster may turn its body, the camera never moves.
`judge_iso.py` = the judge Ashah kept (no. 4), same design, that camera. `camera_board.py` = before, after and attack in the real room. Not judged yet. `champion_iso.py` was built earlier at 30 degrees and needs moving to 35.

**7:36pm, Ashah:** the judge's angle "looks good actually", "as big as any of them get", still needs work. The 40 degree knight "looks so weird": `champion_iso.py` now turns him 16 degrees and looks down 35, saved as `pins/champion-room-*.png`, not judged. Everything Ashah didn't name is off the sheet (v0.17); the drawings stay in their folders. `../sheet-r1/in_room.py` stands the kept ones in the real room at true size.

`three-at-the-angle-v0.1.png` (`three_board.py`): Smell's mourner (`mourner_iso.py`), Taste's cat (`cat_iso.py`) and the reworked judge, all in the one camera. Building them in `iso.py` means the same monster turns to any side: front, left, right, back come from one drawing. Not judged.

**7:47pm, Ashah:** monsters way too big; anywhere from 1 Ranger to 3 or 3.5 Rangers is the max; many small enemies about the party's size, very few large ones. `fit.py` now stops any monster outside 24 to 106 squares, attack poses included; the sheet and `horde_board.py` both go through it. Mourner, grin, cat, knight and judge rebuilt smaller. `horde-and-sizes-v0.1.png`, not judged. The sitter's attack is still 116 tall, so it is off the sheet until redrawn.

**9:41pm, Ashah:** "ok you are officially cooking" on the horde and sizes. Same recipe then used for the archer (`archer_iso.py`, 1.3 Rangers), heat's mourner and cat (`heat_iso.py`, 1.3 and 2.0) and the sitter (`sitter_iso.py`, 3.0, attack 3.2). `leftovers-v0.1.png`, not judged. Left: Hearing's wheel and hanging one, turns for the older drawings.

**10:03pm, Ashah:** "okay this is kinda dope af" on the leftovers. Then Hearing: `hearing_iso.py` (wheel 2.1, bell 2.4, hanging one 3.2 with its floor shadow; the skulls and white faces are the kept pixels) and `hearing-v0.1.png`, not judged. Left: turns for grunt, hollow, masks, doctor, heat moss and flame.

**10:07pm, Ashah:** "yeh tehse are all looking good"; the angle was the unlock (recipe at the top of ../SOURCE.md). Then `turns.py` and `turns_board.py` -> `turns-v0.1.png`: grunt, hollow, masks, doctor, heat moss and flame, front/left/right/back at rest. Not judged. Attack poses not turned yet.

**10:51pm, Ashah:** "empty and beautiful...this kinda could be a confrotnation for the Witch too...the judging hte book by its cover moment"; "her hair and maybe a slight curvature", "like hour glass figure"; "she should have her luring version and then the mini boss version". = `almost_iso.py` (shape = luring, real = mini boss, attack; 2.8 Rangers) and `almost_board.py` -> `almost-v0.1.png` in Taste's own street (`street-a.png`, `street-b.png`, captured from our dungeon/act2 page). Not judged. Known weak: the luring outline is a bit heavy in the hair.

**10:57pm, Ashah on `almost-v0.1.png`:** wants her "closer to the size of the party so it looks like itcould be a aprty member (almost liek finding the witch in the dungeon)"; mini boss "like a siren thats really what it is...or a succubus ... less demonic but that kind of spirit"; "she looks too princessy here". = `siren_iso.py`, `siren_board.py` -> `siren-v0.1.png`: lure 1.1 Rangers, drawn square by square at the party's shape; siren 2.8, no gown, rises out of the neon pool, fins like a fighting fish. Not judged. Nothing shows her emptiness as clearly as the first one's hollow back did.
- **spirit-v0.1.png** (`spirit_iso.py`, `spirit_board.py`): Taste's siren, third drawing, from a blank page after 11:01pm ("do her from scratch please", "a little less woman and a little more spirit"). Neon ribbons poured up into an hourglass round nothing, a still mask, hair like ink in water. The lure is LOCKED ("looks perfect exactly like that") and comes straight from `siren_iso.lure`. Not judged. Weak: the face barely shows from the sides.
- **empty-v0.1.png** (`empty_iso.py`, `empty_board.py`): Taste's siren, a new design after 11:04pm ("can we not use the same design again and again") and 11:05pm ("beautiful but terrifying at the same time...and make the emptiness actually show"). `spirit-v0.1` is OFF. She's a hole cut out of the world: night and stars inside a neon edge, an opening where her face should be, a long tail. Attack: she opens from the face to the waist. Not judged.
