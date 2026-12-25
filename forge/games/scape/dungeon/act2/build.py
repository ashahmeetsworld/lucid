"""One self-contained page per Act 2 dungeon. python3 build.py taste|touch|thinking|yard [out.html]"""
import base64, glob, json, os, re, sys
D = os.path.dirname(os.path.abspath(__file__)); S = D + '/../d3-smell/room1'; which = sys.argv[1]; out = sys.argv[2] if len(sys.argv) > 2 else f'/tmp/{which}.html'
rd = lambda p: open(p, encoding='utf-8').read(); url = lambda f: 'data:image/png;base64,' + base64.b64encode(open(f, 'rb').read()).decode()
def ren(s, *names):
    for n in names: assert s.count(f'function {n}(') == 1, n; s = s.replace(f'function {n}(', f'function a2_{n}(')
    return s
parts = {f: rd(f'{S}/{f}.js') for f in ['base', 'pre2', 'act2', 'crew', 'team', 'post2']}
parts['act2'] = ren(parts['act2'], 'hurtHero'); parts['crew'] = ren(parts['crew'], 'drawCrew', 'drawArrow')
post = parts['post2']; i = post.index('addEventListener(\'resize\', fit); fit();'); j = post.index('window.__dg'); boot = 'addEventListener(\'resize\', fit); loadAll(() => { buildPick(); requestAnimationFrame(frame); });\n'; parts['post2'] = post[:i]
art = {os.path.basename(f)[:-4]: url(f) for f in sorted(glob.glob(f'{D}/art/{which}/*.png'))}; art['witch'] = url(D + '/../d3-smell/keys/art/witch.png')
files = ['core', 'kits'] + {'taste': ['taste_street', 'taste'], 'touch': ['touch_place', 'touch'], 'thinking': ['thinking']}.get(which, [which])
js = ''.join(parts[f] + '\n' for f in ['base', 'pre2', 'act2', 'crew', 'team', 'post2']) + 'const A2ART = ' + json.dumps(art) + ';\n' + ''.join(rd(f'{D}/src/{f}.js') + '\n' for f in files) + boot
base = rd(S + '/base_assets.js') + '\nASSETS.ranger = "' + url(D + '/../keys/ranger.png') + '"; delete ASSETS.room2;\n'
page = rd(S + '/page_smell.html').replace('Scape · Dungeon 3 · Smell · Room 1', f'Scape · Act 2 · {which} · draft'); assert '/*__GAME__*/' in page
K3 = 'Digit3: 2}[e.code]'; js = base + js; assert js.count(K3) == 1, js.count(K3); js = js.replace(K3, 'Digit3: 2, Digit4: 3, Digit5: 4}[e.code]')  # five in the party
i = page.index('<div id="key">'); j = page.index('</div>', i)
page = page[:i] + '<div id="key"><b>Arrows</b>move &nbsp; <b>Space</b>hit &nbsp; <b>Shift</b>dodge &nbsp; <b>Q</b>power &nbsp; <b>Tab</b>swap &nbsp; <b>R</b>restart &nbsp; <b>E</b>entrance' + page[j:]
open(out, 'w', encoding='utf-8').write(page.replace('/*__GAME__*/', js)); print('ok', out, os.path.getsize(out) // 1024, 'KB')
