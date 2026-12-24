# Renders data.py into one HTML file of 1280x720 pages (then render.js prints the PDF)
import sys, os, html, math
HERE = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, HERE)
from data import *
E = html.escape
OUT = os.path.join(HERE, '..', 'build', 'story-beats-v0.16.1.html')

# ---------------------------------------------------------------- pixel icons (8x8, X = on)
ICONS = {
 'house': ["...XX...", "..XXXX..", ".XXXXXX.", "XXXXXXXX", ".X....X.", ".X.XX.X.", ".X.XX.X.", ".XXXXXX."],
 'fist':  ["........", ".XXXX...", "XXXXXX..", "XXXXXXX.", "XXXXXXX.", ".XXXXXX.", "..XXXX..", "..XXXX.."],
 'eye':   ["........", "..XXXX..", ".X....X.", "X..XX..X", "X..XX..X", ".X....X.", "..XXXX..", "........"],
 'dog':   ["......X.", ".....XXX", "X...XXXX", "X.XXXXX.", ".XXXXXX.", ".XXXXX..", ".X.X.X..", ".X.X.X.."],
 'paint': ["..XXXX..", ".X....X.", ".XXXXXX.", ".XXXXXX.", ".X.XX.X.", ".XXXXXX.", ".XXXXXX.", "..XXXX.."],
 'jar':   ["..XXXX..", "..X..X..", ".XXXXXX.", ".X....X.", ".XXXXXX.", ".XXXXXX.", ".XXXXXX.", "..XXXX.."],
 'coin':  ["..XXXX..", ".XX..XX.", "XX.XX.XX", "XX.X..XX", "XX.XX.XX", "XX..X.XX", ".XX..XX.", "..XXXX.."],
 'spark': ["...X....", "...X....", ".X.X.X..", "..XXX...", "XXXXXXX.", "..XXX...", ".X.X.X..", "...X...."],
 'moon':  ["..XXX...", ".XX.....", "XX......", "XX......", "XX......", "XX....X.", ".XXXXXX.", "..XXXX.."],
 'egg':   ["...XX...", "..XXXX..", "..XXXX..", ".XXXXXX.", ".XXXXXX.", ".XXXXXX.", "..XXXX..", "........"],
 'letter':["........", "XXXXXXXX", "XX....XX", "X.X..X.X", "X..XX..X", "X......X", "XXXXXXXX", "........"],
 'gate':  ["X.XXXX.X", "XXXXXXXX", "XX....XX", "X......X", "X......X", "X..XX..X", "X..XX..X", "X..XX..X"],
 'stone': ["..XXX...", ".XXXXX..", ".XX.XX..", ".XXX.X..", ".XX.XX..", ".XXXXX..", "XXXXXXX.", "XXXXXXXX"],
 'down':  ["XXXXXXXX", "X......X", "X.XXXXXX", "X.X....X", "X.X.XXXX", "X.X.X..X", "X.X.X.XX", "XXXXXXXX"],
 'photo': ["XXXXXXXX", "X......X", "X.XX...X", "X.XX.X.X", "X...XXXX", "X..XXXXX", "XXXXXXXX", "........"],
 'sun':   ["X..X..X.", ".X.X.X..", "..XXX...", "XXXXXXX.", "..XXX...", ".X.X.X..", "X..X..X.", "........"],
 'windmill':["X.....X.", ".X...X..", "..X.X...", "...X....", "..X.X...", ".X.X.X..", "X..X..X.", "..XXX..."],
 'drop':  ["...X....", "...X....", "..XXX...", "..XXX...", ".XXXXX..", ".XX.XX..", ".XXXXX..", "..XXX..."],
 'grave': ["..XXXX..", ".XXXXXX.", ".XX..XX.", ".X.XX.X.", ".XX..XX.", ".XXXXXX.", ".XXXXXX.", "XXXXXXXX"],
 'bag':   ["..XXXX..", ".X....X.", "XXXXXXXX", "X......X", "X..XX..X", "X......X", "XXXXXXXX", "........"],
 'talk':  ["XXXXXXX.", "X.....X.", "X.X.X.X.", "X.....X.", "XXXXXXX.", "..X.....", ".X......", "........"],
 'road':  ["...XX...", "...XX...", "..X..X..", "..X..X..", ".X....X.", ".X.XX.X.", "X......X", "X..XX..X"],
 'bowl':  ["........", "........", ".X.X.X..", "........", "XXXXXXXX", ".XXXXXX.", "..XXXX..", "........"],
 'bow':   ["XXX.....", "X..X....", "X...X...", "X....X..", "X....X..", "X...X...", "X..X....", "XXX....."],
 'bolt':  ["....XX..", "...XX...", "..XX....", ".XXXXX..", "...XX...", "..XX....", ".XX.....", ".X......"],
 'fire':  ["...X....", "..XX....", "..XXX...", ".XX.XX..", ".X...X..", ".XX.XX..", "X.X.X.X.", ".X.X.X.."],
 'note':  ["...XXXXX", "...X...X", "...X...X", "...X...X", "...X...X", ".XXX.XXX", "XXXXXXXX", ".XX..XX."],
 'key':   [".XXX....", "X...X...", "X...X...", ".XXXXXXX", "......X.", ".....XX.", "......X.", "........"],
 'whistle':["........", "XXXXXX..", "X...XXX.", "XXXXXXX.", "....XXX.", "........", "........", "........"],
 'door':  ["..XXXX..", ".X....X.", "X......X", "X......X", "X....X.X", "X......X", "X......X", "XXXXXXXX"],
 'radio': ["......X.", ".....X..", "XXXXXXXX", "X......X", "X.XX.X.X", "X.XX...X", "XXXXXXXX", "........"],
 'wheel': ["..XXX...", ".X.X.X..", "X..X..X.", "XXXXXXX.", "X..X..X.", ".X.X.XX.", "..XXX..X", ".......X"],
 'tree':  ["..XXX...", ".XXXXX..", "XXXXXXX.", "XXXXXXX.", ".XXXXX..", "...X....", "...X....", "..XXX..."],
 'lamp':  ["...X....", "..XXX...", ".X...X..", ".X.X.X..", ".X...X..", "..XXX...", "...X....", "...X...."],
 'bell':  ["...X....", "..XXX...", ".XXXXX..", ".XXXXX..", ".XXXXX..", "XXXXXXX.", "...X....", "........"],
 'bed':   ["........", "X.......", "XXX.....", "XXXXXXXX", "X......X", "XXXXXXXX", "X......X", "........"],
 'wand':  [".....X.X", "......X.", ".....X.X", "....X...", "...X....", "..X.....", ".X......", "X......."],
 'tower': ["..XXXX..", "..X..X..", "..XXXX..", "...XX...", "..X..X..", "..XXXX..", ".X....X.", "X......X"],
 'city':  ["....X...", "...XX...", "X..XX.X.", "XX.XX.XX", "XXXXXXXX", "X.XX.X.X", "XXXXXXXX", "XXXXXXXX"],
 'chain': [".XX.....", "X..X....", "X..XXX..", ".XXX..X.", "...X..X.", "....XX..", "........", "........"],
 'list':  ["XXXXXXX.", "X.....X.", "X.XXX.X.", "X.....X.", "X.XXX.X.", "X.....X.", "X.XX..X.", "XXXXXXX."],
 'satchel':["..XXX...", ".X...X..", "XXXXXXX.", "X..X..X.", "X.XXX.X.", "X.....X.", "XXXXXXX.", "........"],
 'q':     ["..XXXX..", ".X....X.", "......X.", ".....X..", "...XX...", "...X....", "........", "...X...."],
 'mirror':["..XXXX..", ".X....X.", "X..X...X", "X.X....X", "X......X", ".X....X.", "..XXXX..", "...XX..."],
 'parasol':["..XXXX..", ".XXXXXX.", "XXXXXXXX", "...X....", "...X....", "...X....", "...X.X..", "....X..."],
 'star':  ["...X....", "...X....", "..XXX...", "XXXXXXX.", ".XXXXX..", "..XXX...", ".XX.XX..", ".X...X.."],
}
def icon(k, px=2, cls="ico"):
    m = ICONS.get(k, ICONS['star'])
    r = "".join(f'<rect x="{x}" y="{y}" width="1.02" height="1.02"/>' for y, row in enumerate(m) for x, c in enumerate(row) if c == 'X')
    return f'<svg class="{cls}" width="{8*px}" height="{8*px}" viewBox="0 0 8 8" shape-rendering="crispEdges" fill="currentColor">{r}</svg>'

