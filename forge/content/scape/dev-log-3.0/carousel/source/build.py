# Lucid Studios · Scape Dev Log 3.0 "Faces" · Instagram carousel v1.0
# Built by the A·M·W OS from forge/games/scape/devlog/dev-log-3.0/slides.md v1.0 (his approval 7 Dec 2026)
# in the locked dev log look (7 Dec 2026). Accent: hook colours, leaf green to pond teal (his pick 12 Dec 2026).
import json
from PIL import Image

W, H = 1080, 1350
FONTS = '<link rel=stylesheet href="https://fonts.googleapis.com/css2?family=Silkscreen:wght@700&family=Unbounded:wght@800&family=Inter:wght@400;500&display=swap">'
# hook picture colours: leaf #5d9741 -> pond #4ab0a6 (sampled from scene-ranger-water), lifted for a dark ground
LEAF, POND = '#A6E36F', '#5FD6C6'
CSS = f'''
*{{box-sizing:border-box;margin:0}}html,body{{width:{W}px;height:{H}px;overflow:hidden;background:#0a0912;color:#F3F1F8;font-family:Inter,sans-serif;position:relative}}
body:before{{content:"";position:absolute;inset:0;background:radial-gradient(60% 45% at 50% 58%,rgba(95,214,198,.10),transparent 70%),radial-gradient(80% 60% at 50% 100%,rgba(166,227,111,.06),transparent 70%)}}
.px{{image-rendering:pixelated;display:block}}
.full{{position:absolute;inset:0;width:{W}px;height:{H}px;object-fit:cover;image-rendering:pixelated}}
h2{{font:800 78px/1.04 Unbounded;letter-spacing:-.01em;color:#fff;text-shadow:0 0 12px rgba(166,227,111,.45),0 0 30px rgba(95,214,198,.55),0 0 64px rgba(95,214,198,.3),0 6px 30px rgba(0,0,0,.8)}}
.acc{{background:linear-gradient(90deg,{LEAF},{POND});-webkit-background-clip:text;background-clip:text;color:transparent;text-shadow:none;filter:drop-shadow(0 0 14px rgba(120,214,160,.7)) drop-shadow(0 0 40px rgba(95,214,198,.55))}}
.head{{position:absolute;left:80px;right:60px;top:104px;padding-left:40px}}
.head:before{{content:"";position:absolute;left:0;top:6px;bottom:6px;width:8px;border-radius:8px;background:linear-gradient(180deg,{LEAF},{POND});box-shadow:0 0 24px rgba(95,214,198,.8)}}
.bleed{{position:absolute;left:80px;right:80px;bottom:150px}}
.bleed h2{{font-size:132px;line-height:1}}
.shade{{position:absolute;inset:0;background:linear-gradient(0deg,rgba(5,4,12,.94) 0%,rgba(5,4,12,.7) 26%,rgba(5,4,12,0) 52%)}}
.grid{{position:absolute;left:0;right:0;display:grid;justify-content:center;align-content:center}}
.pxw{{position:relative;display:inline-block;transform:scaleY(1.2);transform-origin:50% 80%;font-family:Silkscreen;font-weight:700;font-size:200px;line-height:.9;letter-spacing:.02em}}
.pxw .o{{color:#07120e}}
.pxw .f{{position:absolute;left:0;top:0;background:linear-gradient(180deg,#D9F7A8 0%,#A6E36F 30%,#6FC25A 55%,#4FC3B4 80%,#3FA9A0 100%);-webkit-background-clip:text;background-clip:text;color:transparent;filter:drop-shadow(0 0 10px rgba(166,227,111,.5)) drop-shadow(0 0 40px rgba(79,195,180,.35))}}
.dlv{{font-family:Silkscreen;font-weight:700;font-size:54px;letter-spacing:.08em;color:#fff;text-shadow:0 0 12px rgba(255,255,255,.35),0 4px 18px rgba(0,0,0,.85)}}
.sub{{font-size:34px;line-height:1.4;color:rgba(243,241,248,.92);text-shadow:0 2px 8px #000}}
.wm{{position:absolute;left:0;right:0;bottom:84px;display:flex;justify-content:center;align-items:center;font-family:Unbounded;font-weight:800;font-size:44px;letter-spacing:.02em;color:#F1F0F7;z-index:50}}
.wm i{{display:inline-block;width:9px;height:58px;margin:0 6px;border-radius:3px;background:linear-gradient(#7CF7FF,#8F7BFF,#FF6BD6);box-shadow:0 0 18px #8F7BFF,0 0 40px rgba(255,107,214,.6)}}
@keyframes fadeUp{{from{{opacity:0;transform:translateY(40px)}}to{{opacity:1;transform:none}}}}
@keyframes fadeIn{{from{{opacity:0}}to{{opacity:1}}}}
@keyframes rise{{from{{opacity:0;transform:translateY(30px)}}to{{opacity:1;transform:none}}}}
@keyframes slam{{0%{{opacity:0;transform:scale(1.3)}}60%{{opacity:1}}100%{{opacity:1;transform:none}}}}
@keyframes wmIn{{from{{opacity:0;transform:translateY(16px)}}to{{opacity:1;transform:none}}}}
@keyframes wmBeam{{from{{transform:scaleY(0)}}to{{transform:scaleY(1)}}}}
@keyframes kb{{from{{transform:scale(1.06)}}to{{transform:scale(1)}}}}
'''
WM = lambda d: f'<div class="wm logo" style="opacity:0;animation:wmIn .6s cubic-bezier(.2,.7,.2,1) {d}s both">LUC<i style="transform:scaleY(0);animation:wmBeam .5s ease-in-out {d+.2}s both"></i>D</div>'


