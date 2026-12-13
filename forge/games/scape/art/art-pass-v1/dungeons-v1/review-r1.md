# Scape · dungeons-v1 · independent review r1 (13 Dec 2026)

Reviewed: side-by-side.png, notes.md, shots/ (sprite-kit-8x plus every in-game shot), pins n20 n21 n22 n28 n30 n39 n40 n84 n85 (enemies) and n16 n43 n52 n87 p44 p48 (rooms), and the bar, haven-corner-night-v0.4.png.
Scale: 9 means 90% of the way to the finished game's visual bar.

| # | Area | Score |
|---|---|---|
| 1 | Enemies vs their pins | **5** |
| 2 | Enemies vs the creature brief | **4** |
| 3 | Dungeon rooms vs their pins | **3** |
| 4 | Craft vs the haven bar | **4** |
| 5 | Readability in fights | **5** |
| 6 | Glitches | **5** |
| 7 | Overall | **4** |

Short version: the pin sort is right, and the coat, the pip and the teal hood are real steps forward. But most sprites copied the colour of a pin and dropped the detail that makes the pin work. The hearth boss has turned into a kitchen stove, which is the most physical thing in the set. The rooms do not look like their pins yet. Ep 8 is black, and ep 17 and ep 19 are flat front-on tile grids. They have none of the light pools, moss carpets or depth that n52, p44 and p48 are built on.

---

## 1 · Enemies vs their pins: 5

What works: the **coat** (n28 purple drape) is the closest match in the set. It has the scalloped lilac rim, the dark body and the single yellow eye. The **pip** reads as n30. The **teal hood** has n28's colour. The **big one's** floating heads come from n20.

What misses, per creature:
- **Hunting hum vs n39.** In n39 the arms end in **open hands with spread fingers**. The game has forked antler or branch tips, so it reads as a dead tree. n39's eyes are **round, with rings going pink, then white, then teal**. The game's are square pink boxes. n39 also **sheds loose black pixels** all round it and **hovers over a soft grey shadow**. The game has a few specks and no hover gap.
- **Scared hum vs n28 teal hood and n22.** n28's hood is **tall and thin, a column with a drooping head**. The game's is a squat teardrop. The n22 hoods have **thin cyan glow lines on the robe edges**, and that detail is missing.
- **Moth vs n21.** The n21 sheet is about **bold, odd silhouettes**: several eyes, spikes, a symmetrical radial burst. The game's moth is a 13 px bat or bowtie with one dot.
- **Steam vs n28 screaming ghost.** The pin is **mint-green with a long Scream face and a torn, dark-mottled body that goes ragged at the bottom**. The game's steam is a white bedsheet ghost, a generic Halloween one.
- **Hearth vs n28 candle-dome and grin ghosts.** Both pins are lost. The pin is a **grey ragged cloak with tattered sleeves held out, a glass dome for a head and a flame on top**. The game draws a front-on oven with two hotplates and two doors, and its "eyes" are two dark pixels. The grin ghost's **huge tooth grin and orange eyes** only appear as a small toothed oven door.
- **Moss vs n40.** n40 is **a cluster of many glowing caps on tangled, curling stems that glow from inside**. The game has one cap with two leaf blobs and a face.
- **Big one vs n20.** The heads are right. But n20's **arms bend, with big spiky claw hands**, and its **body tapers into two splayed legs**. The game's body is a straight rectangle with thin straight arms and tiny hands.

## 2 · Enemies vs the brief (funny creepy, ghostly, not physical, chunky like n84/n85): 4

- **Not physical:** the hearth fails outright. It is a solid metal appliance with a hard rectangular outline. The big one is a solid black rectangle. The hums are solid black too, with no translucency, drift or particles.
- **Funny:** the n84 and n85 creatures each have **a face with an expression: a big mouth, teeth or a tongue, eyes that look somewhere**. Here only the spent hum (its tooth row) and the coat (one eye) have any character. The moth, hood and steam are blank. Nothing in the set made me smile.
- **Chunky:** the n84 and n85 creatures use **heavy dark outlines, 3 or 4 shade ramps and a highlight on every mass**. The hood and pip have that. The hum and big one are flat black. The moth and steam are thin.
- **Variety:** the shapes are decent (column, drape, flame, cap), but the act is overwhelmingly white, black and teal. n85 gets variety from **colour per creature**.

## 3 · Dungeon rooms vs their pins: 3

- **Ep 8 vs n52 and n43.** n52 is **dark but readable everywhere**: a violet-grey dirt floor in mid-values, **teal moss carpets in big patches**, **round lumpy boulder walls lit pale on top**, glowing mushrooms and crystals as light sources. Ep 8 is about 85% pure black, with a torch circle and candle blobs. The boulders are spiky stalagmites and the flagstone cracks are still there. n43's **soft teal glow pools on the floor** are missing.
- **Ep 8 vs n16.** n16 uses **deep blue, not black, as the dark**, with each candle **lighting water and stone in a warm/cold split**. The ep 8 candle pools are flat greyish discs.
- **Ep 17 and ep 19 vs p44 and p48.** Both pins are **3/4 or isometric with tall walls, pillars, arches and depth**, and big **orange fire pools glowing onto teal stone**. They also have rubble, broken flagstones and violet accent light. The game rooms are front-on: one wall strip above a flat grid of identical rectangles, with no rubble, no pillars and no floor variation. The tunnel torches give almost no glow on the stone.
- **Ep 17 vs n87.** n87's **drain arches spill bright cyan water into a pool**, and the wall has **grime, streaks and broken blocks**. The game has a hairline blue trickle under small grilles.
- **Ep 9:** as the notes say, barely changed.
- **Entrances:** not done.