# ---------------------------------------------------------------- pixel frames (border-image SVG)
def frame_svg(col, fill, dark="#080a14"):
    rects = []
    for y in range(12):
        for x in range(12):
            cx, cy = min(x, 11-x), min(y, 11-y); d = min(cx, cy)
            if cx == 0 and cy == 0: continue
            c = dark if d == 0 else col if d == 1 else dark if d == 2 else fill
            if cx == 1 and cy == 1: c = dark
            rects.append(f"<rect x='{x}' y='{y}' width='1' height='1' fill='{c}'/>")
    svg = f"<svg xmlns='http://www.w3.org/2000/svg' width='12' height='12' shape-rendering='crispEdges'>{''.join(rects)}</svg>"
    return "url(\"data:image/svg+xml;utf8," + svg.replace('#', '%23').replace('<', '%3C').replace('>', '%3E') + "\")"
FR = {  # name: (line colour, fill)
 'cream': ('#e8dcc0', '#1a1f3d'), 'gold': ('#ffd86a', '#1d1f38'), 'violet': ('#c07cff', '#1d1a3d'), 'green': ('#9cd47a', '#182a2a'),
 'dim': ('#5b6290', '#171b35'), 'paper': ('#5a3a22', '#f3e6c8'), 'teal': ('#6fd6d0', '#16283a'), 'rose': ('#f2a0c0', '#2a1a33'),
}
FRAME_CSS = "\n".join(f".fr-{k}{{border:6px solid transparent;border-image:{frame_svg(*v)} 3 fill / 6px / 0 stretch;}}" for k, v in FR.items())

pages = []; PN = [0]
import re as _re
def sid(section): return 'p-' + _re.sub(r'[^a-z0-9]+', '-', section.lower()).strip('-')
SEEN = {}; TOC = []   # v0.5.1: clickable links (his ask 12 Dec: "clickable links on any of the content type pages")
def L(section, inner, cls="lk"): return f'<a class="{cls}" href="#{sid(section)}">{inner}</a>'
RAW = []
def page(body, section="", cls="", bare=False):
    RAW.append((body, section, cls, bare))
def _render(body, section="", cls="", bare=False):
    PN[0] += 1
    pid = sid(section or f"page {PN[0]}")
    if pid in SEEN: pid = f'{pid}-{PN[0]}'
    else: SEEN[pid] = PN[0]; TOC.append((section, PN[0]))
    head = "" if bare else f'<div class="hdr"><a class="hs" href="#p-contents">{E(section)}</a><span class="hr">SCAPE · STORY BEATS {VERSION} · <b>{PN[0]}</b></span></div>'
    pages.append(f'<section class="page {cls}" id="{pid}">{head}{body}</section>')

def chip(text, cls): return f'<span class="chip {cls}">{E(text)}</span>'
def stchip(st): return chip(st, 'st-' + st.lower())
def tagchip(t): return chip(t, 'tg-' + t.lower())
BUILT = {'yes': 'built', 'part': 'part built', 'no': 'not built'}
def bchip(b): return f'<span class="bchip b-{b}"><i></i>{BUILT[b]}</span>'
def img(key, cls="shot"): return f'<img class="{cls}" src="img/{key}.jpg"/>' if not key.startswith('crew_') and key not in ('hero_sprite', 'ranger_front', 'spirits', 'hero_close') else f'<img class="{cls}" src="img/{key}.png"/>'

def card(b):
    return (f'<div class="card fr-{ {"MAJOR":"gold","MINOR":"cream","SIDE":"dim"}[b["tag"]] } {"open" if b["st"]=="OPEN" else ""}"><div class="fit">'
            f'<div class="ch"><span class="bn">{E(b["n"])}</span><span class="bic">{icon(b["ic"])}</span><span class="chips">{tagchip(b["tag"])}{stchip(b["st"])}</span></div>'
            f'<h3>{E(b["t"])}</h3><p class="l">{E(b["l"])}</p>'
            + (f'<p class="pp"><span>▸</span> {E(b["p"])}</p>' if b.get("p") else "")
            + f'<div class="bfoot">{bchip(b["b"])}</div></div></div>')

# ---------------------------------------------------------------- Act 1 timeline strip
def strip(cur):
    segs = []
    tot = sum(max(len(r["beats"]), 4) for r in ACT1)
    for r in ACT1:
        w = max(len(r["beats"]), 4) / tot * 100
        dots = "".join(f'<i class="dt d-{b["tag"].lower()} s-{b["st"].lower()}"></i>' for b in r["beats"])
        mark = ''
        if r["id"] in ("r3", "r6", "r8"): mark = f'<span class="sm dn">{icon("down", 1.5)}</span>'
        if r["id"] in ("r2", "r8"): mark += f'<span class="sm hv">{icon("gate", 1.5)}</span>'
        if r["id"] == "r4": mark += f'<span class="sm ev">{icon("grave", 1.5)}</span>'
        if r["id"] == "r5": mark += f'<span class="sm cr">{icon("bow", 1.5)}</span>'
        segs.append(f'<div class="seg {"cur" if r["id"]==cur else ""}" style="width:{w:.2f}%"><div class="sn">{E(r["name"].replace("The ", ""))}</div><div class="sd">{mark}{dots}</div></div>')
    return f'<div class="strip"><span class="sl">ACT 1</span><div class="segs">{"".join(segs)}</div></div>'

