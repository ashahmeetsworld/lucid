#!/usr/bin/env python3
"""weld.py <live build> <out.html> <version>: pass 2, the end of the valley, on top of any build from v0.52 on."""
import sys, os, pathlib, re, json, base64
ROOMS = os.environ.get('ROOMS') != '0'   # the new indoor rooms (rooms53.js); ROOMS=0 leaves them out
src, out, ver = sys.argv[1:4]; D = pathlib.Path(__file__).parent; h = pathlib.Path(src).read_text(encoding='utf-8')
MARK = '\n// =====================================================================================================================\n// v0.19 · SOUND, FIRST PASS (s19.js)'
FX = """    saw53(t) { for (let i = 0; i < 11; i++) noiseHit(t + i * .024, 'bandpass', 1500 + i * 60, 2.2, .05 + .035 * Math.sin(i / 10 * 3.14), .03, 'sfx', .12); noiseHit(t, 'bandpass', 620, .9, .05, .28, 'sfx', .15); },
    saw53b(t) { for (let i = 0; i < 9; i++) noiseHit(t + i * .028, 'bandpass', 1950 - i * 55, 2.2, .035 + .025 * Math.sin(i / 8 * 3.14), .03, 'sfx', .12); noiseHit(t, 'bandpass', 480, .9, .035, .26, 'sfx', .15); },
    wish53(t) { const f = [1568, 1760, 2093, 2349][Math.random() * 4 | 0]; tone(t, f, f, 'sine', .035, 1.5, 'sfx', .9); tone(t + .03, f * 2.01, f * 2, 'sine', .012, .8, 'sfx', .9); tone(t + .55, f * .5, f * .49, 'sine', .014, 1.2, 'sfx', 1); },
    chirp53(t) { tone(t, 2300, 2900, 'sine', .022, .07, 'sfx', .5); tone(t + .1, 2700, 3300, 'sine', .026, .06, 'sfx', .5); tone(t + .19, 3100, 2500, 'sine', .02, .09, 'sfx', .5); },
    knock53(t) { for (const d of [0, .19, .42]) { noiseHit(t + d, 'bandpass', 620, 3, .16, .05); tone(t + d, 210, 150, 'triangle', .13, .08); } },
    knockb53(t) { for (const d of [0, .24]) { noiseHit(t + d, 'lowpass', 420, 1, .09, .06, 'sfx', .8); tone(t + d, 150, 110, 'triangle', .08, .1, 'sfx', .8); } tone(t + .6, 523, 523, 'sine', .02, 1.2, 'sfx', .8); },
    birds53(t) { for (let i = 0; i < 46; i++) { const d = rnd(0, .4) + i * .045; noiseHit(t + d, 'bandpass', rnd(700, 1500), .8, rnd(.02, .055) * (1 - i / 60), .05, 'sfx', .3); } for (let i = 0; i < 5; i++) tone(t + .1 + i * rnd(.1, .3), rnd(1900, 2500), rnd(1500, 1800), 'sine', .012, .12, 'sfx', .6); },
    slip53(t) { noiseHit(t, 'lowpass', 150, .8, .3, 3.2, 'sfx', .3, .5); noiseHit(t + .1, 'lowpass', 480, .5, .12, 2.4, 'sfx', .25, .6); tone(t + .5, 62, 34, 'sine', .32, .9); for (let i = 0; i < 16; i++) noiseHit(t + .3 + i * rnd(.08, .16), 'bandpass', rnd(260, 900), 1.1, rnd(.05, .13), rnd(.05, .12), 'sfx', .25); },
"""   # sound effects go in the sound block (strip.py knows to take them out again)
A = {'wall53': 'wall53', 'wall53_glow': 'wall53-glow', 'slip53': 'slip53', 'slip53_glow': 'slip53-glow', 'cart53': 'cart53', 'cart53_glow': 'cart53-glow', 'guards': 'guards', 'valley': 'valley', 'valley2': 'valley2', 'haven53': 'haven53'}
if ROOMS: A.update({'%s_%s' % (r, h): '%s-%s' % (r, h) for r in ('hall53', 'store53', 'inn53', 'library53', 'cafe53') + (('pub53', 'bakery53', 'records53', 'guard53') if os.environ.get('KW') == '1' else ()) for h in ('day', 'dusk', 'night')})   # the indoor rooms
art = ','.join('%s:"%s"' % (k, base64.b64encode((D / 'art' / (f + '.png')).read_bytes()).decode()) for k, f in A.items())
m = (D / 'kc1.js').read_text(encoding='utf-8') + ('\n' + (D / 'rooms53.js').read_text(encoding='utf-8') if ROOMS else ''); kit = '' if 'function folkKit(' in h else (D / 'folk-draw.js').read_text(encoding='utf-8')
m = m.replace('/*ART53*/{}', '{' + art + '}').replace('/*MAP53*/{}', json.dumps({k: json.load(open(D / 'art' / (k + '.json'))) for k in ('wall53', 'slip53', 'cart53')})).replace('/*FOLKKIT*/', kit)
assert h.count(MARK) == 1 and 'const C53 = ' not in h; h = h.replace(MARK, '\n' + m + MARK)
G = "    growl(t) { noiseHit("; assert h.count(G) == 1; h = h.replace(G, FX + G)
tag = re.findall(r'demo v[\d.]+</div>', h); assert len(tag) == 1; h = h.replace(tag[0], f'demo v{ver}</div>'); pathlib.Path(out).write_text(h, encoding='utf-8'); print('ok', out, len(h))
