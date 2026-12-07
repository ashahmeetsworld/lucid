# Scape · Dungeon mode v0.3: build. Embeds the sheets + hall as data URLs (and the Act 1 punch/moves frame metadata), writes the page.
# Sheets: hero / punch / moves = the v0.18 night sheets; ranger + crew only for the (locked) pick cards; room = mkroom.py hall.
import base64, json, os, sys
D = os.path.dirname(os.path.abspath(__file__))
A = {}
for n in ('hero', 'punch', 'moves', 'ranger', 'room2', *[f'pil{i}' for i in range(10)], 'controller', 'striker', 'mender', 'breaker', 'trickster', 'breaker_body', 'door_face', 'door_faceF', 'door_side', 'door_sideF'):
    A[n] = 'data:image/png;base64,' + base64.b64encode(open(os.path.join(D, n + '.png'), 'rb').read()).decode()
META = {'punch': json.load(open(os.path.join(D, 'punch_meta.json'))), 'moves': json.load(open(os.path.join(D, 'moves_meta.json'))), 'door': json.load(open(os.path.join(D, 'breaker_door.json')))}
html = open(os.path.join(D, 'page.html')).read()
js = open(os.path.join(D, 'game.js')).read()
out = html.replace('/*__GAME__*/', 'const ASSETS = ' + json.dumps(A) + ';\nconst META = ' + json.dumps(META) + ';\n' + js)
open(sys.argv[1] if len(sys.argv) > 1 else os.path.join(D, 'OUT.html'), 'w').write(out)
print('ok', len(out))
