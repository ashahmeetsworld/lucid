import json
S={x['title']:x for x in json.load(open('/home/user/fs/scored3.json'))}
SEL={
 'light':[('super low bass hit kick drum wAv',0.9,0,'L1 (your pick)'),('burnout (808)_C3',0.9,0,None),('Analog Bass (Vel 8).wav',0.8,0,None),('Kick 5.wav',0.9,0,None),('808 Superbass Serum',0.9,0,None),('Hard_Subby_Kick.mp3',0.8,0,None)],
 'heavy':[('Reker Bass Stabs',1.6,0,None),('Noisy analog synth stab',1.8,0,None),('boom.mp3',1.8,0,None),('Sub_808_boomer_4.wav',1.4,0,None),('Synth sound',1.8,0,None)],
 'special':[('120_Eb_HouseStabJunoSynth_01',1.6,0,None),('ASBS - House Chord 001.wav',1.6,0,None),('Level Up.wav',1.6,0,None),('short MOD 3 3 3 3',1.4,0,None),('SynthTechnoSteroids-0',1.4,0,None),('Charge up 2',1.6,0,None),('Synth Stab C Minor',1.4,0,None),('Dropping Knowledge',1.6,0,None),('nervousraver 2stab.wav',1.2,0,None)],
 'launch':[('Huge SciFi Exploding Drone Low-Fre',2.6,0,None),('pertiverbhitbuiltfrompiece.wav',2.6,0,None),('Sub Drop',2.6,0,None),('Low Movie Boom.mp3',2.6,0,None),('Synth Bass Drop Impact',2.6,0,None),('SUB OCEANO G sharp.wav',2.6,0,None),('Low Bass Throb',2.6,0,None),('boom.wav',1.8,0,None)],
 'charge':[('Pulse of Parsec var1',2.6,0,None),('Detuned Sub Square MonoPoly.aif',2.6,0,None),('bass riser fx E',2.6,0,None),('prologue2.aif',2.6,0,None),('Riser Supersaw 6s',2.6,0,None)],
 'invert':[('Swell with light piano',1.8,0,None),('padc#.mp3',2.1,0,None),('Sci-Fi Charge Up.wav',1.3,0,None),('Rase and Fall.wav',1.8,0,None),('Blur Pad.mp3',1.8,1,None),('Dream Tape Delay Synth Patch (-B)',1.8,1,None),('Long tension riser',1.8,0,None)],
 'finisher':[('Blur Pad.mp3',3.0,0,None),('Dream Tape Delay Synth Patch (G)',3.0,0,None),('Liquid organ_Thomas_Mugen_Burgot',3.0,0,None),('FM Build.aif',3.0,0,None),('Dream Tape Delay Synth Patch (-B)',3.0,0,None)],
}
out={}
for m,v in SEL.items():
  out[m]=[]
  for t,cap,rev,note in v:
    k=[x for x in S if x.startswith(t[:34])];assert k,t;x=S[k[0]]
    out[m].append(dict(title=x['title'],file=x['file'],start=x['start'],dur=min(x['dur'],cap),rev=bool(rev),shift=x['shift'],pc=x['pc'],tonal=x['tonal'],note=note))
json.dump(out,open('/home/user/st/sel4.json','w'),indent=0)
for m,v in out.items(): print(m,[(a['title'][:18],a['pc'],a['shift']) for a in v])
