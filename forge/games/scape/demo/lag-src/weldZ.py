# GATE GOAL FIX Z (25 Dec 2026). python3 weldZ.py <in.html> <out.html>
# Eps 15-16: stepping outside Kindlewick's gate changed the goal to "This is as far as the story is built", as if the game had ended. It now keeps the real goal.
import sys
s = open(sys.argv[1], encoding='utf-8').read(); assert 'GATE GOAL FIX Z' not in s
a = "if (!town6() && scene !== 'cottage') return ep14On() ? 'Lamps. Up there, through the gate.' : q0();"
assert s.count(a) == 1, s.count(a)
s = s.replace(a, "/* GATE GOAL FIX Z */ if (!town6() && scene !== 'cottage') return ep14On() ? 'Lamps. Up there, through the gate.' : ep15On() ? quest15() : ep16On() ? quest16() : q0();")
open(sys.argv[2], 'w', encoding='utf-8').write(s)
