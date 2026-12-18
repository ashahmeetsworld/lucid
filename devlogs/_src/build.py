#!/usr/bin/env python3
"""Lucid site: Dev Logs section v1.0. Writes devlogs/index.html + one long page per log.
Copy = his approved slide headlines and sub lines, word for word (forge/games/scape/devlog/dev-log-*/slides.md)."""
import os, html, sys, json
DIMS=json.load(open(os.path.join(os.path.dirname(__file__),"dims.json")))
ROOT = sys.argv[1]
CATALYST = "https://lucid-platform.ashahpeters.workers.dev/"

LOGS = [
 dict(slug="1-0", n="1.0", game="Scape", code="L—001", title="Finding the look.",
  hook="How a boy, a ranch and the light of our first game came together.",
  grad="linear-gradient(180deg,#fff1b8 0%,#ffc04d 45%,#b0703a 100%)", accent="linear-gradient(90deg,#ffd36b,#ffb347,#c8854a)",
  hero=("img","dry.png"),
  secs=[
   ("Big world. Close moments.","Wide and open when he walks the land. Tight and intimate the moment he steps into a dungeon. Everything in this log is the search for that feel.",[("clip","s_ranch",1)]),
   ("Four rounds to find him.","Curious, cheeky, brave but scared. Each pick fed the next round.",[("tiles",["hr0","hr1","hr2"],0),("img","hr3c",4)]),
   ("Flat to deep.","Same boy, three takes on the face and the light. Deeper won: a one-dot mouth and a fourth tone of shade.",[("tiles",["h4c0","h4c1*","h4c2"],0)]),
   ("HOME","Wide and shallow, true to the house outside. Lamp light, a fire, a cat asleep in the window light.",[("clip","home",1)]),
   ("From a clearing to a ranch.","A patch of grass grew into his family’s ranch: depth, doors, a fire, then a whole yard.",[("tiles",["demo1c","r2c","r3c"],0),("clip","s_dry",2)]),
   ("One home, two worlds.","Same layout, same house inside, two moods.",[("pair",["s_dry","s_green"],0)]),
   ("As the clock turns.","A full day passes in fifteen real minutes. Night turns blue, not black.",[("clip","s_daynight",1)]),
   ("Press Enter.","Walk up to a door, a small keycap appears, and you’re inside.",[("clip","s_door",2),("tiles",["pr0a","pr1a"],0)]),
   ("Three ways to throw it.","Chickens go flying and land dazed, never hurt. A crate breaks after three hits.",[("clip","p_smear",2),("pair",["p_jab","p_hay"],0)]),
  ], end=("clip","s_circle"), endp="The look is found. Dev Log 2.0 goes underground: a stone circle, a wood full of spirits, a new way to fight and the first haven."),
 dict(slug="2-0", n="2.0", game="Scape", code="L—001", title="Into the dream.",
  hook="A stone circle, a wood full of spirits, a new way to fight and the first haven.",
  grad="linear-gradient(180deg,#ffffff 0%,#ffd6e6 40%,#ff7aa8 100%)", accent="linear-gradient(90deg,var(--c1),var(--c2),var(--c3))",
  hero=("img","market-street-3.png"),
  secs=[
   ("Two roads out.","Past the ranch the road forks. One way leads down into the first dungeon. The other climbs to the first haven. The haven’s story stays shut until the dungeon is done.",[("clip","s_ranch",1)]),
   ("THE CIRCLE","A clearing ringed by old stones. Press Enter at the centre and the rune breaks. The stones part and a stair opens into the ground.",[("clip","r_break",1)]),
   ("SPIRIT WOOD","Night in a clearing. A campfire, a red tent, pines all round. Closer and smaller than the world above.",[("clip","s_wood",1)]),
   ("Three spirits.","A wisp, a sprout and an antlered sheet. You don’t fight to kill them.",[("tiles",["sp_wisp","sp_sprout","sp_sheet"],0)]),
   ("Read it, then hit it.","Every spirit breathes between open and guarded. Brackets flicker just before it shuts.",[("clip","fight_open",2)]),
   ("More than a punch.","A three-hit combo, a dash-strike, and a charged heavy that cracks a shell.",[("clip","heavy",2),("img","dash-strike-c",0)]),
   ("Dream slip.","His own skill. Hold it and the world slows, every shell drops, and calm hits fill it back up.",[("clip","fight_slip",2)]),
   ("THE HAVEN","A safe town on a hill. A cherry-lined stair, a koi pond square, a market street, a lantern café and the homes above.",[("clip","s_haven",1)]),
   ("Three layouts. One climb.","Blocked out three ways first. The climb won: gate, cherry stair, koi pond square, homes on the hill.",[("tiles",["layA*","layB","layC"],0)]),
   ("A safe town on a hill.","",[("tiles",["market-street-1","cafe-night","cherry-stair-3"],0)]),
  ], end=("clip","s_hall")),
 dict(slug="3-0", n="3.0", game="Scape", code="L—001", title="New faces.",
  hook="No names yet.",
  grad="linear-gradient(180deg,#e9ffd0 0%,#8fe36a 45%,#2fb6a4 100%)", accent="linear-gradient(90deg,#9be36a,#4fd1a5,#2fb6c4)",
  hero=("img","wide-ranger_water.png"),
  secs=[
   ("MAIN CAST","",[("clip","s_gran",1)]),
   ("Short and dusty.","",[("img","hero-first-draft",0),("img","hero-turnaround",3)]),
   ("A wide straw hat.","",[("img","grandma-turnaround",3)]),
   ("Black and white, ears up.","",[("img","dog-poses",3)]),
   ("A red scarf and a crossbow.","",[("img","ranger-turnaround",3)]),
   ("A blazer, a bow and a little light.","",[("img","crew-1-turnaround",3)]),
   ("Bucket hat. Heavy chains.","",[("img","crew-2-turnaround",3)]),
   ("A cardigan and a leather satchel.","",[("img","crew-3-turnaround",3)]),
   ("A puffer jacket and a car door.","",[("img","crew-4-turnaround",3)]),
   ("A pink umbrella and a black cat.","",[("img","crew-5-turnaround",3)]),
   ("LOCALS","",[("img","wide-outlands_local",1),("img","locals-1",3)]),
   ("","",[("img","wide-haven_local",1),("img","locals-2",3)]),
  ], end=("clip","w_hero8"), endline="And everyone in between. Next up: the outlands."),
]