# ---------------------------------------------------------------- webs
KIND = {'p': ('TALK', 'cream'), 'k': ('LEARN', 'violet'), 'x': ('FIND', 'green'), 'r': ('GAIN', 'gold'), 'm': ('MAIN ROAD', 'road')}
def web(w, height=468):
    RH, NW, NH, X0, Y0 = 94, 196, 60, 6, 4
    maxc = max(c for (_, c, _, k, _) in w["nodes"] if k != 'm')
    CW = min(330, (1224 - NW - 34) / max(maxc, 1))
    pos = {}
    nodes = []
    for (i, c, r, k, t) in w["nodes"]:
        x, y = X0 + c * CW, Y0 + r * RH
        if k == 'm': x, y = 1224 - NW - 4, Y0 + 4 * RH + 2
        pos[i] = (x, y, k)
        lab, col = KIND[k]
        nodes.append(f'<div class="wn k-{k} fr-{"gold" if k=="m" else col}" style="left:{x}px;top:{y}px;width:{NW}px;height:{NH}px"><div class="wk">{lab}</div><div class="wt">{E(t)}</div></div>')
    lines, labels = [], []
    def edgept(x, y, tx, ty):
        cx, cy = x + NW/2, y + NH/2; dx, dy = tx - cx, ty - cy
        if dx == 0 and dy == 0: return cx, cy
        s = min((NW/2+4) / abs(dx) if dx else 1e9, (NH/2+4) / abs(dy) if dy else 1e9)
        return cx + dx*s, cy + dy*s
    MX = pos[[n[0] for n in w["nodes"] if n[3] == 'm'][0]]
    CX = 1214  # right-hand corridor down to the main road
    for a, b, lab in w["edges"]:
        ax, ay, _ = pos[a]; bx, by, bk = pos[b]
        if bk == 'm':
            sx, sy = ax + NW/2, ay + NH
            gy = sy + (RH - NH)/2
            if ax + NW > 1100:  # already in the right column: straight down beside it
                pts = [(sx, sy), (sx, gy), (CX, gy), (CX, by)]
            else:
                pts = [(sx, sy), (sx, gy), (CX, gy), (CX, by)]
            if abs(ay - Y0 - 3*RH) < 2 or ay + NH > by - 20:  # bottom row: drop straight to the road
                pts = [(sx, sy), (sx, by + NH/2 - 10)]
            path = " ".join(f"{x:.1f},{y:.1f}" for x, y in pts)
            x2, y2 = pts[-1]
            lines.append(f'<polyline points="{path}" fill="none" stroke="#ffd86a" stroke-width="3" stroke-dasharray="6 5" stroke-opacity=".9"/>'
                         f'<polygon points="{x2:.1f},{y2+1:.1f} {x2-6:.1f},{y2-9:.1f} {x2+6:.1f},{y2-9:.1f}" fill="#ffd86a"/>')
            if lab: labels.append(f'<div class="wl wv" style="left:{sx:.0f}px;top:{gy - 1:.0f}px">{E(lab)}</div>')
            continue
        acx, acy, bcx, bcy = ax+NW/2, ay+NH/2, bx+NW/2, by+NH/2
        x1, y1 = edgept(ax, ay, bcx, bcy); x2, y2 = edgept(bx, by, acx, acy)
        ang = math.atan2(y2-y1, x2-x1); L = 9
        p1 = (x2 - L*math.cos(ang-0.45), y2 - L*math.sin(ang-0.45)); p2 = (x2 - L*math.cos(ang+0.45), y2 - L*math.sin(ang+0.45))
        col = '#e8dcc0'
        lines.append(f'<line x1="{x1:.1f}" y1="{y1:.1f}" x2="{x2:.1f}" y2="{y2:.1f}" stroke="{col}" stroke-width="2.5" stroke-opacity=".7"/>'
                     f'<polygon points="{x2:.1f},{y2:.1f} {p1[0]:.1f},{p1[1]:.1f} {p2[0]:.1f},{p2[1]:.1f}" fill="{col}"/>')
        for nid, (nx, ny, nk) in pos.items():
            if nid in (a, b): continue
            for t in [i/40 for i in range(1, 40)]:
                px, py = x1 + (x2-x1)*t, y1 + (y2-y1)*t
                if nx+4 < px < nx+NW-4 and ny+4 < py < ny+NH-4:
                    print('WEB CROSS', w["title"], a, '->', b, 'through', nid); break
        if lab:
            mx, my = (x1+x2)/2, (y1+y2)/2
            horiz = abs(y2-y1) < 12
            labels.append(f'<div class="wl {"wh" if horiz else "wv"}" style="left:{mx:.0f}px;top:{my:.0f}px">{E(lab)}</div>')
    road = f'<div class="wroad" style="top:{Y0+4*RH+12}px"><span>THE MAIN ROAD ▸</span></div>'
    return f'<div class="web" style="height:{height}px">{road}<svg class="wsv" width="1224" height="{height}">{"".join(lines)}</svg>{"".join(nodes)}{"".join(labels)}</div>'

WEB_LEGEND = ('<div class="wleg">' + "".join(f'<span class="wlg k-{k}"><i></i>{lab}</span>' for k, (lab, c) in KIND.items())
              + '<span class="wlg"><b class="ar">→</b>leads to</span><span class="wlg"><b class="ar go">- - →</b>pulls back to the road</span></div>')

# ================================================================= PAGES
# ---- cover
page(f'''<img class="cov-bg" src="img/menu.jpg"/><div class="cov-shade"></div>
<div class="cov fr-gold"><div class="ckk">SCAPE · A STORY FOR THE LUCID WORLD</div><h1>STORY<br>BEATS</h1>
<div class="cs">Every beat, region by region, from a boy at his grandmother's ranch to a young man at the bottom of everything.</div>
<div class="cm"><span class="chip st-his">{VERSION}</span> {DATE} · a working guide, updated after every story change</div></div>
<div class="cov-spr"><img src="img/hero_sprite.png"/><img src="img/ranger_front.png"/></div>''', cls="cover", bare=True)

