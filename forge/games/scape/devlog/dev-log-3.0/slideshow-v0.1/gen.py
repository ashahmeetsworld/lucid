# Scape · Dev Log 3.0 · Faces · slideshow v0.1 (1920x1080). Lucid look; no labels, footers, counters, captions or chat quotes.
import os
from PIL import Image
W, H, M = 1920, 1080, 110
FONTS = '<link rel=stylesheet href="https://fonts.googleapis.com/css2?family=Silkscreen:wght@400;700&family=Unbounded:wght@600;800;900&family=Inter:wght@400;500&family=Space+Mono:wght@700&display=swap">'
CSS = f'''<style>*{{box-sizing:border-box;margin:0}}html,body{{width:{W}px;height:{H}px;overflow:hidden;background:#0a0912;color:#F3F1F8;font-family:Inter,sans-serif;position:relative}}
.pix{{image-rendering:pixelated}}
h1,h2{{font-family:Unbounded;font-weight:800;color:#fff;letter-spacing:-.01em;text-shadow:0 0 14px rgba(124,247,255,.35),0 0 40px rgba(143,123,255,.35),0 6px 30px rgba(0,0,0,.8)}}
h1{{font-size:150px;line-height:1}} h2{{font-size:96px;line-height:1.02}}
.acc{{background:linear-gradient(90deg,#7CF7FF,#8F7BFF 50%,#FF6BD6);-webkit-background-clip:text;background-clip:text;color:transparent;text-shadow:none;filter:drop-shadow(0 0 16px rgba(143,123,255,.55))}}
p.s{{font-size:38px;line-height:1.4;color:rgba(243,241,248,.9);text-shadow:0 2px 10px #000;max-width:1100px}}
.beam{{position:absolute;width:10px;border-radius:8px;background:linear-gradient(180deg,#7CF7FF,#8F7BFF 50%,#FF6BD6);box-shadow:0 0 24px rgba(143,123,255,.8)}}
.glow{{position:absolute;left:50%;transform:translateX(-50%);border-radius:50%;background:radial-gradient(closest-side,rgba(143,123,255,.20),rgba(124,247,255,.07) 55%,transparent);pointer-events:none}}
.wm{{display:flex;align-items:center;font-family:Unbounded;font-weight:800;font-size:44px;color:#F1F0F7}}
.wm i{{display:inline-block;width:9px;height:58px;margin:0 6px;border-radius:3px;background:linear-gradient(#7CF7FF,#8F7BFF,#FF6BD6);box-shadow:0 0 18px #8F7BFF,0 0 40px rgba(255,107,214,.6)}}
.pxw{{position:relative;display:inline-block;font-family:Silkscreen;font-weight:700;font-size:230px;line-height:.9;letter-spacing:.02em;transform:scaleY(1.15);transform-origin:50% 80%}}
.pxw .o{{color:#0d1a1a;text-shadow:-10px -10px 0 #0d1a1a,0 -10px 0 #0d1a1a,10px -10px 0 #0d1a1a,-10px 0 0 #0d1a1a,10px 0 0 #0d1a1a,-10px 10px 0 #0d1a1a,0 10px 0 #0d1a1a,10px 10px 0 #0d1a1a,-10px 16px 0 #0d1a1a,0 16px 0 #0d1a1a,10px 16px 0 #0d1a1a}}
.pxw .f{{position:absolute;left:0;top:0;background:linear-gradient(180deg,#fff 0%,#fff 50%,#BFF3E2 62%,#5FD3B4 82%,#3FA894 100%);-webkit-background-clip:text;background-clip:text;color:transparent;filter:drop-shadow(0 0 12px rgba(120,230,200,.5)) drop-shadow(0 0 40px rgba(60,180,150,.3))}}
.dlv{{font-family:Silkscreen;font-weight:700;font-size:60px;letter-spacing:.08em;color:#fff;text-shadow:0 0 12px rgba(255,255,255,.35),0 4px 18px rgba(0,0,0,.85)}}
</style>'''
HEAD = '<!doctype html><html><head><meta charset=utf-8>' + FONTS + CSS + '</head><body>'
SHADE = '<div style="position:absolute;inset:0;background:linear-gradient(0deg,rgba(5,4,12,.95) 0%,rgba(5,4,12,.75) 28%,rgba(5,4,12,0) 55%),linear-gradient(90deg,rgba(5,4,12,.5),transparent 45%)"></div>'
def bleed(img, title, sub='', pos='center', big=150):
    t = f'<h1 style="font-size:{big}px">{title}</h1>' if title else ''
    s = f'<p class="s" style="margin-top:26px">{sub}</p>' if sub else ''
    txt = f'<div style="position:absolute;left:{M}px;right:{M}px;bottom:{M}px">{t}{s}</div>' if (t or s) else ''
    return HEAD + f'<img class="pix" src="src/{img}" style="position:absolute;inset:0;width:{W}px;height:{H}px;object-fit:cover;object-position:{pos}">' + (SHADE if txt else '') + txt + '</body></html>'
