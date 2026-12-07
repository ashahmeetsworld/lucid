# Scape simple-chord pieces v0.7: plain triads only (his call: "simple makes it less jazzy and more pleasant and memorable").
# Tunes are built from chord notes only, using a short repeating motif so they stick.
import sys; sys.path.insert(0,'/tmp/snd'); from sampler import *
NOTE={'C':0,'C#':1,'Db':1,'D':2,'D#':3,'Eb':3,'E':4,'F':5,'F#':6,'Gb':6,'G':7,'G#':8,'Ab':8,'A':9,'A#':10,'Bb':10,'B':11}
def triad(name):
    minor=name.endswith('m'); r=NOTE[name[:-1] if minor else name]; return [r,(r+(3 if minor else 4))%12,(r+7)%12]
def tones(name,base): # chord tones at or above base, ascending, two octaves
    pc=triad(name); return sorted(n for n in range(base,base+24) if n%12 in pc)
def bassnote(name,lo=39,hi=51):
    r=triad(name)[0]; return [n for n in range(lo,hi) if n%12==r][0]
def voicing(name,lo=55):   # close triad from lo upward
    return tones(name,lo)[:3]
P1=[(0,2,1),(1,1,1),(2,0,2)]; P2=[(0,1,3),(3,2,1)]; P3=[(0,0,1),(1,1,1),(2,2,2)]; P4=[(0,1,4)]
PHRASE=[P1,P2,P1,P4,P3,P2,P1,P4]
def render(name, prog, bpm, style, out, mel_base=64, mel_base2=67, target=-27):
    beat=60/bpm; bar=4*beat; bars=len(prog); T=Track(bars*bar+12)
    for b,ch in enumerate(prog):
        t0=1+b*bar; bs=bassnote(ch); v=voicing(ch)
        if style=='ranch':
            T.add(piano(bs,1),t0,g=.7,dur=bar*1.1,rel=1.4); T.add(piano(bs+7 if bs+7<=55 else bs-5,1),t0+beat*.5,g=.35,dur=bar,rel=1.4)
            for k,m in enumerate(v): T.add(piano(m,1),t0+.05*k+rng.uniform(0,.015),g=.28,pan=.1,dur=beat*2.6,rel=1.2)
            for k,m in enumerate(v): T.add(piano(m,1),t0+beat*2.5+.05*k,g=.18,pan=.1,dur=beat*1.4,rel=1.2)
            if b>=8 and b<bars-1:
                tt=tones(ch,52)
                for k,i in enumerate([0,1,2]): T.add(guitar(tt[i]),t0+(2+k*2/3)*beat+rng.uniform(0,.02),g=.36,pan=-.3,dur=beat*(1.4 if k==2 else .7),rel=.7)
        else:  # dream: guitar arpeggio, soft piano chord
            T.add(piano(bs,1),t0,g=.5,dur=bar*1.05,rel=1.2)
            for k,m in enumerate(v): T.add(piano(m,1),t0+.05*k,g=.22,pan=.1,dur=bar*.95,rel=1.)
            tt=tones(ch,50)
            for s,q in enumerate([0,1,2,3,2,1,2,3]):
                T.add(guitar(tt[q]),t0+s*beat/2+rng.uniform(0,.012),g=.5+.12*(s%2==0),pan=-.25+.1*q,dur=beat*.9,rel=.5)
        if b>=1 and b<bars-1:
            base=mel_base if b<8 else mel_base2
            for (bt,i,ln) in PHRASE[(b-1)%8]:
                T.add(piano(tones(ch,base)[i],1),t0+bt*beat+rng.uniform(0,.025),g=.7,pan=.15,dur=ln*beat*1.1,rel=1.1)
    # final chord = first chord
    t0=1+bars*bar; ch=prog[0]; T.add(piano(bassnote(ch),1),t0,g=.6,dur=7); [T.add(piano(m,1),t0+.08*k,g=.3,dur=7) for k,m in enumerate(voicing(ch))]
    if style=='ranch':
        L,R=reverb(T.L,T.R,mix=.36,sec=3.2,damp=2200); L,R=wash(L,R,amount=.4,cutoff=1300,sec=5.5)
        L,R=master2(L,R,felt=2800,warm_db=3,wob=2.2,wob_rate=.28,drive=1.5)
    else:
        L,R=reverb(T.L,T.R,mix=.38,sec=3.4,damp=2600,predelay=.04); L,R=wash(L,R,amount=.25,cutoff=1500,sec=5.)
        L,R=[phaser(sweep(x,lo=1300,hi=4200,period=12.,phase=ph),rate=.12,mix=.35) for x,ph in ((L,0.),(R,.5))]
        L,R=master2(L,R,felt=4000,warm_db=2,wob=3.2,wob_rate=.26,drive=1.35)
    return write(L,R,out,target=target)
if __name__=='__main__':
    O='/tmp/snd/out/'
    # Ranch, A minor: Am F C G (i VI III VII) x2, then F G Am Am / F G C(E->Am) ... kept major-leaning so it's wistful, not sad
    print(render('ranch-am',['Am','F','C','G','Am','F','C','G','F','G','Am','Am','F','G','C','Am'],66,'ranch',O+'ranch-home-v0.7-a-minor'))
    # Ranch, Eb major: Eb Bb Cm Ab (I V vi IV) x2, then Ab Bb Eb Cm / Ab Bb Eb Eb
    print(render('ranch-eb',['Eb','Bb','Cm','Ab','Eb','Bb','Cm','Ab','Ab','Bb','Eb','Cm','Ab','Bb','Eb','Eb'],66,'ranch',O+'ranch-home-v0.7-eb-major',mel_base=63,mel_base2=67))
    # Dream, F# minor: F#m D A E (i VI III VII) x4
    print(render('dream-fsm',['F#m','D','A','E']*4,78,'dream',O+'dream-v0.7-f-sharp-minor',mel_base=66,mel_base2=69))
    # Dream, G# major: G# Fm C# D# (I vi IV V) x4  (= Ab Fm Db Eb)
    print(render('dream-gs',['G#','Fm','C#','D#']*4,78,'dream',O+'dream-v0.7-g-sharp-major',mel_base=65,mel_base2=68))
