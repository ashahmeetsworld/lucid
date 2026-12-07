"""Scape Act 1 map sketch A v0.1 -- 'The Valley' (river spine)."""
import sys
import numpy as np
from mapkit import *

OUT = sys.argv[1] if len(sys.argv) > 1 else 'map-sketch-A-v0.1.png'
s = Sketch(seed=11)

# ---------------- regions (one colour + shape each)
north_ridge = s.region('ridge', [(-20, -20), (820, -20), (820, 78), (740, 96), (660, 112), (590, 118), (520, 128),
                                 (440, 150), (360, 150), (300, 132), (240, 120), (150, 128), (60, 140), (-20, 150)], 6)
south_ridge = s.region('ridge', [(-20, 520), (-20, 488), (140, 496), (300, 492), (470, 486), (580, 470), (650, 438),
                                 (720, 404), (820, 380), (820, 520)], 6)
farm = s.region('farm', [(-20, 330), (60, 318), (150, 318), (230, 330), (260, 380), (230, 440), (170, 500), (-20, 500)], 12)
woods = s.region('woods', [(120, 150), (200, 138), (270, 150), (285, 210), (262, 268), (225, 300), (180, 290), (140, 240), (118, 190)], 10)
cherry = s.region('cherry', [(240, 238), (300, 205), (370, 205), (395, 260), (380, 320), (330, 348), (262, 340), (250, 300)], 10)
heath = s.region('heath', [(285, 150), (360, 150), (440, 150), (520, 130), (600, 125), (600, 180), (560, 210), (470, 228),
                           (400, 220), (330, 200), (290, 190)], 10)
ponds = s.region('ponds', [(400, 255), (470, 232), (560, 214), (600, 232), (590, 290), (520, 330), (440, 340), (400, 300)], 10)
sforest = s.region('sforest', [(250, 372), (330, 360), (440, 352), (540, 340), (620, 330), (650, 410), (600, 460), (480, 482),
                               (330, 486), (220, 470), (240, 420)], 12)
orchard = s.region('orchard', [(590, 125), (680, 110), (820, 86), (820, 392), (720, 404), (650, 420), (630, 330), (595, 290), (600, 230), (600, 180)], 10)

# ---------------- water: the river spine, creek, ponds
KX, KY = 672, 252
kimg, kglows, rdy = kindlewick_sprite()
RY = KY + rdy
s.river([(820, 176), (770, 196), (740, RY), (606, RY), (586, 226), (575, 252), (548, 272), (505, 290), (470, 304),
         (430, 316), (392, 334), (356, 352), (322, 356), (292, 348), (262, 356), (232, 372), (196, 388), (156, 404),
         (122, 424), (80, 444), (30, 458), (-20, 470)], width=7)
s.river([(210, 205), (226, 250), (232, 300), (226, 340), (232, 372)], width=3, amp=1.5)   # creek out of the woods
s.river([(560, 40), (548, 80), (556, 118), (575, 165), (590, 205), (586, 226)], width=3, amp=1.5)  # falls off the ridge
s.pond(150, 362, 9, 5)          # the dam
s.pond(455, 288, 11, 6)         # the Ranger's pond
s.pond(540, 240, 12, 7)         # the humming mound pond
s.pond(60, 300, 6, 4)           # swimming hole

# ---------------- roads
s.add_road([(112, 398), (150, 382), (196, 352), (240, 342), (300, 344)])                     # ranch -> crossroads -> haven bridge
s.add_road([(300, 344), (300, 330)])
s.add_road([(310, 300), (360, 300), (408, 296), (440, 276), (470, 268), (515, 256), (560, 258), (606, 270), (640, 268), (672, 262)])  # the long road east
s.add_road([(672, 262), (706, 280), (760, 300), (820, 318)])                                  # out to the city road
s.add_road([(196, 352), (200, 320), (196, 280), (190, 240)], width=2, kind='old')            # the old road into the woods
s.add_road([(112, 398), (70, 380), (40, 368)], width=2)                                       # back track west
# side loops from the first haven
s.add_road([(330, 296), (360, 260), (392, 196), (400, 182), (380, 214), (350, 250), (318, 290)], kind='loop')   # up to the lookout
s.add_road([(290, 352), (300, 390), (330, 420), (370, 430), (360, 400), (320, 372)], kind='loop')               # south forest clearing
s.add_road([(270, 300), (240, 262), (250, 230), (262, 214)], kind='loop')                                         # into the woods edge
# side loops from Kindlewick
s.add_road([(690, 160), (690, 120), (640, 92), (590, 96), (566, 120), (600, 140), (640, 150)], kind='loop')       # up the ridge to the falls
s.add_road([(650, 268), (640, 320), (660, 370), (700, 360), (700, 310)], kind='loop')                             # orchard loop
s.add_road([(560, 258), (585, 300), (560, 330), (520, 320)], kind='loop')                                         # reed loop

