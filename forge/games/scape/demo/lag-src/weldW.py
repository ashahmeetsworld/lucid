# ep 9: the goat that leads up the great stair; ep 10: small lights on the arrows (made 25 Dec 2026, parked until the evening).
# python3 weldW.py <in.html> <out.html>. Puts ep9-goat-ep10-arrows.js in after the cliffs' last module of any built page.
import sys, os
s = open(sys.argv[1], encoding='utf-8').read(); assert 'GOAT + ARROWS W' not in s
js = open(os.path.join(os.path.dirname(os.path.abspath(__file__)), 'ep9-goat-ep10-arrows.js'), encoding='utf-8').read()
a = "if (W.gone > 40 || W.gone > 12 && W.still > 5) { W.told = W.still > 5 ? 1 : 0; Q23.shown = 0; questEl.classList.remove('q23hide'); } }; }\n"
assert s.count(a) == 1, s.count(a)
s = s.replace(a, a + js); open(sys.argv[2], 'w', encoding='utf-8').write(s)
