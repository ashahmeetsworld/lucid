# GOAL FIX V (25 Dec 2026): ep 15's first goal names the place from the start, not only once the boy is near the gate. One text change.
# python3 weldV.py <in.html> <out.html>
import sys
s = open(sys.argv[1], encoding='utf-8').read(); assert 'GOAL FIX V' not in s
a = "if (s === 0) return X6t.said15 || hero.x > 4300 ? 'He\\'s down by the noticeboard.' : 'He\\'s up already. He\\'s gone on ahead.';"
assert s.count(a) == 1
s = s.replace(a, "/* GOAL FIX V */ if (s === 0) return X6t.said15 || hero.x > 4300 ? 'He\\'s down by the noticeboard.' : 'He\\'s up already. Down by the noticeboard, at the gate.';")
open(sys.argv[2], 'w', encoding='utf-8').write(s)