# ---- how to read
leg = [
 (tagchip("MAJOR"), "moves the story forward", "gold"), (tagchip("MINOR"), "texture, people, feeling", "cream"), (tagchip("SIDE"), "optional, found by poking around", "dim"),
 (stchip("HIS"), "his call, kept as he said it", ""), (stchip("DRAFT"), "a proposal: bin it freely", ""), (stchip("OPEN"), "a question only he can answer (with a lean)", ""),
 (bchip("yes"), "playable in the build", ""), (bchip("part"), "partly in the build", ""), (bchip("no"), "not built yet", ""),
]
rows = "".join(f'<div class="lr"><span class="lk">{a}</span><span>{E(b)}</span></div>' for a, b, c in leg)
sample = card(dict(n="1.03", tag="MINOR", st="HIS", b="yes", ic="eye", t="The rooster has opinions", l="He puffs up, then charges. Read the puff, step aside. Dodge once and he struts off.", p="What it plants, or what it pays off."))
page('@@TOC@@', 'Contents')
page(f'''<h2 class="pt">HOW TO READ THIS</h2>
<div class="howto"><div class="hcol">
<p class="big">Act 1 reads like a walkthrough: one region at a time, in play order. Each region has a <b>spread</b> (where you are, what you see, the beats) and a <b>web</b> (the side quests and how they pull back to the road).</p>
<p class="big">Acts 2 and 3 are major beats only, to give the shape. Quoted lines are placeholders from the build or drafts.</p>
<div class="legend">{rows}</div></div>
<div class="hcol2"><div class="sampwrap">{sample}<div class="callout c1">beat number · icon · tags</div><div class="callout c2">what happens</div><div class="callout c3">▸ plants / pays off</div><div class="callout c4">build status</div></div>
<div class="mininote fr-dim"><b>Map insets</b> use map sketch B, marked <span class="prov">PROVISIONAL</span>. The full map is being rebuilt after the story.</div></div></div>''', "How to read")

# ---- what's new
NEWLINK = {"The final pass: demo v0.32": "Final pass", "Settled: what he leaves behind": "Episode 21 in depth", "Visiting Hour, rebuilt (ep 4)": "Episode 4 in depth",
           "The orchard and the Old One (15, 16)": "Episode 15 in depth", "Bad Papers: a face he knows (ep 18)": "Episode 18 in depth", "The road remembers (6 to 14)": "Episode 6 in depth"}
items = "".join((f'<a class="nw fr-cream lkb" href="#{sid(NEWLINK[a])}">' if a in NEWLINK else '<div class="nw fr-cream">') + f'<div class="nwh">{E(a)}</div><div class="nwt">{E(b)}</div>' + ('</a>' if a in NEWLINK else '</div>') for a, b in CHANGES)
page(f'<h2 class="pt">WHAT\'S NEW IN {VERSION}</h2><div class="news">{items}</div>', "What's new")

# ---- overview timeline
def overview_svg():
    W, H, X0, X1, Y = 1224, 408, 40, 1184, 196
    n = len(GAME_LINE); xs = [X0 + (X1-X0)*i/(n-1) for i in range(n)]
    o = [f'<svg width="{W}" height="{H}" class="ov" shape-rendering="crispEdges">']
    bands = {}
    for i, (_, _, a) in enumerate(GAME_LINE): bands.setdefault(a, []).append(xs[i])
    for a, v in bands.items():
        x0, x1 = min(v)-22, max(v)+22
        o.append(f'<rect x="{x0}" y="0" width="{x1-x0}" height="{H}" fill="#ffffff" fill-opacity="{.03 if a!=2 else .055}"/>')
        o.append(f'<text x="{(x0+x1)/2}" y="18" class="ova" text-anchor="middle">ACT {a} · {ACTS[a-1]["who"].upper()}</text>')
    o.append(f'<rect x="{X0-30}" y="{Y-2}" width="{X1-X0+60}" height="4" fill="#c49a5a"/>')
    o.append(f'<text x="{X0-30}" y="{Y-10}" class="ovs">THE LAND</text>')
    o.append(f'<text x="{X0-30}" y="40" class="ovs">HAVENS RISE ▲</text><text x="{X0-30}" y="{H-6}" class="ovs">DUNGEONS GO DOWN ▼</text>')
    h = d = 0
    for i, (k, lab, a) in enumerate(GAME_LINE):
        x = xs[i]
        if k == 'H':
            h += 1; y = Y - 22 - h*17
            o.append(f'<line x1="{x}" y1="{Y}" x2="{x}" y2="{y}" stroke="#9cd47a" stroke-opacity=".6" stroke-width="2"/>')
            o.append(f'<rect x="{x-8}" y="{y-8}" width="16" height="16" fill="#9cd47a" stroke="#080a14" stroke-width="2"/>')
            o.append(f'<text x="{x}" y="{y-13}" class="ovl" text-anchor="middle">{E(lab)}</text>')
        elif k == 'D':
            d += 1; y = Y + 20 + d*17
            o.append(f'<line x1="{x}" y1="{Y}" x2="{x}" y2="{y}" stroke="#c07cff" stroke-opacity=".6" stroke-width="2"/>')
            o.append(f'<rect x="{x-8}" y="{y-8}" width="16" height="16" fill="#1d1a3d" stroke="#c07cff" stroke-width="3"/>')
            o.append(f'<text x="{x}" y="{y+24}" class="ovl" text-anchor="{"end" if i == n-1 else "middle"}" dx="{8 if i == n-1 else 0}">D{d} · {E(lab)}</text>')
        elif k == 'C':
            o.append(f'<rect x="{x-6}" y="{Y-6}" width="12" height="12" fill="#ffd86a" stroke="#080a14" stroke-width="2"/>')
            o.append(f'<text x="{x}" y="{Y+22}" class="ovc" text-anchor="middle">{E(lab)}</text>')
        else:
            o.append(f'<rect x="{x-6}" y="{Y-6}" width="12" height="12" fill="#f2a0c0" stroke="#080a14" stroke-width="2"/>')
            o.append(f'<text x="{x}" y="{Y+22}" class="ove" text-anchor="middle">{E(lab)}</text>')
    o.append('</svg>'); return "".join(o), xs, bands
svg, xs, bands = overview_svg()
fam = []
for name, start, desc, st in FAMILIES:
    x0 = min(bands[start]) - 22 + 6; x1 = max(bands[3]) + 22 - 6
    fam.append(f'<div class="fam f{start}" style="left:{x0}px;width:{x1-x0}px"><b>{name.upper()}</b> from Act {start}</div>')
page(f'''<h2 class="pt">THE WHOLE GAME</h2>
<div class="ovwrap">{svg}<div class="fams">{"".join(fam)}</div></div>
<div class="ovleg"><span><i class="lg-h"></i>haven (each higher)</span><span><i class="lg-d"></i>dungeon (each deeper)</span><span><i class="lg-c"></i>crew joins</span><span><i class="lg-e"></i>story turn</span><span class="dimt">Enemy families (HIS): spirits lead Act 1, dream beasts arrive in Act 2, deities in Act 3; earlier families carry on.</span></div>
<div class="internal"><span class="itag">INTERNAL · NEVER IN THE GAME</span>{E(HIDDEN_OVERVIEW)}</div>''', "Overview")

