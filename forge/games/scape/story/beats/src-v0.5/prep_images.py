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
