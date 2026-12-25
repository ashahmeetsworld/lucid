# The whole shrine as one page: entrance, room 1 (unchanged) and the key rooms. python3 build_shrine.py [out.html]
import base64, glob, json, os, sys
D = os.path.dirname(os.path.abspath(__file__)); S = D + '/../room1'
rd = lambda p: open(p, encoding='utf-8').read(); url = lambda f: 'data:image/png;base64,' + base64.b64encode(open(f, 'rb').read()).decode(); A = {}
for k in ['mourner', 'bloom', 'pufflings', 'trail']:
    for f in sorted(glob.glob(f'{S}/art/d3-{k}-*.png')): A[os.path.basename(f)[3:-4]] = url(f)
for f in sorted(glob.glob(S + '/art/ent-*.png') + glob.glob(S + '/art/r1-*.png')): A[os.path.basename(f)[:-4]] = url(f)
for f in sorted(glob.glob(D + '/art/*.png')): A['k-' + os.path.basename(f)[:-4]] = url(f)
def ren(s, *names):
    for n in names: assert s.count(f'function {n}(') == 1, n; s = s.replace(f'function {n}(', f'function r1_{n}(')
    return s
def sub(s, a, b, n=1): assert s.count(a) == n, (s.count(a), a); return s.replace(a, b)
d3, ent, post = rd(S + '/d3.js'), rd(S + '/ent.js'), rd(S + '/post2.js')
d3 = ren(d3, 'd3Start', 'd3Paint', 'd3Script', 'd3Cam', 'd3Walkable', 'd3Prop', 'allyAI', 'd3Fumes'); ent = ren(ent, 'entStart', 'update', 'draw'); post = ren(post, 'gameOver'); crew = ren(rd(S + '/crew.js'), 'drawCrew')
d3 = sub(d3, "later(1.0, d3Over); }", "kLeave(); later(1.0, kNext); }")
d3 = sub(d3, "function landOnSpirit(s, P) {", "function landOnSpirit(s, P) { if (KB[s.kind]) return KB[s.kind].hit(s, hero, P);")
d3 = sub(d3, "  if (s.state === 'calm' || s.state === 'rise') return false;\n  if (s.kind === 'bloom'", "  if (s.state === 'calm' || s.state === 'rise') return false; if (KB[s.kind]) { KB[s.kind].hit(s, u, null); return true; }\n  if (s.kind === 'bloom'")
d3 = sub(d3, "function d3Kinds(rdt, dt) {\n  for (const s of spirits) {\n", "function d3Kinds(rdt, dt) {\n  for (const s of [...spirits]) { if (KB[s.kind]) { KB[s.kind].step(s, rdt, dt); continue; }\n")
d3 = sub(d3, "function d3DrawSpirit(s) {", "function d3DrawSpirit(s) { if (KB[s.kind]) return KB[s.kind].draw(s);"); d3 = sub(d3, "function d3Over_() {\n  for (const s of spirits) { if (", "function d3Over_() {\n  for (const s of spirits) { if (KB[s.kind] || ")
d3 = sub(d3, "s => !d3Fumed(s) && !(s.kind === 'bloom'", "s => (KB[s.kind] ? KB[s.kind].open(s) : !d3Fumed(s)) && !(s.kind === 'bloom'")
d3 = sub(d3, "if (o[3] === 'brazier') L(", "if (o[3] === 'brazier') o.out > 0 || L("); d3 = sub(d3, "  if (D3.exitOpen) { const [ex, ey] = D3.room.exit; L(", "  if (K.R && K.R.lights) K.R.lights(L);\n  if (D3.exitOpen) { const [ex, ey] = D3.room.exit; L(")
d3 = sub(d3, "  d3Fumes(); d3Ground();\n", "  d3Fumes(); d3Ground(); kFloor();\n"); d3 = sub(d3, "  items.sort((a, b) => a.y - b.y); for (const it of items) it.d();\n", "  kKeyItems(items); items.sort((a, b) => a.y - b.y); for (const it of items) it.d();\n")
d3 = sub(d3, "  d3Over_(); drawFx(false);\n", "  d3Over_(); drawFx(false); kTop();\n"); d3 = sub(d3, "  g = gh; drawHUD(); g = gw;\n", "  { const vw = VW, vh = VH; VW = Math.ceil(innerWidth / HUDS()); VH = Math.ceil(innerHeight / HUDS()); g = gh; drawHUD(); kHud(); g = gw; VW = vw; VH = vh; }\n")
# the hearts and the bar keep one size in every room, however far the view pulls back
post = sub(post, "hg.drawImage(hudc, 0, 0, VW, VH, 0, 0, VW * k, VH * k);", "const kh = HUDS() * DPR, hw = Math.ceil(innerWidth / HUDS()), hh = Math.ceil(innerHeight / HUDS()); hg.drawImage(hudc, 0, 0, hw, hh, 0, 0, hw * kh, hh * kh);")
post = sub(post, "for (const T of TEXTQ) { const x", "for (const T of TEXTQ) { const k = T.w ? SC * DPR : kh, x")
post += "\nfunction HUDS() { return Math.max(2, Math.round(innerHeight / 180)); }\n"
ent = sub(ent, "ENTS.fadeDir = 0; d3Start(); };", "ENTS.fadeDir = 0; d3Start(); };")
d3 = sub(d3, "    else rangerStep(u, udt);\n", "    else if (u.id === 'witch') wStep(u, udt); else rangerStep(u, udt);\n")
d3 = sub(d3, "const d3Fumed = s => s.state !== 'calm' && fumeAt(", "const d3Fumed = s => s.state !== 'calm' && s.thick ? !(s.clr > 0) : s.state !== 'calm' && fumeAt(")
d3 = sub(d3, "  if (s.rv) return [S, S.clean", "  if (s.rv || s.clr > 0) return [S, S.clean")
d3 = sub(d3, "if (mode === 'ending' && D3.lost) d3Start(); }", "if (mode === 'ending' && D3.lost) K.id === 'r1' ? d3Start() : gameOver(); }")
d3 = sub(d3, "mode === 'over' || mode === 'paused')) { e.preventDefault(); d3Start(); }", "mode === 'over' || mode === 'paused')) { e.preventDefault(); kAgain(); }")
d3 = sub(d3, "  if (D3.exitOpen) { const [ex, ey] = D3.room.exit; for (let i = 0; i < 10; i++)", "  if (D3.exitOpen && !kDoor()) { const [ex, ey] = D3.room.exit; for (let i = 0; i < 10; i++)")
d3 = sub(d3, 'comp.connect(HA.ac.destination);', 'const loud = HA.out = HA.ac.createGain(); loud.gain.setValueAtTime(KLOUD * .3, HA.ac.currentTime); loud.gain.linearRampToValueAtTime(KLOUD, HA.ac.currentTime + 7); comp.connect(loud); loud.connect(HA.ac.destination);')   # the whole mix, after the compressor: the same level as the mine
js = 'const KLOUD = .36, PLACE = ' + rd(D + '/art/place.json') + ';\n' + ''.join(crew if f == 'crew' else rd(f'{S}/{f}.js') for f in ['base', 'pre2', 'act2', 'crew', 'team']) + post + d3 + ent + rd(D + '/../../keys/kcore.js') + rd(D + '/../../keys/kguide.js') + ''.join(rd(f'{D}/{f}.js') for f in ['keys3', 'place3', 'thunder', 'witch', 'king', 'censer', 'guide3'] if os.path.exists(f'{D}/{f}.js'))
# the recorded sounds: only the ones this page's cues name are packed in
SF = rd(D + '/../../keys/ksnd.js') + rd(D + '/snd3.js'); SN = D + '/../../keys/snd/'
js += 'const KROOMTONE = [\'bed-shrine\', .8, 1.2, .5, 1900], KSB = ' + json.dumps({k[:-4]: base64.b64encode(open(SN + k, 'rb').read()).decode() for k in sorted(os.listdir(SN)) if k.endswith('.mp3') and ("'" + k[:-4] + "'" in SF or k == 'bed-shrine.mp3')}) + ';\n' + SF
out = sys.argv[1] if len(sys.argv) > 1 else D + '/OUT-shrine.html'
open(out, 'w').write(rd(S + '/page_smell.html').replace('/*__GAME__*/', rd(S + '/base_assets.js') + '\nASSETS.ranger = "data:image/png;base64,' + base64.b64encode(open(D + '/../../keys/ranger.png', 'rb').read()).decode() + '";\n' + 'const D3A = ' + json.dumps(A) + ';\n' + js)); print('ok', out, os.path.getsize(out) // 1024, 'KB')