# ---- the three acts + rules
acts = "".join(f'''<a class="lkb" href="#{sid("Act 1" if a["n"] == 1 else "Act " + str(a["n"]))}"><div class="actc fr-{["","green","teal","violet"][a["n"]]}"><div class="an">ACT {a["n"]}</div><div class="aw">{E(a["who"])}</div><div class="as">{E(a["sub"])} · {E(a["age"])}</div><p>{E(a["line"])}</p>
<div class="ast"><span>{a["havens"]} havens</span><span>{a["dungeons"]} dungeons</span><span>{E(a["crew"])}</span><span>{E(a["enemies"])}</span></div></div></a>''' for a in ACTS)
rules = "".join(f'<li>{stchip(s)} {E(t)}</li>' for s, t in RULES)
page(f'''<h2 class="pt">THREE ACTS, ONE WAY</h2><p class="spine">{E(SPINE)}</p><div class="acts">{acts}</div>''', "Overview")
page(f'''<h2 class="pt">THE RULES THIS BOOK KEEPS</h2><div class="rulewrap"><ul class="rules">{rules}</ul>
<div class="rulepic fr-cream">{img("scene_farm")}<div class="cap">Early style art: the farmland outlands.</div></div></div>''', "Overview")

# ---- combat
DLINK = {1: "Episode 2 in depth", 2: "Episode 8 in depth", 3: "Episode 17 in depth"}
def dlink(d): return DLINK.get(d["n"], f"Act {d['act']}")
lad = "".join(f'''<a class="lkb" href="#{sid(dlink(d))}"><div class="dg a{d["act"]}" style="margin-left:{(d["n"]-1)*16}px"><span class="dn">D{d["n"]}</span><span class="dp">{E(d["place"])}</span><span class="dl">{E(d["lesson"])}</span><span class="dh">{E(d["how"])}</span>{stchip(d["st"])}</div></a>''' for d in DUNGEONS)
famc = "".join(f'<div class="fc f{s}"><b>{n.upper()}</b><span>{E(t)}</span>{stchip(st)}</div>' for n, s, t, st in FAMILIES)
page(f'''<h2 class="pt">NINE DUNGEONS, NINE LESSONS</h2>
<div class="cmb"><div class="ladder">{lad}</div>
<div class="cside"><div class="fr-violet spbox"><img src="img/spirits.png"/><div class="cap">The spirit wood's three spirits: calmed, never killed (v0.14).</div></div>{famc}</div></div>''', "Combat")

# ---- day and night
nc = "".join(f'<div class="nc fr-violet"><h3>{E(t)}</h3><p>{E(d)}</p><p class="np"><b>Play</b> {E(p)}</p><p class="np"><b>Feels</b> {E(f)}</p></div>' for t, d, p, f in NIGHT)
page(f'''<h2 class="pt">DAY AND NIGHT</h2><p class="spine">{E(DAYNIGHT_RULE)}</p>
<div class="dn2"><div class="dnshots"><div class="fr-cream ds">{img("wellfork_day")}<div class="cap">The well fork by day (v0.15)</div></div><div class="fr-violet ds">{img("wellfork_night")}<div class="cap">The same fork at night (v0.15)</div></div></div>
<div class="dnopts"><div class="opthead">{stchip("OPEN")} How dangerous is night? Three takes.</div>{nc}<div class="lean fr-gold"><b>LEAN</b> {E(NIGHT_LEAN)}</div></div></div>''', "Day and night")

# ---- crew
cc = []
for c in CREW:
    f, p = c["crop"]; key = "crew_ranger" if f == "ranger" else f"crew_{f}_{p}"
    cc.append(f'''<div class="crew fr-{"gold" if c["st"]=="HIS" else "violet"}"><div class="cimg"><img src="img/{key}.png"/></div>
<div class="crow"><span class="cr">{E(c["role"].upper())}</span>{stchip(c["st"])}</div><div class="cj">{E(c["joins"])}</div><div class="cl">{E(c["look"])}</div><p class="cw">{E(c["who"])}</p></div>''')
page(f'<h2 class="pt">THE CREW</h2><div class="crews">{"".join(cc)}</div>', "The crew")
sec = "".join(f'<div class="sc fr-dim"><img src="img/crew_{f}_{p}.png"/><div class="cap">{E(n)} · direction</div></div>' for f, p, n in CREW_SECONDS)
page(f'''<h2 class="pt">LOOKS: PICKS AND DIRECTIONS</h2>
<div class="looks"><div class="lk1"><div class="lh">{stchip("HIS")} Controller: Blazer and Wand, with an A/C mix being explored</div>
<div class="mix"><div class="fr-gold sc"><img src="img/crew_controller_A.png"/><div class="cap">Take A · Blazer and Wand</div></div><div class="plus">+</div><div class="fr-dim sc"><img src="img/crew_controller_C.png"/><div class="cap">Take C · Parasol Goth (also the Trickster try)</div></div></div>
<div class="lh">{stchip("HIS")} Close seconds he likes</div><p class="small">{E(CREW_SECONDS_NOTE)}</p><div class="mix">{sec}</div></div>
<div class="lk2 fr-paper"><div class="lh dark">The boy and the Ranger</div><img class="pxl" src="img/crew_ranger.png"/><img class="pxl hero" src="img/hero_sprite.png"/><p class="small dark">Every crew member is drawn beside the hero at the same scale. Striker: more variations coming.</p></div></div>''', "The crew")

# ---- ACT 1
page(f'''<div class="actt"><div class="att"><div class="ak">ACT 1</div><h1>THE BOY</h1><div class="asub">Home, lost</div><p>{E(ACTS[0]["line"])}</p>
<div class="ast big"><span>2 havens</span><span>3 dungeons</span><span>Ranger · Controller</span><span>spirits</span></div></div>
<div class="atm fr-paper"><img src="img/map_v21.jpg"/><span class="prov">THE NEW LAND · v0.21</span></div></div>''', "Act 1", cls="titlep")

# ---- v0.3: Act 1 as a season
ST = {"playable": ("st-his", "PLAYABLE"), "next": ("st-draft", "NEXT"), "waiting": ("st-open", "WAITING")}
KIC = {"funny": "spark", "heavy": "grave", "quiet": "house", "wonder": "star", "pilot": "house", "dungeon": "down", "home": "grave", "haven 1": "gate", "haven 2": "gate", "road": "road", "format break": "spark", "town": "gate", "finale": "spark"}
DEEPN = {d['n'] for d in EP_DEEP}
def eptarget(n): return f'Episode {n} in depth' if n in DEEPN else 'Act 1 · the season'
mcols = []
for m in MILESTONES:
    eps = [e for e in SEASON if e[3] == m[0]]
    rows = "".join(f'<a class="lkb" href="#{sid(eptarget(e[0]))}"><div class="se k-{e[2].split()[0]}"><span class="sen">{e[0]}</span><span class="sei">{icon(KIC[e[2]], 1.5)}</span><div><div class="set">{E(e[1])}</div><div class="sek">{E(e[2])}</div></div></div></a>' for e in eps)
    c, t = ST[m[3]]
    mcols.append(f'<div class="sm3 fr-{"gold" if m[3]=="playable" else "cream" if m[3]=="next" else "dim"}"><div class="smh"><span class="smn">M{m[0]}</span>{chip(t, c)}</div><div class="smt">{E(m[1])}</div><div class="sma">{E(m[2])}</div>{rows}</div>')
