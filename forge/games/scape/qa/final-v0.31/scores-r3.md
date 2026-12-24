# Scape Act 1 · independent scores, round 3

Reviewer: a fresh, separate checker. I worked read-only and edited no game files.

**What I read:**
- The r3 changes, diffed against `/tmp/v21/src.prefix-r2`, with the code around each one:
  - k45.js:176-186 and 195
  - k40.js:573-581
  - k25.js:64-76
  - k42.js:170-199
  - k38.js:130-138
- For context:
  - k40.js:373 (the vat coordinates) and k40.js:459-463 (the boss and his lines);
  - k41.js (the lanterns' exit route, the bell);
  - the vision v1.0 (§10 and the addendum);
  - scores-r2.

The bar is still 9.0. Nothing came from memory.

| Ep | r2 | r3 | Why, in one line |
|---|---|---|---|
| 12 | 9.3 | 9.3 | Fixed. On later visits the cycle line is now "She'll go tonight. Takes me all evening, but she goes." That fits "hands and knees". The line was a continuity nick, not a ceiling, so the score holds. |
| 15 | 9.0 | 9.1 | All four r2 notes are addressed: the dusk image is back, the dawn is trimmed to two plain captions, the keeper has a real after-state ("Fence stays where it is today. First time in a while."), and her intro now wins over the night branch. One new problem: the restored card is up for only 2.4 s (see below). |
| 18 | 8.9 | 9.0 | It now lands on a face that once warmed to him, in his own voice, cut off before "Good lad". It is sure to fire: the boss stands about 165 px from the papermaker, so it fires the moment the player steps away from her. Pressing on him afterwards gets "He stirs the copper like it needs all of him." That reaches the bar. The night fallback is weaker (see below). |
| **Season** | 8.9 | **8.9 as built. 9.0 with one line changed.** | Ep 18 clears the bar, and the bells now have a town reason. But the new line points the wrong way at the exact spot where it fires, and it's too long to read. Details below. |

## Ep 18: the detail

- **Day version (k45.js:184-185): good.** *"MIND YOUR EL—" The loud man at the vats sees who it is. He turns back to his copper, and stays turned.*
  - It's his ep 13 line ("MIND YOUR ELBOWS, the copper's HOT. Good lad.", k40.js:463), cut before the warmth. It's felt, not stated.
  - The `here45` facing turns him away for as long as the player stays nearby.
  - A caveat: that line is the second of three in a cycle, so a player who spoke to him only once in ep 13 hears it as a shout, not an echo. All three of his lines are warm ("Thank you, love", "Lovely"), so the turn still reads as cold.
- **Night version (k45.js:181-182): it fires, but it's the weak spot.** *"The vat yard's shutting up. The loud man sees who it is in the gap and pulls the door to."*
  - "Shutting up" is wrong at 01:00 or 04:00. The branch runs whenever `work40()` is false.
  - There is no vat-yard door in the art. The vats stand in the open (k40.js:373, 411), and the only doors are the chandlery fronts at y=790.
  - The man isn't drawn after hours.
- It holds 9.0 because the day branch is the likely case and the night one still turns a known person away. It doesn't lift the score above 9.0.
- **Optional polish, not needed for 9.0 (k45.js:182):** make it hour-proof and door-free, mirroring the day cut: *In the dark of the vat yard, a voice you know starts up, "MIND YOUR—", and stops.*

## Season: why it is 8.9 as built

The r2 reasons, re-judged:

1. **Ep 18 under 9: cleared** (9.0).
2. **The bells beat in the wrong world: half fixed, and the new line misfires.**
   - Tying the peal to this town is the right idea, and coherent in principle. The rebuilt town runs on the bell: "At the bell, they say, the whole town changes" (k41.js:283), "Back at the bell" (k40.js:597). The town only cut its peal in the code comment at k40.js:568; nothing on screen says "no bells". So a send-off peal from the gatehouse fits.
   - **Wrong direction.** The beat fires at WALL25 (5236, 772), which is the last waypoint of the lanterns' nightly exit (k41.js:27). The quest text at that point reads "Every night the lanterns walk out the cart gate to the orchard" (k41.js:281). Between 21:00 and 23:30 the hooks are empty (k41.js:259) and the lanterns are out. So "rings the lanterns **in**" contradicts both what the player is told and where they're standing. It must be **out**.
   - **"Then every bell on the wall" reads as a nightly custom.** The player never heard it on play night, when they watched the lanterns leave. "Tonight" makes it a one-off, which it is.
   - **Too long to read.** The caption sits on `say(…, 2.4)` and the card blackout starts at 2.4 s (k25.js:69-70). The new line is 106 characters, against 58 for the old one. Most players will catch the first clause and lose "every bell", which is the part that sends the Ranger under the wall.
3. **The road's after-states are thin: slightly better, still the ceiling.**
   - 15 gains a real changed-world line ("Fence stays where it is today").
   - 12's after-state is now consistent.
   - The world-memory test is still "a little", not "20 idle hours". This is acceptable for Act 1.
4. **Days 1-2 (locked): unchanged.** This is still the owner's call, and it bears on the Act 2 embrace, not the Act 1 loss.

The mean of the episodes is now about 9.14. With 18 at 9.0 and the bells line fixed, the season reaches **9.0**: at the bar, not above it. Points 3 and 4 remain its ceiling.

## Under-9 items: the smallest fixes

| Item | Fix | Where |
|---|---|---|
| Season (bells) | Replace the string with: `'The gatehouse rings the lanterns out. Tonight, every bell on the wall.'` (70 characters). This fixes the direction, marks the peal as a one-off and fits the 2.4 s. If you want to keep "right over your head", raise the say duration instead and shift the card cues to match (k25.js:69-70); the string swap is smaller. | k40.js:581 |

There is nothing else under 9 that is in scope. Eps 1 and 2 stay locked owner flags, unchanged from r2.

## Problems with the new lines

| File:line | Line | Problem / fix |
|---|---|---|
| k40.js:581 | "Up on the gatehouse, someone rings the lanterns in. Then every bell on the wall, right over your head." | Says "in" where the lanterns go out. "Then" implies a nightly custom. At 106 characters it's unreadable in 2.4 s. Fix above. |
| k42.js:182 with k42.js:196-197 | "You wait with her on the crates. Behind the wall, the town starts lighting candles. Then it's dark." | The image is restored, but `card42q` shows `cardText` only from 0.7 s to 3.1 s: 2.4 s for 95 characters. The candles half of the line, the bit we wanted back, will be missed. Fix: in card42q, move `3.1 → 4.3`, `3.2 → 4.4` and `4.1 → 5.3`. That's still shorter than card32's 6.2 s, so 16's format break is kept. |
| k45.js:182 | "The vat yard's shutting up… pulls the door to." | Wrong at late hours. No door in the art. Optional rewrite above. |
| k38.js:137-138 | "Takes me all evening" (in kAfter, then again in the cycle) | Echoes on consecutive talks. It reads as an old man's repetition, so keep it. |
| k42.js:178 | "That one down the end. Still talking. Go on." | Clean. "Go on" is a nudge from the keeper, not from Grandma, so it's within the locks. |

**Locks, checked on every new line:**
- no names;
- no hidden-frame words;
- Grandma is absent from all of them;
- nothing says what the boy caused.

**Not done from r2, and now optional:** widening the bells window. The trigger now sits on the lanterns' exit route, and the post-ep-14 quest text points night players straight through it. Players who go to the orchard by day can still miss it.

## Memory note
Nothing came from memory. Every fact here comes from the files listed above.
