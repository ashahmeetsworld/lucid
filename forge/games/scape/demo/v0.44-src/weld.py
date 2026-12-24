#!/usr/bin/env python3
"""weld.py <v0.43 build> <out.html> <version> <pieces>: round 9 on top of v0.43. Always welds from 0.43; pieces = how many key rooms are in (1 to 6, in Ashah's order).
Needs /tmp/r9/mine.html (build_mine.py) and, from piece 2, /tmp/r9/shrine.html (build_shrine.py)."""
import sys, pathlib, re, json, base64
src, out, ver, N = sys.argv[1:5]; N = int(N); D = pathlib.Path(__file__).parent; h = pathlib.Path(src).read_text(encoding='utf-8')
def swap(a, b):
    global h
    assert h.count(a) == 1, (a[:90], h.count(a)); h = h.replace(a, b)
def blob(id_, f):
    global h
    b = base64.b64encode(pathlib.Path(f).read_bytes()).decode(); h, n = re.subn(r'(id="%s">)[^<]*(<)' % id_, lambda m: m.group(1) + b + m.group(2), h); assert n == 1
S = json.loads((D / 'rooms.json').read_text())
blob('heaSrc', '/tmp/r9/mine.html')
if N >= 2: blob('smlSrc', '/tmp/r9/shrine.html')
# Dungeon Mode: the list, in play order, each room on its own
L = [['Arena', 'dngSrc']] + [r['list'] for r in S['mine'] + S['shrine'] if r['piece'] <= N]
swap("opts = [['Arena', 'dngSrc'], ['Smell dungeon · entrance + room 1 (test, 6/10)', 'smlSrc'], ['Hearing dungeon · the mine: entrance + room 1 (test, 6.2/10)', 'heaSrc']];", 'opts = ' + json.dumps(L, ensure_ascii=False) + ';')
swap("      fr.contentWindow.focus(); } catch (e) {} });\n  }\n  function key(e) { if (!el) return;", "      fr.contentWindow.focus(); } catch (e) {} });\n    const st = opts[i][2]; if (st) { fr.style.opacity = 0; let n = 0; const iv = setInterval(() => { let ok = ++n > 150; try { if (fr.contentWindow.eval('typeof kStart === \"function\" && !!D3.room')) { fr.contentWindow.eval('kStart(\"' + st + '\")'); ok = true; } } catch (e) {} if (ok) { clearInterval(iv); fr.style.opacity = 1; fr.contentWindow.focus(); } }, 60); }\n  }\n  function key(e) { if (!el) return;")
swap("min-width:420px;padding:12px 18px", "min-width:460px;padding:9px 18px")
# the story: the mine starts at the room you got to
swap("w.eval('entOff(); d3Start(); d3Over", "w.eval('kStart(\"' + (r5().room9 || 'r1') + '\"); d3Over")
swap("function out40() { const r = r5();", "function out40() { const r = r5(); delete r.room9;")
if N >= 3: swap("{at: .4, fn: () => { cardText = 'The rest of the mine is still being built. This is where they come out.'; }}, {at: 5.4, fn: () => { cardText = ''; }}, {at: 6.4,", "{at: .4,"); swap("{at: 6.8, dur: 1.8, during: k => { blackout = 1 - k; }}, {at: 8.8, fn: () => { blackout = 0; X40.mine = null;", "{at: .8, dur: 1.8, during: k => { blackout = 1 - k; }}, {at: 2.8, fn: () => { blackout = 0; X40.mine = null;")
for f in sorted(D.glob('weld_*.py')): exec(f.read_text())   # later pieces' own swaps
m = ''.join(p.read_text(encoding='utf-8') for p in sorted(D.glob('kr9?.js'))); J = [r['jump'] + [r['room'], p] for p in ('mine', 'shrine') for r in S[p] if r.get('jump') and r['piece'] <= N]; m = m.replace('/*ROOMS9*/', json.dumps(J, ensure_ascii=False)[1:-1])
MARK = '\n// =====================================================================================================================\n// v0.19 · SOUND, FIRST PASS (s19.js)'
assert h.count(MARK) == 1 and 'kr9a.js' not in h; h = h.replace(MARK, '\n' + m + MARK)
tag = re.findall(r'demo v[\d.]+</div>', h); assert len(tag) == 1; h = h.replace(tag[0], f'demo v{ver}</div>'); pathlib.Path(out).write_text(h, encoding='utf-8'); print('ok', out, len(h))
