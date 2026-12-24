#!/usr/bin/env python3
"""weld.py <v0.49 build> <out.html> <version>: pass 2, the ranch (eps 1-3) on top of v0.49."""
import sys, pathlib, re
src, out, ver = sys.argv[1:4]; D = pathlib.Path(__file__).parent; h = pathlib.Path(src).read_text(encoding='utf-8')
def swap(a, b):
    global h
    assert h.count(a) == 1, (a[:90], h.count(a)); h = h.replace(a, b)
# sound: the lamp has asked for its own cue since v0.36 and there wasn't one, so taking and hanging it was silent. Soft, in key with the ranch theme (E flat).
swap("    letterbox(t) { noiseHit(t, 'bandpass', 900, 3, .1, .07); tone(t, 300, 240, 'triangle', .06, .12); },", """    letterbox(t) { noiseHit(t, 'bandpass', 900, 3, .1, .07); tone(t, 300, 240, 'triangle', .06, .12); },
    lamp(t) { noiseHit(t, 'bandpass', 2400, 3, .035, .03); tone(t + .01, 1245, 1240, 'sine', .035, .45, 'sfx', .4); tone(t + .13, 932, 930, 'sine', .022, .5, 'sfx', .4); },
    lampdown(t) { noiseHit(t, 'lowpass', 420, .7, .09, .1); tone(t, 150, 90, 'sine', .10, .16); tone(t + .02, 880, 876, 'sine', .018, .7, 'sfx', .6); },
    snip(t) { noiseHit(t, 'bandpass', 3000, 2.5, .05, .03); noiseHit(t + .07, 'bandpass', 2300, 3, .07, .035); },
    wick(t) { noiseHit(t, 'lowpass', 1100, .5, .045, .3, 'sfx', .25, .7); },
    strike(t) { noiseHit(t, 'bandpass', 1900, .8, .08, .32, 'sfx', .5); tone(t + .08, 622, 616, 'sine', .035, 2.4, 'sfx', .8); tone(t + .1, 740, 748, 'sine', .022, 2.2, 'sfx', .8); },""")
MARK = '\n// =====================================================================================================================\n// v0.19 · SOUND, FIRST PASS (s19.js)'
m = (D / 'kp1.js').read_text(encoding='utf-8'); assert h.count(MARK) == 1 and 'kp1.js' not in h; h = h.replace(MARK, '\n' + m + MARK)
# in his hand, by day: a darker rim and brighter glass, so it reads against long grass
swap("const LAMP1_C = {day: {o: '#2a1a12', B: '#5fb0a8', b: '#3a807e', D: '#255a5c', G: '#d9b878', Y: '#f4e2ae'}", "const LAMP1_C = {day: {o: '#1c1016', B: '#74c8bc', b: '#3a807e', D: '#255a5c', G: '#ffcf70', Y: '#fff6cc'}")
swap("const LAMP1_HAND = [[-10, -11], [5, -11], [-9, -10], [3, -10], [-10, -11], [5, -11], [-10, -11], [5, -11]];", "const LAMP1_HAND = [[-10, -13], [5, -13], [-9, -13], [5, -13], [-10, -13], [5, -13], [-10, -13], [5, -13]];")
# he used to roll behind the signpost, out of sight: he rolls on the open grass in front of the shed, for a bit longer
swap("dogMove(D3_SHED[0] - 60, D3_SHED[1] + 10, 90, dt); dogC.face", "dogMove(D3_SHED[0] + 36, D3_SHED[1] + 20, 90, dt); dogC.face")
swap("if (D3C.rollT > 2.6) D3C.rollT = -1;", "if (D3C.rollT > 4.4) D3C.rollT = -1;")
tag = re.findall(r'demo v[\d.]+</div>', h); assert len(tag) == 1; h = h.replace(tag[0], f'demo v{ver}</div>'); pathlib.Path(out).write_text(h, encoding='utf-8'); print('ok', out, len(h))
