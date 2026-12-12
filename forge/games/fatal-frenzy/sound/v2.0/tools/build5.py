import json,numpy as np,soundfile as sf,subprocess,base64,librosa
SR=44100;C4='/home/user/st/c4/';rng=np.random.default_rng(7)
def ld(i):y,_=librosa.load(C4+i+'.wav',sr=SR,mono=True);return y
def ld1():y,_=librosa.load('/home/user/st/clips/L1.wav',sr=SR,mono=True);return y
def mix(parts,n=None):
    n=n or max(o+len(p) for p,o,g in parts);y=np.zeros(n)
    for p,o,g in parts: y[o:o+len(p)]+=g*p[:n-o]
    return y
def verb(x,sec=1.6,wet=0.35):
    out=[]
    for ch in range(2):
        t=np.arange(int(sec*SR))/SR;ir=rng.standard_normal(len(t))*np.exp(-t*4.2/sec)
        ir=librosa.effects.preemphasis(ir,coef=-0.9)  # darker tail
        ir/=np.sqrt((ir**2).sum());w=np.convolve(x,ir)[:len(x)+int(sec*SR)]
        d=np.pad(x,(0,len(w)-len(x)));out.append(d+wet*w)
    return np.stack(out,1)
def fin(y,stereo=True,sec=1.6,wet=0.35):
    Y=verb(y,sec,wet) if stereo else np.stack([y,y],1)
    f=int(0.1*SR);Y[-f:]*=np.linspace(1,0,f)[:,None];Y[:32]*=np.linspace(0,1,32)[:,None]
    Y*=10**(-18/20)/(np.sqrt(np.mean(Y**2))+1e-9);pk=np.abs(Y).max()
    if pk>0.89:Y*=0.89/pk
    return Y
L1=ld1();L6=ld('L6');H1=ld('H1');H2=ld('H2');S7=ld('S7');K2=ld('K2');K3=ld('K3');K8=ld('K8');C3=ld('C3');C5=ld('C5')
def tail(x,a,b):return x[int(a*SR):int(b*SR)]
o=lambda s:int(s*SR)
B={
 'light':{'L1':(L1,0,0,'Your pick · super low bass hit kick'),'L6':(L6,0,0,'Hard subby kick')},
 'heavy':{'H1':(fin(H1,True,0.9,0.18),1,0,'Bass stab'),'H2':(fin(H2,True,0.9,0.18),1,0,'Analog synth stab, dark'),'H3':(fin(mix([(L1,0,1.0),(H1,0,0.8)]),True,1.0,0.22),1,0,'Layer: your L1 kick + bass stab')},
 'special':{'S1':(fin(S7,True,1.4,0.3),1,0,'Minor chord stab, wet'),'S2':(fin(mix([(S7,0,1.0),(H1,0,0.6)]),True,1.4,0.3),1,0,'Layer: minor chord stab + bass stab'),'S3':(fin(mix([(S7,0,0.9),(L1,0,0.9)]),True,1.6,0.35),1,0,'Layer: minor chord stab + your L1 kick')},
 'launch':{'K1':(fin(K2,True,1.0,0.15),1,0,'Reverb impact'),'K2':(fin(K3,True,1.2,0.2),1,0,'Sub drop'),'K3':(fin(K8,True,1.2,0.2),1,0,'Deep boom'),'K4':(fin(mix([(K3,0,1.0),(K2,0,0.7)]),True,1.4,0.25),1,0,'Layer: sub drop + reverb impact')},
 'charge':{'C1':(fin(C3,True,1.0,0.2),1,0,'Dark bass riser'),'C2':(fin(C5,True,1.0,0.2),1,0,'Supersaw riser, low')},
}
# invert = reversed reverb impact swelling into a beat
rk2=K2[:o(1.4)][::-1].copy();rs7=fin(S7,False,0,0)[:,0][:o(1.3)][::-1].copy()
B['invert']={'I1':(fin(mix([(rk2,0,1.0),(L1,len(rk2),1.0)]),True,0.8,0.15),1,0,'Reversed impact swelling into your L1 kick'),
 'I2':(fin(mix([(rk2,0,1.0),(H2,len(rk2),0.9)]),True,0.8,0.15),1,0,'Reversed impact swelling into the synth stab'),
 'I3':(fin(mix([(rs7*0.8,0,1.0),(rk2[-len(rs7):]*0.5,0,1.0),(S7,len(rs7),0.8),(L1,len(rs7),0.9)]),True,1.0,0.2),1,0,'Reversed chord swelling into chord + kick')}
B['finisher']={'F1':(fin(mix([(K3,0,1.0),(H2,0,0.7),(S7,o(0.02),0.7),(K2,o(0.05),0.6)]),True,2.6,0.45),1,0,'Layer: sub drop + synth stab + chord + reverb impact, wide'),
 'F2':(fin(mix([(rk2,0,0.9),(K8,len(rk2),1.0),(S7,len(rk2),0.8),(L1,len(rk2),0.9)]),True,2.4,0.4),1,0,'Swell into boom + chord + kick, wide'),
 'F3':(fin(mix([(K8,0,1.0),(H1,0,0.8),(S7,0,0.9),(C5[-o(1.0):][::-1]*0.0,0,0)]),True,3.0,0.5),1,0,'Layer: deep boom + bass stab + chord, long wide tail')}
out={}
for m,v in B.items():
  out[m]=[]
  for id,(Y,_,_,t) in v.items():
    if Y.ndim==1:Y=np.stack([Y,Y],1)
    w=f'/home/user/st/c5/{id}.wav';sf.write(w,Y,SR);subprocess.run(['ffmpeg','-y','-loglevel','error','-i',w,'-b:a','128k',w[:-4]+'.mp3'],check=True)
    out[m].append({'id':id,'t':t,'len':round(len(Y)/SR,2),'a':'data:audio/mpeg;base64,'+base64.b64encode(open(w[:-4]+'.mp3','rb').read()).decode()})
old=json.load(open('/home/user/st/data.json'))
out['light'][1:1]=[{k:x[k] for k in('id','t','len','a')} for x in old['light'] if x['id'] in('L1a','L1b','L1c')]
json.dump(out,open('/home/user/st/data5.json','w'));print({m:len(v) for m,v in out.items()})
