# Ranch "home" v0.2: real upright piano, soft layers, felt lid. F major, 64 bpm. Slow, wistful (Bbm6 borrowed chord).
import sys; sys.path.insert(0,'/tmp/snd'); from sampler import *
bpm=64; beat=60/bpm; bar=4*beat
# (bass, left-hand 5th/10th, right-hand voicing)
prog=[(41,[48,57],[60,64,67]),   # Fmaj7 (add9 feel)
      (45,[52,55],[60,64,67]),   # Am7
      (46,[53,57],[60,62,65]),   # Bbmaj7/9
      (46,[53,56],[60,62,65])]   # Bbm6 (wistful)
mel={1:[(1,69,1),(2,67,1),(3,65,1)],2:[(0,64,3)],3:[(1,65,1),(2,67,2)],4:[(0,72,2),(2,69,2)],5:[(0,67,4)],
     6:[(1,69,1),(2,65,2)],7:[(0,67,3)],9:[(1,69,1),(2,67,1),(3,65,1)],10:[(0,64,2),(2,62,2)],11:[(0,60,2),(2,65,2)],
     12:[(0,69,3),(3,72,1)],13:[(0,70,2),(2,69,2)],14:[(0,65,4)]}
bars=16; T=Track(bars*bar+10)
for b in range(bars):
    t0=1+b*bar; bass,lh,rh=prog[b%4]
    T.add(piano(bass,1),t0,g=.85,dur=bar*1.05,rel=1.)
    for k,m in enumerate(lh): T.add(piano(m,1),t0+beat*(.5+k*.5)+rng.uniform(0,.02),g=.5,dur=bar,rel=1.)
    # right hand: rolled chord on 1, soft repeat on the 'and' of 3
    for k,m in enumerate(rh): T.add(piano(m,1),t0+.03*k+rng.uniform(0,.01),g=.38,pan=.1,dur=beat*2.4,rel=.8)
    if b>=2:
        for k,m in enumerate(rh): T.add(piano(m,1),t0+beat*2.5+.03*k,g=.26,pan=.1,dur=beat*1.4,rel=.8)
    for (bt,m,ln) in mel.get(b,[]): T.add(piano(m,2 if ln<3 else 1),t0+bt*beat+rng.uniform(0,.025),g=.7,pan=.15,dur=ln*beat*1.05,rel=.9)
t0=1+bars*bar; T.add(piano(41,1),t0,g=.8,dur=6); [T.add(piano(m,1),t0+.06*k,g=.35,dur=6) for k,m in enumerate([48,57,64,67])]
L,R=reverb(T.L,T.R,mix=.3,sec=2.8,damp=2600)
L,R=master(L,R,felt=3200,warm_db=3.)
print(write(L,R,'/tmp/snd/out/ranch-home-v0.2',target=-26))
