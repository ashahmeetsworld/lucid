# Dream v0.3: same family (real piano + nylon guitar), but strange and woozy. Slow arpeggio melody,
# chords that slide sideways (major chords a third apart), tape wobble, phasing, a slow low-pass sweep. 60 bpm.
import sys; sys.path.insert(0,'/tmp/snd'); from sampler import *
bpm=60; beat=60/bpm; bar=4*beat
# (bass, arpeggio notes)  Dmaj7 | Bbmaj7 | Gmaj7/B | Ebmaj7#11 ... woozy mediant slides, still soft and consonant
prog=[(38,[50,57,61,64,66]),(34,[46,53,57,60,62]),(35,[47,55,59,62,66]),(39,[51,58,62,65,69])]
arp=[0,2,3,4,3,2,1,2]   # rising-falling, eighth notes
bars=16; T=Track(bars*bar+12)
for b in range(bars):
    t0=1+b*bar; bass,n=prog[b%4]
    T.add(piano(bass,1),t0,g=.75,dur=bar*1.2,rel=1.6)
    T.add(piano(bass+12,1),t0+beat*.5,g=.3,dur=bar,rel=1.6)
    if b>=1:
        for s,q in enumerate(arp):
            T.add(guitar(n[q]+ (12 if (b%2 and s in (3,4)) else 0)),t0+s*beat/2+rng.uniform(0,.02),g=.5+.1*(s%2==0),pan=-.3+.15*q,dur=beat*1.6,rel=.8)
    if b>=4 and b%2==0:   # a few soft piano bells answering, same chord
        for k,s in enumerate([0,3,5]): T.add(piano(n[4-k]+12 if n[4-k]+12<=76 else n[4-k],1),t0+s*beat*.75+beat*2,g=.35,pan=.3,dur=beat*2,rel=1.2)
L,R=reverb(T.L,T.R,mix=.42,sec=4.0,damp=2400,predelay=.05)
L,R=wash(L,R,amount=.3,cutoff=1200,sec=6.)
L,R=[phaser(sweep(x,lo=800,hi=3400,period=16.,phase=ph),rate=.09,mix=.4) for x,ph in ((L,0.),(R,.6))]
L,R=master2(L,R,felt=3400,warm_db=3,wob=4.5,wob_rate=.21,drive=1.4)
print(write(L,R,'/tmp/snd/out/dream-v0.3',target=-28))
