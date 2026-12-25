# The whole mine as one page: entrance, room 1 (unchanged) and the key rooms. python3 build_mine.py [out.html]
# d2.js / ent2.js are read as they are; a few of their functions are renamed r1_* so the key rooms can stand in front of them, and small
# hooks are added (each must match exactly once).
import base64, glob, json, os, re, sys
D = os.path.dirname(os.path.abspath(__file__)); R1 = D + '/../room1'; S = D + '/../../d3-smell/room1'
rd = lambda p: open(p, encoding='utf-8').read(); url = lambda f: 'data:image/png;base64,' + base64.b64encode(open(f, 'rb').read()).decode()
A = {os.path.basename(f)[:-4]: url(f) for f in sorted(glob.glob(R1 + '/art/*.png')) if not f.endswith('base0.png')}
KJ = {}
for f in sorted(glob.glob(D + '/art/*.png')): A['k-' + os.path.basename(f)[:-4]] = url(f)
for f in sorted(glob.glob(D + '/art/*.json')): KJ[os.path.basename(f)[:-5]] = json.loads(rd(f))
d2, ent2, post = rd(R1 + '/d2.js'), rd(R1 + '/ent2.js'), rd(S + '/post2.js')
def ren(s, *names):
    for n in names: assert s.count(f'function {n}(') == 1, n; s = s.replace(f'function {n}(', f'function r1_{n}(')
    return s
