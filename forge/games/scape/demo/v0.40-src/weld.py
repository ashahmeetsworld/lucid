#!/usr/bin/env python3
"""weld.py <v0.39 build> <out.html> <version>: add round 5 (kr5a..kr5e.js + art) on top of the live build.
Art first: cd art && python3 kit40.py && python3 deco40.py. The cliff country's sheet, kit and lists are swapped for the longer ones
(the old part of the sheet is pixel for pixel the same); the mine's own page inside the build is not touched."""
import sys, pathlib, re, base64
src, out, ver = sys.argv[1:4]; D = pathlib.Path(__file__).parent; O = D / '../v0.39-src/art'; E = D / '../../dungeon/d2-hearing/room1/art'
h = pathlib.Path(src).read_text(encoding='utf-8'); m = ''.join((D / f).read_text(encoding='utf-8') for f in sorted(p.name for p in D.glob('kr5?.js')))
b64 = lambda p: base64.b64encode(p.read_bytes()).decode()
def swap(a, b):
    global h
    assert h.count(a) == 1, (a[:90], h.count(a)); h = h.replace(a, b)
swap(b64(O / 'land39.png'), b64(D / 'art/sheet40.png')); swap(b64(O / 'kit39.png'), b64(D / 'art/kit40.png'))
swap((O / 'kit39.json').read_text(), (D / 'art/kit40.json').read_text()); swap((O / 'deco39.json').read_text(), (D / 'art/deco40.json').read_text())
for k in ['base', 'frame', 'cart', 'stakeL', 'stakeR', 'near']:
    a = '__ENT_' + k.upper() + '__'; assert m.count(a) == 1, a; m = m.replace(a, b64(E / f'ent-{k}.png'))
# where the cliffs end: the two new places count as cliffs while he's in them
swap("const in39 = (x, y) => x < 1610 && y < 1950;", "const in39 = (x, y) => y < 1950 && (x < 1610 || (x > 1690 && x < 3400 && !!at40()));")
swap("if (!K39.ready || !on39() || ci * 256 >= CL39.W || cj * 256 >= CL39.H) return w0(ci, cj, m);", "if (!K39.ready || !on39() || ci * 256 >= 1664 || cj * 256 >= CL39.H) return w0(ci, cj, m);")
swap("v = X < L.w && Y < L.h ? L.d[Y * L.w + X] : 0; if (!v) { holes", "v = X < 1700 && Y < L.h ? L.d[Y * L.w + X] : 0; if (!v) { holes")
swap("return L.filter(o => o.x > 1610 || o.y > 1962); };", "return L.filter(o => o.y > 1962 || !(o.x <= 1610 || in39(o.x, o.y))); };")
swap("if (!(x < 1610 && y < 1950) || !on39()) return b0(x, y) || gate39(x, y);", "if (!in39(x, y) || !on39()) return b0(x, y) || gate39(x, y);")
swap("(q.x < 1610 && q.y < 1950 && !q.keep39)", "(in39(q.x, q.y) && !q.keep39)")
swap("hero.y > 1965 || hero.x > 1660) return mx(h);", "hero.y > 1965 || (hero.x > 1660 && !in39(hero.x, hero.y))) return mx(h);")
swap("on39() && hero.y < 2300 && hero.x < 1960;", "on39() && hero.y < 2300 && (hero.x < 1960 || in39(hero.x, hero.y));")
# people on the cliffs who can walk behind him; a fall in the new places wakes up in the new places; the mushrooms can go out
swap("const mv = X38.walk.has(f), x = Math.round(f.x), y = Math.round(f.y) - (mv ? Math", "const mv = X38.walk.has(f) || !!f.mv40, x = Math.round(f.x), y = Math.round(f.y) - (mv ? Math")
swap("const SAFE39 = () => { const s", "const SAFE39 = () => { if (has5() && typeof safe40 === 'function') return safe40(); const s")
swap("say('You come to a little way back. The fireflies are still here.', 3);", "say(has5() ? 'You come to a little way back. The Ranger\\'s hand is on your collar.' : 'You come to a little way back. The fireflies are still here.', 3);")
swap("if (near39(CL39.mush[0], CL39.mush[1], 60)) LT39.push(", "if (!X40.sky && near39(CL39.mush[0], CL39.mush[1], 60)) LT39.push(")
swap("if (near39(CL39.mush[0], CL39.mush[1], 60)) glow(", "if (!X40.sky && near39(CL39.mush[0], CL39.mush[1], 60)) glow(")
# the small fire goes out when the dark comes, so nothing but eyes shows in it
swap("const fireSt39 = i => i >= 3 ? 'lit' :", "const fireSt39 = i => i === 4 && dark12() ? 'laid' : i >= 3 ? 'lit' :")
MARK = '\n// =====================================================================================================================\n// v0.19 · SOUND, FIRST PASS (s19.js)'
assert h.count(MARK) == 1 and 'kr5a.js' not in h; h = h.replace(MARK, '\n' + m + MARK)
tag = re.findall(r'demo v[\d.]+</div>', h); assert len(tag) == 1, tag; h = h.replace(tag[0], f'demo v{ver}</div>')
pathlib.Path(out).write_text(h, encoding='utf-8'); print('ok', out, len(h))
