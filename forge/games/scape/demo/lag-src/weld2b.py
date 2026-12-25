# weld lag fix 2b onto a build holding lag fix 1 + 2 (replaces both): python3 weld2b.py <in.html> <out.html>
import sys, re, os
H=os.path.dirname(os.path.abspath(__file__)); R=lambda f: open(os.path.join(H,f)).read()
s=open(sys.argv[1],encoding='utf-8').read()
if 'LAG FIX 2b' in s:  # already welded: swap in the newest block only
  i=s.index('// ---- LAG FIX 2b'); e=s.index("window.__lagfix = '2b'; requestAnimationFrame(tick); })();\n",i); e=s.index('\n',e)+1
  s=s[:i]+R('lagfix2b.js')+s[e:]; open(sys.argv[2],'w',encoding='utf-8').write(s); sys.exit(0)
for f in ['lagfix.js','lagfix2.js']: assert s.count(R(f))==1, f; s=s.replace(R(f),'')
def end(i):
  d=0;j=s.index('{',i)
  while True:
    c=s[j]
    if c=='{':d+=1
    elif c=='}':
      d-=1
      if d==0:return j+1
    j+=1
Y="if (performance.now() > WL_DL && (yield 0, false)); else "
def gen(f):
  f=f.replace('function (','function* (',1)
  n=len(re.findall(r"for \(let j = [^;]+; j < [^;]+; j\+\+\) ",f)); assert n==2,n
  return re.sub(r"(for \(let j = [^;]+; j < [^;]+; j\+\+\) )",lambda m:m.group(1)+Y,f)
# the live day painter (outlands v1)
h="// ---- outlands v1: the ground painter (v16's"; i=s.index("wlChunkDay = function (ci, cj) {",s.index(h)); assert s.count(h)==1
e=end(i); f=s[i:e]; G=gen(f[len("wlChunkDay = "):])
pre="wlChunkDay = function (ci, cj) { { const _pk = ci + ',' + cj, _pv = WL_PRE.get(_pk); if (_pv) return _pv; }"
s=s[:i]+pre+f[len("wlChunkDay = function (ci, cj) {"):]+";\nwindow.WL_PRE = new Map(); window.WL_DL = 0; window.WL_GEN_DAY = "+G+s[e:]
# the live night light
i=s.index("n18Night = function (day, ci, cj) {"); assert s.count("n18Night = function (day, ci, cj) {")==1
e=end(i); f=s[i:e]; G=gen(f[len("n18Night = "):])
s=s[:e]+";\nwindow.WL_GEN_NIGHT = "+G+s[e:]
a="window.__slot = {SLOT, slotKey, slotCur, slotUse, slotFilled, slotLabel, ev: s => eval(s)};\n"; assert s.count(a)==1
s=s.replace(a,a+R('lagfix2b.js'))
open(sys.argv[2],'w',encoding='utf-8').write(s)
