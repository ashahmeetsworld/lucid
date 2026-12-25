# v0.18 pictures: enemy sprites from the monster master sheet's own files (never redrawn), dungeon captures and refs.
import os, sys
from PIL import Image
HERE = os.path.dirname(os.path.abspath(__file__)); OUT = os.path.join(HERE, '..', 'build', 'img')
S = '/mnt/project-files/scape/'; A = S + 'art/enemies/'
SPR = {}
def add(name, *paths):
    for i, p in enumerate(paths): SPR[f'm_{name}{i}'] = A + p + '.png'
def three(name, base): add(name, base + '-idle0', base + '-tell')
three('grunt', 'master/d2-shadow-grunt'); three('spindly', 'master/d2-spindly-shadow'); three('watcher', 'hearing-r2/watcher'); three('masks', 'hearing-r3/masks')
three('hollow', 'hearing-r4/hollow'); three('wave', 'hearing-r4/gathering-wave'); three('maw', 'hearing-r4/gathering-throat')
three('flare', 'd2-d3-v0.2/d2-flare-burst'); three('wisp', 'hearing-r2/skull-flame-wisp'); three('lantern', 'hearing-r2/skull-flame-lantern'); three('trio', 'hearing-r2/skull-flame-trio')
three('bell', 'hearing-r4/great-bell'); three('choir', 'hearing-r4/great-choir')
three('grin', 'd2-d3-v0.2/d3-grinning'); three('eye', 'd2-d3-v0.2/d3-floating-eye'); add('half', 'd2-d3-v0.2/d3-half-reverted-half', 'd2-d3-v0.2/d3-half-reverted-clean')
for n in ('mourner', 'bloom', 'pufflings'): add(n, f'smell-r2/{n}-idle0', f'smell-r3/{n}-clean0')
for n in ('reek', 'trail'): add(n, f'smell-r3/{n}-idle0', f'smell-r3/{n}-clean0')
add('king', 'd2-d3-v0.2/d3-skeleton-king-idle0', 'd2-d3-v0.2/d3-skeleton-king-fade')
for n in ('pip', 'moss', 'elder'): add(n, f'master/d1-{n}')
add('boy', 'master/boy-native'); add('ranger', 'master/ranger-full-colour-native')
for n in ('idle0', 'tell1', 'rain0', 'empty0', 'clean0'): SPR['m_th_' + n[:-1]] = A + f'bosses-r5/thunderhead-{n}.png'   # his pick 24 Dec 4:00am, "for now": swap here
for k, p in SPR.items():
    im = Image.open(p).convert('RGBA'); im = im.crop(im.getbbox()); im.save(f'{OUT}/{k}.png')
for k, p in {'d2_rock': S + 'dungeon/d2-hearing/n52.png', 'd3_fumes': S + 'dungeon/d3-smell/room1/02-fumes-bounce.png', 'd3_blue': S + 'dungeon/d3-smell/room1/03-revert-to-blue.png',
             'd3_clear': S + 'dungeon/d3-smell/room1/04-room-cleared.png', 'd3_ent': S + 'dungeon/d3-smell/room1/entrance-zoomed-out.png'}.items():
    im = Image.open(p).convert('RGB'); im.thumbnail((1480, 1280)); im.save(f'{OUT}/{k}.jpg', quality=88)
# the Ranger with his kept look: linen strip over one eye (bandage v0.2)
r = Image.open(S + 'art/crew/ranger-bandage-v0.2/ranger8-bandage-A.png').convert('RGBA').crop((0, 0, 28, 34)); r = r.crop(r.getbbox())
r.save(f'{OUT}/m_ranger0.png')
bg = Image.new('RGBA', (r.width + 2, r.height + 4), (226, 220, 206, 255)); bg.paste(r, (1, 2), r)
bg.resize((bg.width * 6, bg.height * 6), Image.NEAREST).save(f'{OUT}/pt_ranger18.png'); bg.resize((bg.width * 6, bg.height * 6), Image.NEAREST).save(f'{OUT}/ranger_front18.png')
# the Hearing boss (his pick 24 Dec 4:02am): only the -flare frames, how one flare catches it in play. Never the -lit ones.
for k, p in {'seam': 'great-shadow-seam', 'hang': 'hanging-swingR', 'heard': 'hanging-heard', 'bite': 'hanging-bite', 'in': 'hanging-in1', 'end': 'hanging-end'}.items():
    im = Image.open(A + f'bosses-r5/{p}-flare.png').convert('RGB'); im.resize((im.width * 5, im.height * 5), Image.NEAREST).save(f'{OUT}/ho_{k}.jpg', quality=90)