page(f'''<h2 class="pt">ACT 1 AS A SEASON</h2><div class="wsub">{stchip("HIS")} 21 episodes, built and played in eight milestones, in story order. Each milestone brings the systems the story first needs. {E(SEASON_NOTE)}</div>
<div class="season">{"".join(mcols)}</div>''', "Act 1 · the season")

def eprow(e): return f'<tr><td class="en">{e[0]}</td><td class="et">{L(eptarget(e[0]), E(e[1])) if e[0] in DEEPN else E(e[1])}</td><td class="ek">{E(e[2])}</td><td>{E(e[4])}</td></tr>'
half = (len(SEASON) + 1) // 2
for part, eps in ((1, SEASON[:half]), (2, SEASON[half:])):
    page(f'''<h2 class="pt">THE EPISODES · {"1 TO " + str(half) if part == 1 else str(half+1) + " TO 21"}</h2><table class="eptab"><tr><th>#</th><th>Episode</th><th>Kind</th><th>Its own trouble, and the turn</th></tr>{"".join(eprow(e) for e in eps)}</table>''', "Act 1 · the season")

for d in EP_DEEP:
    n = len(d["shots"])
    shots = "".join(f'<div class="shotw fr-cream">{img(k)}<div class="cap">{E(c)}</div></div>' for k, c in d["shots"])
    beats = "".join(f'<li>{E(b)}</li>' for b in d["beats"])
    page(f'''<div class="eph"><span class="rn">E{d["n"]:02d}</span><div><div class="rnm">{E(d["title"].upper())}</div><div class="rw">{E(d["sub"])} · {bchip("yes")} demo {d.get("demo", "v0.21")}</div></div></div>
<div class="epd"><div class="epg g{n}">{shots}</div><div class="epr"><div class="ib fr-gold"><div class="ibh">{icon("road")} AS PLAYED</div><ol class="epb">{beats}</ol></div>
<div class="ib fr-violet"><div class="ibh">{icon("spark")} WHAT IT PLANTS</div><p>{E(d["plants"])}</p></div></div></div>''', f'Episode {d["n"]} in depth', cls="epp")

cols = []
for r in ACT1:
    lis = "".join(f'<li class="g-{b["tag"].lower()}"><span class="gn">{E(b["n"].split(".",1)[1])}</span>{E(b["t"])}</li>' for b in r["beats"])
    cols.append(f'<a class="lkb gc fr-{"violet" if r["id"] in ("r3","r6","r8") else "cream"}" href="#{sid("Act 1 · " + r["name"])}"><div class="gh">{E(r["name"])}</div><div class="gw">{E(r["when"])}</div><ul>{lis}</ul></a>')
page(f'<h2 class="pt">ACT 1 AT A GLANCE</h2>{strip("")}<div class="glance">{"".join(cols)}</div>', "Act 1 · contents")

def extra_box(rid):
    t, st, rows = EXTRAS[rid]
    four = any(r[2] for r in rows)
    if four:
        body = '<tr><th></th><th>Day 1</th><th>Day 2</th><th>Day 3 and after</th></tr>' + "".join(f'<tr><td class="xw">{E(a)}</td><td>{E(b)}</td><td>{E(c)}</td><td>{E(d)}</td></tr>' for a, b, c, d in rows)
    else:
        body = "".join(f'<tr><td class="xw">{E(a)}</td><td>{E(b)}</td></tr>' for a, b, c, d in rows)
    return f'<div class="ib fr-cream xb"><div class="ibh">{icon("talk")} {E(t.upper())} {stchip(st)}</div><table class="xt">{body}</table></div>'

def spread(r, beats, first, last):
    title = f'<div class="rt"><span class="rn">{ACT1.index(r)+1:02d}</span><div><div class="rnm">{E(r["name"].upper())}</div><div class="rw">{E(r["when"])}{" · continued" if not first else ""}</div></div></div>'
    def shotbox(s, cls=""):
        return f'<div class="shotw {cls} fr-cream">{img(s[0])}<div class="cap">{E(s[1])}</div></div>'
    if first:
        left = f'{title}<div class="mapin fr-paper"><img src="img/map_{r["map"]}.jpg"/><span class="prov">PROVISIONAL</span></div>{shotbox(r["shots"][0])}'
    else:
        left = f'{title}{shotbox(r["shots"][1], "big")}'
    boxes = []
    if first: boxes.append(f'<div class="ib fr-violet"><div class="ibh">{icon("sun")}{icon("moon")} DAY / NIGHT</div><p>{E(r["day"])}</p></div>')
    if last: boxes.append(f'<div class="ib fr-gold"><div class="ibh">{icon("road")} RUNS DRY</div><p>{E(r["dry"])}</p></div>')
    n = len(beats)
    cells = [card(b) for b in beats]
    below = []
    if n > 3:
        while len(cells) < 6 and boxes: cells.append(boxes.pop(0).replace('class="ib ', 'class="ib cell '))
        below = boxes
    else:
        below = boxes
    xb = extra_box(r["id"]) if (not first and r["id"] in EXTRAS) else ""
    post = ""
    if n <= 3 and first and last and len(r["shots"]) > 1:
        post = f'<div class="post fr-cream"><img src="img/{r["shots"][1][0]}.jpg"/><div class="pcap">{E(r["shots"][1][1])}</div></div>'
    nrow = 2 if n > 3 else 1
    return (f'{strip(r["id"])}<div class="spr"><div class="sl">{left}</div><div class="sr"><div class="cards r{nrow} {"" if first else "cont"}">{"".join(cells)}</div>'
            + (f'<div class="ibs n{len(below)}">{"".join(below)}</div>' if below else "") + xb + post + '</div></div>')

for r in ACT1:
    bs = r["beats"]; k = r.get("split", 6)
    chunks = [bs[:k], bs[k:]] if len(bs) > k else [bs]
    for i, ch in enumerate(chunks):
        page(spread(r, ch, i == 0, i == len(chunks)-1), f'Act 1 · {r["name"]}', cls="sprp")
    w = r["web"]
    page(f'''<h2 class="pt">SIDE QUESTS · {E(w["title"].upper())}</h2><div class="wsub">{stchip("DRAFT")} {E(w["note"])} <span class="dimt">Many small, the odd big one. Finishing them pays later in coins, tools and keepsakes.</span></div>
{web(w)}{WEB_LEGEND}''', f'Act 1 · {r["name"]} · web')

# ---- ACT 2 / 3
def act_title(a, extra):
    beats = [b for p in (ACT2 if a["n"] == 2 else ACT3)["parts"] for b in p["beats"]]
    n = len(beats)
    tl = "".join(f'<div class="atb" style="left:{(i+.5)/n*100:.2f}%"><i class="dt d-{b["tag"].lower()} s-{b["st"].lower()}"></i><span class="{"up" if i%2==0 else "dn"}">{E(b["n"])} {E(b["t"])}</span></div>' for i, b in enumerate(beats))
    page(f'''<div class="actt a{a["n"]}"><div class="att"><div class="ak">ACT {a["n"]}</div><h1>{E(a["who"].upper())}</h1><div class="asub">{E(a["sub"])}</div><p>{E(a["line"])}</p>
<div class="ast big"><span>{a["havens"]} havens</span><span>{a["dungeons"]} dungeons</span><span>{E(a["crew"])}</span><span>{E(a["enemies"])}</span></div></div>{extra}</div>
<div class="atl"><div class="atline"></div>{tl}</div>''', f"Act {a['n']}", cls="titlep")

