# Scape demo v0.17 · art checker, round 1

Checker: a separate agent that did not make this build. I changed no game files.
Rulebook used: the art-qa-pipeline "One-style rule" and the narrative-qa "same artist, same rules" section.
Style truth (locked keepers): the ranch house interior (bot/d3-07-still-awake.png, qa/bar-house-interior.png), the ranch yard with the barn exterior (bot/d1-01-gran-chores.png, bot/d1-08-dog-by-fire.png), and the first haven (haven_visit1_inside.png, haven_visit3_grey.png, qa/bar-haven-corner.png).
Note: the shot set has no barn-interior shot, so I judged the barn only from the yard.

## Overall verdict: FAIL

The outdoor world mostly reads as one artist. The trees, grass tufts, rocks, paths and the haven streets match the keepers well. The build fails on three things:

1. **The interiors are a different game.** All 9 new rooms use one placeholder template. Their art pixels are about 1.5x bigger than the yard's and about 2x bigger than the house keeper's. The props are flat front-on boxes with no coloured outline and no lit lip. Next to the house keeper, they look like a prototype.
2. **Night breaks the light rules.** Cliffs and water get brighter than the ground at night. Most night scenes have no warm light around the hero. The camp fire, the lighthouse and the ferry office are all dark. One haven night shot has a hard-edged lighting seam.
3. **Auto-fail items are still there.** There are checkerboard dither fields (the Hollow canopy, the hall's wall of names, the overpass base), side-on props (the bus, the old gate, the overpass, the mall front, the empty-farm fence) and tiled cliff faces.

Pixel scale outdoors is consistent. Characters and props share a scale with the yard.

## PASS / FAIL by area

| Area | Shot(s) | Result | Fails (see must-fix #) |
|---|---|---|---|
| Ranch yard (keeper) | bot/d1-01-gran-chores, bot/d1-08-dog-by-fire | PASS | reference |
| Ranch house interior (keeper) | bot/d3-07-still-awake | PASS | reference |
| First haven, day | haven_visit1_inside, haven_visit3_grey, haven_visit2_petals | PASS | — |
| First haven, night | haven_visit2_night | FAIL | #5 |
| Haven gate, day/night | r1_haven_gate_day/night, haven_visit1_gate_token | PASS* | nice: N3 |
| Dam | r0_dam_day/night | FAIL | #3, nice: N1 |
| Empty farm | r0_empty_farm_day/night | FAIL | #6 (fence) |
| Old highway / bus | r0_highway_bus_day/night | FAIL | #6, #4 |
| South forest | r0_south_forest_day/night | FAIL | #8, #4 |
| Cherry stair | r1_cherry_stair_day/night | FAIL | #7, #3 |
| Hollow / old stones | r1_hollow_stones_day/night | FAIL | #2, #3 |
| Ledge lookout | r1_lookout_day/night | FAIL | #7, #3, nice: N2 |
| Humming mound | r2_mound_day/night | FAIL | #8, #3 |
| Old gate | r2_old_gate_day/night | FAIL | #6, #7 |
| Pond / swallowed mall | r2_pond_mall_day/night | FAIL | #6, #3, nice: N2 |
| Heath | r3_heath_day/night | PASS* | nice: N4 |
| Lighthouse | r3_lighthouse_day/night | FAIL | #4, nice: N2 |
| Orchard step | r3_orchard_step_day/night | FAIL | #8, #7 |
| Fells overpass | r4_fells_overpass_day/night | FAIL | #6, #2 |
| Kindlewick | r4_kindlewick_day/night | FAIL | #9, #10 |
| Sea edge / landing | r5_sea_edge_landing_day/night | FAIL | #4, #6 (sign), nice: N2 |
| Camp (night) | bot/c-04-camp, bot/c-04b-camp-light | FAIL | #4 |
| Night light radius (hero) | r0_*/r1_*/r3_* nights, bot/c-02-letterboxes | FAIL | #4 |
| Letterboxes (night danger) | bot/c-02-letterboxes | FAIL | nice: N5 |
| Shed | room_shed_split_pie, room_shed_night_boards | FAIL | #1, #4 |
| Hall | room_hall_dawn_carver, bot/b-04-hall-wall | FAIL | #1, #2 |
| Office | room_office_chair | FAIL | #1 |
| Root chamber | room_root_chamber | FAIL | #1 |
| Mall | room_mall | FAIL | #1, #10 |
| Undercroft 1–3 | stub_under1_fork, stub_under2_witch, stub_under3_hall | FAIL | #1, #10 |
| Ferry office | stub_ferry_office | FAIL | #1, nice: N6 |
| Signs | r0_empty_farm (fingerpost), r5_sea_edge (green board), r2_pond_mall | mixed | #6 (sea-edge sign) |
| Ruins | r0_highway_bus, r2_pond_mall, r4_fells_overpass, r2_old_gate | FAIL | #6 |

PASS* = passes the rulebook, with nice-to-have notes only.

## The 10 must-fixes, most important first

### 1. Rebuild the 9 new interiors on the house keeper's grid
Shots: room_shed_split_pie, room_shed_night_boards, room_hall_dawn_carver, room_office_chair, room_root_chamber, room_mall, stub_under1_fork, stub_under2_witch, stub_under3_hall, stub_ferry_office.

**Rules broken:**
- Same pixel scale. The art pixels and the hero are drawn about 2x bigger than in the house keeper.
- One 3/4 camera. Beds, desks, counters, benches and crates are flat front-on rectangles with no top plane.
- Coloured outlines. Most props have no outline at all.
- Lit lip and dark ground line. Neither is drawn.
- 3–4-tone ramps. Props are one or two flat fills.
- Lived-in props.

Next to bar-house-interior.png, these rooms look like they came from another game.

**Fix:**
- Render every interior at the house interior's scale: same tile size, same hero sprite size, same camera framing (room centred, dark surround).
- Redraw each prop in 3/4: a visible top face, a lit top-left lip, a dark right side and a dark ground line.
- Give every prop a coloured outline one ramp step darker than its fill, never black.
- Shade with warm-light / cool-shadow ramps of 3–4 tones.
- Dress the wall edges with hand-placed story props, and keep the floor open. Give each wall one focal point:
  - Shed: the boards and the pie.
  - Hall: the wall of names.
  - Office: the stamped papers.
  - Root chamber: the split root.
  - Mall: the price counter.
  - Ferry office: the timetable.
- Undercroft 1–3 must stop sharing one room. Right now the same barrels and sack sit in the same spots in all three.

**Severity:** must-fix.

### 2. Remove every checkerboard dither field
Shots:
- r1_hollow_stones_day/night: a checker fade band on the canopy edge between x≈990 and 1030.
- room_hall_dawn_carver and bot/b-04-hall-wall: the wall of names is two checkerboard rectangles.
- r4_fells_overpass_day/night: a checkered strip along the slab's base.

**Rule broken:** hand-placed texture only. Dither fields are an auto-fail.

**Fix:**
- Hollow: replace the dissolve with a clean canopy silhouette and a hard, single-tone shadow shape.
- Hall: draw the wall of names as hand-carved family-tree panels. Use 3–4 warm stone tones, a lit top-left edge on each carved groove, a few hand-placed names and branches, and one panel cracked or blank as the focal point. This is the Root haven's core idea, so it has to read at a glance.
- Overpass: replace the checker base with a dark ground line and a few hand-placed weeds.

**Severity:** must-fix.

### 3. Fix the night grade: cliffs and water must not glow
Shots: r1_cherry_stair_night, r1_lookout_night, r2_old_gate_night, r3_orchard_step_night, r4_fells_overpass_night, r0_dam_night, r2_mound_night, r2_pond_mall_night, r1_hollow_stones_night.

**Rule broken:** warm-light / cool-shadow ramps and one palette. At night, the cliff faces go pale lavender and the ponds and rivers go pale grey, both brighter than the grass on top. That turns the lit lip and dark ground line upside down, so the vertical faces now read as the lit planes. The Hollow night is also much more saturated violet than every other night, so it reads as a different grade. The wheat field at the dam turns grey-white at night, like snow.

**Fix:**
- Map the night grade by ramp step, not by a flat tint, so each material keeps its order.
- Cliff faces: the top lip stays the lightest step. The face drops 2 steps below the grass. The base meets the ground with the darkest step.
- Water: darker than the bank, with only a thin moonlit lip.
- Use one night look-up for every region, matching the haven night in bar-haven-corner.png, and pull the Hollow back to it.

**Severity:** must-fix.

### 4. Add warm night light where people and fires are
Shots:
- Hero with no warm pool around him: r0_south_forest_night, r1_hollow_stones_night, r3_orchard_step_night, r0_highway_bus_night, bot/c-02-letterboxes.
- bot/c-04-camp and c-04b-camp-light: the fire is a grey stick pile with no flame, and its light is a pale grey-white disc.
- r3_lighthouse_night: the lamp room is dark.
- r5_sea_edge_landing_night: the ferry office window is dark and the landing is unlit.
- room_shed_night_boards: at 21:30 the window still shows a pink day sky, and the lamp beam slants down from the top-right.

**Rules broken:** light and life; light from the top-left; one warm palette.

**Fix:**
- Give the hero a small warm radius (amber centre, soft cool falloff) that appears in every outdoor night scene, as it already does at the empty farm.
- Camp: draw a 3-frame flame with ember pixels, warm the light to the haven-lantern amber, and add a bedroll, a billy and a pack at the edge of the light.
- Lighthouse: light the lamp room. A slow sweep is optional.
- Ferry office: light the window and add a hanging lamp on the post.
- Shed: give the window a night version (deep blue with one star). Re-aim the light so it falls from the top-left.

**Severity:** must-fix.

### 5. Haven night: remove the hard lighting seam
Shot: haven_visit2_night.

**Rule broken:** light and life, with soft, motivated light. A rectangular, warm-lit block ends in a hard vertical edge at x≈480, from y≈0 to 560, with dark blue right beside it. A street lamp also sits inside the tree canopy at (425, 420).

**Fix:**
- Remove the rectangular light mask and light that block with the same soft radial lamp and window pools used on the rest of the street.
- Move the lamp clear of the tree, or move the tree so the lamp stands on the pavement with its own ground shadow.

**Severity:** must-fix.

### 6. Redraw the side-on props and ruins in 3/4
Shots:
- r0_highway_bus_day/night: the bus is a pure side elevation with no roof plane.
- r2_old_gate_day/night: the gate is front-on and flat.
- r4_fells_overpass_day/night: a flat grey slab with no top plane and no wear.
- r2_pond_mall_day/night: the mall front is a flat beige rectangle with no outline or roof.
- r0_empty_farm_day/night: the long fence is flat side-on, with posts that have no lit top or dark side.
- r5_sea_edge_landing_day: a modern green highway board.

**Rule broken:** any prop not in 3/4 view is an auto-fail. Fences must follow style-refs/fence-good-3q.png. Nothing may look like it came from another game.

**Fix:**
- Bus: redraw it 3/4 with a roof plane visible and lit top-left. Add rust streaks, flat tyres, grass through the wheel arches, and curtains or a pot plant if someone lives in it.
- Old gate: redraw it on the 3/4 diagonal. Posts get a lit top and a dark side, and the rails step up to the right. Add a broken stub of fence running into nothing.
- Overpass: give it a lit top deck, a dark underside, and chunky cracks and exposed rebar placed by hand. Add moss on the lip, a dark ground line and graffiti or a nest.
- Mall front: give it a roof plane, a coloured outline, sagging signage, vines and a broken trolley.
- Empty-farm fence: redraw it per fence-good-3q.png.
- Sea-edge sign: replace it with a weathered timber or tin sign in the warm palette, like the yard's fingerpost.

**Severity:** must-fix.

### 7. Cliff tiers and stairs: stop the tile repeat and give them a lip
Shots: r1_lookout_day, r1_cherry_stair_day, r2_old_gate_day, r3_orchard_step_day, r4_fells_overpass_day.

**Rules broken:** no tiles; a lit lip on top and a dark ground line underneath; chunky, soft shapes. The cliff face is the same block tile repeated with even vertical seams, so it reads like a wooden fence. The stairs are a narrow, flat grey ladder strip with no side walls, no lit tread edges and no contact shadow.

**Fix:**
- Redraw the cliff as hand-placed sandstone strata: uneven ledges, a few big chunky boulders per screen, roots and tufts hanging from the top lip, and one dark undercut line at the base.
- Vary it every 200–300 px so no repeat is visible.
- Redraw the stairs as cut stone steps in the cliff's palette. Each tread gets a lit top-left edge and a dark riser, with stone cheek walls on both sides and a contact shadow at the foot.
- At the Cherry stair, put cherry trees and fallen petals at the top so the name reads.

**Severity:** must-fix.

### 8. Forest masses: break the canopy wall and keep the hero readable
Shots: r3_orchard_step_day, r0_south_forest_day, r2_mound_day, r1_hollow_stones_day.

**Rules broken:** readability (open walkable floor, a few clear focal props, never clutter), lived-in, and no tiles. Rows of the same canopy stamp fill half the screen. The hero is swallowed inside a tree in r2_mound, r3_orchard_step and r0_south_forest. The forest edges are ruler-straight diagonals, and the mound path has a hard V-corner. The "orchard step" has no orchard.

**Fix:**
- Thin the clone stamps. Use 3–4 tree variants with different heights and hues, and leave glades.
- Give every forest scene a clear path shape with a lit lip and a dark edge.
- Never let a canopy cover the hero's spawn. If it must, cut the canopy back with a clean silhouette rather than a fade.
- Orchard step: add fruit trees in rows on the 3/4 diagonal, windfalls on the ground, a ladder and a crate, and one old picker's hut as the focal prop.
- Soften the forest edges and the path corner into hand-drawn curves.

**Severity:** must-fix.

### 9. Kindlewick: re-lay the plaza and light it like a lantern town
Shots: r4_kindlewick_day, r4_kindlewick_night.

**Rules broken:** paved areas must be tiles laid on the 3/4 diagonal (style-refs/path-good-paved.png); no tiles as a texture field; light and life. The plaza is one huge running-bond brick field that reads like a wall laid flat. The tables, stalls and lamps are mirrored on a grid. At night it is mostly flat blue, the stalls are dark, and the string lights cast no light. That is wrong for "appetite and making, lanterns, music, markets".

**Fix:**
- Re-lay the paving as cobbles or flags on the 3/4 diagonal, with 2–3 warm tones, worn patches near the well and the stalls, and a lit edge where the plaza meets the grass.
- Break the symmetry. Cluster the stalls, and add crates, a busker, a lantern-maker's bench and a queue.
- At night, every stall gets a lantern pool, the string lights cast small warm dots on the paving, and windows glow as in the first haven.

**Severity:** must-fix.

### 10. Characters: one sprite style and one lighting response
Shots:
- stub_under2_witch: the witch has larger anime eyes with highlights and a fine-line face, so she is a different style from every other sprite.
- room_mall: the shopkeepers are tiny outline-less chibi blocks, and the bunting is floating squares.
- r4_kindlewick_night and r0_highway_bus_night: NPCs stay at day brightness, so they look like stickers on the night scene.
- stub_ferry_office: the clerk stands on top of the counter.

**Rules broken:** same artist; coloured outlines; same pixel scale; nothing from another game.

**Fix:**
- Redraw the witch and the mall people on the hero and grandma template: the same head-to-body ratio, eye size (2x2 dark eyes), coloured outline and 3-tone ramp.
- Hang the bunting on a visible string with a sag.
- Put every NPC through the same night grade and light pools as the hero.
- Fix the clerk's depth sort so he stands behind the counter.

**Severity:** must-fix.

## Nice-to-haves (do after the 10)

- **N1. Dam wheat field** (r0_dam_day): the regular grid of identical wheat heads reads as a tile. Hand-place the rows with a few gaps and some taller stalks.
- **N2. Under-dressed landmarks:**
  - The lookout (r1_lookout) has nothing to look from: add a bench, a telescope or a cairn.
  - The lighthouse (r3_lighthouse) should be a lived-in odd home: add a washing line, a garden and a door mat.
  - The landing (r5_sea_edge_landing) needs a jetty, a moored ferry, rope and bollards.
  - At the pond mall (r2_pond_mall), the hero stands on the water. Either give him a wading ripple or keep him on the bank.
- **N3. Haven gate** (r1_haven_gate): the meadow in front is empty for a place "everyone wants in". Add a queue, carts, a papers table and trampled grass. The cool grey stone could take one warm ramp step.
- **N4. Heath river** (r3_heath_day): the right bank is a ruler-straight dashed white line with a hard kink. Draw a bank lip and a dark edge like the dam pond's.
- **N5. Feral letterboxes** (bot/c-02-letterboxes): at night they read as black sticks. Give them a 3/4 box with a flap, a rusty lit lip and a tilt, so the night danger reads.
- **N6. Ferry office** (stub_ferry_office): the timetable is red bars on a white sheet. Hand-letter a few lines and add pinned notes.
- **N7. Shed:** a stray floor glyph sits outside the room at (1490, 678), and the pot plant overhangs the right wall.

## What is working (keep it)
- The ranch yard, the house and the first haven are excellent and set a clear bar.
- The outdoor tree, tuft, rock and flower vocabulary is consistent across the regions, and the outlines are coloured, not black.
- The haven night windows and the gate lamps have the right warm pools.
- The Hollow's standing stones are good 3/4 props with lit tops.
