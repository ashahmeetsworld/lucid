# Scape Act 1 · independent scores, round 2 · v0.32

Reviewer: a fresh, separate checker. I worked read-only and edited no game files. I read scores-r1 for its method only, then scored from the code in /tmp/v21/src, from diffs against src.prefix-r1 and src.prefix-r2, and from the fix-r2 screenshots.

My lens:
- the vision v1.0 (§10 and the addendum);
- narrative-qa v0.1 (the five headline checks and the world-memory test);
- play notes v0.26;
- the reset ledger v1.0.

The bar is 9.0 for every episode and for the season.

**How I read the code:**
- **Changed since r1:** read in full at the changed lines and their surroundings. That covers eps 4, 15, 16, 18 and every new fix-r2 line.
- **Unchanged since r1:** spot-checked at the key lines, not re-read end to end. That covers k31, k35, k41, k46 and k47 (0 changed lines), plus the rest of the episodes.

**Ep 4: something r1 couldn't see.** fix-r2 found that the plaza talk box was closing every say2 line (fix-r2 §1c). So in v0.31 the players never saw "You've got her hands" or the visitors' lines. r1 scored lines that weren't on screen. Ep 4 below is scored as it now plays.

| Ep | Title | Score | Why, in one line |
|---|---|---|---|
| 1 | Three days at the ranch (d1-2) | 8.9 | Warm and ordinary, with the strange leaking in. He and his mum cried at the loss, so the bond works, but the dog is still loved mostly through script, not through the player's hands. LOCKED. |
| 2 | The spirit wood | 8.5 | The stone that breaks under his hand is the image. The inside still plays as a "read it, hit it" tutorial (story.js:442). LOCKED. |
| 3 | When things get crazy | 9.4 | Unchanged and still the peak: the magpie, rolling in something dead, the porch, the dam. |
| 4 | Visiting Hour | 9.1 | It now plays. The hour walks round the fountain in a woman's hand, he searches the wall and stays longest at the scratched branch, then "You've got her hands". The feeling is found, not told. |
| 5 | The Tree on the Line | 9.2 | The insult relay, and "Seemed rude to stop." |
| 6 | The Night Bus | 9.3 | The best ghost. The after-state (dried flowers, or the bag moved along the bench) gives the place a memory. |
| 7 | The Arrow Tree | 9.3 | "She never once asked my name." The clean hole "where yours came out" is the right size of after-state. |
| 8 | The Humming Dark | 9.0 | Hearing bends the rules, and the Ranger steps in front. It sits at the floor, not above it. |
| 9 | The Cut | 9.3 | The cut arm and the shoot, told only in images. Ep 4's scratched branch now plants it. |
| 10 | Rain | 9.5 | The season's heart. On a later visit there's a stranger's name under the dog, "still pale": the world goes on without him. |
| 11 | Outlander Law | 9.1 | The car-door law. "New hubcap. Shinier. Still get called the same." is a funny line you'd remember. |
| 12 | The Lighthouse | 9.3 | Up from 9.2: "I go up on my hands and knees", and the logbook's "Lit." "Lit." "Lit." is one of the best lines in Act 1. |
| 13 | The Wax Carts | 9.0 | The lampwright scene carries it. The makers' row still reads as a list. |
| 14 | Lantern Night | 9.2 | The lanterns as an audience, and "Wrong ending." The restored bells beat hangs off its tail and doesn't belong to it yet (see the new-line problems). |
| 15 | The Grey Orchard | 9.0 | The keeper is now a person ("Walk like it's asleep on you"). The hand on the warm stone rhymes, unspoken, with the ep 2 stone. The new captions say "don't move" twice, and the cut dusk card lost its best image. Passes, just. |
| 16 | The Old One | 9.2 | The memories now rise in the pond by its head with soft edges (e16 shots), and no walker figure reads in the grass panel. The format break works now that 15's long dusk sit is gone. |
| 17 | Under the Square | 9.2 | "The rug by the stove, nothing on it. Your hand goes down by your knee anyway." It's the right reflex, and it's earned. |
| 18 | Bad Papers | 8.9 | The gate echo is excellent: "You're still waiting for him to call yours." The town turning on him is still carried by a one-line background shouter, and only in working hours. Nobody he knows does anything. |
| 19 | Daylight | 9.4 | Pure fable: tiny smugglers and the sky toll. |
| 20 | The Port | 9.1 | "...You do it too." The chalk, the arrow in the rafters. |
| 21 | Across Anyway | 9.2 | Her lamp, the keeper's measure, her new wick, a dog on the shore and then not. |