def big_spread(a, part, minors=None):
    s = part["shots"][0]
    ds = [d for d in DUNGEONS if d["act"] == a]
    les = "".join(f'<li><b>D{d["n"]}</b> {E(d["place"])}: <i>{E(d["lesson"])}</i></li>' for d in ds)
    left = (f'<div class="rt"><span class="rn">A{a}</span><div><div class="rnm">{E(part["name"].upper())}</div><div class="rw">Act {a} · major beats</div></div></div>'
            f'<div class="shotw fr-cream">{img(s[0])}<div class="cap">{E(s[1])}</div></div>'
            f'<div class="ib fr-dim nomap"><div class="ibh">{icon("road")} MAP NOT DRAWN YET</div><p>Act {a} country comes after the Act 1 map rebuild.</p></div>'
            f'<div class="ib fr-violet"><div class="ibh">{icon("down")} DUNGEON LESSONS</div><ul class="les">{les}</ul></div>')
    grid = "".join(card(b) for b in part["beats"])
    extra = ""
    if minors:
        extra = f'<div class="ib fr-cream minors"><div class="ibh">{icon("star")} KEY MINOR BEATS {stchip("DRAFT")}</div><ul>{"".join(f"<li>{E(m)}</li>" for m in minors)}</ul></div>'
    nrow = 2 if len(part["beats"]) > 3 else 1
    page(f'<div class="spr nostrip"><div class="sl">{left}</div><div class="sr"><div class="cards r{nrow} {"tall" if not minors else ""}">{grid}</div>{extra}</div></div>', f"Act {a} · {part['name']}", cls="sprp")

m2 = "".join(f"<li>{E(m)}</li>" for m in ACT2["minors"])
act_title(ACTS[1], f'<div class="atm fr-cream minbox"><div class="ibh">{icon("star")} KEY MINOR BEATS {stchip("DRAFT")}</div><ul>{m2}</ul></div>')
for p in ACT2["parts"]: big_spread(2, p)
page(f'''<h2 class="pt">SIDE QUESTS · {E(ACT2_WEB["title"].upper())}</h2><div class="wsub">{stchip("DRAFT")} {E(ACT2_WEB["note"])}</div>{web(ACT2_WEB)}{WEB_LEGEND}''', "Act 2 · web")
act_title(ACTS[2], f'<div class="atm fr-cream">{img("haven_gold_art")}<div class="cap">Early style art: a haven corner at gold hour.</div></div>')
big_spread(3, ACT3["parts"][0]); big_spread(3, ACT3["parts"][1], ACT3["minors"])

# ---- threads
def wlink(code):
    out = []
    for part in _re.split(r'(\s*(?:→|/)\s*)', code):
        mm = _re.fullmatch(r'(\d)\.(\d+)[a-z]?', part.strip()); me = _re.fullmatch(r'ep (\d+)', part.strip())
        if mm and mm.group(1) == '1':
            rr = next((r for r in ACT1 if any(b["n"] == part.strip() for b in r["beats"])), None)
            out.append(L("Act 1 · " + rr["name"], E(part)) if rr else E(part))
        elif mm: out.append(L(f"Act {mm.group(1)}", E(part)))
        elif me and int(me.group(1)) in DEEPN: out.append(L(f"Episode {me.group(1)} in depth", E(part)))
        elif _re.fullmatch(r'r(\d) web', part.strip()):
            rr = ACT1[int(part.strip()[1]) - 1]; out.append(L("Act 1 · " + rr["name"] + " · web", E(part)))
        else: out.append(E(part))
    return "".join(out)
def trow(t):
    star = f'<span class="star">{icon("star")}</span>' if t[0] else ''
    return f'<tr><td class="ts">{star}</td><td>{E(t[1])}</td><td class="tn">{wlink(t[2])}</td><td class="ta">▸</td><td>{E(t[3])}</td><td class="tn">{wlink(t[4])}</td></tr>'
for part in [THREADS[i:i+10] for i in range(0, len(THREADS), 10)]:
    page(f'''<h2 class="pt">THREADS AND PAYOFFS</h2><div class="tw fr-cream"><table class="th"><tr><th></th><th>Set up</th><th>Where</th><th></th><th>Pays off</th><th>Where</th></tr>{"".join(trow(t) for t in part)}</table></div>
<div class="tnote"><span class="star">{icon("star")}</span> full circle: it comes all the way back. Because acts are one-way, payoffs travel to him.</div>''', "Threads")

# ---- open questions
def qcard(i, q, opts, lean, flag):
    o = "".join(f"<li>{E(x)}</li>" for x in opts)
    fl = chip("FROM THE CHECKER", "tg-side") if flag == "checker" else ""
    return f'<div class="qc fr-violet"><div class="fit"><div class="qh"><span class="qn">Q{i}</span>{stchip("OPEN")}{fl}</div><h3>{E(q)}</h3><ul>{o}</ul><div class="ql"><b>LEAN</b> {E(lean)}</div></div></div>'
for i in range(0, len(OPENQ), 4):
    page(f'<h2 class="pt">OPEN QUESTIONS FOR HIM</h2><div class="qs">{"".join(qcard(i+j+1, *OPENQ[i+j]) for j in range(min(4, len(OPENQ)-i)))}</div>', "Open questions")

# ---- checker notes
MEM = [("The ranch", "YES", "YES"), ("Haven road, first haven", "YES", "YES"), ("East woods, the stones", "YES, thin", "YES (draft)"), ("The mound, rain pond", "BORDERLINE", "YES (draft)"),
       ("The long road east", "NO", "YES (draft)"), ("Kindlewick", "YES", "YES"), ("The outskirts", "NO", "YES (draft)"), ("The south forest", "NO", "his call")]
