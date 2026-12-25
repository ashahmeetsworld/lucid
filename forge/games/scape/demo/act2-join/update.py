"""update.py <in.html> <out.html> · swaps the city page and ka2.js inside a build that's already joined for the newest ones"""
import sys, re, subprocess, pathlib, tempfile
D = pathlib.Path(__file__).parent; s = open(sys.argv[1], encoding='utf-8').read(); t = pathlib.Path(tempfile.mkdtemp()) / 'city.html'; subprocess.run([sys.executable, str(D / 'pack.py'), str(t)], check=True)
a = '<script type="text/plain" id="cityA2Src">'; i = s.index(a) + len(a); j = s.index('</script>', i); s = s[:i] + t.read_text(encoding='utf-8').replace('</script', '@@/script') + s[j:]
M = '\n// =====================================================================================================================\n// v0.19 · SOUND, FIRST PASS (s19.js)'; i = s.index('// ===== ka2.js'); j = s.index(M, i); s = s[:i] + (D / 'ka2.js').read_text(encoding='utf-8') + s[j:]
open(sys.argv[2], 'w', encoding='utf-8').write(s); print('updated', round(len(s.encode()) / 1e6, 2), 'MB')
