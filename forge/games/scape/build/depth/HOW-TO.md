# Depth, the shared method · v1.0 (25 Dec 2026)
Fixes the note on v0.52: "flat and dimensionless" (port water, mine floor, cliff ground), "koi ponds have depth" (pond crack).
Benchmarks: the ranch and Kindlewick, and a little of the port.

## How the benchmark places do it (read off the ranch yard, its porch and Kindlewick's street)
1. **Two heights, always.** Something is raised (porch deck, kerb, wall) and something is lower. The step between them is a visible side face, 3 to 13 px.
2. **Lit lip, dark foot.** The top edge of every step is the lightest line, the bottom edge the darkest. That pair says "height"; an outline alone doesn't.
3. **One sun.** Light from the upper left. Shadows fall to the lower right, on the ground, and touch the thing that throws them.
4. **Contact.** Every object has 1 to 3 px of dark right where it meets the ground.
5. **Quiet middles.** Big flat areas stay calm (2 or 3 near tones in large patches). Detail gathers at edges, feet of walls and corners. This also answers "a bit busy on the eyes".
6. **Something in front.** A lip, tuft, post or crate covers part of what's behind it.

## Use it (Python, baked once, so the frame rate holds)
`relief.py` takes heights in screen pixels and gives back light levels 0 to 6; any 7-colour ramp turns them into the place's own colours.

    z = np.zeros((H, W), int)                         # 0 = where feet stand
    z, stone_id, joint = slabs(H, W, size=(30, 18))   # uneven flagstones, 0 to 2 px
    z[ledge] = 11                                     # a raised shelf: its face draws itself
    z, d = trench(z, track_points, half=15, depth=5)  # a sunk bed for a track, a stream, a worn path
    lv, kind, src = relief(z)
    lv = wear(lv, kind)                               # calm patches, a few chips
    rubble(lv, foot_of_wall, 60)                      # stones, thickest at the feet of walls
    img = paint(lv, material, {0: ROCK, 1: DIRT}, src)

`python3 relief.py sample.png` draws the sample beside this file.

## Rock floor (the mine)
- Slabs 26 to 34 px wide, 0 to 2 px of rise. More than 3 px and people look as if they float.
- Raised shelves 8 to 14 px along ONE side of a room, never all round. Not walkable, or walkable only by a drawn step.
- Rails: sink the bed 4 to 5 px first. Sleepers are blocks: a light top 3 px, a dark front 2 px, uneven ends, one or two missing. Then each rail
  has a bright top row (1 px), a mid row, a dark underside, and a 1 px shadow on the sleeper beneath it. Rails sit ON the sleepers, sleepers IN the bed.
- Feet still land at 0: heights are only drawn. Leave the walk grid alone, except for a new raised shelf.
- In true dark the lips are what the light catches: keep level 5 and 6 only on lips and stone tops, and echo pictures come out as clean lines.

## A sunk thing with water in it (the koi pond: `pond.py` bakes it, `pond.js` lays it in the game)
- From this camera a hole shows its FAR wall and hides its near one: the floor is the opening slid down by the depth (15 px here), cut off by the near rim.
- Water sits a few px below the rim, so a strip of wall shows above it. Far wall: courses of stone, darker going down, a pale line where water used to stand.
- Things that float throw their shadow well below themselves, onto the bed. That gap is what reads as depth. Same for the fish.
- A crack is a gap: lit far lip, 2 to 4 rows of earth going dark, black, pale near lip. It gets wider and narrower, and opens whatever it crosses (the rim too).
- Bake one picture per state or level. Emptying the pond is 13 pictures, not a sum done every frame.
- Reviewer, first draft: whole 8, dry 7.5, crack 7, night 7 (the old one: his 4). Fixed after it, not re-scored: slim koi in every state, the rim broken right
  through, the crack starting as wide as the rim's gap, a dimmer lip at night.

## Check before you call it done
At play size, beside the ranch: can you point at what is higher and what is lower? Does every step have a lip, a face and a foot? Do all shadows fall
the same way? Is the middle calm? Do feet stand on the ground? Frame rate the same as before.

## Open water beside a wall (port.js)
Read the ground canvas once, find the water by its colours, repaint only that. Order matters:
1. Pale shelf by the walls, stepping down to deep blue. Edges in small stepped clusters, never a long smooth line (it reads as a map contour).
2. Any wall facing us carries on down for about 11 px: its own brick courses, tinted, losing light every 4 px, stepping in at both ends. A pale broken line where it meets the surface, one dark row under that.
3. Shadows fall to the lower right as slants (`lee`), tucked against hulls. A shadow set too far off makes a boat hover.
4. Few wavelets, most cells empty. Repeating bands are what made the old water busy.
5. Dark things lie upside down on the water in broken strokes that thin out. Never a solid block.

## Grass and rock country (cliff.py, cliff.js)
Works on the finished indexed sheet, so all four lights keep working. Three reviews taught this order:
1. Outcrops: the place's own stone (`cobble`, the cliffs' stones made smaller), about as tall as the boy, on a LEVEL stepped foot with loose stones at both ends. A thin even row of blocks reads as a kerb; a curved underside reads as a hole.
2. The grass on top has to be lighter than the field, 20 px deep or so, and drop off again behind. Without that nothing looks raised.
3. Anything that tall is solid. cliff.js blocks it, and nothing the story uses may sit on it (`standing`, cliff-spots.json).
4. Turf banks are slopes, not lines: darker down the face, gone at both ends, the lit lip broken into runs.
5. The road is sunk: an earth bank on the far side, a lit grass rim on the near one. No scratches in the middle.
6. Last, one long joined shadow under every cliff, with fallen stones lying in it.

## Put a module in a build
`python3 weld.py <build> <out> pond` (later also `port`). It goes in before the sound block, on v0.52 or anything built on it, and refuses to go in twice.
