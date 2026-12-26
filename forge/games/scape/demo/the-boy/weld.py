"""python3 weld.py <newest live build.html> <out.html> <old version> <new version>   takes the five boys and the pick screen out, puts the one boy in"""
import sys,os
src,out,v0,v1=sys.argv[1:5];here=os.path.dirname(os.path.abspath(__file__));s=open(src,encoding='utf8',newline='').read()
def rep(t,a,b,n=1):
    c=t.count(a)
    if c!=n:raise SystemExit(f'WELD STOP: {c} of {n} found: {a[:90]}')
    return t.replace(a,b)
s=rep(s,'demo v'+v0,'demo v'+v1)
A='// ===== kboy.js ';Z='window.__boy = {PICK60, BOY60, ev: s => eval(s)};\n'
assert s.count(A)==1==s.count(Z);i=s.index(A);j=s.index(Z)+len(Z)
s=s[:i]+open(here+'/boy.js',encoding='utf8').read().replace('/*BOY*/0',open(here+'/boys.json').read())+s[j:]
s=rep(s,"if (mode === 'new') { slotClose(); return pickOpen60(() => { slotUse(i); confirmNew = true; go49('new'); }); }","if (mode === 'new') { slotClose(); slotUse(i); confirmNew = true; return go49('new'); }")
s=rep(s,"if (m === 'new') { if (!slotFilled().length) return pickOpen60(() => { slotUse(1); confirmNew = true; go49('new'); }); return slotOpen('new'); }","if (m === 'new') { if (!slotFilled().length) { slotUse(1); confirmNew = true; return go49('new'); } return slotOpen('new'); }")
s=rep(s,"  if (PICK60.on) return pickKey60(e);\n","")
s=rep(s,"Promise.all(jobs).then(() => { snapCam();","jobs.push(BOYS60.load);\nPromise.all(jobs).then(() => { boyApply(); snapCam();")
for w in('PICK60','pickOpen60','pickKey60','boyLast60'):assert w not in s,w
open(out,'w',encoding='utf8',newline='').write(s);print('welded',v1,len(s))