FONTS = '<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Unbounded:wght@500;700;800&family=Inter:wght@400;500;600&family=Silkscreen:wght@400;700&family=Space+Mono:wght@400;700&display=swap">'
CSS = """:root{--m:clamp(20px,4vw,48px);--txt:#f1f0f7;--mut:#a9a6bd;--line:#ffffff1c;
--c1:#7cf7ff;--c2:#8f7bff;--c3:#ff6bd6;--c4:#ffd36b;
--holo:linear-gradient(100deg,var(--c1) 0%,var(--c2) 30%,var(--c3) 58%,var(--c4) 82%,var(--c1) 100%);
--beam:linear-gradient(180deg,#7cf7ff00 0%,var(--c1) 14%,var(--c2) 42%,var(--c3) 70%,#ff6bd600 100%)}
*{box-sizing:border-box;margin:0;padding:0}
html{background:#000}body{background:radial-gradient(1200px 900px at 85% 20%,#2a0f5a44,transparent 70%),radial-gradient(1000px 800px at 10% 70%,#ff6bd614,transparent 70%),#000;color:var(--txt);font-family:Inter,sans-serif;-webkit-font-smoothing:antialiased}
a{color:inherit;text-decoration:none}
.wrap{max-width:1344px;margin:0 auto;padding:0 var(--m)}
.lg{display:flex;align-items:center;line-height:1}
.beam{font-family:Unbounded;font-weight:800;font-size:26px;letter-spacing:.02em}
.beam i{display:inline-block;width:.2em;height:1.9em;margin:0 .07em;background:var(--beam);box-shadow:0 0 18px #8f7bffaa,0 0 40px #ff6bd655;border-radius:.03em}
nav{height:88px;display:flex;align-items:center;gap:56px;position:relative;z-index:5}
nav .l{display:flex;gap:32px;font-weight:500;font-size:15px;color:#d9d7e6}
nav .l a:hover,nav .l a.on{color:#fff}nav .l a.on{text-shadow:0 0 14px #8f7bffaa}
.sk{display:inline-block;transform:skewX(-14deg);padding:14px 30px;font-weight:800;font-size:13px;letter-spacing:.14em;text-transform:uppercase;font-family:Unbounded;white-space:nowrap;transition:filter .2s,box-shadow .2s}
.sk>span{display:inline-block;transform:skewX(14deg)}
.sk.f{background:var(--holo);color:#05040a;box-shadow:0 0 26px #8f7bff66}
.sk.o{border:1.5px solid #ffffff66;color:#fff;background:#00000066}
.sk:hover{filter:brightness(1.12);box-shadow:0 0 40px #8f7bffaa}
.chips{display:flex;gap:8px;flex-wrap:wrap}.chip{font-family:'Space Mono',monospace;border:1px solid #ffffff40;color:#e6e4f2;font-size:12px;letter-spacing:.06em;padding:5px 11px;text-transform:uppercase;background:#00000088}
.chip:first-child{border-color:var(--c1);color:var(--c1)}
.px{font-family:Silkscreen;font-weight:700;line-height:.9}
.gt{background:var(--g);-webkit-background-clip:text;background-clip:text;color:transparent;filter:drop-shadow(0 0 1px #000) drop-shadow(4px 4px 0 #120c08) drop-shadow(0 0 22px var(--glow))}
img.p,video.p{image-rendering:pixelated;display:block;width:100%;height:auto}
/* hero */
.hero{position:relative;min-height:min(88vh,860px);margin-top:-88px;display:flex;align-items:flex-end;overflow:hidden}
.hero .bg{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;image-rendering:pixelated}
.hero:after{content:"";position:absolute;inset:0;background:linear-gradient(180deg,#000c 0%,#0000 22%,#0000 35%,#000b 62%,#000 100%),linear-gradient(90deg,#0009,#0000 60%)}
.hero .c{position:relative;z-index:2;padding-bottom:clamp(48px,8vw,104px)}
.dl{font-family:Silkscreen;font-size:clamp(18px,2.2vw,28px);color:#fff;letter-spacing:.06em;margin:22px 0 10px;text-shadow:3px 3px 0 #000}
.hero h1{font-size:clamp(72px,13vw,168px)}
.hook{font-family:Unbounded;font-weight:700;font-size:clamp(20px,2.4vw,30px);margin-top:20px;max-width:820px;line-height:1.25}
.hook b{background:var(--a);-webkit-background-clip:text;background-clip:text;color:transparent;font-weight:800}
.lede{color:var(--mut);font-size:clamp(16px,1.4vw,19px);line-height:1.6;margin-top:14px;max-width:640px}
/* sections */
.sec{padding:clamp(56px,9vw,120px) 0 0}
.sec h2{font-family:Unbounded;font-weight:800;font-size:clamp(30px,4.6vw,60px);line-height:1.05;letter-spacing:-.01em;max-width:960px;text-shadow:0 0 30px #8f7bff55}
.sec h2.caps{letter-spacing:.04em}
.sec h2 em{font-style:normal;background:var(--a);-webkit-background-clip:text;background-clip:text;color:transparent}
.sec p.s{color:var(--mut);font-size:clamp(16px,1.5vw,20px);line-height:1.6;max-width:720px;margin-top:18px}
.media{margin-top:clamp(24px,3.5vw,44px);display:flex;flex-direction:column;gap:clamp(12px,1.6vw,20px)}
.full{border:1px solid var(--line);background:#05040a;overflow:hidden}
.pick{position:relative;outline:2px solid var(--c1);outline-offset:6px;box-shadow:0 0 40px #7cf7ff44}
.tiles{display:grid;gap:clamp(10px,1.6vw,20px);grid-template-columns:repeat(var(--n),1fr);align-items:end}
.tiles>div{background:#0b0a14;border:1px solid var(--line);display:flex;align-items:center;justify-content:center;padding:clamp(6px,1vw,14px)}
.tiles img{max-height:520px;width:auto;max-width:100%}
.spr{background:#0b0a14;border:1px solid var(--line);display:flex;justify-content:center;padding:clamp(16px,3vw,48px)}
.spr img{width:auto;max-width:100%;image-rendering:pixelated}
.small{max-width:420px}
.pair{display:grid;grid-template-columns:1fr 1fr;gap:clamp(10px,1.6vw,20px)}
/* end */
.end{position:relative;margin-top:clamp(72px,10vw,140px);border-top:1px solid var(--line);overflow:hidden}
.end video{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;image-rendering:pixelated;opacity:.45}
.end:after{content:"";position:absolute;inset:0;background:linear-gradient(90deg,#000e 0%,#000a 50%,#0004 100%)}
.end .c{position:relative;z-index:2;padding:clamp(64px,9vw,120px) 0}
.end h2{font-family:Unbounded;font-weight:800;font-size:clamp(28px,4vw,52px);line-height:1.08;max-width:760px}
.end p{color:#d6d3e6;font-size:clamp(16px,1.4vw,19px);line-height:1.6;margin-top:16px;max-width:600px}
.b{display:flex;gap:16px;margin-top:34px;flex-wrap:wrap}
/* index */
.ih{padding:clamp(40px,7vw,96px) 0 clamp(28px,4vw,48px)}
.ih h1{font-family:Unbounded;font-weight:800;font-size:clamp(44px,7vw,96px);line-height:1}
.ih p{color:var(--mut);font-size:clamp(16px,1.5vw,20px);line-height:1.6;margin-top:18px;max-width:640px}
.grid{display:grid;grid-template-columns:repeat(3,1fr);gap:24px;padding-bottom:40px}
.card{display:block;border:1px solid var(--line);background:#07060e;transition:box-shadow .3s,transform .3s}
.card:hover{box-shadow:0 0 60px #8f7bff55;transform:translateY(-4px)}
.card .art{aspect-ratio:16/10;overflow:hidden;position:relative}
.card .art img{width:100%;height:100%;object-fit:cover;image-rendering:pixelated}
.card .t{padding:22px 22px 26px}
.card .t .px{font-size:30px;margin:16px 0 8px}
.card .t h3{font-family:Unbounded;font-weight:700;font-size:20px;line-height:1.25}
footer{border-top:1px solid var(--line);margin-top:clamp(64px,8vw,120px);padding:40px 0 48px}
footer .wrap{display:flex;justify-content:space-between;align-items:center;gap:24px;flex-wrap:wrap}
footer .base{color:var(--mut);font-family:'Space Mono';font-size:12px}
@media(max-width:900px){.grid{grid-template-columns:1fr 1fr}nav{gap:28px}nav .l{gap:20px}}
@media(max-width:600px){.grid{grid-template-columns:1fr}nav .l{display:none}.tiles{grid-template-columns:repeat(min(var(--n),2),1fr)}.pair{grid-template-columns:1fr}.hero{min-height:78vh}}
"""

