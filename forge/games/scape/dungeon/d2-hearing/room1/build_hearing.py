# Scape · Dungeon 2 · Hearing (the mine) · entrance + room 1. Same engine as d3-smell/room1 (used from there, not copied) + d2.js + ent2.js.
# python3 paint_ent.py; python3 paint_room.py; python3 build_hearing.py [out.html]
import base64, glob, json, os, sys
D = os.path.dirname(os.path.abspath(__file__)); S = os.path.join(D, '../../d3-smell/room1')
rd = lambda p: open(p, encoding='utf-8').read(); url = lambda f: 'data:image/png;base64,' + base64.b64encode(open(f, 'rb').read()).decode()
A = {os.path.basename(f)[:-4]: url(f) for f in sorted(glob.glob(D + '/art/*.png')) if not f.endswith('base0.png')}
js = ''.join(rd(f'{S}/{f}.js') + '\n' for f in ['base', 'pre2', 'act2', 'crew', 'team', 'post2', 'd3']) + rd(D + '/d2.js') + rd(D + '/ent2.js')
data = 'const D3A = {}, D2A = ' + json.dumps(A) + ', D2ENT = ' + rd(D + '/art/ent.json') + ', D2ROOMJ = ' + rd(D + '/art/room.json') + ';\n'
h = rd(S + '/page_smell.html').replace('Dungeon 3 · Smell · Room 1', 'Dungeon 2 · Hearing · the mine')
h = h.replace('#040706', '#020205').replace('#12243a', '#11111f').replace('rgba(4,7,6,.82)', 'rgba(3,3,7,.86)')
open(sys.argv[1] if len(sys.argv) > 1 else D + '/OUT-hearing.html', 'w').write(h.replace('/*__GAME__*/', rd(S + '/base_assets.js') + data + js)); print('ok', sorted(A))
