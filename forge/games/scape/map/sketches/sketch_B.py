"""Scape Act 1 map sketch B v0.1 -- 'The Ring' (hub and spokes around the old stones)."""
import sys
import math
import numpy as np
from mapkit import *

OUT = sys.argv[1] if len(sys.argv) > 1 else 'map-sketch-B-v0.1.png'
s = Sketch(seed=23)
CX, CY = 400, 252
RX, RY = 205, 150          # the ring road
yy, xx = np.mgrid[0:H, 0:W]
rn = np.sqrt(((xx - CX) / RX) ** 2 + ((yy - CY) / RY) ** 2)
ang = (np.degrees(np.arctan2((yy - CY) / RY, (xx - CX) / RX)) + 360) % 360
ang = (ang + (fbm(91, (60, 20)) - 0.5) * 26) % 360


def ring_pt(t, k=1.0):
    t = math.radians(t)
    return (CX + RX * k * math.cos(t), CY + RY * k * math.sin(t))


def sector(a0, a1):
    if a0 < a1:
        return (ang >= a0) & (ang < a1)
    return (ang >= a0) | (ang < a1)


rnw = rn + (fbm(92, (50, 16)) - 0.5) * 0.18
outer = rnw > 0.5
# ---------------- regions: a wheel of lands around the old woods
orchard = s.ground('orchard', outer & sector(330, 62))
sforest = s.ground('sforest', outer & sector(62, 124))
farm = s.ground('farm', outer & sector(124, 178))
cherry = s.ground('cherry', outer & sector(178, 236))
heath = s.ground('heath', outer & sector(236, 290))
ponds = s.ground('ponds', outer & sector(290, 330))
hills = s.ground('ridge', rnw > 1.72)
woods = s.ground('woods', rnw <= 0.5)

# ---------------- water: the moat-river round the woods, creek west, river east through Kindlewick
moat = s.add_water(warp((np.abs(np.sqrt(((xx - CX) / 100) ** 2 + ((yy - CY) / 74) ** 2) - 1) < 0.045), 2, 5, 20))
KX, KY = 590, 340
kimg, kglows, rdy = kindlewick_sprite()
RYk = KY + rdy
s.river([(CX + 96, RYk - 4), (KX - 66, RYk), (KX + 66, RYk), (700, RYk + 6), (760, RYk + 20), (820, RYk + 24)], width=7)
s.river([ring_pt(150, 0.49), (300, 310), (262, 348), (210, 372), (140, 392), (60, 404), (-20, 414)], width=5)
s.pond(268, 380, 9, 5)                 # the dam
s.pond(522, 104, 11, 6)                # the Ranger's pond
s.pond(590, 204, 11, 6)                # the humming mound pond
s.pond(110, 250, 6, 4)                 # swimming hole

# ---------------- roads: the ring (clockwise from the ranch), spokes into the woods
ring = [ring_pt(t) for t in range(140, 400, 6)]
s.add_road(ring)                                                     # ranch -> haven -> heath -> ponds -> orchards -> Kindlewick
s.add_road([ring_pt(t) for t in range(36, 146, 6)], width=3)         # south arc home through the forest (fades at act end)
s.add_road([(KX, KY + 2), (650, 360), (720, 372), (820, 380)])       # out to the city road
s.add_road([ring_pt(146), (238, 352)])                               # ranch drive
# spokes: forgotten paths in to the stones (only the old road from the crossroads still crosses)
s.add_road([ring_pt(152), ring_pt(152, 0.7), ring_pt(152, 0.45), (CX - 18, CY + 8)], width=2, kind='old')
for t in (212, 312, 12):
    s.add_road([ring_pt(t), ring_pt(t, 0.62)], width=2, kind='old')
    s.add_road([ring_pt(t, 0.44), (CX + 22 * math.cos(math.radians(t)), CY + 16 * math.sin(math.radians(t)))], width=2, kind='old')
# side loops from the first haven
s.add_road([(176, 214), (120, 200), (80, 160), (110, 130), (150, 150), (186, 176)], kind='loop')
s.add_road([(250, 132), (270, 90), (320, 76), (340, 100), (300, 116)], kind='loop')
s.add_road([(262, 230), (296, 240), (290, 262), (262, 258)], kind='loop')
# side loops from Kindlewick
s.add_road([(560, 352), (548, 400), (500, 430), (470, 416), (500, 392), (540, 380)], kind='loop')
s.add_road([(655, 290), (700, 250), (700, 200), (670, 186), (648, 230)], kind='loop')
s.add_road([(620, 352), (660, 410), (700, 430), (720, 396)], kind='loop')