def head(title, desc, up):
    return f"""<!doctype html><html lang="en-AU"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<title>{title}</title><meta name="description" content="{html.escape(desc)}">{FONTS}<link rel="stylesheet" href="{up}devlogs/devlogs.css"></head><body>"""

def nav(up):
    return f"""<div class="wrap"><nav><a class="lg beam" href="{up}"><span>LUC</span><i></i><span>D</span></a>
<div class="l"><a href="{up}games/scape/">Scape</a><a href="{up}games/fatal-frenzy/">Fatal Frenzy</a><a class="on" href="{up}devlogs/">Dev Logs</a></div></nav></div>"""

def foot(up):
    return f"""<footer><div class="wrap"><a class="lg beam" href="{up}"><span>LUC</span><i></i><span>D</span></a><span class="base">© Lucid</span></div></footer>
<script>document.querySelectorAll('video[data-lazy]').forEach(v=>new IntersectionObserver(e=>e.forEach(x=>{{if(x.isIntersecting){{if(!v.src)v.src=v.dataset.lazy;v.play().catch(()=>{{}})}}else v.pause()}}),{{rootMargin:'200px'}}).observe(v))</script>
</body></html>"""

def vid(name, cls=""):
    w,h=DIMS[name]
    return f'<video class="p {cls}" data-lazy="m/{name}.mp4" poster="m/{name}.jpg" width="{w}" height="{h}" muted loop playsinline preload="none"></video>'

