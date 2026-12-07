"""Scape Act 1 map sketch C v0.1 -- 'The Climb' (rising terraces, low ranch plains to the high Kindlewick plateau)."""
import sys
import numpy as np
from mapkit import *

OUT = sys.argv[1] if len(sys.argv) > 1 else 'map-sketch-C-v0.1.png'
s = Sketch(seed=37)
yy, xx = np.mgrid[0:H, 0:W]

# ---------------- terraces: L0 plains -> L1 cherry/heath step -> L2 ponds/orchards -> L3 high plateau
b1 = [(-20, 262), (150, 282), (280, 314), (420, 352), (520, 392), (640, 428), (820, 446)]
b2 = [(-20, 140), (130, 150), (260, 176), (380, 206), (480, 240), (580, 290), (680, 336), (820, 366)]
b3 = [(300, -20), (380, 60), (470, 108), (560, 150), (640, 192), (720, 206), (820, 212)]
ge1 = warp(pmask(b1 + [(820, 520), (820, -20), (-20, -20)]), 5, 1, 40)
ge2 = warp(pmask(b2 + [(820, -20), (-20, -20)]), 5, 2, 40)
ge3 = warp(pmask(b3 + [(820, -20)]), 5, 3, 40)
hollow = warp(pmask([(236, 228), (300, 218), (352, 238), (364, 288), (348, 334), (300, 330), (266, 306), (244, 270)]), 4, 4, 30)
ge1 &= ~hollow
level = ge1.astype(int) + ge2 + ge3
L0, L1, L2, L3 = level == 0, level == 1, level == 2, level == 3

west = lambda x0: warp(xx < x0, 8, int(x0), 40)
farm = s.ground('farm', L0 & west(250) & ~hollow)
sforest = s.ground('sforest', L0 & ~west(250) & ~hollow)
woods = s.ground('woods', hollow)
cherry = s.ground('cherry', L1 & west(390))
heath = s.ground('heath', L1 & ~west(390))
ponds = s.ground('ponds', L2 & west(470))
orchard = s.ground('orchard', L2 & ~west(470))
plateau = s.ground('plateau', L3)
s.speckle(heath, ['#d8a0d8', '#6a4a70'], 0.05, 1)
s.cliffs(level, fh=14)

# ---------------- water: one river falling down every step
KX, KY = 665, 168
kimg, kglows, rdy = kindlewick_sprite()
RYk = KY + rdy
s.river([(820, RYk - 8), (KX + 66, RYk), (KX - 66, RYk), (572, RYk + 10), (556, 160), (540, 182), (515, 205), (492, 232),
         (478, 258), (460, 282), (440, 310), (420, 336), (404, 362), (380, 384), (330, 398), (270, 410), (210, 418),
         (150, 434), (90, 448), (30, 456), (-20, 462)], width=7, amp=2)
s.pond(150, 384, 9, 5)          # the dam
s.pond(430, 296, 11, 6)         # the Ranger's pond
s.pond(346, 176, 11, 6)         # the humming mound pond
s.pond(40, 300, 6, 4)           # swimming hole
for px, py, rx, ry in ((150, 78, 7, 4), (262, 120, 6, 3), (440, 140, 8, 4), (200, 40, 5, 3), (320, 90, 5, 3)):
    s.pond(px, py, rx, ry)

# ---------------- roads (stairs where they cross a cliff face)
s.add_road([(100, 420), (140, 400), (160, 360), (152, 320), (150, 296), (150, 276)])               # ranch -> cherry stair -> haven gate
s.add_road([(176, 262), (210, 244), (250, 212), (300, 204), (340, 210), (380, 230), (400, 244)])   # ledge over the hollow
s.add_road([(400, 244), (430, 272), (440, 290)], width=2)                                          # down to the Ranger's pond
s.add_road([(400, 244), (402, 214), (392, 190), (370, 178)])                                       # stair up to the mound
s.add_road([(370, 178), (420, 176), (470, 196), (530, 222), (600, 238), (650, 232), (665, 216), (665, 172)])  # long road east + grand stair
s.add_road([(KX + 60, 176), (760, 172), (820, 166)])                                              # out on the high road
s.add_road([(160, 360), (220, 346), (290, 336), (322, 322), (310, 292), (300, 266)], width=2, kind='old')  # old road into the hollow
s.add_road([(100, 420), (60, 380), (40, 360)], width=2)
# side loops from the first haven
s.add_road([(120, 268), (80, 262), (50, 250), (70, 236), (110, 246)], kind='loop')
s.add_road([(130, 230), (120, 190), (118, 150), (100, 126), (140, 120), (150, 160), (150, 210)], kind='loop')
s.add_road([(190, 300), (220, 320), (240, 300), (220, 282)], kind='loop')
# side loops from Kindlewick
s.add_road([(600, 176), (578, 150), (590, 120), (600, 150)], kind='loop')
s.add_road([(720, 170), (740, 120), (700, 70), (660, 60), (640, 80)], kind='loop')
s.add_road([(640, 236), (680, 290), (720, 320), (740, 290), (700, 250)], kind='loop')

