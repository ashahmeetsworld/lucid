# Fatal Frenzy · character sprite prompt v1.3
*Claude runs this for every fighter sprite. Based on v1.0 (12 Dec 2026, his note 45, two main references). v1.1 is retired. His call at 19:27: "The first prompt is closer these r closer to reinforcements of the same things". So v1.0's parameters stand, and the three later references back up the same points rather than adding new rules.*

---

## The whole look (sent to him 12 Dec 19:30, his question "what's the art style vibe ... altogether")
A moonlit underground fight club drawn like a graphic novel. **Brightness order:** world mid-dark → fighters darkest (rim-lit) → VFX brightest.
- **World:** dark living arenas, one big light source (moon window, crystal, halo), blue/violet; background detail lower contrast.
- **Fighters:** tall, dark, flowing silhouettes; each lit only by a rim of its own neon colour.
- **VFX:** big crescents, ink rings, sparks in the fighter's colour with a white-hot core; screen-flash on big hits; red-and-black cut-ins for finishers; the rim glows brighter as frenzy builds.
- **Process gates:** 1 style target frame (Rushdown in the moonlit arena, mid-frenzy, with a slash) approved first → black silhouettes (3 per fighter) approved → paint → checker side by side with his refs at the same scale.

## The prompt

You are drawing an idle sprite, facing right, for **[FIGHTER: archetype + his words, word for word]** in Fatal Frenzy, a fast 2D platform arena fighter.

**What it must feel like.** Modern, stylised and full of energy. Painterly pixel art: a little more resolution than a classic retro sprite, so cloth, light and motion can flow. It should look like a graphic novel panel, with a psychic-anime charge and a body that reads as dangerous even standing still. It has to sit inside frenzy effects (flashes, ink rings, sparks) and still read. It must never look goofy, toy-like, boxy or blobby.

**Main references (aligned by him, 12 Dec):**
1. **Rim-lit silhouette** (d-rimlit-silhouette): a tall, near-black figure with one neon rim colour tracing its edges and a few straps. Its long coat flares at the hem and the legs are slim. It reads as a pure shape against a bright scene.
2. **Cloaked stance** (e-cloaked-stance): the coat flares into a wide triangle, the body leans forward, a weapon hand comes out from the cloak, the stance is grounded and wide at the base, and the head shape is strong.
**Reinforcing references** (same direction, no new rules): f-moonlit-blade (a dark figure carried by scene light, grounded wide stance), g-cyan-slash (tall slim fighter, flowing cloth, effects that read around the body), h-heavy-flame (a heavy that stays tall and tapered, never boxy).
Plus the earlier north star (chunky platformer roster: clean 1 px clusters, 3–4 hue-shifted tones) and the whole Pinterest board (dark figures, red/pink signal, bright effects).

### 1 · Silhouette and proportions (do this first, in pure black)
- **Height:** 52–64 px at native size. Draw at 1x, then check at 2x.
- **Tall, not boxy.** About 5 to 6 heads tall. The head is small (8–10 px), the limbs are long and taper toward the hands and feet. The waist is narrower than the shoulders or the hem.
- **Shape language:** triangles, wedges and long curves. No rectangles, no round lumps, no ball-on-ball limbs.
- **Line of action:** one clear S-curve or lean runs from the head through the spine to the planted foot. Weight sits on one leg (contrapposto), and the shoulders and hips tilt against each other.
- **Flow:** at least one trailing element (coat hem, scarf, hair, cloth strip) that shows motion and breaks the outline.
- **Negative space:** a gap between the legs and between an arm and the body, so the pose reads.
- **One signature shape** that no other fighter has.
- **Gate:** fill the whole figure black. It must still read as this fighter, at 1x, flipped and as a thumbnail. If it doesn't, redraw before any colour.

### 2 · Stance by archetype
- **Hunters, get in your face.** Weight forward, a coiled lean, eyes on target.
- **Holders, own the space.** Wide base, an upright spine, gear held out to claim room.
- **Twisters, bend the fight.** Off-balance, asymmetric, an odd floating or twisted line.
- Each fighter also gets a one-line "stance story", such as "about to lunge, holding back". The pose must show it.

### 3 · Value and light
- **The body is dark.** Its core is a near-black, hue-shifted ramp (violet or teal blacks, never flat grey). The fighter should read as a shape first.
- **One neon rim colour per fighter** (his frenzy colour), on the edges that face the light: 1 px lines that thicken to 2 px on the major forms. The rim doubles as the "power on" look when frenzy is charged.
- **Light source:** one key light (rim) plus a soft fill. Never pillow-shade every shape.
- **Interior:** only 2–4 planes (coat fold, chest plate, thigh), each made of clusters of at least 3 px. No single-pixel noise.
- **Painterly touch:** hue shifts between tones, a few soft 2-tone transitions on cloth, a glow pixel or two at the eyes, weapon or hands.
- **Outline:** use selective outline (sel-out). Dark on the shadow side; on the lit side the outline gives way to the rim colour. No uniform black box line.

### 4 · Colour
- **Palette:** 10–16 colours per fighter. Body ramp (4–5), signal ramp (3), skin or mask (2–3), one accent.
- **Signal colours** stay inside the board family: red, hot pink, neon green, cyan, violet. Each fighter owns one.
- **Two background tests:** bright (like reference 1) and dark (the moonlit arena). It must pop on both.

### 5 · Faces and detail
- Faces are minimal: a glow eye, a mask, a visor or a shadowed hood. No cartoon faces, no beaks, nothing that reads as a mascot.
- Hands and weapons are clear and slightly oversized for readability, but never mitten blocks.
- Watch for accidental faces: mirrored dots or dashes on chests or bellies.

### 6 · Variation (each round)
- **Per fighter, 3 options that differ in silhouette AND style lane,** never a recolour:
  - **Lane 1 · Rim-lit shadow:** near-black body, neon edge light, minimal interior (reference 1).
  - **Lane 2 · Painterly cloth:** a richer 4–5 tone ramp, flowing coat folds, soft cloth transitions (reference 2 energy, at taller proportions).
  - **Lane 3 · Ink panel:** a graphic-novel cut: hard 2-tone cel, black spot shadows, one hatch accent, high contrast.
- Every option also gets a frenzy preview: the same sprite with its rim colour at full power plus an effect behind it.

### 7 · Quality loop (a separate checker every round)
The checker scores each option 1–10 on:
1. silhouette in black
2. tall proportions and taper
3. line of action and flow
4. value read (dark body, rim pops)
5. painterly quality, with no noise and no blobs
6. archetype feel
7. fit with the board and the two main references
8. reads inside an effect

It also fails any option that is "goofy", boxy, blobby or toy-like, or that only restyles an earlier rejected design.
**Pass = every score is 7 or above.** Fix and re-check until it passes. Send him only the passes.

### 8 · Never
Name his reference games, films or shows in any sheet. Give fighters names (A/B/C are working labels). Copy a reference character's design (beak masks, specific helmets). Reuse rejected designs from v1.0 to v1.4.

---

## How I'll draw it (method)
I'll stop building bodies out of parts. Each fighter starts as one hand-placed black silhouette at 56–64 px. Once that passes the black-fill gate, I paint values and the rim light on top of it, still pixel by pixel.
