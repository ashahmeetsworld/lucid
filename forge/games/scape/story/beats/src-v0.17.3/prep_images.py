# Builds every image the booklet uses into ../build/img (run once, or when sources change)
import os
from PIL import Image, ImageDraw, ImageFilter, ImageEnhance
OUT = os.path.join(os.path.dirname(__file__), '..', 'build', 'img'); os.makedirs(OUT, exist_ok=True)
P = '/mnt/project-files/scape/'

# v0.3: Milestone 1 shots from the demo v0.21 bot run, and the new land
B3 = P+'story/beats/shots-v0.5/early/'   # v0.5: eps 1-5 re-shot on demo v0.27
SHOTS3 = {'e1_chores':'d1-01-gran-chores','e1_rooster':'d1-02e-badge-rooster','e1_bus':'d1-03-bus-jam','e1_dusk':'d1-07-dusk-light','e1_gate':'d2-02-haven-gate','e1_grocer':'d2-03-grocer-rumours',
  'e2_chase':'d2-05-chase-light','e2_stone':'d2-07b-hand-on-stone','e2_wood':'d2-08-spirit-wood','e2_home':'d2-09-home-late',
  'e4_gate':'b-01-gate-turned-away','e4_crate':'b-02-crate','e4_wall':'b-04-hall-wall','e4_form':'b-06-form','e4_shed':'b-07-shed-day','e4_petals':'b-10-petals-sweepers',
  'e5_fire':'b-09-boards-night1','e5_watch':'b-11-haven-night-watchman','e5_wait':'b-12-ranger-waiting','e5_pack':'pk-alert','e5_fight':'pk-fight','e5_after':'pk-after',
  'e3_lurk':'d3-02a-lurk','e3_alert':'d3-02b-alert','e3_many':'d3-03-too-many','e3_down':'d3-05-he-doesnt-get-up','e3_yard':'d3-06-yard-quiet','e3_keep':'d3-09-keepsake'}
def shot3(key, name):
    im = Image.open(B3+name+'.png').convert('RGB'); w, h = im.size
    im = im.crop((int(w*.08), int(h*.08), int(w*.92), int(h*.08)+int(w*.84*9/16)))
    im.resize((900, 506), Image.LANCZOS).save(f'{OUT}/{key}.jpg', quality=86)
def map21():
    im = Image.open(P+'demo/v0.21-src/world-v0.21.png').convert('RGB'); tw = 1400
    im.resize((tw, int(im.height*tw/im.width)), Image.LANCZOS).save(f'{OUT}/map_v21.jpg', quality=86)
# v0.5: Milestones 3-6 (eps 6-16), shot on demo v0.27 (story bot + shots2/extra/bells.js, kept next to the shots)
B5 = P+'story/beats/shots-v0.5/'
SHOTS5 = {k: k for k in ['c-01-search-west','c-02-letterboxes','c-04-camp','c-05-dawn-stalk','c-06-mall','c-07-price-check','c-09-the-hum','d-01-mound-cue-dust','h-04-bell-key','h-06-dream-crack','h-07-still-pool-freeze',
  'e-01-shed-split-pie','e-02-carver','e-03-root-chamber','e-04-the-question','e-05-plum-jar','e-06-east-then','m6-01-orchard','m6-02-old-one',
  'e6-ranger-paper','e6-stew','e7-carpark-day','e7-trolleys','e7-wire','e7-sign-lit','e8-mound-day','e10-oldgate','e10-lighthouse-day','e10-keeper','e10-logbook',
  'e11-overpass-day','e11-rules','e11-debt','e11-fridge-night','e12-poplars','e12-swing','e12-cook','e12-dad','e13-fair-day','e13-street-day','e13-lamplighter','e13-lanterns-walk',
  'e14-busker','e14-cider','e14-bells','e14-bells-wall','e14-thanks','e14-papermaker','e15-mender','e15-carry-post','e15-bird','e16-old-day','e16-sit1','e16-sit2','e16-sea','e16-tell','e16-ranger','e9-chamber','e15-orchard-wide']}