# round 9 rooms, straight from the live build (v0.88): shots/dungeons.sh plays them, shots/rooms/ holds the frames
CB = (360, 40, 1000, 600)
for k, (p, box) in {'r9_bell': ('bell', (260, 60, 980, 640)), 'r9_bellend': ('bellend', (330, 60, 1010, 640)), 'r9_rain': ('rain', (330, 60, 1010, 620)), 'r9_calm': ('calm', (300, 20, 980, 680)),
                    'r9_heard': ('heard', (100, 0, 760, 590)), 'r9_eye': ('eye', (230, 130, 980, 720)), 'r9_dawn': ('dawn', (300, 60, 980, 680)),
                    'r9_wall': ('wall', (200, 10, 900, 590)), 'r9_burn': ('burn', (240, 0, 920, 590)), 'r9_cross': ('cross', (300, 10, 980, 600)),
                    'r9_heart': ('heart', (330, 90, 950, 630)), 'r9_hears': ('hears', (330, 150, 950, 690)), 'r9_him': ('him', (290, 60, 970, 650)),
                    'r9_seat': ('seat', (290, 0, 990, 610)), 'r9_blaze': ('blaze', (290, 60, 990, 670)), 'r9_blue': ('blue', (290, 0, 990, 610)), 'wk_shelf': ('wk_shelf', (280, 60, 960, 640)), 'wk_lights': ('wk_lights', (560, 60, 1240, 640)), 'wk_gate': ('wk_gate', (0, 0, 790, 674)), 'r9_choir': ('choir', CB), 'r9_voice': ('voice', (230, 90, 870, 650)), 'r9_choirend': ('choirend', CB), 'r9_keeper': ('keeper', CB), 'r9_flame': ('flame', CB), 'r9_keeperend': ('keeperend', CB)}.items():
    Image.open(os.path.join(HERE, '..', 'shots', 'rooms', p + '.jpg')).convert('RGB').crop(box).save(f'{OUT}/{k}.jpg', quality=92)
import glob
for p in glob.glob(os.path.join(HERE, '..', 'shots', 'live', '*.jpg')): Image.open(p).save(f'{OUT}/lv_{os.path.basename(p)}', quality=80)   # the live game, picked in shots/picks.txt
R = S + 'art/refs-all/'
for k, p in {'v_turn': 'valley-turning-autumn-caravan', 'v_cut': 'n46', 'v_slip': 'n33', 'v_tree': 'n62', 'c_bowl': 'n71', 'c_up': 'n60', 'c_fire': 'p38', 'c_spill': 'n43', 'p_town': 'n02', 'p_ship': 'n55', 'p_cove': 'n75', 'p_lanes': 'n89'}.items():
    im = Image.open(R + p + '.png').convert('RGB')
    if k == 'c_fire': im = im.crop((34, 24, im.width - 10, im.height - 10))
    if k == 'v_cut': im = im.crop((186, 160, im.width, im.height))
    if k == 'v_tree': im = im.crop((0, 110, im.width, im.height))
    if k == 'v_slip': im = im.crop((0, 0, 270, im.height))
    im.resize((im.width * 2, im.height * 2), Image.NEAREST).save(f'{OUT}/{k}.jpg', quality=90)
for i in range(1, 7): Image.open(R + f'kindlewick-his-13dec/kw{i}.jpg').convert('RGB').save(f'{OUT}/kw{i}.jpg', quality=90)
print('v0.18 images', len(SPR) + 5)
