# Dream v0.2 (stones, late night): real piano + nylon guitar, slow, wide, long room. D lydian-ish, 56 bpm. Still warm, never shrill.
import sys; sys.path.insert(0,'/tmp/snd'); from sampler import *
bpm=56; beat=60/bpm; bar=4*beat
prog=[(38,[57,62,64,68]),(36,[55,60,64,67]),(40,[55,59,62,66]),(38,[57,61,64,68])]  # D(#11) | C add9 | Em9 | D6/9#11
bars=12; T=Track(bars*bar+12)
for b in range(bars):
    t0=1+b*bar; root,notes=prog[b%4]
    T.add(piano(root,1),t0,g=.7,dur=bar*1.3,rel=1.5)
    T.add(piano(root+7,1),t0+beat*.5,g=.35,dur=bar,rel=1.5)
    for k,m in enumerate(notes): T.add(piano(m,1),t0+beat*(k*.75)+rng.uniform(0,.03),g=.32,pan=-.3+k*.2,dur=bar*1.2,rel=1.5)
    if b>=2:
        for s in range(0,8,3):  # sparse guitar harmonics-like plucks, high but soft
            T.add(guitar(notes[(s+b)%4],'Vel01Finger'),t0+s*beat/2+beat*.25,g=.4,pan=.35,dur=beat*2,rel=1)
L,R=reverb(T.L,T.R,mix=.45,sec=4.5,damp=2400,predelay=.05)
L,R=master(L,R,felt=3000,warm_db=2.5)
print(write(L,R,'/tmp/snd/out/dream-v0.2',target=-28))