def shot5(name):
    im = Image.open(B5+name+'.png').convert('RGB'); w, h = im.size
    y0 = int(h*.0) if name == 'e16-old-day' else int(h*.08)   # the old one sits at the top of that frame
    im = im.crop((int(w*.08), y0, int(w*.92), y0+int(w*.84*9/16)))
    im.resize((900, 506), Image.LANCZOS).save(f"{OUT}/s5_{name.replace('-', '_')}.jpg", quality=86)
# v0.6: Milestone 1 fixes (day 3 rebuilt, the slip at the dam), shot on demo v0.28
B6 = P+'story/beats/shots-v0.6/'
SHOTS6 = {'e3_morning':'d3-morning','e3_magpie':'d3-magpie','e3_roll':'d3-roll','e3_porch':'d3-porch','e3_q':'d3-dam-q'}
def shot6(key, name):
    im = Image.open(B6+name+'.png').convert('RGB'); w, h = im.size
    im = im.crop((int(w*.08), int(h*.08), int(w*.92), int(h*.08)+int(w*.84*9/16)))
    im.resize((900, 506), Image.LANCZOS).save(f'{OUT}/{key}.jpg', quality=86)
# v0.7: Milestones 2-4 (eps 4-12) rebuilt, shot on demo v0.29 (the QA runs: qa/m2-v0.29 and the welded build's qa/weld-v0.29/t7..t12)
Q7 = P+'qa/'
SHOTS7 = {  # key: (file under qa/, crop centre as a fraction of the height)
 's7_e4_bench': ('m2-v0.29/e4-bench', .5), 's7_e4_plaza': ('m2-v0.29/e4-plaza', .5), 's7_e4_after': ('m2-v0.29/e4-after-bell', .5),
 's7_e5_tree': ('m2-v0.29/e5-tree', .5), 's7_e5_mm': ('m2-v0.29/e5-morningman', .5), 's7_e5_nm': ('m2-v0.29/e5-nightman', .5), 's7_e5_sick': ('m2-v0.29/e5-sick', .5),
 's7_e6_bus': ('m2-v0.29/e6-bus', .5), 's7_e6_arrows': ('m2-v0.29/e6-arrows', .5), 's7_e6_morning': ('m2-v0.29/e6-morning', .5),
 's7_e7_tree': ('weld-v0.29/t7/e7-3-tree', .5), 's7_e7_meet': ('weld-v0.29/t7/e7-5-meeting', .5), 's7_e7_pull': ('weld-v0.29/t7/e7-9-pull', .5), 's7_e7_post': ('weld-v0.29/t7/e7-12-foodpost-look', .5),
 's7_e8_dark': ('weld-v0.29/t8/01-darkness-scared-hum', .6), 's7_e8_hunt': ('weld-v0.29/t8/03-hunting-hum-tightens', .6), 's7_e8_slip': ('weld-v0.29/t8/06-dream-sight', .5),
 's7_e8_front': ('weld-v0.29/t8/07-ranger-in-front', .5), 's7_e8_lamp': ('weld-v0.29/t8/10-lamp-cold', .5), 's7_e8_out': ('weld-v0.29/t8/11-outside-papers', .5),
 's7_e9_tray': ('weld-v0.29/t9/04-bleeding-on-my-tray', .5), 's7_e9_fig': ('weld-v0.29/t9/08-fig-night-her', .5), 's7_e9_cut': ('weld-v0.29/t9/14-at-the-cut', .5),
 's7_e9_shoot': ('weld-v0.29/t9/15-the-shoot', .5), 's7_e9_mark': ('weld-v0.29/t9/17-maker-mark', .5), 's7_e9_east': ('weld-v0.29/t9/20-morning-east', .5),
 's7_e10_flood': ('weld-v0.29/t10/01-flood-seen', .5), 's7_e10_in': ('weld-v0.29/t10/04-arrive', .5), 's7_e10_baby': ('weld-v0.29/t10/08-ranger-baby', .5),
 's7_e10_knife': ('weld-v0.29/t10/10-scratch', .5), 's7_e10_open': ('weld-v0.29/t10/13-bridge-open', .5), 's7_e10_over': ('weld-v0.29/t10/14-overpass', .5),
 's7_e11_law': ('weld-v0.29/t11/04-law-close', .5), 's7_e11_offer': ('weld-v0.29/t11/05-offer', .45), 's7_e11_fridge': ('weld-v0.29/t11/09-fridge-open', .5), 's7_e11_drum': ('weld-v0.29/t11/11-drum', .5),
 's7_e12_meet': ('weld-v0.29/t12/02-meet', .5), 's7_e12_light': ('weld-v0.29/t12/05-n1-light', .5), 's7_e12_eyes': ('weld-v0.29/t12/09-n1-beam-eyes', .5),
 's7_e12_dawn': ('weld-v0.29/t12/12-n1-dawn-room', .5), 's7_e12_kw': ('weld-v0.29/t12/18-n2-kindlewick', .5), 's7_e12_after': ('weld-v0.29/t12/20-after-night-lit', .5),
}
def shot7(key, name, cy):
    im = Image.open(Q7+name+'.png').convert('RGB'); w, h = im.size
    ch = int(w*.84*9/16); y0 = max(0, min(h-ch, int(cy*h - ch/2)))
    im = im.crop((int(w*.08), y0, int(w*.92), y0+ch))
    im.resize((900, 506), Image.LANCZOS).save(f'{OUT}/{key}.jpg', quality=86)
