# Fatal Frenzy · fighter kits v2.0 (DRAFT, 25 Dec 2026)

His go, 25 Dec: "consider the essence of every player and character as discussed and using references and sources of truth reasonably figure out all the play mechanics for each of them and give them a well balanced fighting set and various dynamics. Make sure it feels all knotted together and completely pure and elegant."

Sources: the fighter lines (his words, project.json brief.cast_group), the locked feel guides (private file, never named here), his 18 Dec rules (only the abyss below takes a life; no damage-scales-knockback; getting hit fills frenzy), kits v1.0. Everything below is a draft for him to play. Names are working labels; he names everything.

## The knot (what ties all nine together)
1. **One grammar.** Every fighter: Space x3 is a string (a direction changes the next hit; some have a pause variant), Space Space E ends on their own heavy, E + direction = four heavies, Q + direction = four specials, Tab = frenzy + their map-shake. Learn one fighter, read all nine.
2. **One owned rule each.** Nobody else touches it, so a 4-way reads at a glance.
3. **Every kit meets the abyss.** Since only falling kills, each fighter has a way to send you down and a way home, and they differ.
4. **Bucket triangle** Hunters > Twisters > Holders > Hunters: Hunters close fast and break set-ups; Twisters' curses and traps break Holders' footing; Holders' reach, walls and counters stop a rush. Holders share a bucket trait: planted on the ground they take 20% less knockback.

## The nine
| Fighter | His line | Owned rule | String (Space x3) | Heavies (E) | Way home | Sends you down by |
|---|---|---|---|---|---|---|
| Rushdown | never lets you breathe | pace: every landed hit opens a dash cancel; mash Space = sword flurry | flurry into burst | fast multi-hit heavies | 4 jumps + glide | tornado carry, rail run |
| Grappler | wants you close and then ruins your day | armour on heavy start-up; grabs beat block | hammer, hook, then he grabs you (throw the way you hold) | armoured haymaker, charge, uppercut, floor quake (goes through block) | leap (stronger now) | throws, quake pops you off a ledge |
| Assassin | never see coming; breaks if caught | thread: her blade stays tied to her; back hits crit in Ghost | her v2 routes (unchanged, he tunes her with Rushdown) | her v2 heavies | vanish, zip to the thread | blink finish |
| Anchor | drags everything toward them | pull: his lashes drag you in; winding up a heavy drags everyone near | chain lash, lash (both pull), anchor swing out | sweep, 220 px spear (pulls), up swing, anchor drop | chain catches the edge and reels him in | spear from the edge drags you off |
| Bouncer | throws you out, counters, waits at the edge | tip: the far end of his reach hits x1.4; edge guard: hits on anyone off the edge send them down | poke, poke (pause = long tip thrust), shove out | out-shove, long tip thrust, up arc, sweep | rope swing | the edge guard itself |
| Warden | builds walls that reshape the stage | chill (slows for a moment) + walls; blocks hold twice as long | shield jab x2, cold shove (chills); down = ice slide | bash (unblockable), ram, ice spire, frost ring | barrier step leaves an ice ledge anyone can stand on (one at a time) | cage, then shove |
| Hexer | curses you: reversed controls, heavy limbs | curse: left is right on the ground, gravity heavier, moves slower; her heavies hit cursed fighters x1.4; short immunity after | staff jab, hook (pulls), hex burst (curses) | hex pop, staff thrust, up, sinking curse ring | float | mines + sticky bolt that bursts a second later |
| Echo | in two places at once; a copy repeats their last move | the shadow trails half a second behind and repeats every hit at 60%; hit Echo and it breaks for 2.5 s | quick pairs (the shadow doubles them) | double, thrust, up, split | down Q = rewind to the shadow | Replay snaps everyone back |
| Rocket rider | line open | flight: hold jump in the air (after jumps) to fly on the rocket, short fuel, refills on the ground (FLIGHT TEST) | board kicks into a rocket ram | blast, up, spin | flight | rockets, turret, bombs |

## Switches for the balance runs (in the toy: TUNE)
flip (Hexer's reversed controls) · flipAir (off: reversed only on the ground, so a curse alone can't drop you in the abyss) · heavyLimb · ghost (Echo's copy strength) · footing (Holders' planted knockback).

## Added in 0.2.16 (all switches in FF.tune)
cmbGap 20 (hits within 20 frames are one string, so decay and the breakout always fire) · brokeLock 1 (heavies and specials pin a broken fighter for 40 frames; lights don't, except Echo's; 2 = everything pins, 0 = nothing pins) · brokeOut 8 (a broken fighter breaks out after 8 hits) · bufBlock (hold Shift while being hit and you block the instant you're free) · pullUnbl (Anchor's chain and spear pull through a guard; the plain string doesn't) · holdGrab 0.85 (Holder bots grab a blocking rival) · read 4, calm, see, whiff, anticE (Hard bot habits: notice nonstop swinging and block-then-punish, no slow heavies under pressure, punish whiffs). Grappler wt 0.66, walk 6.4.

## DRAFTS in 0.2.17 (FF.rules; 0 switches each off) · his call
- **ghosts**: out of lives, your glow runs along the cracks under the stage (left/right). Any attack cracks it open: a 0.7 s warning glow, then an eruption that throws whoever stands on it up. Up is a wall, so it can't knock anyone out alone; it breaks bars and sets up the living. Every 5 s.
- **blue**: the eruption hits the clear leader (most lives, alone) 1.6x harder. The abyss hunts whoever's winning: a comeback without an item box.

## Not yet
Own animation frames for the seven (they share 10 frames each: idle, run, jump, wind, slash, blink, hurt, block); his 18 Dec animation note waits for its own pass.


## Added in 0.2.21 · motion profiles

Draw-only weight and grace per fighter (MPROF in the toy): Holders heavy (small lean, slow settle, deep squash, camera jolt on big landings), Hunters swift (big lean, fast settle; Assassin trails at full speed), Hexer slow and deliberate, Echo and Bouncer light and quick, the rocket pitches with its flight. Switch: TUNE.motion.

## Added in 0.2.22 · hit weight

HITW per fighter scales screen shake (size and length) and burst on heavies and specials: Grappler 1.4 down to Assassin 0.8. Lights never shake more than before. Switch: TUNE.hitW.

## DRAFT in 0.2.23 · bots ease off when winning

EASED bot profiles for Easy and Normal, used while a bot is a life up or 35 health up on a human. Hard never eases. Settings row, RULES.ease.

## Added in 0.2.24 · swing body

MPROF.swing per fighter: wind-up lean back, strike snap, follow-through settle (heavies 1.7x, specials 1.3x). Switch: TUNE.swing.

## Changed in 0.2.25 · Normal balance

Grappler (g_) and Warden (w_) move damage x1.1. Normal round robin now 36-60% for all nine.

## DRAFT in 0.2.27 · faster frenzy in a 1v1

RULES.duel: frenzy gains x1.6 when only two fighters started. Settings row.
