# Ranch "home" v0.5: rebuilt from the chords up. F major, 66 bpm.
# Progression (8 bars, twice): Bbmaj7 | C6/9 | Am7 | Dm9 | Gm9 | C9sus4 | Fmaj9 | F7 (leads back home to Bb)
# = the warm "wonder" turn IV-V-iii-vi, then ii-V-I with a homely I7. Voicings move by small steps.
import sys; sys.path.insert(0,'/tmp/snd'); from sampler import *
bpm=66; beat=60/bpm; bar=4*beat
P=[(46,[53,57],[62,65,69]),   # Bbmaj7   F A | D F A
   (48,[55,57],[62,64,69]),   # C6/9     G A | D E A
   (45,[52,55],[60,64,67]),   # Am7      E G | C E G
   (38,[53,57],[60,64,65]),   # Dm9      F A | C E F
   (43,[50,53],[57,62,65]),   # Gm9      D F | A D F
   (48,[55,58],[58,62,65]),   # C9sus4   G Bb| Bb D F
   (41,[48,52],[57,64,67]),   # Fmaj9    C E | A E G
   (41,[48,51],[55,57,63])]   # F7(9)    C Eb| G A Eb
mel={0:[(1,69,1),(2,72,2)],1:[(0,74,2),(2,72,1),(3,69,1)],2:[(0,72,3),(3,67,1)],3:[(0,69,2),(2,65,2)],
     4:[(0,67,1),(1,69,1),(2,70,2)],5:[(0,69,2),(2,67,2)],6:[(0,64,1),(1,65,1),(2,67,2)],7:[(0,69,4)],
     8:[(0,74,1),(1,72,1),(2,69,1),(3,72,1)],9:[(0,76,2),(2,74,2)],10:[(0,72,2),(2,76,1),(3,74,1)],11:[(0,72,3),(3,69,1)],
     12:[(0,70,1),(1,69,1),(2,67,1),(3,65,1)],13:[(0,67,2),(2,70,2)],14:[(0,69,4)],15:[(1,67,1),(2,65,2)]}
tri=[0,2/3,4/3]
bars=16; T=Track(bars*bar+12)
for b in range(bars):
    t0=1+b*bar; bass,lh,rh=P[b%8]
    T.add(piano(bass,1),t0,g=.7,dur=bar*1.1,rel=1.4)
    for k,m in enumerate(lh): T.add(piano(m,1),t0+beat*(.5+k*.5)+rng.uniform(0,.02),g=.4,dur=bar,rel=1.4)
    for k,m in enumerate(rh): T.add(piano(m,1),t0+.05*k+rng.uniform(0,.015),g=.28,pan=.1,dur=beat*2.6,rel=1.2)
    for k,m in enumerate(rh): T.add(piano(m,1),t0+beat*2.5+.05*k,g=.18,pan=.1,dur=beat*1.4,rel=1.2)
    for (bt,m,ln) in mel.get(b,[]): T.add(piano(m,1),t0+bt*beat+rng.uniform(0,.03),g=.7,pan=.15,dur=ln*beat*1.1,rel=1.2)
    # soft lilting second voice (kept from v0.4's idea): a triplet sway of chord tones on beat 3, second pass only
    if b>=8 and b<15:
        notes=[rh[0],lh[1],rh[1]] if b%2 else [lh[1],rh[0],rh[1]]
        for k,m in enumerate(notes):
            if 52<=m<=76: T.add(guitar(m),t0+(2+tri[k])*beat+rng.uniform(0,.02),g=.38,pan=-.3,dur=beat*(1.4 if k==2 else .7),rel=.7)
t0=1+bars*bar; T.add(piano(41,1),t0,g=.7,dur=7); [T.add(piano(m,1),t0+.08*k,g=.3,dur=7) for k,m in enumerate([48,52,57,64,67])]
T.add(guitar(69),t0+.7,g=.35,pan=-.3,dur=5,rel=1.5)
L,R=reverb(T.L,T.R,mix=.36,sec=3.2,damp=2200)
L,R=wash(L,R,amount=.4,cutoff=1300,sec=5.5)
L,R=master2(L,R,felt=2800,warm_db=3,wob=2.2,wob_rate=.28,drive=1.5)
print(write(L,R,'/tmp/snd/out/ranch-home-v0.5',target=-27))
