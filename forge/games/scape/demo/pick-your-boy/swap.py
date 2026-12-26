"""python3 swap.py <newest live build> <out> <old version> <new version> <old boys.json>   new drawings for the five boys in a build that already has them"""
import sys,os
src,out,v0,v1,old=sys.argv[1:6];s=open(src,encoding='utf8',newline='').read();h=os.path.dirname(os.path.abspath(__file__))
for a,b in((open(old).read(),open(h+'/boys.json').read()),('demo v'+v0,'demo v'+v1)):
    if s.count(a)!=1:raise SystemExit('SWAP STOP: %d of 1 found'%s.count(a))
    s=s.replace(a,b)
open(out,'w',encoding='utf8',newline='').write(s);print('swapped',v1,len(s))
