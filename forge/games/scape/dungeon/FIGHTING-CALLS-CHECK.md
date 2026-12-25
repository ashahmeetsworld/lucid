# Fighting, party and dungeon calls against the live game · v1.0 (25 Dec 2026)
Read before building any fight, party move or dungeon room. Every call Ashah has settled, checked against v0.99.51.
**How it was checked:** the code was read, not played. "Story" = the mine and the shrine as they run in Act 1. Later calls replace earlier ones; dropped ideas are at the end and stay dropped. Nothing here is a go to build.

**In one line:** the Arena holds most of the party fighting. The story's dungeons hold the ideas for single rooms, and use almost none of it.

## 1. Moves and party play
| Ashah's call | Date | Where it is | What it would add |
|---|---|---|---|
| The boy's kit: jab, jab, kick; dash-strike; charged heavy; Dream slip on Q; dodge | 6 to 8 Dec | Story, outlands, Arena | Already the best-feeling fighter |
| Set up + pay off as a web: any friend answers any friend's set-up | 8 Dec | **Arena only.** Emptied out in both story dungeons (`setMark`, `doPass`, `swapTo`) | Fights you win by combining people |
| The friend's face + Tab pops up; Tab swaps you in and they finish | 8 Dec | **Arena only.** In the story, one swap at the mine boss's last blow | Swapping as the fun choice, at the right moment |
| Shift means something different per person (Ranger hops back and pins; Breaker barges) | 8 Dec | Arena. In the story the Ranger's hop works only in the one room you play as him, and pins set nothing up | Each person feels different in the hands |
| Ranger: tap to spam arrows, hold for a 3-arrow spread that cracks a guard, growing to 5 then 7 as he ages | 8 Dec | Arena has tap and the 3-arrow spread. **The story has no spread at all.** Growing to 5 and 7: nowhere | A reason to choose him, and growing up you can feel |
| Ranger's Q: he plants, hears, never misses, and the boy covers him | 8, 14, 23 Dec | Story, one room (the broken crossing). The Arena has the older homing version | The best party idea in the mine, used once |
| Breaker: door jabs, shove, quake, Beast mode | 8 Dec | Arena only. Right for now: not in the Act 1 party | Later act |
| Witch: tap = three bolts, the third shoves; hold = a ring that pushes; Q = her forcefield | 8, 14 Dec | Story: a push and the field, in the one room you play as her. **Bolts and hold: nowhere live** (first drafts in `dungeon/act2/src/kits.js`). Not in the Arena | A second friend worth swapping to by the shrine |
| Hustler: as fast as you tap; Q = Rush | 8 Dec | Not live. Drafted in `act2/`. His hold is still open | Later act |
| Mender: touch stores life, hold gives it, Q = Bond | 14 Dec | Not live. Drafted in `act2/` | Later act |
| Trickster: Q leaves a decoy | 8 Dec | Nowhere | Later act |
| Friends on their own are weak; the party must not carry you | 8 Dec | Everywhere | Holding |
| Leash by role: fighters near you, shooters far | 8 Dec | Arena. In the story the Ranger mostly stands at your shoulder and fires now and then | Friends who look like they're thinking |
| Friends go for what you're working on | 8 Dec | Arena only | Same |
| New-game+ Arena with everyone in one party, and older versions by act | 6, 19 Dec | **Nowhere.** Arena party = boy, Breaker, Ranger; the other four show as locked | The place to try the whole cast |
| A party strip to pick who's next as the group grows | 14 Dec | Nowhere (Arena has Tab and 1 to 3). Party size stays open | Needed from four people up |

## 2. How enemies fight
| Ashah's call | Date | Where it is | What it would add |
|---|---|---|---|
| Guarded and open: hit in the opening, a heavy cracks a guard | 6 Dec | Arena and the first dungeon. **Ordinary enemies in the mine and shrine never guard**; the shrine's fumes do that job there. Bosses have their own openings | Reading an enemy, the turn-by-turn feel Ashah asked for on 25 Dec |
| Stronger enemies heal a pip if you hit their guard | 6 Dec | Arena only | Patience, not mashing |
| A few attack at a time, never all | 6 Dec | Everywhere | Holding |
| Dodging through a blow leaves them open | 6 Dec | Arena, and the first dungeon. In the mine and shrine it's hardly felt, because ordinary enemies are always open | Defence that starts an attack |
| Three tiers: small ones, mini-bosses, a guarded boss the dungeon's rule cracks | 19 Dec | Story, mostly | The boss isn't yet beaten by the crew's combined moves |
| Families: one or two per dungeon, each with variations | 19 Dec | Half. The mine has shadows, big hollow ones, floor hands. The shrine's bloom, puffball and trail-hunter **appear in its first room only** | Rooms that remix what you've learnt |
| Clear signals paired with a fighting style | 19 Dec | Half: strong at bosses, thin in ordinary fights | Knowing who to swap to by looking |
| The phase two boss changes the place and adapts | 19 Dec | Story: choir, incense keeper, king, mine boss | Holding |
| Rooms that refill until you beat the source | 19 Dec | Partly: the callers on the broken crossing, and the witch's burn. Not a rule of the place | Pressure without a horde |
| Not hordes, not a slog; hard because it's clever | 25 Dec | Story is close. The Arena is waves by design | Keep |
| All enemies one cohesive spirit and cosmic horror look | 25 Dec | Not yet judged here (art thread) | One world |

