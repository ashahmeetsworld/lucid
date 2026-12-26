"""python3 weld.py <newest live build.html> <out.html> <old version> <new version>   swaps the boy in the build for the one in boy.js + boys.json"""
import sys,os
src,out,v0,v1=sys.argv[1:5];here=os.path.dirname(os.path.abspath(__file__));s=open(src,encoding='utf8',newline='').read()
A='// ===== boy.js ';Z="const r = n0.apply(this, arguments); delete story.boy; boyApply(); return r; }; }\n"
for w in('demo v'+v0,A,Z):
    if s.count(w)!=1:raise SystemExit(f'WELD STOP: {s.count(w)} of 1 found: {w}')
s=s.replace('demo v'+v0,'demo v'+v1);i=s.index(A);j=s.index(Z)+len(Z);assert 40000<j-i<80000,j-i
s=s[:i]+open(here+'/boy.js',encoding='utf8').read().replace('/*BOY*/0',open(here+'/boys.json').read())+s[j:]
open(out,'w',encoding='utf8',newline='').write(s);print('welded',v1,len(s))
