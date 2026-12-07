# Ranch "home" v0.3: same piece, warmer and hazier ("like a hug"). The sad borrowed chord (Bbm6) is now a warm C6sus -> C, which leads home.
import sys; sys.path.insert(0,'/tmp/snd'); from sampler import *
bpm=64; beat=60/bpm; bar=4*beat
prog=[(41,[48,57],[60,64,67]),   # Fmaj7
      (45,[52,55],[60,64,67]),   # Am7
      (46,[53,57],[60,62,65]),   # Bbmaj7
      (48,[55,58],[60,62,65,69])]  # C6sus -> warm, leads home (no minor)
mel={1:[(1,69,1),(2,67,1),(3,65,1)],2:[(0,64,3)],3:[(1,65,1),(2,67,2)],4:[(0,72,2),(2,69,2)],5:[(0,67,4)],
     6:[(1,69,1),(2,65,2)],7:[(0,67,3)],9:[(1,69,1),(2,67,1),(3,65,1)],10:[(0,64,2),(2,62,2)],11:[(0,60,2),(2,65,2)],
     12:[(0,69,3),(3,72,1)],13:[(0,70,2),(2,69,2)],14:[(0,65,4)]}
bars=16; T=Track(bars*bar+12)
for b in range(bars):
    t0=1+b*bar; bass,lh,rh=prog[b%4]
    T.add(piano(bass,1),t0,g=.8,dur=bar*1.1,rel=1.4)
    for k,m in enumerate(lh): T.add(piano(m,1),t0+beat*(.5+k*.5)+rng.uniform(0,.02),g=.42,dur=bar,rel=1.4)
    for k,m in enumerate(rh): T.add(piano(m,1),t0+.05*k+rng.uniform(0,.015),g=.3,pan=.1,dur=beat*2.6,rel=1.2)
    if b>=2:
        for k,m in enumerate(rh): T.add(piano(m,1),t0+beat*2.5+.05*k,g=.2,pan=.1,dur=beat*1.4,rel=1.2)
    for (bt,m,ln) in mel.get(b,[]): T.add(piano(m,1),t0+bt*beat+rng.uniform(0,.03),g=.72,pan=.15,dur=ln*beat*1.1,rel=1.2)
t0=1+bars*bar; T.add(piano(41,1),t0,g=.8,dur=7); [T.add(piano(m,1),t0+.08*k,g=.32,dur=7) for k,m in enumerate([48,57,64,67])]
L,R=reverb(T.L,T.R,mix=.36,sec=3.2,damp=2200)
L,R=wash(L,R,amount=.4,cutoff=1300,sec=5.5)
L,R=master2(L,R,felt=2600,warm_db=4,wob=2.2,wob_rate=.28,drive=1.5)
print(write(L,R,'/tmp/snd/out/ranch-home-v0.3',target=-27))
