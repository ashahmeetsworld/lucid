# Ranch "home" v0.6: from v0.4 (his pick). Melody moved onto chord tones (E over Bbmaj7 -> D, F over Am7/A7 -> E, Bb over A7 -> C#),
# and the C chord now moves halfway through the bar (C6sus -> C7) so the harmony walks home. Was v0.4: v0.3 kept. Added: a soft lilting second voice (nylon guitar, waltz-like triplet sway) and
# bittersweet turns in the second half (A7 lifting to Dm9, C7sus leading home). Original writing.
import sys; sys.path.insert(0,'/tmp/snd'); from sampler import *
bpm=64; beat=60/bpm; bar=4*beat
A=[(41,[48,57],[60,64,67]),(45,[52,55],[60,64,67]),(46,[53,57],[60,62,65]),(48,[55,58],[60,62,65,69])]   # Fmaj7 Am7 Bbmaj7 C6sus (v0.3)
B=[(41,[48,57],[60,64,67]),(45,[52,55],[61,64,67]),(38,[45,53],[60,64,65]),(46,[53,57],[60,62,65])]   # Fmaj7 A7 Dm9 Bbmaj7 (bittersweet turn)
B2=[(41,[48,57],[60,64,67]),(45,[52,55],[61,64,67]),(38,[45,53],[60,64,65]),(48,[55,58],[58,62,65])]  # ... C7sus home
def chord(b): return A[b%4] if b<8 else (B[b%4] if b<12 else B2[b%4])
mel={1:[(1,69,1),(2,67,1),(3,64,1)],2:[(0,62,3)],3:[(1,65,1),(2,67,2)],4:[(0,72,2),(2,69,2)],5:[(0,67,4)],
     6:[(1,69,1),(2,65,2)],7:[(0,67,3)],9:[(1,69,1),(2,67,1),(3,64,1)],10:[(0,64,2),(2,62,2)],11:[(0,60,2),(2,65,2)],
     12:[(0,69,3),(3,72,1)],13:[(0,73,2),(2,69,2)],14:[(0,65,4)]}
# second voice: triplet sway (beats 1, 1.67, 2.33 then a held note), answering in the gaps, chromatic passing notes
tri=[0,2/3,4/3]
cm={4:[(1,[57,58,60]),(2.67,[62])], 5:[(1,[60,59,57]),(2.67,[55])],
    6:[(0.5,[53,55,57])], 7:[(1,[58,57,55]),(2.67,[57])],
    8:[(1,[57,60,64]),(2.67,[65])], 9:[(0.5,[64,61,64]),(2.67,[67])],
    10:[(1,[65,64,62]),(2.67,[60])], 11:[(0.5,[58,57,58]),(2.67,[62])],
    12:[(1,[60,64,65]),(2.67,[67])], 13:[(0.5,[67,64,61])], 14:[(1,[62,60,57]),(2.67,[60])], 15:[(0,[58,57,55]),(2.67,[57])]}
bars=16; T=Track(bars*bar+12)
for b in range(bars):
    t0=1+b*bar; bass,lh,rh=chord(b)
    T.add(piano(bass,1),t0,g=.8,dur=bar*1.1,rel=1.4)
    for k,m in enumerate(lh): T.add(piano(m,1),t0+beat*(.5+k*.5)+rng.uniform(0,.02),g=.42,dur=bar,rel=1.4)
    for k,m in enumerate(rh): T.add(piano(m,1),t0+.05*k+rng.uniform(0,.015),g=.3,pan=.1,dur=beat*2.6,rel=1.2)
    if b>=2:
        rh2=[58,64,67] if bass==48 and rh!=[58,62,65] else rh       # C6sus -> C7 on the 'and' of 3
        if rh2 is not rh: T.add(piano(52,1),t0+beat*2.5,g=.3,dur=beat*1.4,rel=1.2)
        for k,m in enumerate(rh2): T.add(piano(m,1),t0+beat*2.5+.05*k,g=.2,pan=.1,dur=beat*1.4,rel=1.2)
    for (bt,m,ln) in mel.get(b,[]): T.add(piano(m,1),t0+bt*beat+rng.uniform(0,.03),g=.72,pan=.15,dur=ln*beat*1.1,rel=1.2)
    for (bt,notes) in cm.get(b,[]):
        for k,m in enumerate(notes):
            last=(k==len(notes)-1)
            T.add(guitar(m),t0+(bt+(tri[k] if len(notes)>1 else 0))*beat+rng.uniform(0,.02),g=(.5 if k==0 else .42),pan=-.3,dur=beat*(1.6 if last else .75),rel=.7)
t0=1+bars*bar; T.add(piano(41,1),t0,g=.8,dur=7); [T.add(piano(m,1),t0+.08*k,g=.32,dur=7) for k,m in enumerate([48,57,64,67])]
T.add(guitar(60),t0+.6,g=.4,pan=-.3,dur=5,rel=1.5)
L,R=reverb(T.L,T.R,mix=.36,sec=3.2,damp=2200)
L,R=wash(L,R,amount=.4,cutoff=1300,sec=5.5)
L,R=master2(L,R,felt=2600,warm_db=4,wob=2.2,wob_rate=.28,drive=1.5)
print(write(L,R,'/tmp/snd/out/ranch-home-v0.6',target=-27))