# v0.8: Milestones 5-6 (eps 13-16, Kindlewick rebuilt) shot on demo v0.30 (the welded build's QA runs: qa/weld-v0.30/t13..t16)
SHOTS8 = {  # key: (file under qa/, crop centre as a fraction of the height)
 's8_e13_smoke': ('weld-v0.30/t13/05-render-row-smoke', .5), 's8_e13_lw': ('weld-v0.30/t13/09-lampwright', .45),
 's8_e13_night': ('weld-v0.30/t13/11-square-night', .5), 's8_e13_lanes': ('weld-v0.30/t13/12-low-lanes-night', .5),
 's8_kw_day': ('weld-v0.30/t13/15-square-day', .5), 's8_kw_render': ('weld-v0.30/t13/14-render-row-night', .5), 's8_kw_gate': ('weld-v0.30/t13/01-south-gate', .4),
 's8_e14_gather': ('weld-v0.30/t14/02-gather', .45), 's8_e14_heckle': ('weld-v0.30/t14/03-hero2-the-play-heckled', .45),
 's8_e14_end': ('weld-v0.30/t14/05-wrong-ending', .45), 's8_e14_walk': ('weld-v0.30/t14/07-hero3-lanterns-walk-east', .5),
 's8_e15_day': ('weld-v0.30/t15/02-hero-day-orchard', .45), 's8_e15_night': ('weld-v0.30/t15/04-hero-night-lanterns', .45),
 's8_e15_carry': ('weld-v0.30/t15/06-hero-carry-dark', .45), 's8_e15_pan': ('weld-v0.30/t15/09-hero-pan-fells', .45),
 's8_e16_dusk': ('weld-v0.30/t16/01-dusk-arrive', .3), 's8_e16_eye': ('weld-v0.30/t16/03-eye-shore', .38),
 's8_e16_hands': ('weld-v0.30/t16/04-hands', .38), 's8_e16_town': ('weld-v0.30/t16/06-head-down-town', .38),
}
# v0.9: Milestones 7-8 (eps 17-21, the end of the Act 1 season) shot on demo v0.31 (QA runs: qa/m7-ep17..19, qa/m8-ep20..21)
SHOTS9 = {
 's9_e17_kitchen': ('m7-ep17/04-her-kitchen', .45), 's9_e17_ring': ('m7-ep17/08-cistern-witch-ring', .5),
 's9_e17_leak': ('m7-ep17/15-the-leak', .5), 's9_e17_flood': ('m7-ep17/19-square-flooded', .5),
 's9_e18_ink': ('m7-ep18/f-02b-ink-running', .4), 's9_e18_runner': ('m7-ep18/f-07-runner', .45),
 's9_e18_crate': ('m7-ep18/f-09-crate', .45), 's9_e18_postern': ('m7-ep18/f-12-postern', .45),
 's9_e19_lights': ('m7-ep19/01-four-lights', .45), 's9_e19_clouds': ('m7-ep19/03-clouds-sheep', .45),
 's9_e19_sky': ('m7-ep19/13b-sky-stars', .45), 's9_e19_hand': ('m7-ep19/16-hand', .55),
 's9_e20_chalk': ('m8-ep20/false-03-doorman-chalk', .4), 's9_e20_rope': ('m8-ep20/false-06-kid-in-rope', .45),
 's9_e20_arrow': ('m8-ep20/cargo-10-the-arrow', .55), 's9_e20_ferry': ('m8-ep20/false-14-on-the-ferry-night', .55),
 's9_e21_hold': ('m8-ep21/cargo-05-hold-bell', .5), 's9_e21_hand': ('m8-ep21/false-09-hand-light', .5),
 's9_e21_lamp': ('m8-ep21/false-26-free', .5), 's9_e21_dawn': ('m8-ep21/false-18-cross-3', .5),
 's9_port_dusk': ('m8-ep20/false-02-lane-favour-house', .4), 's9_port_night': ('m8-ep20/false-12-jetty-night', .5),
}
# v0.10: the final pass (demo v0.32), shot in scape/qa/final-v0.31/fix-r2/ (ep 4 hour and wall, ep 16 visions in the pond, ep 18 turn and gate); plus the ep 21 stern view from qa/m8-ep21 (its old ferry-hand shot shows a line v0.32 changed)
SHOTS10 = {  # key: (file under qa/, crop centre as a fraction of the height, side margin as a fraction of the width)
 's10_e4_ringer': ('final-v0.31/fix-r2/e4-02-plaza-ringer-moved', .5, .08), 's10_e4_wall': ('final-v0.31/fix-r2/e4-04-wall-look', .5, .08),
 's10_e16_eye': ('final-v0.31/fix-r2/e16-t16-03-eye-shore', .5, 0), 's10_e16_hands': ('final-v0.31/fix-r2/e16-t16-04-hands', .5, 0),
 's10_e16_town': ('final-v0.31/fix-r2/e16-t16-06-head-down-town', .5, 0),
 's10_e21_stern': ('m8-ep21/false-16-pan-whole', .45, .08),
 's10_e18_boss': ('final-v0.31/fix-r2/e18-f-r2-boss', .5, .08), 's10_e18_gate': ('final-v0.31/fix-r2/e18-c-r2-gate-echo', .5, .08),
}
def shot10(key, name, cy, mx):
    im = Image.open(Q7+name+'.png').convert('RGB'); w, h = im.size
    ch = int(w*(1-2*mx)*9/16); y0 = max(0, min(h-ch, int(cy*h - ch/2)))
    im = im.crop((int(w*mx), y0, int(w*(1-mx)), y0+ch))
    im.resize((900, 506), Image.LANCZOS).save(f'{OUT}/{key}.jpg', quality=86)