# ---------------- nature
s.mountains(north_ridge & (np.mgrid[0:H, 0:W][0] > 44), spacing=24, size=(24, 44), seed=1, snow=0.3)
s.mountains(south_ridge, spacing=24, size=(22, 40), seed=2)
s.forest(woods, 'teal', spacing=5, clearings=[(198, 222, 16, 11)], floor='woods', pine=0.35, seed=3)
s.forest(sforest, 'deep', spacing=5, clearings=[(330, 425, 22, 12), (470, 418, 24, 13), (566, 398, 14, 9), (400, 460, 18, 8), (260, 400, 10, 8)],
         floor='sforest', pine=0.2, r=(3, 4), seed=4)
s.orchard_rows(orchard & ~ndi.binary_dilation(emask(KX, KY - 50, 70, 60), iterations=1), spacing=(8, 7), seed=5)
s.scatter(cherry, 'cherry', 26, (2, 3), seed=6)
s.scatter(heath, 'heath', 22, (2, 2), seed=7)
s.scatter(ponds, 'oak', 14, (2, 3), seed=8)
s.scatter(farm, 'oak', 26, (2, 3), seed=9)

# ---------------- landmarks
s.place((kimg, kglows), KX, KY)
s.place(haven1_sprite(), 300, 330)
s.place(ranch_sprite(), 110, 398)
s.place(farm_sprite('#a85a3a'), 40, 372)
s.place(farm_sprite('#7a5a8a', 1), 80, 488)
s.place(stones_sprite(), 198, 228)
s.place(down_sprite(), 214, 232, keepout=(4, 4))
s.place(mound_sprite(), 560, 236)
s.place(down_sprite(), 572, 240, keepout=(4, 4))
s.place(camp_sprite(), 470, 282)
s.place(gate_sprite(), 410, 296)
s.place(lookout_sprite(), 400, 184)
s.place(lookout_sprite(), 640, 92)
s.place(down_sprite(), 690, 226, keepout=(4, 4))
s.place(ltree_sprite(), 520, 270)
for cx, cy in ((260, 214), (370, 436), (590, 96), (700, 360), (520, 320)):
    s.place(chest_sprite(), cx, cy, keepout=(4, 4))

s.place(cabin_sprite(), 100, 176)
s.place(well_sprite(), 236, 318)
s.place(cairn_sprite(), 384, 226)
L0 = s.label
L0(100, 186, 'the empty cabin', 'small')
L0(250, 328, 'the well', 'small')

# ---------------- fading land
yy, xx = np.mgrid[0:H, 0:W]
s.grey(emask(760, 330, 50, 36))                 # the outskirts: grey orchard rows
s.grey(emask(500, 460, 40, 18), strength=0.75)  # a dead patch in the south forest
s.grey(emask(-10, 400, 40, 60), strength=0.7)   # the road home, fading at act end

# ---------------- sightlines (vistas)
s.sightline((400, 172), (285, 248))   # lookout -> giant cherry tree
s.sightline((400, 172), (670, 160))   # lookout -> bell tower
s.sightline((400, 172), (198, 222))   # lookout -> the violet light in the woods

# ---------------- labels
L = s.label
L(110, 412, "Grandma's ranch")
L(40, 384, "neighbour's farm", 'small')
L(80, 500 - 8, "neighbour's farm", 'small')
L(150, 352, 'the dam', 'small')
L(178, 404, 'the creek', 'small')
L(198, 244, 'the old stones')
L(198, 256, '↓ the spirit wood', 'down')
L(300, 344, 'the first haven', 'haven')
L(400, 196, 'the lookout', 'small')
L(410, 308, 'the old gate', 'small')
L(470, 300, "the Ranger's pond")
L(560, 214, 'the humming mound')
L(560, 252, '↓ under the mound', 'down')
L(520, 278, 'lost-property tree', 'small')
L(672, 274, 'Kindlewick', 'haven')
L(700, 238, '↓ the Undercroft', 'down')
L(760, 338, 'the outskirts', 'grey')
L(560, 300, 'the long road east', 'small')
L(392, 348, 'the river', 'small')
L(640, 82, 'the falls', 'small')
L(120, 296, 'the home paddocks', 'region')
L(200, 172, 'the old woods', 'region')
L(470, 190, 'the heath', 'region')
L(420, 470, 'the south forest', 'region')
L(730, 124, 'orchard country', 'region')
L(300, 222, 'cherry terraces', 'region')
L(500, 72, 'the north ridge', 'region')

beyond = [(470, 16, 'the far hills'), (740, 30, 'upriver: the high fells'), (748, 302, 'to the big city ›'), (62, 474, '‹ the coast road')]
s.render(OUT, 'A · The Valley', 'Scape · Act 1 · map sketch v0.1 · a river spine from the ranch upstream to Kindlewick',
         beyond=beyond)
print('ok', OUT)
