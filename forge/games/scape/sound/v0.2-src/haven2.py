# Haven tune v0.2: same writing as v0.1 (his closest), now played by a real nylon guitar (fingerstyle) + real upright piano (soft layers).
import sys; sys.path.insert(0,'/tmp/snd'); from sampler import *
bpm=72; beat=60/bpm; bar=4*beat
prog=[(38,[54,57,61,64]),(35,[54,57,59,62]),(43,[54,57,59,62]),(45,[52,55,57,61])]  # Dmaj9 Bm11 Gmaj7 A6sus
bass_g={38:50,35:47,43:43,45:45}   # guitar bass notes (D3 B2 G2 A2)
bars=16; T=Track(bars*bar+9)
pattern=[0,2,1,3,2,1,3,2]
mel={2:[(0,69,1),(1,71,1),(2,73,2)],3:[(1,71,3)],4:[(0,69,1.5),(2,66,2)],5:[(0,64,4)],
     6:[(0,69,1),(1,73,1),(2,76,2)],7:[(0,74,1),(1,73,3)],8:[(0,71,2),(2,69,2)],9:[(0,66,4)],
     11:[(1,69,1),(2,71,1),(3,73,1)],12:[(0,74,3)],13:[(0,73,1),(1,71,1),(2,69,2)],14:[(0,66,2),(2,69,2)]}
for b in range(bars):
    t0=1.5+b*bar; root,notes=prog[b%4]
    # guitar: bass on beat 1 and 3, fingerpicked eighths
    T.add(guitar(bass_g[root]),t0+rng.uniform(0,.01),g=.9,pan=-.15,dur=bar*.95,rel=.6)
    if b>=1:
        for s,q in enumerate(pattern):
            v=.55+.15*(s%2==0)+rng.uniform(-.05,.05)
            T.add(guitar(notes[q]),t0+s*beat/2+rng.uniform(0,.015),g=v,pan=-.25+q*.08,dur=beat*1.4,rel=.5)
    # piano: soft low chord swell every 2 bars, left hand
    if b%2==0:
        T.add(piano(root,1),t0,g=.55,pan=0,dur=bar*2,rel=1.)
        for k,m in enumerate([notes[0]-12,notes[1]-12,notes[3]-12]): T.add(piano(m,1),t0+.04*k,g=.32,pan=.05,dur=bar*2,rel=1.)
    for (bt,m,ln) in mel.get(b,[]):
        T.add(piano(m,2 if ln<3 else 1),t0+bt*beat+rng.uniform(0,.02),g=.75,pan=.12,dur=ln*beat*1.1,rel=.8)
# final chord
t0=1.5+bars*bar; T.add(piano(38,1),t0,g=.6,dur=5); [T.add(piano(m,1),t0+.05*k,g=.35,dur=5) for k,m in enumerate([54,57,61,64])]
L,R=reverb(T.L,T.R,mix=.28,sec=2.6,damp=3000)
L,R=master(L,R,felt=4200,warm_db=2.)
print(write(L,R,'/tmp/snd/out/haven-tune-v0.2',target=-26))
