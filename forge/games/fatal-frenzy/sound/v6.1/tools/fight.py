from hits import *
G,B=0,1;LOG=json.load(open('/tmp/v5/a/log.json'))
def pan(f,w):a=LOG[min(f,639)]['F'];return float(np.clip((a[w]['x']-a[1-w]['x'])/900,-.25,.25))
def build():
  m=Mix(10.5);T=lambda f:f/60
  def hit(f,w,size,v,end,br=None,glow=None):
    "end = the frame the freeze ends and the body flies"
    p=pan(f,w);b={1:90,2:130,3:200,4:230}[size] if br is None else br
    m.breath(T(f),b,{1:-24,2:-20,3:-15}[size],p*.5,size>2);m.crumble(T(f),size,p,v);m.crackle(T(f),(end-f)/60,{1:.25,2:.4,3:.6}[size],{1:-19,2:-15,3:-11}[size],p,{1:45,2:60,3:75}[size]);m.glow(T(f),size,{1:-33,2:-26,3:-21}[size],p)
    if size>1:m.air(T(end)+.05,{2:-25,3:-21}[size],p,v,size>2)
    m.marks.append((T(f),['','light','solid','heavy'][size]))
  def land(f,w,db,v):m.body(T(f),db,pan(f,w),v);m.marks.append((T(f),'lands'))
  hit(14,G,2,1,22);hit(129,B,3,0,137);hit(174,G,2,0,182);hit(223,B,2,2,231)
  hit(262,B,1,0,266);hit(275,B,1,1,280);hit(301,B,1,2,306);hit(323,B,3,2,332,240);hit(412,B,3,1,421);hit(447,B,3,2,452,170)
  hit(476,G,1,2,479,60);hit(487,G,1,1,490,60);hit(500,G,1,2,505,80);hit(562,B,3,0,571,200)
  # the two slams go through the floor as well
  for f,d in((129,-15),(447,-12)):m.one(T(f)+.004,'675969',1,d,0,-6,rate=.85,ms=220,lp=1500,hp=80)
  for f,w,d,v in((32,G,-15,1),(158,B,-7,0),(192,G,-13,2),(247,B,-14,1),(346,B,-7,0),(434,B,-9,1),(466,B,-9,2),(513,G,-14,1),(585,B,-6,0)):land(f,w,d,v)
  # misses: only air
  for f,w,v in((77,B,0),(198,B,1),(369,B,2),(388,B,3),(547,B,0)):m.air(T(f),-24,pan(f,w),v)
  # the magnet: air and embers drawn backwards to him, then the coat is caught
  m.breath(T(242),130,-17,pan(242,G),True);m.one(T(242),'846612',7,-14,pan(242,B),rate=.9,ms=160,hp=130,lp=4500);m.crackle(T(242),.05,.25,-20,0,45);m.glow(T(242),2,-27,0);m.marks.append((T(242),'magnet'))
  m.one(T(218),'846612',4,-21,pan(218,B),rate=.95,ms=140,hp=130,lp=4000);m.one(T(556),'846612',8,-20,pan(556,B),rate=.95,ms=140,hp=130,lp=4000)
  for f,k,d in((95,1,-21),(105,2,-23),(212,3,-23),(219,5,-23),(402,0,-22),(407,1,-21),(421,2,-22),(427,4,-22)):m.one(T(f),'405112',k,d,pan(f,G),rate=.86,ms=110,hp=80,lp=3000)
  n=0
  for w in(0,1):
    for f in range(1,600):
      a,b=LOG[f-1],LOG[f];q=b['F'][w]
      if q['st']=='idle' and q['g'] and abs(q['vx'])>1.2 and not q['bl'] and (b['tick']>>3)&1 and not(a['tick']>>3)&1:
        m.one(T(f),*(('405112',[0,1,5,6,7][n%5]) if w==0 else('679412',[2,4,6,8,10][n%5])),-24-2*w,pan(f,w),rate=.86 if w==0 else 1.05,ms=100,hp=90,lp=3000);n+=1
  return m
if __name__=='__main__':
  m=build();g=None
  for gl in(1,0):g=finish(m,f'/tmp/v61/fight-{"glow" if gl else "raw"}.wav',g,glow=bool(gl),target=-20.5)
  json.dump(m.marks,open('/tmp/v61/fight.json','w'));json.dump(used,open('/tmp/v61/used-fight.json','w'),indent=0)
