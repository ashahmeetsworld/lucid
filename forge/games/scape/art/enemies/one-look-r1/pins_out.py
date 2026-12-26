"""saves every redrawn monster to pins/, and checks each one stands on a height level. python3 -B pins_out.py"""
import os
import pins_smell as S, pins_ego as E, pins_taste as T, pins_hearing as R
H = os.path.dirname(os.path.abspath(__file__))
LEVEL = dict(grin=21, mourner=62, drape=106, sitter=106, rain=106, king=129, archer=62, champion=67, judge=106, cat=129, rabbit=106, harp=62)      # standing height; a raised sword or a flame may go over
for m in (S, E, T, R):
    for n in LEVEL:
        if hasattr(m, n):
            r, a = getattr(m, n)(False), getattr(m, n)(True); r.save(f'{H}/pins/{n}-rest.png'); a.save(f'{H}/pins/{n}-attack.png')
            big = a if n in ('cat', 'rabbit') else r; over = 6 if n == 'champion' else 0          # his plume
            print(n, LEVEL[n], r.size, a.size, 'ok' if big.height - over == LEVEL[n] else 'OFF')