if __name__ == '__main__' and os.environ.get('ONLY10'):
    for k, (n, cy, mx) in SHOTS10.items(): shot10(k, n, cy, mx)
    raise SystemExit
def map_port():  # the port page's inset: the whole cove by day, as built (no sketch map covers it)
    Image.open(Q7+'m8-ep20/false-16-day-town.png').convert('RGB').resize((760, 475), Image.LANCZOS).save(f'{OUT}/map_port.jpg', quality=88)
if __name__ == '__main__' and os.environ.get('ONLY9'):
    for k, (n, cy) in SHOTS9.items(): shot7(k, n, cy)
    map_port(); raise SystemExit
if __name__ == '__main__' and os.environ.get('ONLY8'):
    for k, (n, cy) in SHOTS8.items(): shot7(k, n, cy)
    raise SystemExit
if __name__ == '__main__' and os.environ.get('ONLY7'):
    for k, (n, cy) in SHOTS7.items(): shot7(k, n, cy)
    raise SystemExit
if __name__ == '__main__' and os.environ.get('ONLY6'):
    for k, n in SHOTS6.items(): shot6(k, n)
    raise SystemExit
if __name__ == '__main__' and os.environ.get('ONLY5'):
    for n in SHOTS5: shot5(n)
    for k, n in SHOTS3.items(): shot3(k, n)
    raise SystemExit