# ---------------- nature
s.forest(hollow, 'teal', spacing=5, clearings=[(300, 266, 15, 10)], floor='woods', pine=0.4, seed=3)
s.forest(sforest, 'deep', spacing=5, clearings=[(330, 440, 18, 9), (470, 440, 18, 9), (600, 470, 16, 7), (400, 480, 14, 6), (700, 476, 14, 6)],
         floor='sforest', pine=0.2, r=(3, 4), seed=4)
s.orchard_rows(orchard, spacing=(8, 7), seed=5)
s.scatter(plateau & ~emask(KX, KY - 50, 72, 64), 'orchard', 60, (2, 3), seed=10)
s.scatter(cherry, 'cherry', 40, (2, 3), seed=6)
s.scatter(heath, 'heath', 50, (2, 3), seed=7)
s.scatter(ponds, 'oak', 22, (2, 3), seed=8)
s.scatter(farm, 'oak', 26, (2, 3), seed=9)

# ---------------- landmarks
s.place((kimg, kglows), KX, KY)
s.place(haven1_sprite(), 150, 278)
s.place(ranch_sprite(), 100, 424)
s.place(farm_sprite('#a85a3a'), 40, 364)
s.place(farm_sprite('#7a5a8a', 1), 200, 476)
s.place(stones_sprite(), 300, 270)
s.place(down_sprite(), 316, 276, keepout=(4, 4))
s.place(mound_sprite(), 378, 170)
s.place(down_sprite(), 390, 174, keepout=(4, 4))
s.place(camp_sprite(), 450, 292)
s.place(gate_sprite(), 400, 246)
s.place(lookout_sprite(), 236, 222)
s.place(lookout_sprite(), 96, 120)
s.place(lookout_sprite(), 470, 104)
s.place(down_sprite(), 690, 134, keepout=(4, 4))
s.place(ltree_sprite(), 540, 224)
for cx, cy in ((50, 248), (100, 124), (220, 282), (590, 120), (660, 60), (740, 292)):
    s.place(chest_sprite(), cx, cy, keepout=(4, 4))

s.place(cabin_sprite(), 200, 72)
s.place(well_sprite(), 212, 350)
s.place(cairn_sprite(), 456, 124)
s.label(200, 82, 'the empty cabin', 'small')
s.label(212, 360, 'the well', 'small')

# ---------------- fading land
s.grey(emask(762, 196, 46, 30))                       # the outskirts on the plateau
s.grey(emask(470, 470, 36, 16), strength=0.75)        # dead patch in the south forest
s.grey(emask(-10, 430, 40, 60), strength=0.7)         # the road home, fading at act end

# ---------------- sightlines: each step looks up at the next
s.sightline((100, 404), (128, 196))     # ranch -> giant cherry tree above
s.sightline((236, 206), (300, 262))     # ledge lookout -> down into the hollow (the light)
s.sightline((236, 206), (378, 160))     # ledge lookout -> the mound, one step up
s.sightline((96, 104), (665, 70))       # high lookout -> bell tower
s.sightline((470, 90), (665, 70))

# ---------------- labels
L = s.label
L(100, 438, "Grandma's ranch")
L(40, 376, "neighbour's farm", 'small')
L(200, 488, "neighbour's farm", 'small')
L(150, 396, 'the dam', 'small')
L(60, 462, 'the creek', 'small')
L(300, 286, 'the old stones')
L(300, 298, '↓ the spirit wood', 'down')
L(150, 300, 'the first haven', 'haven')
L(156, 316, 'cherry stair', 'small')
L(236, 230, 'ledge lookout', 'small')
L(400, 258, 'the old gate', 'small')
L(450, 310, "the Ranger's pond")
L(378, 148, 'the humming mound')
L(378, 192, '↓ under the mound', 'down')
L(540, 240, 'the long road east', 'small')
L(665, 190, 'Kindlewick', 'haven')
L(690, 120, '↓ the Undercroft', 'down')
L(612, 208, 'grand stair', 'small')
L(762, 206, 'the outskirts', 'grey')
L(436, 352, 'the falls', 'small')
L(110, 330, 'the low plains', 'region')
L(322, 214, 'the hollow', 'region')
L(64, 172, 'cherry terraces', 'region')
L(600, 392, 'the heath', 'region')
L(230, 100, 'pond country', 'region')
L(600, 290, 'orchard step', 'region')
L(560, 40, 'the high plateau', 'region')
L(500, 470, 'the south forest', 'region')

beyond = [(480, 14, 'the far fells'), (680, 24, 'the high road to the big city ›'), (62, 478, '‹ the coast road')]
s.render(OUT, 'C · The Climb', 'Scape · Act 1 · map sketch v0.1 · four steps up, from the ranch plains to the Kindlewick plateau',
         beyond=beyond, clouds=[(700, 4, 70, 22, 1), (560, 0, 60, 18, 2), (740, 60, 50, 16, 3)])
print('ok', OUT)