## 3. The dungeon asks for the party
| Ashah's call | Date | Where it is | What it would add |
|---|---|---|---|
| Every dungeon has a moment only the newest friend's Q can meet | 14 Dec | Story: the Ranger's crossing, the witch's veil | Holding, but each is a one-off |
| Never an obvious lock and key; the friend helps and isn't the answer | 14, 19 Dec | Mixed. Both rooms hand you the friend and take the choice away | Choosing them yourself |
| Learn at the start, then use it as you go down; every room adds something new | 6, 14, 25 Dec | **Weak.** Hearing is taught well in room one. Swapping, set-ups and using the Ranger are never taught | The mine's biggest gap in Ashah's own verdict |
| Something in the mine teaches you to control the Ranger before you need to | 25 Dec | Nowhere | Same |
| The first shared swing is the mine boss's last blow, and either can land it | 19 Dec | Story: works. **But outside, E already lets the Ranger finish your combo, and the key bar shows it from the start of the game**, so the first one isn't the first | The moment earns its weight |
| Both of them land the final blow together, with Q | 25 Dec | Nowhere: one of them lands it | The real joint finish |
| The mine boss as shadow, no mouth | 25 Dec | Nowhere yet; the mouth is still live | Parked for the review |
| Shrine: the witch's push strips the fumes, the party strikes, then she burns the room clean | 19 Dec | Story: once, where you meet her | The shrine's rule never becomes something you do |
| Twice the enemy rooms, each a half to a third as long; mini-bosses twice as long, boss three times | 25 Dec | Not yet; parked | Now folded into the bigger ask below |
| 15 to 20 rooms as a web, about a third of them fights | 25 Dec | Nowhere, see section 5 | |

## 4. Outside, and what you buy
| Ashah's call | Date | Where it is | What it would add |
|---|---|---|---|
| The party trails, breaks off on the danger alert, then falls back in | 7, 8 Dec | Story, for the Ranger | Holding |
| Packs: weak, no guard, avoidable, thicker further out, float up and fade | 8 Dec | Story, at night | Holding |
| Crew can be hurt; someone down means limping until a rest | 8 Dec | Story, for the Ranger | Holding |
| The witch joins the fights outside | 8 Dec, follows from the call above | **In name only.** The code gives every friend outside the same fight as the Ranger, so she'd fire arrows. None of her magic, and nothing can hurt her | A friend who fights like herself |
| The Mender gets people up mid-fight by walking to them | 7, 8 Dec | Nowhere. In the dungeons, standing by the Ranger gets him up | Later act |
| Revive potions, only after a fight | 7, 8 Dec | Nowhere | Small |
| Buying things can change how things work | 25 Dec | **Nowhere.** The general store sells a biscuit, a dog biscuit, twine, oil and a pencil. Nothing you can buy touches a fight | The RPG choice, without RPG screens |
| Two sets of keys to settle | found here | Outside, Tab shows the key bar and E passes the swing. In the Arena, Tab swaps and finishes | One habit for the hands |

## 5. The web of 15 to 20 rooms: what's there and what isn't
What was said to Ashah is right: the rooms play in a line. One part of it already half exists: the game remembers which room you reached.

| Needed | Today |
|---|---|
| Rooms that join in any direction | Each dungeon is one ordered list (mine 5, shrine 6). Each room has one way in and one way out |
| Jumping to any room | **There** (`kGo`), so doors can lead anywhere once they exist |
| Doors and rooms that remember | Missing. Walking into a room rebuilds it from new, with full hearts |
| Carrying something between rooms | Missing. The satchel belongs to the world outside and the dungeon can't see it |
| A map | Missing |
| Saving partway | **Half there.** The story saves the room you reached and brings you back to it. It doesn't save what you've done, opened or carried, or your hearts |
| Tools for making rooms | **There:** held scenes, boss bars, light, sound by direction, key signs, a pointer, test players |
| Swapping in every room | Written in the Arena. Needs joining to these rooms, one kind of enemy at a time |

**Size (estimate, not measured).** Doors, memory, carried things, map and a fuller save are one job, done once and shared by every later dungeon: about the work of three or four of today's big rooms. Then 10 to 15 new rooms per dungeon. The one real measure: the first six key rooms took about 14 hours of build time on 24 Dec, and most have been reworked since. Quiet rooms, dead ends and find-it rooms cost far less than fights. The web is mostly a design job: what each room is for has to be agreed before any of it is built.
**Risks:** each dungeon is one page inside the game file, so three times the rooms means a bigger download unless pictures load as needed. And a web only works if you can tell rooms apart at a glance.

## 6. The few whose absence hurts most
1. **Set up, swap, finish** in the story's dungeons. It's written, liked in the Arena, and switched off where the game happens.
2. **Friends with their own moves.** You play each of them for one room, with one or two moves. The Ranger's spread and the witch's bolts aren't in the story.
3. **Enemies that guard and open.** Without it there's nothing to read and nothing for a friend to crack, so ordinary fights come down to tapping.
4. **Teaching it.** The hearing rule is taught. Playing as a party never is.
Order matters: 3 makes room for 1, and 1 gives 2 a reason. Longer dungeons before these would be more of what already feels thin.

## Dropped, don't bring back
Calling out orders to friends; swapping by scroll wheel; frost and freeze-time for the witch; the humming dark; shoving mutants together and lighting an empty cloud; three health bars after the dam; the inside-its-mouth ending; quick-time presses; letterbox packs.