mrow = "".join(f'<tr><td>{E(a)}</td><td class="v v-{b.split(",")[0].split(" ")[0].lower()}">{E(b)}</td><td class="v v-{c.split(" ")[0].lower()}">{E(c)}</td></tr>' for a, b, c in MEM)
page(f'''<h2 class="pt">CHECKER NOTES · ROUND 1</h2>
<div class="ck2"><div class="fr-cream ckv"><div class="ibh">THE VERDICT</div><p class="big">Round 1: <b class="bad">FAIL</b>. Strong bones; three regions failed the world memory test and three beats needed fixing. The hidden layer stayed hidden, no warnings about the stones, the dog never in the party.</p>
<p>v0.2 folds in every fix that didn\'t need his call, marked DRAFT. The four that do are OPEN. A separate checker runs round 2 on this version.</p><div class="ibh">FOR ROUND 2 TO LOOK AT</div><ul class="r2list">{"".join(f"<li>{E(x)}</li>" for x in ROUND2)}</ul></div>
<div class="fr-cream ckm"><div class="ibh">WORLD MEMORY TEST · ACT 1</div><table class="mt"><tr><th>Region</th><th>Round 1</th><th>v0.2 on paper</th></tr>{mrow}</table>
<p class="small">"If the player spent another 20 hours here without moving the story on, would there still be enough to make it worthwhile?"</p></div></div>''', "Checker notes")
def crow(c): return f'<tr><td>{E(c[0])}</td><td>{E(c[1])}</td><td>{chip(c[2], {"FIXED":"st-his","DRAFT":"st-draft","OPEN":"st-open"}[c[2]])}</td></tr>'
page(f'<h2 class="pt">CHECKER ITEMS · WHAT V0.2 DID</h2><div class="tw fr-cream"><table class="th ck">{"".join(crow(c) for c in CHECKER[:10])}</table></div>', "Checker notes")
page(f'''<h2 class="pt">CHECKER ITEMS · WHAT V0.2 DID</h2><div class="tw fr-cream"><table class="th ck">{"".join(crow(c) for c in CHECKER[10:])}</table></div>
<div class="fr-dim bf"><div class="ibh">{icon("key")} FOR THE BUILD (not story changes)</div><ul>{"".join(f"<li>{E(b)}</li>" for b in BUILD_FLAGS)}</ul></div>''', "Checker notes")

exec(open(os.path.join(HERE, 'd14pages.py')).read())

# ---- v0.14: the final pass
fp_checks = "".join(f'<div class="fpc"><div class="fpch">{E(a)}</div><div class="fpct">{E(b)}</div></div>' for a, b in FINAL_CHECKS)
fp_fixed = "".join(f'<li><b>{E(a)}</b><span>{E(b)}</span></li>' for a, b in FINAL_FIXED)
def fp_sc(v): return f'<td class="fps{" lo" if v < 9.0 else ""}">{v:.1f}</td>'
fp_rows = "".join(f'<tr><td class="fpn">{n}</td><td>{L(eptarget(n), E(t)) if n in DEEPN else E(t)}</td>{fp_sc(a)}<td class="fpo">{b:.1f}</td></tr>' for n, t, a, b in FINAL_SCORES)
page(f'''<h2 class="pt">FINAL PASS · DEMO V0.32</h2><div class="fp">
<div class="fpcol fr-cream"><div class="ibh">{icon("key")} THE FOUR WHOLE-SEASON CHECKS</div>{fp_checks}</div>
<div class="fpcol fr-cream"><div class="ibh">{icon("spark")} WHAT WAS FIXED</div><ul class="fpf">{fp_fixed}</ul></div>
<div class="fpcol fr-gold"><div class="ibh">{icon("star")} SCORES PER EPISODE</div><div class="fpr">{E(FINAL_SCORE_ROUND)}</div>
<table class="fpt"><tr><th>#</th><th>Episode</th><th>R2</th><th>R1</th></tr>{fp_rows}</table><div class="fpr">{E(FINAL_SCORE_SUM)}</div></div></div>''', "Final pass")

# ---- back cover
page(f'''<img class="cov-bg" src="img/crossroads_night.jpg"/><div class="cov-shade"></div><div class="cov end fr-gold"><div class="ckk">SCAPE · STORY BEATS {VERSION}</div><h1>TO BE<br>CONTINUED</h1>
<div class="cs">Built from one data file (src-v0.16/data.py). Change a beat there, run build.sh, and this book and its .md update together.</div><div class="cm">{DATE}</div></div>''', cls="cover", bare=True)

GROUPS = [("Start here", lambda s: s in ("How to read", "Contents", "What's new")), ("The whole game", lambda s: s in ("Overview", "Combat", "Day and night", "The crew")),
          ("Act 1 · the season", lambda s: s == "Act 1" or s.startswith("Act 1 · the season")), ("Act 1 · every episode in depth", lambda s: s.startswith("Episode ")),
          ("Act 1 · region by region (earlier plan; Kindlewick and the port built)", lambda s: s.startswith("Act 1 · ")), ("Acts 2 and 3 (earlier plan; the whole game section wins)", lambda s: s.startswith("Act 2") or s.startswith("Act 3")), ("The whole game · design session, 14 Dec", lambda s: s.startswith("Whole game · ")),
          ("Threads, questions, checks", lambda s: True)]
exec(open(os.path.join(HERE, 'order14.py')).read())
used = set(); cols = []
EPT = {d["n"]: d["title"] for d in EP_DEEP}
def tlabel(s):
    me = _re.fullmatch(r'Episode (\d+) in depth', s)
    if me: return f'E{int(me.group(1)):02d} · {EPT[int(me.group(1))]}'
    return {"Act 1": "Act 1 title", "Act 1 · contents": "Act 1 at a glance", "Act 1 · the season": "The season, 21 episodes"}.get(s, s.replace("Act 1 · ", ""))
for g, f in GROUPS:
    rows = [(s, n) for s, n in TOC if s and s not in used and f(s)]
    for s, n in rows: used.add(s)
    webs = {s[:-6]: (s, n) for s, n in rows if s.endswith(" · web")}
    def trow_(s, n):
        w = webs.get(s)
        if w: return f'<div class="tocr"><a href="#{sid(s)}"><span>{E(tlabel(s))}</span></a><span class="tw2"><a href="#{sid(s)}"><b>{n}</b></a> · <a href="#{sid(w[0])}">side quests <b>{w[1]}</b></a></span></div>'
        return f'<a class="tocr" href="#{sid(s)}"><span>{E(tlabel(s))}</span><b>{n}</b></a>'
    rows = [(s, n) for s, n in rows if not (s.endswith(" · web") and s[:-6] in [x for x, _ in rows])]
    if rows: cols.append(f'<div class="tocg"><div class="toch">{E(g.upper())}</div>' + "".join(trow_(s, n) for s, n in rows) + '</div>')
pages = [p.replace('@@TOC@@', f'<h2 class="pt">CONTENTS</h2><div class="tocn">Everything is clickable: this page, the season and episode lists, Act 1 at a glance, the dungeon ladder, the threads. Tap any page\'s top-left label to come back here. <a class="lk" href="https://claude.ai/artifact/RALTnPQQJ9Y3ZgiiQjighX">Play the current build ↗</a></div><div class="tocw">{"".join(cols)}</div>') for p in pages]
css = open(os.path.join(HERE, 'style.css')).read().replace('/*FRAMES*/', FRAME_CSS)
open(OUT, 'w').write(f'<!doctype html><html><head><meta charset="utf-8"><title>Scape · Story beats {VERSION}</title><style>{css}</style></head><body>{"".join(pages)}</body></html>')
print('pages', PN[0])