# ---------------- nature
s.mountains(hills & (yy > 8), spacing=24, size=(24, 44), seed=1, snow=0.3)
s.forest(woods & (rn < 0.5), 'teal', spacing=5, clearings=[(CX, CY - 2, 20, 14)], floor='woods', pine=0.4, seed=3)
s.forest(sforest & (rnw < 1.72), 'deep', spacing=5, clearings=[(470, 420, 16, 8), (360, 440, 14, 8), (300, 412, 12, 7)],
         floor='sforest', pine=0.2, r=(3, 4), seed=4)
s.orchard_rows(orchard & (rnw < 1.72), spacing=(8, 7), seed=5)
s.scatter(cherry & (rnw < 1.72), 'cherry', 40, (2, 3), seed=6)
s.scatter(heath & (rnw < 1.72), 'heath', 26, (2, 2), seed=7)
s.speckle(heath, ['#d8a0d8', '#6a4a70'], 0.05, 1)
s.scatter(ponds & (rnw < 1.72), 'oak', 18, (2, 3), seed=8)
s.scatter(farm & (rnw < 1.72), 'oak', 22, (2, 3), seed=9)

# ---------------- landmarks
s.place((kimg, kglows), KX, KY)
hx, hy = ring_pt(196)
s.place(haven1_sprite(), int(hx) + 8, int(hy) + 6)
s.place(ranch_sprite(), 232, 362)
s.place(farm_sprite('#a85a3a'), 150, 338)
s.place(farm_sprite('#7a5a8a', 1), 190, 440)
s.place(stones_sprite(), CX, CY + 6)
s.beam(CX + 1, CY - 2, 70)
s.place(down_sprite(), CX + 14, CY + 12, keepout=(4, 4))
s.place(mound_sprite(), 625, 186)
s.place(down_sprite(), 636, 190, keepout=(4, 4))
s.place(camp_sprite(), 540, 100)
s.place(gate_sprite(), 455, 108)
s.place(lookout_sprite(), 330, 84)
s.place(lookout_sprite(), 690, 186)
s.place(lookout_sprite(), 120, 300)
s.place(down_sprite(), 606, 300, keepout=(4, 4))
s.place(ltree_sprite(), 640, 262)
for cx, cy in ((110, 132), (300, 116), (288, 262), (470, 418), (670, 190), (720, 398)):
    s.place(chest_sprite(), cx, cy, keepout=(4, 4))

s.place(cabin_sprite(), 150, 150)
s.place(well_sprite(), 296, 192)
s.place(cairn_sprite(), 366, 112)
s.label(150, 160, 'the empty cabin', 'small')
s.label(296, 202, 'the well', 'small')

# ---------------- fading land
s.grey(emask(740, 395, 60, 40))                         # the outskirts
s.grey(emask(400, 400, 70, 22), strength=0.8)          # the south arc home, greying at act end
s.grey(emask(560, 150, 18, 10), strength=0.6)          # the wary farmer's paddock

# ---------------- sightlines: every lookout faces the middle
for lx, ly in ((330, 70), (690, 172), (120, 286)):
    s.sightline((lx, ly), (CX, CY - 20))
s.sightline((330, 70), (195, 118))
s.sightline((690, 172), (590, 236))

# ---------------- labels
L = s.label
L(232, 376, "Grandma's ranch")
L(150, 350, "neighbour's farm", 'small')
L(190, 452, "neighbour's farm", 'small')
L(268, 394, 'the dam', 'small')
L(80, 418, 'the creek', 'small')
L(CX, CY + 18, 'the old stones')
L(CX, CY + 30, '↓ the spirit wood', 'down')
L(196, 236, 'the first haven', 'haven')
L(330, 98, 'the lookout', 'small')
L(455, 120, 'the old gate', 'small')
L(540, 86, "the Ranger's pond")
L(640, 162, 'the humming mound')
L(640, 202, '↓ under the mound', 'down')
L(640, 276, 'lost-property tree', 'small')
L(KX, KY + 22, 'Kindlewick', 'haven')
L(KX + 20, 312, '↓ the Undercroft', 'down')
L(750, 412, 'the outskirts', 'grey')
L(400, 386, 'the road home', 'grey')
L(682, 330, 'the long road east', 'small')
L(CX, 196, 'the old woods', 'region')
L(110, 330, 'the home paddocks', 'region')
L(100, 220, 'cherry terraces', 'region')
L(410, 140, 'the heath', 'region')
L(560, 136, 'pond country', 'region')
L(690, 262, 'orchard country', 'region')
L(410, 470, 'the south forest', 'region')
L(300, 300, 'the moat', 'small')

beyond = [(440, 14, 'the far hills'), (640, 22, 'the north fells'), (746, 362, 'to the big city ›'), (58, 432, '‹ the coast')]
s.render(OUT, 'B · The Ring', 'Scape · Act 1 · map sketch v0.1 · lands in a wheel round the old stones, the road circling',
         beyond=beyond)
print('ok', OUT)
