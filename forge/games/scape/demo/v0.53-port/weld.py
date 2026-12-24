#!/usr/bin/env python3
"""weld.py <live build> <out.html> <version>: the port and the crossing, pass 2 (kp8.js + art/*.png). Goes on top of any build from v0.52 on."""
import sys, pathlib, re, base64
src, out, ver = sys.argv[1:4]; D = pathlib.Path(__file__).parent; h = pathlib.Path(src).read_text(encoding='utf-8')
MARK = '\n// =====================================================================================================================\n// v0.19 · SOUND, FIRST PASS (s19.js)'
art = ','.join('%s:"%s"' % (f.stem, base64.b64encode(f.read_bytes()).decode()) for f in sorted((D / 'art').glob('*.png')))
m = (D / 'kp8.js').read_text(encoding='utf-8'); assert m.count('/*ARTP8*/{}') == 1; m = m.replace('/*ARTP8*/{}', '{' + art + '}')
# a build from v0.60 on carries an earlier kp8.js: lift it out first
A0, Z0 = '\n// ===== kp8.js ·', 'window.__kp8 = {P8, ev: s => eval(s)};\n'
if A0 in h: i, j = h.index(A0), h.index(Z0) + len(Z0); h = h[:i] + h[j:]
def swap(a, b):
    global h
    if (b and h.count(b) == 1) or (not b and a not in h): return      # an earlier weld of ours already did this one
    assert h.count(a) == 1, (a[:90], h.count(a)); h = h.replace(a, b)
# the little one gets up from the table to take the gap (he used to start out on the water)
swap("at6('kid8', 5262, 3590, 1); }}", "at6('kid8', 5272, 3648, 1); }}")
swap("go6('kid8', [[5280, 3600], [5297, 3611]], 44,", "go6('kid8', [[5286, 3643], [5297, 3611]], 44,")
# the string of lights that came down across the supper table
swap('span(XPOST47[0][0] - 12, XPOST47[0][1] - 47, 5236, 3700 - 20, 6, 2); }', 'if (!(has8() && s20_() >= 4)) span(XPOST47[0][0] - 12, XPOST47[0][1] - 47, 5236, 3700 - 20, 6, 2); }')
# the crossing: three kinds of each rock; sails that let the lamps glow through without going to glass; the leaflet's shapes at their own size
swap("pic8('rock8' + q.n, x", "pic8('rock8' + q.n + (q.v || ''), x"); swap("  span(XPOST47[0][0] + 12, XPOST47[0][1] - 47, POLE47[1][0], POLE47[1][1] - H, 9, 1);", "  if (!(has8() && s20_() >= 4)) span(XPOST47[0][0] + 12, XPOST47[0][1] - 47, POLE47[1][0], POLE47[1][1] - H, 9, 1);"); swap("(on ? .8 : 1)" if "(on ? .8 : 1)" in h else "(on ? .38 : 1)", "(on ? 1 : 1)"); swap("const s = 1, put" if "const s = 1, put" in h else "const s = 1.1 - .35 * Q.sh, put", "const s = .66 + .36 * (Q.near || 0), put"); swap("{at: 5.6, fn: () => { Q.low = 1; say2([", "{at: 3.4, fn: () => { Q.go = () => { Q.low = 1; say2(["); swap("rest6('r8-leaf'); }}]); }); }}]); })}]); };", "rest6('r8-leaf'); }}]); }); }; near8(Q); }}]); })}]); };"); swap("g.globalAlpha = .82 * Q.sh;", "g.globalAlpha = .8 * Q.sh;")
swap("[-40, 214]], who: null}", "[-54, 212]], who: null}"); swap("X - 6 - Math.abs(i - 20) * 3 + (i % 3)", "X + 3 - Math.abs(i - 20) * 2 + (i % 3)")
# what answers him: the rocks' lamps go by lit8, his lamp goes up, the shore's lamps go up
swap("on = s === 1 && x < BOW8[0] + 150 && x > 262;", "on = lit8(q, x);"); swap("glow(x, y, 50, 'rgba(255,176,84,A)', .42 * q.k); glow(x, y, 12, 'rgba(255,236,170,A)', .6 * q.k);", "const bh = behind8(q); glow(x, y, 50 - 8 * bh, 'rgba(255,176,84,A)', (.42 - .16 * bh) * q.k); if (bh < 1) glow(x, y, 12, 'rgba(255,236,170,A)', .6 * q.k * (1 - bh));"); swap("{at: 1.6, dur: 2.6, during: k => { X38.pan = [5304, 4310 - 878 * e51(k)]; }}, {at: 4.5,", "{at: 1.6, dur: 4.4, during: k => { X38.pan = [5304, 4114 - 682 * e51(k)]; }}, {at: 1.2, fn: () => { if (V51.sea) V51.sea.fl = anim; }}, {at: 7,"); swap("'rgba(255,226,150,A)', .6 * Q.sh)", "'rgba(255,226,150,A)', .14 * Q.sh)"); swap("g.fillRect(px - 1, py - 1, 15, 12); g.fillStyle = Q.sh > .2 ? '#fff0c4' : '#e4e8dc'; g.fillRect(px, py, 13, 10);", "leafPaper8(px, py, Q); if (0) g.fillRect(px, py, 13, 10);"); swap("g.fillRect(px + 1, py + 1, 11, 1); g.fillRect(px + 2, py + 5, 2, 4); g.fillStyle = '#0c0c14'; g.fillRect(px + 7, py + 4, 4, 5);", "")
swap("ly = at ? hero.y - 15 + L * 7 : hero.y - 7, R = 62", "ly = (at ? hero.y - 15 + L * 7 : hero.y - 7) - (V51.back ? 17 : 9) * (P8.lift || 0), R = 62 + 16 * (P8.lift || 0)")
swap("keys.down || keys.a; if (Q.t < 12) return;", "keys.down; if (Q.t < 12) return;"); swap("(5 + i * 2.2 - Q.t) * 1.4", "(5 + i * 2.2 - Q.t + (Q.lag || 0)) * 1.4"); swap("if (lampK51(i) > .02) lampSp7(f.x + 8, f.y - 11);", "if (lampK51(i) > .02) lampSp7(f.x + 8, f.y - 11 - (i ? 6 : 8) * up8(i));")
swap("y = 60 + D + dy - 11; if (k <= .02", "y = 60 + D + dy - 11 - (i ? 6 : 8) * up8(i); if (k <= .02"); swap("  const FX = {\n", "  const FX = {\n    note8(t) { const f = [392, 440, 523.25, 587.33, 659.25, 783.99, 880, 1046.5][Math.min(7, (window.NOTE8 || 0))]; tone(t, f, f, 'sine', .07, 1.5, 'sfx', .6); tone(t, f * 2, f * 2, 'sine', .018, .9, 'sfx', .6); tone(t + .01, f / 2, f / 2, 'triangle', .03, .8, 'sfx', .5); },\n")
assert h.count(MARK) == 1 and 'kp8.js' not in h; h = h.replace(MARK, '\n' + m + MARK)
tag = re.findall(r'demo v[\d.]+</div>', h); assert len(tag) == 1; h = h.replace(tag[0], f'demo v{ver}</div>'); pathlib.Path(out).write_text(h, encoding='utf-8'); print('ok', out, len(h))