def page(body):
    return f'<!doctype html><html><head><meta charset=utf-8>{FONTS}<style>{CSS}</style></head><body>{body}</body></html>'


def fit(name, top, bottom, d=.5, maxw=920):
    """trimmed 1x sheet (trim.py) at the largest whole-number scale that fits, centred"""
    w, h = Image.open(f'img/t-{name}.png').size
    S = int(min(maxw / w, (bottom - top) / h))
    return S, (f'<div class="grid" style="top:{top}px;height:{bottom-top}px"><img class="px" src="img/t-{name}.png" '
               f'style="width:{w*S}px;height:{h*S}px;opacity:0;animation:rise .6s {d}s both"></div>')


def walk(name, top, bottom, d=.5, maxw=920, fps=8):
    """in-game walk cycle (walk.py strip: 4 frames of the 2x2 turnaround), whole-number scale, centred"""
    W4, h = Image.open(f'img/w-{name}.png').size; w = W4 // 4
    S = int(min(maxw / w, (bottom - top) / h))
    return S, (f'<div class="grid" style="top:{top}px;height:{bottom-top}px"><div style="opacity:0;animation:rise .6s {d}s both">'
               f'<div style="width:{w*S}px;height:{h*S}px;background:url(img/w-{name}.png) 0 0/{W4*S}px {h*S}px no-repeat;image-rendering:pixelated;'
               f'animation:wk{name} {4/fps}s steps(4) 0s 40"></div></div><style>@keyframes wk{name}{{from{{background-position:0 0}}to{{background-position:-{W4*S}px 0}}}}</style></div>')


def head(t, d=.15):
    return f'<div class="head" style="opacity:0;animation:fadeUp .7s {d}s both"><h2>{t}</h2></div>'


P = {}
DUR = {}

# 1 · hook, motion matched to the posted Dev Log 1.0 + 2.0 hooks (9.5s): finished card (cover.py) -> montage of
#     3 scenes, each pushed in from the left -> the hook picture -> shade -> SCAPE -> DEV LOG -> line -> LUCID last
def push(inn, out):
    st = ''
    if inn is not None: st += f'transform:translateX(-1080px);animation:pin .5s cubic-bezier(.45,0,.2,1) {inn}s both'
    if out is not None: st += (',' if inn is not None else 'animation:') + f'pout .5s cubic-bezier(.45,0,.2,1) {out}s forwards'
    return st
def layer(inner, inn, out):
    return f'<div style="position:absolute;inset:0;overflow:hidden;{push(inn, out)}">{inner}</div>'
P['01'] = page(
    '<style>@keyframes pin{from{transform:translateX(-1080px)}to{transform:none}}@keyframes pout{from{transform:none}to{transform:translateX(1080px)}}</style>'
    + layer('<img class="full" src="img/scene-ranger-water.png">'
    '<div style="position:absolute;inset:0;opacity:0;animation:fadeIn .8s 4.63s both"><div class="shade" style="background:linear-gradient(0deg,rgba(5,4,12,.97) 0%,rgba(5,4,12,.9) 34%,rgba(5,4,12,0) 60%)"></div><div class="shade" style="background:linear-gradient(180deg,rgba(5,4,12,.45) 0%,rgba(5,4,12,0) 40%)"></div></div>'
    '<div style="position:absolute;left:80px;right:80px;bottom:240px">'
    '<div class="dlv" style="opacity:0;animation:fadeUp .5s 5.2s both">DEV LOG 3.0</div>'
    '<div style="margin-top:22px;opacity:0;animation:slam .55s 4.63s both"><span class="pxw"><span class="o" style="text-shadow:'
    + ','.join(f'{x}px {y}px 0 #07120e' for x in (-10, -5, 0, 5, 10) for y in (-10, -5, 0, 5, 10, 16)) +
    '">SCAPE</span><span class="f">SCAPE</span></span></div>'
    '<p class="sub" style="margin-top:40px;opacity:0;animation:fadeUp .7s 5.5s both">New faces. No names yet.</p></div>', 3.63, None)
    + layer('<img class="full" src="clips/l_walk/f0061.jpg" data-clip="l_walk" data-off="60" data-max="198">', 1.83, 3.63)
    + layer('<img class="full" src="clips/l_dog/f0031.jpg" data-clip="l_dog" data-off="30">', 0.93, 1.83)
    + layer('<img class="full" src="clips/l_gran/f0001.jpg" data-clip="l_gran">', None, 0.93)
    + WM(6.0))
