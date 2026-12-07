# Haven v0.3: v0.2 kept, piano chords softer, more low end and more room.
import sys; sys.path.insert(0,'/tmp/snd'); from sampler import *
src=open('/tmp/snd/haven2.py').read()
src=src.replace("T.add(piano(root,1),t0,g=.55,pan=0,dur=bar*2,rel=1.)","T.add(piano(root,1),t0,g=.6,pan=0,dur=bar*2,rel=1.4)")
src=src.replace("t0+.04*k,g=.32","t0+.07*k,g=.18")
src=src.replace("piano(m,2 if ln<3 else 1),t0+bt*beat+rng.uniform(0,.02),g=.75","piano(m,1),t0+bt*beat+rng.uniform(0,.02),g=.7")
src=src.replace("L,R=reverb(T.L,T.R,mix=.28,sec=2.6,damp=3000)","L,R=reverb(T.L,T.R,mix=.36,sec=3.0,damp=2600)\nL,R=wash(L,R,amount=.2,cutoff=1500,sec=4.5)")
src=src.replace("L,R=master(L,R,felt=4200,warm_db=2.)","L,R=master2(L,R,felt=3800,warm_db=2.5,drive=1.35)")
src=src.replace("haven-tune-v0.2","haven-tune-v0.3")
assert src.count('v0.3')>=1; exec(src)