if __name__ == '__main__' and os.environ.get('ONLY3'):
    for k, n in SHOTS3.items(): shot3(k, n)
    map21(); raise SystemExit
SHOTS = {  # key: (path, crop box as fractions (x0,y0,x1,y1) or None)
 'menu': (P+'demo/v0.14-src/qa/r2/01-menu.png', None),
 'ranch_day': (P+'demo/v0.14-src/qa/r2/02-ranch.png', (.12,.06,.88,.78)),
 'rooster': (P+'demo/v0.14-src/qa/r2/20-d1-02e-badge-rooster.png', (.15,.10,.85,.80)),
 'haven_arrive': (P+'dev-notes/slides/2.0-v0.1/d2/haven-arrive.png', (.1,.05,.9,.8)),
 'haven_gate': (P+'demo/v0.16-src/qa/after/05-haven-gate.png', (.1,.05,.9,.8)),
 'stones': (P+'dev-notes/slides/2.0-v0.1/d2/circ3.png', (.1,.05,.9,.8)),
 'spiritwood': (P+'dev-notes/slides/2.0-v0.1/d2/dungeon-wide.png', (.1,.1,.9,.85)),
 'dam': (P+'demo/v0.16-src/qa/after/10-swimming-hole.png', (.12,.08,.88,.8)),
 'ranch_night': (P+'demo/v0.15-src/qa/r1/c21-ranch-night-dogs.png', (.1,.05,.9,.8)),
 'old_gate': (P+'demo/v0.16-src/qa/after/07-old-gate-wire-fence.png', (.1,.05,.9,.8)),
 'crossroads_night': (P+'demo/v0.16-src/qa/after/12-crossroads-night.png', (.1,.1,.9,.85)),
 'outlands_night': (P+'demo/v0.14-src/qa/r2/05-outlands-deep-night.png', (.1,.1,.9,.85)),
 'eastroad': (P+'demo/v0.15-src/qa/r1/c13-eastroad-day.png', (.1,.1,.9,.85)),
 'poplar': (P+'demo/v0.15-src/qa/r1/c15-poplar-day.png', (.1,.1,.9,.85)),
 'kw_square': (P+'demo/v0.15-src/qa/r1/c26-kw-square.png', (.1,.05,.9,.8)),
 'kw_night': (P+'demo/v0.15-src/qa/r1/c29-kw-square-night.png', (.1,.05,.9,.8)),
 'orchard_gold': (P+'demo/v0.15-src/qa/r1/c17-orchard-gold.png', (.1,.1,.9,.85)),
 'orchard_night': (P+'demo/v0.15-src/qa/r1/c18-orchard-night.png', (.1,.1,.9,.85)),
 'woods': (P+'demo/v0.16-src/qa/after/04b-long-road-woods.png', (.1,.1,.9,.85)),
 'woodcutter_night': (P+'demo/v0.15-src/qa/r1/c11-woodcutter-night.png', (.1,.1,.9,.85)),
 'kw_approach': (P+'demo/v0.16-src/qa/after/06-kindlewick-approach.png', (.1,.1,.9,.85)),
 'square_pond': (P+'dev-notes/slides/2.0-v0.1/d2/square-pond.png', (.1,.05,.9,.8)),
 'combo': (P+'dev-notes/slides/2.0-v0.1/d2/combo-kick.png', (.15,.1,.85,.8)),
 'scene_haven': (P+'art/scene-1-v0.1.png', None),
 'scene_dungeon': (P+'art/scene-2-v0.1.png', None),
 'scene_farm': (P+'art/scene-3-v0.1.png', None),
 'wellfork_day': (P+'demo/v0.15-src/qa/r1/c07-wellfork-day.png', (.1,.1,.9,.85)),
 'wellfork_night': (P+'demo/v0.15-src/qa/r1/c09-wellfork-night.png', (.1,.1,.9,.85)),
 'haven_night_art': (P+'art/haven-corner-night-d2-v0.4.png', None),
 'haven_gold_art': (P+'art/haven-corner-gold-v0.2.png', None),
}
def shot(key):
    src, box = SHOTS[key]; im = Image.open(src).convert('RGB')
    if box:
        w, h = im.size; x0, y0, x1, y1 = box
        # force 16:9 crop from the box
        cw = (x1-x0)*w; ch = cw*9/16; cy = (y0+y1)/2*h
        y0p = max(0, min(h-ch, cy-ch/2)); im = im.crop((int(x0*w), int(y0p), int(x1*w), int(y0p+ch)))
    tw = 900 if key != 'menu' else 1600
    im = im.resize((tw, int(im.height*tw/im.width)), Image.LANCZOS)
    im.save(f'{OUT}/{key}.jpg', quality=86)