**Season: 8.9.** Mean of the episodes: 9.13. Under 9.0: eps 1, 2 (both locked) and 18.

What lifts the season since r1:
- The road now remembers him at five places: the bus stop, the arrow tree, the door, the fire, and the lighthouse.
- One dog reflex in the middle of the season.
- The Ranger's fear is planted.
- 15 and 16 no longer share a verb.

What keeps it at 8.9:
1. **Ep 18 is still under 9.** It's the episode where the warm town has to hurt, and that hurt is the setup for the finale.
2. **The Ranger's fear beat is in the wrong world.** Rebuilt Kindlewick has no peal of bells: "the bells stay cut" (k40.js:471), and the town's only bell is the dusk hand bell (k40.js:520). The restored beat opens on "The bells. All of them, all at once" (k25.js:68), once only, in a narrow window that is easy to miss (k40.js:576-580). As built, it is a beat lifted from the old build rather than a rule of this town.
3. **The road's after-states are mostly a single look or a line said once.** That turns the world-memory test from "no" to "a little". It is not yet "20 idle hours". This is acceptable for Act 1, but it's the ceiling.
4. **The dog-love thread in days 1-2 (locked)** still sets a ceiling on the Act 2 embrace. See the owner flags.

---

## Under 9.0: the smallest concrete fixes