DUR['01'] = 8.6

# 2 · MAIN CAST
P['02'] = page('<img class="full" src="img/scene-grandma-yard.png" data-clip="l_gran" data-off="30"><div class="shade"></div>'
               '<div class="bleed" style="opacity:0;animation:fadeUp .8s .4s both"><h2>MAIN<br><span class="acc">CAST</span></h2></div>')
DUR['02'] = 4.0

# 3 · Short and dusty. (first draft small above, turnaround big)
S, g = walk('hero', 590, 1285, d=.9)
P['03'] = page(head('Short and<br><span class="acc">dusty.</span>')
               + '<div style="position:absolute;left:0;right:0;top:330px;display:flex;justify-content:center;opacity:0;animation:rise .6s .5s both">'
               '<img class="px" src="img/t-draft.png" style="width:140px;height:217px"></div>' + g)
DUR['03'] = 4.0

TURN = [('04', 'A wide<br><span class="acc">straw hat.</span>', 'grandma-turnaround'),
        ('07', 'A red scarf<br><span class="acc">and a crossbow.</span>', 'ranger-turnaround'),
        ('08', 'A blazer, a bow<br><span class="acc">and a little light.</span>', 'crew-1-turnaround'),
        ('09', 'Bucket hat.<br><span class="acc">Heavy chains.</span>', 'crew-2-turnaround'),
        ('10', 'A cardigan and<br><span class="acc">a leather satchel.</span>', 'crew-3-turnaround'),
        ('11', 'A puffer jacket<br><span class="acc">and a car door.</span>', 'crew-4-turnaround'),
        ('12', 'A pink umbrella<br><span class="acc">and a black cat.</span>', 'crew-5-turnaround')]
for k, t, img in TURN:
    n = img.replace('-turnaround', '')
    S, g = walk(n, 360, 1270, fps=5 if n == 'grandma' else 8) if n in ('grandma', 'ranger') else fit(n, 360, 1270)
    P[k] = page(head(t) + g)
    DUR[k] = 4.0

# 5 · the dog (already a 2x2 sheet)
S, g = fit('dog', 330, 1260, maxw=860)
P['05'] = page(head('Black and white,<br><span class="acc">ears up.</span>') + g)
DUR['05'] = 4.0

# 6, 15 · quiet scenes, full bleed, no words
P['06'] = page('<img class="full" src="img/scene-ranger-water.png">')
P['15'] = page('<img class="full" src="img/scene-haven-local.png">')
DUR['06'] = DUR['15'] = 3.5

# 13 · LOCALS
P['13'] = page('<img class="full" src="img/scene-outlands-local.png"><div class="shade"></div>'
               '<div class="bleed" style="opacity:0;animation:fadeUp .8s .4s both"><h2><span class="acc">LOCALS</span></h2></div>')
DUR['13'] = 4.0

# 14, 16 · locals, front views
for k, img in (('14', 'locals-1'), ('16', 'locals-2')):
    S, g = fit(img, 90, 1260, d=.3)
    P[k] = page(g)
    DUR[k] = 3.5

# 17 · FOLLOW FOR MORE (lantern town at dusk, LUCID rises in last)
P['17'] = page('<img class="full" src="clips/w_hero8/f0001.jpg" data-clip="w_hero8" data-max="175"><div class="shade" style="background:linear-gradient(0deg,#0a0912 0%,#0a0912 13%,rgba(10,9,18,.8) 34%,rgba(5,4,12,0) 60%);opacity:0;animation:fadeIn .7s 1.15s both"></div>'
               '<div class="bleed" style="bottom:250px"><h2 style="font-size:112px;opacity:0;animation:fadeUp .7s 1.15s both">FOLLOW<br><span class="acc">FOR MORE</span></h2>'
               '<p class="sub" style="margin-top:36px;opacity:0;animation:fadeUp .6s 1.6s both">And everyone in between. Next up: the outlands.</p></div>' + WM(1.9))
DUR['17'] = 6.0

for k, html in P.items():
    open(f's{k}.html', 'w').write(html)
json.dump(DUR, open('dur.json', 'w'))
print(sorted(P))
