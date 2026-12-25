import sys,re
# strip.py old_before old_after live out : takes what old_after added over old_before out of live (exact block), so it can be welded fresh
a,b,l=[open(f,encoding='utf-8').read() for f in sys.argv[1:4]]
FXB=re.compile(r'    saw53\(t\) \{.*?(?=    growl\(t\) \{)',re.S); b=FXB.sub('',b); l=FXB.sub('',l)   # the sounds weld.py adds inside the sound block
for o in ["FK_G = FK_CV.getContext('2d');"]:   # what a lag weld changed inside this block after it went live
    w=o.replace("('2d')","('2d', {willReadFrequently: true})")
    if w in l: b=b.replace(o,w)
for o,w in [('if (!SHY53.size) return fb(px, py); const h','if (!SHY53.size || !fb(px, py)) return fb(px, py); const h')]:
    if w in l and o in b: b=b.replace(o,w)
i=0; lo=0; hi=min(len(a),len(b))
# common prefix up to the inserted block (version tag differs: normalise)
n=lambda s:re.sub(r'demo v[\d.]+</div>','demo vX</div>',s,count=1)
a,b=n(a),n(b)
while lo<hi:
    m=(lo+hi+1)//2
    if a[:m]==b[:m]: lo=m
    else: hi=m-1
blk=b[lo:lo+len(b)-len(a)]
assert a[:lo]+blk+a[lo:]==b,'not one block'
k=0
while l.count(blk)!=1 and k<4000 and blk[-1]==a[lo-1-k]: blk=blk[-1]+blk[:-1]; k+=1   # the same block can start a few characters earlier
assert l.count(blk)==1,('found',l.count(blk)); open(sys.argv[4],'w',encoding='utf-8').write(l.replace(blk,'')); print('stripped',len(blk))