| Item | Fix | Where |
|---|---|---|
| Ep 18 | Make the turn-away land on a face that once warmed to him, and make it sure to fire. Use the boss's own ep 13 voice and cut it off, so it's felt rather than captioned: *"MIND YOUR—" He sees who it is. He turns back to his copper, and stays turned.* (k40.js:463 is his "Good lad" line.) Also fire it whenever he's present, not only when the walk-away check passes. The boss only stands at the vats 6:00-17:24 (k40.js:388, 459); after hours, give the same line to his shut vat-yard door instead of dropping the beat. | k45.js:178-181 (turn45Step caption and gate) |
| Season | Give the restored bells a reason that belongs to this town. In the k40 wrapper, swap k25's opening caption for one that ties the peal to the lanterns leaving on play night. For example: *"Up on the gatehouse, someone rings the lanterns out. Then every bell on the wall."* One line, no new system. It also hooks the beat onto the end of ep 14 instead of leaving it floating. | k40.js:576-580 (pass the caption into bells25Step; k25.js:68 is the line it replaces) |
| Season | Widen the bells window so most players get it. Also let it fire on the walk back down into town after ep 16 (the Old One's head is "turned down the hill, towards the town"). Keep the guards that stop it firing in the ep 17 square. | k40.js:577 (add `|| done43()` before the E44 guard) |

Not under 9, but cheap and worth doing (15 passes only just):
- **k42.js:182.** Restore the image the cut dusk card lost: *"You wait with her on the crates. Behind the wall, the town starts lighting candles. Then it's dark."* It's still one short card, and it keeps the town's appetite next to the orchard's dying.
- **k42.js:192-193.** Trim the stated lesson to *"Your hand flat on the stone. Warm."* / *"The Ranger puts his hand on it too."* The stillness is already shown: both are held in place for 8.6 s.

---

## Owner flags (locked; his call)

1. **Days 1-2, love the dog (ep 1, 8.9).** The vision addendum asks for "ordinary little interactions". The options are the same as before: a daytime pat with a few reactions, one care ritual (the bowl at the pump, or waiting at the door), and the kennel-sign naming.
   - His own playtest (play-notes, "they both cried") says the loss already lands.
   - So this is about the Act 2 embrace, not the Act 1 death.
2. **Ep 2, the inside of the spirit wood (8.5).** One wordless image after the last calm (a spirit sinking into the ground, as at the dam), or the dog's bark faint from above. Hint text at story.js:442 ("X is calm") is the most game-UI note in the early acts.
3. **Ep 4's scratched branch** ("You look at that one longest", k32.js:117) now plants ep 9's cut arm before the carver says what a scratched branch means. It's an image, nothing is said, and it's within the locks. Confirm he's happy that the lineage thread surfaces this early.
4. **Earlier flags still open:**
   - animal names (Dawn, BESS, Gerald);
   - the Low Lanes night tone (k40.js:584-586);
   - "fathers everywhere";
   - ending idea 27.

---

## New-line problems (fix-r2)

| File:line | Line | Problem |
|---|---|---|
| k40.js:573-581 (k25.js:68 text) | "The bells. All of them, all at once, right over your head." | Breaks the rebuilt town's own rule ("the bells stay cut", k40.js:471). It plays once, unmotivated, in a narrow window. Re-motivate it (fix above). |
| k42.js:192-193 | "...You stand there and don't move." / "...He doesn't move either." | Says the lesson twice. With "the stone's still warm" (k42.js:185) and the keeper's "I put my hand on the stone this morning" (k42.js:176), that's three hand-on-stone beats in about a minute. Trim it as above. |
| k42.js:182 | "You wait with her on the crates. Then it's dark." | Flat. The cut removed "behind the wall the town starts lighting candles", the card's one image. Restore that half-line. |
| k42.js:173-180 | one line per keeper state | The loop moved rather than went away: each state now repeats one line word for word on every talk. That's tolerable (a person reiterating), but a second line for the done state would help. One option is "Birds don't sing in it. They just sit." from the pre-episode set, kept for after. |
| k42.js:177-178 (order) | the keeper's intro | Pre-existing, and the r2 reorder keeps it: if he first reaches the orchard at night (`e.ph = 2`, k42.js:167), the `ph >= 2` line wins and her intro ("It came over from the far trees...") never plays. Move the `!e.met` branch above the `ph >= 2` branch. |
| k38.js:138 vs k38.js:137 | "She'll go tonight. I'll sit at the bottom and listen to her turn." | Continuity. After the r2 line "I go up on my hands and knees" (said once), the cycle goes back to lines that assume someone else climbs. Gate k38.js:138 off when `after38()`, or swap in "Forty-two years. Some of it yours." alone. |
| k32.js:106 | "Can't stop. The hour doesn't." | Borderline: a touch aphoristic, as if written for the trailer. It's in the crier's voice, so I'd keep it. It's the only new line that comes near explaining. |
| k45.js:181 | "...the loud man from the render crew looks up and sees you..." | Good image, weak carrier. See the ep 18 fix; leaning on his own "MIND YOUR—" makes it felt. |

**Checked and clean:**
- ep 4: k32.js:105-118 (wall, ringer, bell);
- ep 6: k32.js:190, 199;
- ep 7: k33.js:295;
- ep 10: k36.js:386;
- ep 11: k37.js:155, 186;
- ep 12: k38.js:137, 177;
- ep 17: k44.js:193;
- ep 18: k45.js:147-148.

None of these lines:
- names a person;
- uses hidden-frame words;
- has Grandma hint, warn or order;
- says what the boy caused or what happened to her.

The rug line (k44.js:193) and "Lit." (k38.js:177) are the best of the new writing. The pond visions (k43.js:157-172) fix 16 for real.

## Memory note
Nothing came from memory. Every fact here comes from the files listed above.
