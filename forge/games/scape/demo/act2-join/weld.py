"""weld.py <in.html> <out.html> [version] · joins the end of Act 1 to Act 2's city pier (run havens-act2's city.py, city_rooms.py, folk.py first)"""
import sys, subprocess, pathlib, tempfile
MARK = '\n// =====================================================================================================================\n// v0.19 · SOUND, FIRST PASS (s19.js)'
D = pathlib.Path(__file__).parent; s = open(sys.argv[1], encoding='utf-8').read(); assert 'cityA2Src' not in s, 'already joined'
t = pathlib.Path(tempfile.mkdtemp()) / 'city.html'; subprocess.run([sys.executable, str(D / 'pack.py'), str(t)], check=True); page = t.read_text(encoding='utf-8'); assert '@@/script' not in page and '<!--' not in page
def one(a, b):
    global s; assert s.count(a) == 1, (s.count(a), a[:80]); s = s.replace(a, b)
one("hero.x = 330; hero.y = 254; hero.dir = 3; snapCam(); questSync(); }}, {at: 29, dur: 1.6,", "hero.x = 330; hero.y = 254; hero.dir = 3; snapCam(); questSync(); if (typeof end2 === 'function') end2(); }}, {at: 29, dur: 1.6,")
one("{at: 1.7, fn: () => { Q.sail = 1; Q.s = 40; Q.v = 26; hero.dir = 2; }}", "{at: 1.7, fn: () => { Q.sail = 1; Q.s = 40; Q.v = 26; hero.dir = 2; if (typeof load2 === 'function') load2(); }}")
one("head('eh28', 'Episode ' + en + ' · ' + et)", "head('eh28', (en === 'old' ? 'Older build' : en === 'act2' ? 'Draft' : 'Episode ' + en) + ' · ' + et)")
i = s.rindex('</body>'); s = s[:i] + '<script type="text/plain" id="cityA2Src">' + page.replace('</script', '@@/script') + '</script>\n' + s[i:]
one(MARK, '\n' + (D / 'ka2.js').read_text(encoding='utf-8') + MARK)
open(sys.argv[2], 'w', encoding='utf-8').write(s); print('joined', round(len(s.encode()) / 1e6, 2), 'MB')
