# Depth, the shared method · v1.0 (25 Dec 2026)
Fixes the note on v0.52: "flat and dimensionless" (port water, mine floor, cliff ground), "koi ponds have depth" (pond crack).
Benchmarks: the ranch and Kindlewick, and a little of the port.

## How the benchmark places do it (measured on the ranch yard, the porch and Kindlewick's street)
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

## Water, cliff ground
See the sections added below as each one passes.

## Check before you call it done
At play size, beside the ranch: can you point at what is higher and what is lower? Does every step have a lip, a face and a foot? Do all shadows fall
the same way? Is the middle calm? Do feet stand on the ground? Frame rate the same as before.
