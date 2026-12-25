# LAG FIX I: python3 weldI.py <in.html> <out.html>
# The painter that readies far-off outdoor ground (LAG FIX 2b) kept working behind the dungeons, up to 3 ms of every frame of a fight.
# While a dungeon is open it now stops once the ground round the player is done, and picks up again when the dungeon closes.
import sys
s = open(sys.argv[1], encoding='utf-8').read(); assert 'LAG FIX I:' not in s
a = "      const b = pick(); if (b && b[2] && !job)"; assert s.count(a) == 1
b = "      const b = pick(); if (!job && !(b && b[2]) && document.getElementById('dngFrame')) return;   // LAG FIX I: no far ground behind a dungeon\n      if (b && b[2] && !job)"
open(sys.argv[2], 'w', encoding='utf-8').write(s.replace(a, b))
