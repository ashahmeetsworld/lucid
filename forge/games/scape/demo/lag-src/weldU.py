# ASK FIX U (25 Dec 2026): when the game waits for one Enter press (ask51: noticeboard, wick, supper), the sign vanished once the player stepped 30 px away
# while everything else stayed held, so it looked frozen (ep 15 noticeboard). Now the sign holds within 72 px, and coming back always brings it up again.
# python3 weldU.py <in.html> <out.html>. No per-frame cost: it changes the two position answers of one existing prompt.
import sys
s = open(sys.argv[1], encoding='utf-8').read(); assert 'ASK FIX U' not in s
a = "x: () => !V51.q || V51.q.x == null ? hero.x : V51.q.x, y: () => !V51.q || V51.q.y == null ? hero.y : V51.q.y, r: 30,"
assert s.count(a) == 1
s = s.replace(a, "/* ASK FIX U */ x: () => !V51.q || V51.q.x == null || Math.hypot(V51.q.x - hero.x, V51.q.y - hero.y) < 72 ? hero.x : V51.q.x, y: () => !V51.q || V51.q.y == null || V51.q.x != null && Math.hypot(V51.q.x - hero.x, V51.q.y - hero.y) < 72 ? hero.y : V51.q.y, r: 30,")
open(sys.argv[2], 'w', encoding='utf-8').write(s)
