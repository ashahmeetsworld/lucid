# Haven v0.5: v0.4 + melody moved onto chord tones (strong and long notes). Was v0.4: v0.3 kept; piano bass hits an octave up and softer, less low shelf (his note: some piano hits too bassy).
import sys; sys.path.insert(0,'/tmp/snd'); from sampler import *
src=open('/tmp/snd/haven2.py').read()
src=src.replace("T.add(piano(root,1),t0,g=.55,pan=0,dur=bar*2,rel=1.)","T.add(piano(root+12,1),t0,g=.32,pan=0,dur=bar*2,rel=1.4)")
src=src.replace("t0+.04*k,g=.32","t0+.07*k,g=.18")
src=src.replace("piano(m,2 if ln<3 else 1),t0+bt*beat+rng.uniform(0,.02),g=.75","piano(m,1),t0+bt*beat+rng.uniform(0,.02),g=.7")
src=src.replace("L,R=reverb(T.L,T.R,mix=.28,sec=2.6,damp=3000)","L,R=reverb(T.L,T.R,mix=.36,sec=3.0,damp=2600)\nL,R=wash(L,R,amount=.2,cutoff=1500,sec=4.5)")
src=src.replace("L,R=master(L,R,felt=4200,warm_db=2.)","L,R=master2(L,R,felt=3800,warm_db=0.5,drive=1.3)")
import re as _re
src=_re.sub(r'mel=\{2:.*?14:\[\(0,66,2\),\(2,69,2\)\]\}',lambda m:'''mel={2:[(0,69,1),(1,71,1),(2,74,2)],3:[(1,73,3)],4:[(0,69,1.5),(2,66,2)],5:[(0,62,4)],
     6:[(0,67,1),(1,71,1),(2,74,2)],7:[(0,76,1),(1,73,3)],8:[(0,73,2),(2,69,2)],9:[(0,66,4)],
     11:[(1,69,1),(2,73,1),(3,76,1)],12:[(0,74,3)],13:[(0,74,1),(1,71,1),(2,69,2)],14:[(0,66,2),(2,69,2)]}''',src,flags=_re.S)
src=src.replace("haven-tune-v0.2","haven-tune-v0.5")
assert src.count('v0.5')>=1 and '(1,73,3)' in src; exec(src)
