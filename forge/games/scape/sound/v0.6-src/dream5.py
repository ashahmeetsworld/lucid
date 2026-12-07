# Dream v0.5: v0.4 (his 'spot on') with only the melody moved onto chord tones. Was v0.4: musically like the refs and the other two (plain warm chords, a singable tune, 78 bpm),
# the dreaminess is only in the sound: tape wobble, gentle phasing, slow filter sweep, long soft room.
import sys; sys.path.insert(0,'/tmp/snd'); from sampler import *
bpm=78; beat=60/bpm; bar=4*beat
# Gmaj7 | F#m7 | Em9 | Cmaj7(#11 colour)   diatonic, warm
prog=[(43,[55,59,62,66]),(42,[54,57,61,64]),(40,[55,59,62,66]),(36,[55,59,64,66])]
arp=[0,1,2,3,2,1,2,3]
mel={2:[(0,71,1),(1,74,1),(2,76,2)],3:[(0,71,3)],4:[(0,67,1),(1,71,1),(2,74,2)],5:[(0,69,4)],
     6:[(0,74,1.5),(1.5,71,.5),(2,71,2)],7:[(0,67,3)],8:[(0,66,1),(1,67,1),(2,71,2)],9:[(0,64,4)],
     10:[(0,71,1),(1,74,1),(2,76,2)],11:[(0,76,1),(1,71,1),(2,67,2)],12:[(0,67,1),(1,71,1),(2,74,2)],13:[(0,73,3)],
     14:[(0,67,2),(2,66,2)],15:[(0,67,4)]}
bars=16; T=Track(bars*bar+10)
for b in range(bars):
    t0=1+b*bar; root,n=prog[b%4]
    T.add(piano(root,1),t0,g=.5,dur=bar*1.05,rel=1.2)
    for k,m in enumerate(n[:3]): T.add(piano(m,1),t0+.05*k,g=.22,pan=.1,dur=bar*.95,rel=1.)
    for s,q in enumerate(arp):
        T.add(guitar(n[q]),t0+s*beat/2+rng.uniform(0,.012),g=.5+.12*(s%2==0),pan=-.25+.1*q,dur=beat*.9,rel=.5)
    for (bt,m,ln) in mel.get(b,[]): T.add(piano(m,1),t0+bt*beat+rng.uniform(0,.02),g=.7,pan=.15,dur=ln*beat*1.05,rel=1.)
t0=1+bars*bar; T.add(piano(43,1),t0,g=.5,dur=6); [T.add(piano(m,1),t0+.07*k,g=.3,dur=6) for k,m in enumerate([55,59,62,66])]
L,R=reverb(T.L,T.R,mix=.38,sec=3.4,damp=2600,predelay=.04)
L,R=wash(L,R,amount=.25,cutoff=1500,sec=5.)
L,R=[phaser(sweep(x,lo=1300,hi=4200,period=12.,phase=ph),rate=.12,mix=.35) for x,ph in ((L,0.),(R,.5))]
L,R=master2(L,R,felt=4000,warm_db=2,wob=3.2,wob_rate=.26,drive=1.35)
print(write(L,R,'/tmp/snd/out/dream-v0.5',target=-27))