def media(items):
    out = []
    for kind, what, mode in items:
        if kind == "clip":
            out.append(f'<div class="full{" pick" if mode==2 else ""}">{vid(what)}</div>')
        elif kind == "pair":
            out.append('<div class="pair">' + "".join(f'<div class="full">{vid(w)}</div>' for w in what) + '</div>')
        elif kind == "tiles":
            cells = []
            for w in what:
                pk = w.endswith("*"); w = w.rstrip("*")
                cells.append(f'<div class="{"pick" if pk else ""}"><img class="p" src="m/{w}.png" alt="" loading="lazy"></div>')
            out.append(f'<div class="tiles" style="--n:{len(what)}">' + "".join(cells) + '</div>')
        elif kind == "img":
            if mode in (3,4):
                out.append(f'<div class="spr{" pick" if mode==4 else ""}"><img src="m/{what}.png" alt="" loading="lazy"></div>')
            elif mode == 0:
                out.append(f'<div class="spr small"><img src="m/{what}.png" alt="" loading="lazy"></div>')
            else:
                out.append(f'<div class="full{" pick" if mode==2 else ""}"><img class="p" src="m/{what}.png" alt="" loading="lazy"></div>')
    return '<div class="media">' + "".join(out) + '</div>'

def page(i, L):
    up = "../../../"
    nxt = LOGS[i+1] if i+1 < len(LOGS) else None
    s = head(f"Scape · Dev Log {L['n']} · Lucid", f"Scape Dev Log {L['n']}: {L['title']} {L['hook']}", up)
    s += f'<div style="--a:{L["accent"]}">' + nav(up)
    kind, f = L["hero"]
    s += f"""<header class="hero"><img class="bg" src="m/{f}" alt=""><div class="wrap c">
<div class="chips"><span class="chip">{L['code']}</span><span class="chip">{L['game']}</span></div>
<div class="dl">DEV LOG {L['n']}</div><h1 class="px gt" style="--g:{L['grad']};--glow:#0008">SCAPE</h1>
<p class="hook"><b>{L['title']}</b> {L['hook'] if L['hook']!=L['title'] else ''}</p></div></header><main class="wrap">"""
    for h, sub, items in L["secs"]:
        caps = ' class="caps"' if h and h.isupper() else ''
        s += '<section class="sec">' + (f'<h2{caps}>{h}</h2>' if h else '') + (f'<p class="s">{sub}</p>' if sub else '') + media(items) + '</section>'
    s += '</main>'
    ek, ef = L["end"]
    if nxt:
        eh = f"Next: Dev Log {nxt['n']}. <em>{nxt['title']}</em>"
        ep = L.get("endp", nxt["hook"])
        btn2 = f'<a class="sk o" href="../{nxt["slug"]}/"><span>Read Dev Log {nxt["n"]}</span></a>'
    else:
        eh = L.get("endline", "")
        eh = eh.replace("Next up: the outlands.", "<em>Next up: the outlands.</em>")
        ep = ""
        btn2 = '<a class="sk o" href="../../"><span>All dev logs</span></a>'
    s += f"""<section class="end">{vid(ef)}<div class="wrap c"><h2>{eh}</h2>{f'<p>{ep}</p>' if ep else ''}
<div class="b"><a class="sk f" href="{CATALYST}"><span>Play Scape on Catalyst</span></a>{btn2}</div></div></section></div>"""
    s += foot(up)
    return s

def index():
    up = "../"
    s = head("Dev Logs · Lucid", "Every Lucid game, built in the open. The long version of every dev log.", up) + nav(up)
    s += """<main class="wrap"><div class="ih"><h1>Dev Logs</h1><p>Every world we build, shown as it takes shape.</p></div><div class="grid">"""
    for L in reversed(LOGS):
        kind, f = L["hero"]
        s += f"""<a class="card" href="scape/{L['slug']}/"><div class="art"><img src="scape/{L['slug']}/m/{f}" alt="" loading="lazy"></div><div class="t">
<div class="chips"><span class="chip">{L['code']}</span><span class="chip">{L['game']}</span></div><div class="px gt" style="--g:{L['grad']};--glow:#0006">DEV LOG {L['n']}</div><h3>{L['title']}</h3></div></a>"""
    s += "</div></main>" + foot(up)
    return s

os.makedirs(f"{ROOT}/devlogs", exist_ok=True)
open(f"{ROOT}/devlogs/devlogs.css", "w").write(CSS)
open(f"{ROOT}/devlogs/index.html", "w").write(index())
for i, L in enumerate(LOGS):
    open(f"{ROOT}/devlogs/scape/{L['slug']}/index.html", "w").write(page(i, L))
print("ok")