for k in SHOTS: shot(k)

# ---- map insets: whole sketch B, region lit, rest dimmed
MAP = P+'map/sketches/map-sketch-B-v0.1.png'
REG = {  # ellipses in 1600x1000 map pixels (cx, cy, rx, ry)
 'ranch': (440, 740, 230, 170), 'haven': (390, 330, 280, 210), 'stones': (800, 500, 220, 170),
 'road': (930, 230, 300, 150), 'mound': (1260, 370, 160, 110), 'east': (1300, 480, 230, 150),
 'kindlewick': (1180, 610, 160, 110), 'outskirts': (1465, 790, 120, 110), 'south': (820, 860, 330, 130),
 'all': None,
}
base = Image.open(MAP).convert('RGB')
for k, e in REG.items():
    W, H = 760, 475
    im = base.resize((W, H), Image.LANCZOS)
    if e:
        s = W/1600; cx, cy, rx, ry = [v*s for v in e]
        dark = ImageEnhance.Brightness(ImageEnhance.Color(im).enhance(.35)).enhance(.38)
        mask = Image.new('L', (W, H), 0); ImageDraw.Draw(mask).ellipse((cx-rx, cy-ry, cx+rx, cy+ry), fill=255)
        im = Image.composite(im, dark, mask)
        d = ImageDraw.Draw(im)
        # dashed pixel ring
        import math
        for i in range(0, 360, 6):
            a0 = math.radians(i); a1 = math.radians(i+3.5)
            d.line([(cx+rx*math.cos(a0), cy+ry*math.sin(a0)), (cx+rx*math.cos(a1), cy+ry*math.sin(a1))], fill=(255, 216, 106), width=4)
    im.save(f'{OUT}/map_{k}.jpg', quality=88)
Image.open(MAP).convert('RGB').resize((1280, 800), Image.LANCZOS).save(f'{OUT}/map_full.jpg', quality=88)

# ---- crew crops (board 2046x372; panels A/B/C)
PAN = {'A': (223, 8, 796, 309), 'B': (829, 8, 1404, 309), 'C': (1436, 8, 2009, 309)}
for role in ['controller', 'striker', 'mender', 'breaker', 'trickster']:
    b = Image.open(P+f'art/crew/crew-v0.3-{role}.png').convert('RGB')
    for k, box in PAN.items():
        c = b.crop(box); c = c.resize((c.width*1, c.height*1), Image.NEAREST); c.save(f'{OUT}/crew_{role}_{k}.png')
r = Image.open(P+'art/crew/crew-v0.3-ranger-A.png').convert('RGB')
r.crop((215, 15, 900, 215)).save(f'{OUT}/crew_ranger.png')
r.crop((215, 15, 365, 215)).save(f'{OUT}/ranger_front.png')
r.crop((70, 40, 190, 215)).save(f'{OUT}/hero_sprite.png')
# hero drafts crop
h = Image.open(P+'art/hero-drafts-v0.4.png').convert('RGB'); h.crop((630, 260, 1194, 716)).save(f'{OUT}/hero_close.png')
# spirits sprite sheet
Image.open(P+'dev-notes/slides/2.0-v0.1/d2/spirits-calm.png').convert('RGB').save(f'{OUT}/spirits.png')
print('ok', len(os.listdir(OUT)))

for k, n in SHOTS3.items(): shot3(k, n)
map21()