def fit(img, bw, bh):
    im = Image.open('src/' + img); nw, nh = im.width // 8, im.height // 8          # sprites are stored at 8x: scale from native, whole numbers only
    k = max(1, min(bw // nw, bh // nh)); return nw * k, nh * k
TOP = 200          # headline block: 96..~200; picture block: TOP+50 .. H-M
def sprite(img, title, extra=None):
    top = TOP + 50 if title else M
    bw, bh = W - 2 * M - (420 if extra else 0), H - top - M
    w, h = fit(img, bw, bh)
    ew, eh, gap = 280, 320, 90
    gw = w + (ew + gap if extra else 0); gx = (W - gw) // 2          # tile + sprites centred as one block
    cx = gx + (ew + gap if extra else 0) + w // 2; cy = top + bh // 2
    ex = ''
    if extra:
        ex = f'<img class="pix" src="src/{extra}" style="position:absolute;left:{gx}px;top:{cy - eh // 2}px;width:{ew}px;height:{eh}px;object-fit:cover;border-radius:12px;box-shadow:0 20px 50px rgba(0,0,0,.6)">'
    hd = f'''<div class="beam" style="left:{M}px;top:96px;height:110px"></div>
<h2 style="position:absolute;left:{M + 40}px;top:{96 + 55 - 52}px;font-size:84px">{title}</h2>''' if title else ''
    return HEAD + hd + f'''
<div class="glow" style="left:{cx}px;top:{cy - h // 2 - 120}px;width:{w + 400}px;height:{h + 240}px"></div>
{ex}<img class="pix" src="src/{img}" style="position:absolute;left:{cx - w // 2}px;top:{cy - h // 2}px;width:{w}px;height:{h}px">
</body></html>'''
def cover(img):
    return HEAD + f'''<img class="pix" src="src/{img}" style="position:absolute;inset:0;width:{W}px;height:{H}px;object-fit:cover">{SHADE}
<div class="wm" style="position:absolute;left:{M}px;top:{M - 20}px">LUC<i></i>D</div>
<div style="position:absolute;left:{M}px;bottom:{M}px"><div class="dlv">DEV LOG 3.0</div>
<div class="pxw" style="margin-top:30px"><span class="o">SCAPE</span><span class="f">SCAPE</span></div>
<p class="s" style="margin-top:40px">New faces. No names yet.</p></div></body></html>'''
def end():
    return HEAD + f'''<div class="glow" style="left:50%;top:140px;width:1500px;height:800px"></div>
<div class="beam" style="left:{M}px;top:{H // 2 - 170}px;height:340px"></div>
<div style="position:absolute;left:{M + 50}px;top:{H // 2 - 180}px"><h1 style="font-size:150px">Next up:<br><span class="acc">the outlands.</span></h1>
<p class="s" style="margin-top:36px">And everyone in between.</p></div>
<div class="wm" style="position:absolute;right:{M}px;bottom:{M - 20}px">LUC<i></i>D</div></body></html>'''
S = [
 cover('wide-ranger-water.png'),
 bleed('wide-grandma-yard.png', 'MAIN CAST'),
 sprite('hero-turnaround.png', 'Short and dusty.', extra='hero-first-draft.png'),
 sprite('grandma-turnaround.png', 'A wide straw hat.'),
 sprite('dog-poses.png', 'Black and white, ears up.'),
 sprite('ranger-turnaround.png', 'A red scarf and a crossbow.'),
 sprite('crew-1-turnaround.png', 'A blazer, a bow and a little light.'),
 sprite('crew-2-turnaround.png', 'Bucket hat. Heavy chains.'),
 sprite('crew-3-turnaround.png', 'A cardigan and a leather satchel.'),
 sprite('crew-4-turnaround.png', 'A puffer jacket and a car door.'),
 sprite('crew-5-turnaround.png', 'A pink umbrella and a black cat.'),
 bleed('wide-outlands-local.png', 'LOCALS'),
 sprite('locals-1.png', ''),
 bleed('wide-haven-local.png', ''),
 sprite('locals-2.png', ''),
 end(),
]
for i, s in enumerate(S): open(f'p{i + 1:02d}.html', 'w').write(s)
print(len(S))