## 4 · Craft vs the haven bar: 4

The haven works because of three things: a **rich mid-value ground colour, so night is navy rather than black**; **textured surfaces (wood grain, stone speckle, snow)**; and **warm light pools that bloom softly and tint what they touch**. The dungeons have flat-fill floor tiles with one dash per tile, and a hard-edged vignette circle instead of lit pools. The stove and the big one are drawn as geometric primitives. The sprite outlines and shading on the hood, pip and coat are at haven level. The rooms and the code-drawn pieces are not.

## 5 · Readability in fights: 5

- In t8-04 the three hums are invisible. You can make out the pieces but not the threat. Even if hunting by ear is the design, the fight needs the eyes to pop, and a 2-pixel glint is not enough.
- The moths are 13 px, grey on grey-teal (u44b). The steam is grey and nearly vanishes against the stone in t17-09.
- The moss is yellow-green on green grass, and it disappears by day.
- Readable: the coat, the pip and the hood in the light.

## 6 · Glitches: 5

1. **u44b: a big block of old brown brick** across the teal back wall, with a grille in it. It looks like an unfinished patch.
2. **t17-09 and t17-13: bright white diagonal stripes** on the two wall panels in the dark cistern. They read as broken texture or scanlines, not as an object.
3. **The hearth's "torn sheet"** reads as a picket fence or radiator grille.
4. **t17-16: the lead stands inside the hearth's footprint.** The stove draws behind him, at his waist, so the depth sorting or the hit area looks wrong.
5. **p_big_one: the red hit ring sits left of and below the body.** The body stands at the ring's right edge, not in the middle.
6. **The flagstone cracks** under the ep 8 cave recolour (the notes already list this one).
7. Not art, but it covers the art: the "Welcome back." banner sits across the hearth's face in u44d.

## 7 · Overall: 4

The direction is now right, and the owner will see that the pins were looked at. But a side-by-side still shows the pin winning in every row except the coat.

---

## Ordered fixes (do them in this order)

1. **Redraw the hearth as a ghost, not a stove** (n28 candle-dome, top left). Use a grey **ragged cloak body with two tattered sleeve-arms held out**, a **glass dome head** with the flue flame on top, and **a ragged hem that fades out at the bottom**. For the attack, the body splits into the **n28 grin ghost's huge tooth grin with orange slit eyes**. Keep the oven only as a hint, such as a door-shaped glow in the chest.
2. **Relight ep 8 from black to n52's dark navy-violet.** Raise the floor to mid-violet everywhere and **lay big teal moss patches** across it. Make the **mushrooms and crystals actual light sources** with soft cyan pools (n43). Hide the hums by keeping them dark against a readable room, not by blacking out the room.
3. **Replace the stalagmite rims with round boulders** (n52's walls): lumpy rounded stones, a **pale lit top face and a darker side**, stacked 2 or 3 high. Paint the floor as plain dirt with pebbles and bones, and remove the flagstone cracks.
4. **Fix the hunting hum to match n39.** Put **open hands with 4 or 5 fingers** on every arm, make the eyes **round with pink, white and teal rings**, add **6 to 10 loose black pixels orbiting** the body, and float it **2 to 3 px above a grey oval shadow**.
5. **Give ep 17 and ep 19 depth and light, as in p44 and p48.** Add pillars or wall buttresses that come forward, an arch, rubble and broken flagstones, and **orange torch pools that tint the teal stone** (p48, bottom right). Vary the floor tiles in size and crack them. Turn the drains into **n87's bright cyan spills into a pool**. Remove the brown brick (glitch 1) and the white stripes (glitch 2).
6. **Add faces and humour (n84/n85).** Every creature gets an expression. The moth gets a **wide-eyed derp** or a toothy smile. The steam gets the **green body, Scream face and dark mottling** of n28. The hood's eyes **look at the player**. The big one's heads **grin**. Aim for one laugh per creature.
7. **Rebuild the big one from n20 as a sprite grid.** Use **bent arms with spiky claw hands**, a **body that tapers into two splayed legs**, and a 2 to 3 frame sway. Centre it on its hit ring (glitch 5).
8. **Make the moth 18 to 20 px** and give it an n21 silhouette (radial wings, several eyes). Add a **2 px light rim** so it pops against the teal stone.
9. **Rebuild the moss from n40.** Use 3 to 5 caps on **curling stems that glow from inside**, with a **dark outline and a soft glow halo** so it reads on grass. Or tint the caps cyan or violet by day.
10. **Make the act ghostly.** Give the hums and the big one **translucent edge pixels, a slow drift bob and trailing motes** (n30's rising flame bits), so none of them reads as a solid body.
11. **Teal hood to match n28 and n22:** make it **taller and thinner with a drooping hood tip**, and add **cyan glow lines along the robe edges**.
12. **Ep 9:** add n45's **pale green spirit figures and sprigs** for real, and cool the brown room toward teal-green in the corners.
13. **Entrances** (mound door, grille, fig sack) from n34, n49 and n61.
14. Clean-ups: the hearth hem picket fence, the lead inside the hearth's footprint, and the banner over the boss.
