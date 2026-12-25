# Fatal Frenzy feel test · toy 0.2.11 · v1.0 (25 Dec 2026) · the "before" score
Plan: build/FEEL-TEST.md. The 18 planned matches were run, then each scripted one again on 12 seeds to see which marks were luck: 312 scripted matches plus two real-key newcomer runs from the title. Data in data/, stills in stills/. Scripts: toy/v0.2/tests/feel*.js.
M = measured, G = guess (Claude reading a screen; needs his hands). Sound not marked: the build is muted.

## The board (0-3; blank = doesn't belong there)
| | Title | Select | First 30 s | Middle | Frenzy | Broken + finisher | Out or losing | Rematch |
|---|---|---|---|---|---|---|---|---|
| Excitement | 2 G | 2 G | 3 M | 2 M | 3 G | 3 G | 0 M | 1 G |
| Tension | | | 1 G | 2 M | 2 G | 1 M | 1 G | |
| Surprise | | | 1 G | 2 M | 2 G | 2 G | 0 M | |
| Satisfaction | | | 2 G | 2 M | 3 G | 2 M | 0 G | |
| Competitive obsession | | | | 1 M | | | 1 G | 2 G |
| Social energy | | | 2 G | 2 M | 2 G | 3 G | 0 M | 1 G |
| Unpredictability | | | | 3 M | 2 G | 2 M | | |
| Spectacle | 3 G | 3 G | 2 G | 2 G | 3 G | 3 G | 0 G | 1 G |
| BOREDOM | 0 G | 0 G | 0 M | 2 M | 0 G | 0 G | 3 M | 0 G |
| CONFUSION | 0 G | 0 G | 2 M | 2 G | 3 G | 2 M | 1 G | 0 G |
| FRUSTRATION | 0 G | 0 G | 2 M | 1 M | 0 G | 1 G | 2 M | 0 G |
| DRIFT | | | 0 M | 1 M | 0 M | 0 M | | |

## Players, one honest line each
- Newcomer: loud, gorgeous, and over before I understood it (guess). Never won on Normal (0 of 24), which is the setting the game starts on. 5 of 24 on Easy. No control for 26-30% of a Normal match (20-24% without respawn waits). The script never blocks and can't use the up special to get back, so a real first-timer may do better. FRENZY READY lit at 7 s and stayed lit unused: nothing in a fight says Tab. No tutorial card teaches getting back from a fall.
- Masher: a great time, and too good a plan. 23/24 Easy, 21/24 Normal, 22/24 Hard.
- Competitor: skill pays for Assassin and not for Rushdown on Hard. 22/24 Normal, 14/24 Hard (Assassin 11/12, same as mashing; Rushdown 3/12 against 11/12 mashing). The script is simple; a good human would do better.
- Edge player: the worst plan in the game, 3/24. 48 of its 68 deaths came at 50+ health, but only 23 of those within 3 s of being hit. The rest is largely the script recovering late on purpose.
- Experimenter: from standing, every button gives a move, but the seven share the same 8 of 12 (all lights and heavies: same speed and damage; Bouncer pushes further, Hexer and Echo reach a little less). Seven skins, one fighter, four different Q moves each.
- Feeler: the finisher with the x-ray is the best thing in the game. Two things step on it (below).
- Couch group (36 four-ways): real party chaos. 14.5 changes of attacker mid-combo (pile-ups count more than once) and 4.5 lead changes a match; 12 of 36 winners had been a full life or more behind. Then the first one out watches for 26 s (36% of the match; longest 1:55). The newcomer script was first out in 25 of 36; the rerun without it is in data/feel-couch-no-newcomer.json: the first one out still waits 37 s (43%; longest 3:20), so the wait is real and not the newcomer's fault.

## The arc
Hits per living fighter per 10 s: 10 in the opening, then about 6, then 4.5 by the minute. Starts at the top and slides. 0 of 36 four-ways ended on a finisher; 17 of 36 ended with a healthy fighter falling.
Broken fighters in four-ways: 18% finished, 35% recovered, 47% simply knocked out. The rest were still open when the match ended.

## Bugs found
- S2 · Lights Out hides the x-ray. During Assassin's frenzy (4 s) the dark layer is drawn over the fighters and they are redrawn as outlines, which skips the skeleton. So any finisher landed in those 4 s shows no x-ray: 54 of her 120, plus 17 by other fighters. drawSprite returns at mode 'rim' before the xr branch. (stills finA vs finB)
- S3 · The frenzy banner covers the 999% when a finisher lands within 2 s of a frenzy: 21 of 61 finishers.
- S3 · Damage numbers and name tags print on top of each other when fighters stand close.
- S4 · HUD: FRENZY READY and BACK IN 2 print on the same spot.
- S3 · Tutorial: the dummy launched in CHASE landed on a platform and stayed there in both runs, so GRAB couldn't be done from the floor. The run stopped there: DODGE and FRENZY were not reached. CHASE has a tight window (a sweep of timings: Assassin has to jump 0.3-0.7 s after the launch; early jumps do nothing). The meter says FRENZY READY from card 2, eleven cards before frenzy is taught.

## Caused by the old rules (his 18 Dec calls already fix these)
- 4-way length 80 s (he wants 3-5 min).
- 54% of four-way deaths are off the side or top (16% more are finishers). Under his rule only falling below counts.
- Watch out: the first one out waits 36% of a match. At 3-5 min that becomes about 1 to 2 minutes of watching.

## Fix first
1. The first five minutes: first fight on Easy, show TAB beside a full meter, teach getting back up, fix the dummy.
2. The big moment: x-ray through Lights Out; the banner waits its turn while a finisher plays.
3. Nobody just watches: something to do when you're out.

## Limits
Reviewed by a separate reviewer: figures recomputed, eight marks changed, script flaws called out above. Match figures are medians.
The players are scripts: they compare plans well and can't feel anything. The newcomer is a guess at a first-timer. Marks tagged G need his play.
