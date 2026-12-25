from engine import *
import sys
O='/tmp/v61/hits';os.makedirs(O,exist_ok=True)
# name, frames folder, first, last, contact frame, launch frame
C=dict(light=('/tmp/v5/a',283,318,301,306),heavy=('/tmp/v5/a',308,362,323,332),finisher=('/tmp/v6/fin',80,168,90,114))
def score(m,name,t):
  d,a,z,h,l=C[name];T=lambda f:t+(f-a)/60;fz=(l-h)/60
  if name=='light':m.breath(T(h),110,-20,.05);m.crack(T(h),1,.05,1);m.crackle(T(h),fz,.32,-19,.05,45);m.glow(T(h),1,-31)
  if name=='heavy':
    m.breath(T(h),240,-15,0,True);m.crumble(T(h),3,-.03,2,1.5);m.crackle(T(h),fz+.03,.6,-11.5,-.05,75);m.air(T(l)+.05,-20,-.1,1,1);m.glow(T(h),3,-20);m.body(T(346),-6,-.2,0)
  if name=='finisher':
    m.breath(T(h),165,-11,0,True);m.crack(T(h),4,0,1);m.crackle(T(h),fz,1.15,-11,0,85);m.crack(T(h)+.055,2,0,2,-7);m.air(T(l)+.08,-15,.2,2,1);m.glow(T(h),4,-12)
  m.marks.append((T(h),name))
HOLD=60;SEEDS=(23,6,4)
if __name__=='__main__':
  G=None
  for name in('finisher','heavy','light'):
    d,a,z,h,l=C[name];n=z-a+1+HOLD;m=Mix(3*n/60)
    for r in range(3):
      if name=='heavy':m.r=np.random.default_rng(SEEDS[r])
      score(m,name,r*n/60)
    for gl in(0,1):
      g2=finish(m,f'{O}/{name}-{"glow" if gl else "raw"}.wav',G and G*(1.5 if name=='light' else 1),glow=bool(gl),target=-19);G=G or g2
    json.dump(m.marks,open(f'{O}/{name}.json','w'))
  json.dump(used,open(O+'/used.json','w'),indent=0);open('/root/v61/gain','w').write(str(G))