def sub(s, a, b, n=1): assert s.count(a) == n, (s.count(a), a); return s.replace(a, b)
d2 = ren(d2, 'd3Start', 'd3Walkable', 'd3Cam', 'd3Script', 'allyAI'); ent2 = ren(ent2, 'entStart', 'update', 'draw'); post = ren(post, 'gameOver')
d2 = sub(d2, "mode = 'ending'; later(1.0, d3Over);", "mode = 'ending'; kLeave(); later(1.0, kNext);")
d2 = sub(d2, "d3Snd('drain', 471, 180)", "d3Snd('drain', D3.room.exit[0], TUN[1] + 54)")
d2 = sub(d2, "s.hitT = Math.max(0, s.hitT - rdt);\n", "s.hitT = Math.max(0, s.hitT - rdt); if (KB[s.kind]) { KB[s.kind].step(s, rdt, dt); continue; }\n")
d2 = sub(d2, "function landOnSpirit(s, P) { ", "function landOnSpirit(s, P) { if (KB[s.kind]) return KB[s.kind].hit(s, hero, P); ")
d2 = sub(d2, "if (s.state === 'calm' || s.state === 'rise') return false; const ex", "if (s.state === 'calm' || s.state === 'rise') return false; if (KB[s.kind]) { KB[s.kind].hit(s, u, null); return true; } const ex")
d2 = sub(d2, "L.push([o.x, o.y - 2, 5, .5]);", "L.push([o.x, o.y - 2, 5, .5]); L.push(...kLights());"); d2 = sub(d2, "for (const [lx, ly, r, a] of L) { if (r < 2) continue;", "if (K.R && K.R.lm) kLitMap(d, cx, cy, w, h, K.R.lm); for (const [lx, ly, r, a] of L) { if (r < 2) continue;"); d2 = sub(d2, "d.fill(0xff050202);", "d.fill(((Math.round(255 * K.dk) << 24) | 0x050202) >>> 0); if (K.R && K.R.clr) K.R.clr(d, cx, cy, w, h);")
d2 = sub(d2, "const S = D2SPR[s.kind]; if (!S) return; const tell", "if (KB[s.kind]) return KB[s.kind].draw(s); const S = D2SPR[s.kind]; if (!S) return; const tell")
d2 = sub(d2, "// a ring that reaches one of them", "if (KB[s.kind]) return;   // a ring that reaches one of them")
d2 = sub(d2, "g.drawImage(RGC, cx, cy);", "if (DKC) { RGX.globalCompositeOperation = 'destination-in'; RGX.drawImage(DKC, 0, 0); RGX.globalAlpha = 1; } g.drawImage(RGC, cx, cy);")   # where there's light to see by, a ring has nothing to add: the echo only shows in the dark
# the hearts and the bar keep one size in every room, however far the view pulls back
post = sub(post, "hg.drawImage(hudc, 0, 0, VW, VH, 0, 0, VW * k, VH * k);", "const kh = HUDS() * DPR, hw = Math.ceil(innerWidth / HUDS()), hh = Math.ceil(innerHeight / HUDS()); hg.drawImage(hudc, 0, 0, hw, hh, 0, 0, hw * kh, hh * kh);")
post = sub(post, "for (const T of TEXTQ) { const x", "for (const T of TEXTQ) { const k = T.w ? SC * DPR : kh, x")
post += "\nfunction HUDS() { return Math.max(2, Math.round(innerHeight / 180)); }\n"
d2 = sub(d2, "function d2Hud() { g = gh;", "function d2Hud() { const vw = VW, vh = VH; VW = Math.ceil(innerWidth / HUDS()); VH = Math.ceil(innerHeight / HUDS()); try { d2Hud1(vw, vh); } finally { VW = vw; VH = vh; } }\nfunction d2Hud1(vw, vh) { g = gh;"); d2 = sub(d2, "drawHUD(); g.save(); g.setTransform", "drawHUD(); g.save(); g.setTransform")
d2 = sub(d2, "u.y < 186", "u.y < TUN[2]"); d2 = sub(d2, "{y: 186, d:", "{y: TUN[2], d:"); d2 = sub(d2, "424, 126", "TUN[0], TUN[1]", 2)
d2 = sub(d2, "x = 445 + i * 1.75", "x = TUN[0] + 21 + i * 1.75"); d2 = sub(d2, "Math.round(196 - h)", "Math.round(TUN[2] + 10 - h)")
d2 = sub(d2, "g.drawImage(IMG['d2:r1-base'], 0, 0); d2Clot();", "g.drawImage(IMG['d2:room-base'], 0, 0); d2Clot(); kUnder();"); d2 = sub(d2, "IMG['d2:r1-echo']", "IMG['d2:room-echo']")
d2 = sub(d2, "for (const s of spirits) it1.push(", "for (const s of spirits) if (!KB[s.kind]) it1.push("); d2 = sub(d2, "d2Dark(); d2Rings();", "d2Dark(); d2Rings(); kTop();")
d2 = sub(d2, "for (const s of spirits) if (!s.rv && (s.state === 'windup'", "kItems2(it2); for (const s of spirits) if (!s.rv && !KB[s.kind] && (s.state === 'windup'")
d2 = sub(d2, "g.globalCompositeOperation = 'source-over'; } g = gw; }", "g.globalCompositeOperation = 'source-over'; } kHud(vw, vh); if (K.hf > 0) { g.globalCompositeOperation = 'destination-out'; g.fillStyle = `rgba(0,0,0,${K.hf})`; g.fillRect(0, 0, VW, VH); g.globalCompositeOperation = 'source-over'; } g = gw; }")
# speed: the pair were run through a live filter four times a frame (36 frames a second). Filter each picture once and keep it: same pixels, 60
d2 = sub(d2, "g.filter = 'brightness(1.32) saturate(1.12)'; u === BOY ? drawHeroItem() : drawCrew(u); g.filter = 'none'; }", "const X = [g, hcg, pg, mg, crewG], di = CanvasRenderingContext2D.prototype.drawImage; for (const c of X) c.drawImage = function (im, ...a) { di.call(c, d2Lit(im), ...a); }; u === BOY ? drawHeroItem() : drawCrew(u); for (const c of X) delete c.drawImage; }\nconst LITC = new Map(); function d2Lit(im) { let c = LITC.get(im); if (c) return c; if (c === undefined) { if (im === IMG.ranger || !(im instanceof HTMLImageElement) && !Object.values(IMG).includes(im)) { LITC.set(im, null); return im; } c = hrCan(im.width, im.height); const x = c.getContext('2d'); x.filter = 'brightness(1.32) saturate(1.12)'; x.drawImage(im, 0, 0); LITC.set(im, c); return c; } return im; }")
d2 = sub(d2, "const k = 1 - clamp((D3.quiet - .2) / .8, 0, 1); if (!D3.won || k > 0)", "const k = (1 - clamp((D3.quiet - .2) / .8, 0, 1)) * (1 - (K.day || 0)); if (k > 0)")
d2 = sub(d2, "const L = [[BOY.x, BOY.y - 4, D2.lamp", "const LU = lampU(), L = [[LU.x, LU.y - 4, D2.lamp"); d2 = sub(d2, "pixDisc(BOY.x, BOY.y - ", "pixDisc(lampU().x, lampU().y - ", 2)
d2 = sub(d2, "  const d = new Uint32Array(DKD", "  D2.L = L; const d = new Uint32Array(DKD"); d2 = sub(d2, "o[1] - u.y < 62) d2Prop(o);", "o[1] - u.y < 62 && kSeen(o)) d2Prop(o);")   # a post you can't see never cuts a piece out of him
d2 = sub(d2, "function d2Unit(u) { ", "function d2Unit(u) { const q = K.R && K.R.shy && u !== BOY ? K.R.shy() : 0; if (q) g.translate(q, 0); d2Unit1(u); if (q) g.translate(-q, 0); }\nfunction d2Unit1(u) { if (K.hideR && u !== BOY) return; ")   # lost in the dark: only his knocking is left
d3j = sub(rd(S + '/d3.js'), 'comp.connect(HA.ac.destination);', 'const loud = HA.out = HA.ac.createGain(); loud.gain.setValueAtTime(KLOUD * .3, HA.ac.currentTime); loud.gain.linearRampToValueAtTime(KLOUD, HA.ac.currentTime + 7); comp.connect(loud); loud.connect(HA.ac.destination);')   # the whole mix, after the compressor
js = f'const KLOUD = {os.environ.get("KLOUD", ".36")};\n' + ''.join(rd(f'{S}/{f}.js') + '\n' for f in ['base', 'pre2', 'act2', 'crew', 'team']) + post + '\n' + d3j + '\nconst TUN = [424, 126, 186], lampU = () => K.R && K.R.lampBoy ? BOY : units[lead];\n' + d2 + ent2 + rd(D + '/../../keys/kcore.js') + rd(D + '/../../keys/kguide.js') + ''.join(rd(f'{D}/{f}.js') for f in ['keys2', 'bell', 'choir', 'boss', 'plant', 'guide'] if os.path.exists(f'{D}/{f}.js'))
# the recorded sounds: only the ones this page's cues name are packed in
SF = rd(D + '/../../keys/ksnd.js') + rd(D + '/snd2.js'); SN = D + '/../../keys/snd/'
js += 'const KROOMTONE = [\'bed-mine\', .1, 1.9, .8, 2600], KSB = ' + json.dumps({k[:-4]: base64.b64encode(open(SN + k, 'rb').read()).decode() for k in sorted(os.listdir(SN)) if k.endswith('.mp3') and ("'" + k[:-4] + "'" in SF or k == 'bed-mine.mp3')}) + ';\n' + SF
data = 'const D3A = {}, D2A = ' + json.dumps(A) + ', D2ENT = ' + rd(R1 + '/art/ent.json') + ', D2ROOMJ = ' + rd(R1 + '/art/room.json') + ', D2KJ = ' + json.dumps(KJ) + ';\n'
h = rd(S + '/page_smell.html').replace('Dungeon 3 · Smell · Room 1', 'Dungeon 2 · Hearing · the mine').replace('#040706', '#020205').replace('#12243a', '#11111f').replace('rgba(4,7,6,.82)', 'rgba(3,3,7,.86)')
sys.path.insert(0, D + '/../../../demo/lag-src'); import weldJ, weldM; js = weldM.fix(weldJ.fix(js))   # LAG FIX J: the dark worked out once per dot, same picture
out = sys.argv[1] if len(sys.argv) > 1 else D + '/OUT-mine.html'; open(out, 'w').write(h.replace('/*__GAME__*/', rd(S + '/base_assets.js') + '\nASSETS.ranger = "data:image/png;base64,' + base64.b64encode(open(D + '/../../keys/ranger.png', 'rb').read()).decode() + '";\n' + data + js)); print('ok', out, os.path.getsize(out) // 1024, 'KB')
