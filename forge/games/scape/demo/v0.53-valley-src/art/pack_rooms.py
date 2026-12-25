#!/usr/bin/env python3
"""pack_rooms.py: paint the first haven's four rooms and Kindlewick's four again and write what the game needs (what cuts him off, where the flames are) into ../rooms53.js."""
import re, ast, subprocess
RS = ('store', 'inn', 'library', 'cafe', 'pub', 'bakery', 'records', 'guard'); P = [subprocess.Popen(['python3', r + '53.py'], stdout=subprocess.PIPE, text=True) for r in RS]
fire = {'bakery': [[54, 44, 50]], 'guard': [[60, 128, 34]], 'store': [[270, 116, 30]], 'inn': [[70, 50, 46]]}
sh = {'pub': '[[128, -40, 36, 120, .34]]', 'bakery': '[[134, -44, 44, 130, .34]]', 'records': '[[140, -46, 40, 120, .34]]', 'guard': '[[136, -46, 40, 120, .34]]', 'store': '[[142, -44, 38, 130, .34]]', 'inn': '[[149, -46, 28, 130, .34]]', 'library': '[[137, -48, 46, 140, .34]]', 'cafe': '[[26, -40, 38, 125, .34], [76, -40, 38, 125, .34]]'}
js = "\n// the first haven's shop, inn, library and cafe (art/pack_rooms.py writes these): the footprints are the old ones, so every door, seat and prompt is where it was\n"
for r, p in zip(RS, P):
    t = p.communicate()[0]; occ = ast.literal_eval(re.search(r'occl (.*)', t).group(1)); fl = ast.literal_eval(re.search(r'flames (.*)', t).group(1)); at = {}
    for x, y, R in fl: at[x, y] = [x, y, min(30, int(R * .55))]
    if r == 'pub': js += "// Kindlewick's pub, bakery, record shop and guard room: painted, but only in a build welded with KW=1. Their doors stay shut in Act 1 until Ashah says\nif (C53.img.pub53_day) {\n"
    js += "room53('%s', {view: [0, -60, 320, 180], occl: %s, flames: %s,\n  over(n) { dust53(%s, n, n > 1.4 ? '#bec8ff' : '#fff0c8'); }});\n" % (r, occ, list(at.values()) + fire.get(r, []), sh[r])
js += '}\n'
s = open('../rooms53.js').read(); i = s.find("\n// the first haven's shop, inn"); open('../rooms53.js', 'w').write((s[:i] if i >= 0 else s).rstrip('\n') + '\n' + js)
