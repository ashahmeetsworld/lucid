import json,numpy as np,librosa,sys
S=[x for x in json.load(open(sys.argv[1])) if not x['veto']];T=json.load(open('/home/user/fs/titles.json'))
def chk(x):
    y,sr=librosa.load(x['file'],sr=44100,mono=True,offset=x['start'],duration=x['dur'])
    if len(y)<2000: return None
    pk=np.abs(y).max()+1e-9;j=np.abs(np.diff(y[:int(0.006*sr)])).max()/pk
    on=len(librosa.onset.onset_detect(y=y,sr=sr,delta=0.25,backtrack=False))
    e=librosa.feature.rms(y=y,frame_length=2048,hop_length=512)[0];edb=20*np.log10(e/e.max()+1e-9)
    ip=int(e.argmax());t_pk=ip*512/sr
    # re-rise: after peak, level comes back up by >6 dB
    mn=np.minimum.accumulate(edb[ip:]) if ip<len(edb) else edb;rerise=float((edb[ip:]-mn).max()) if len(mn) else 0
    S2=np.abs(np.fft.rfft(y))**2;f=np.fft.rfftfreq(len(y),1/sr);lo=S2[(f>=20)&(f<300)].sum()+1e-12
    infra=float(S2[(f>=15)&(f<45)].sum()/lo);body=float(S2[(f>=80)&(f<300)].sum()/(S2.sum()+1e-12))
    flat=float(np.mean(edb[ip:]>-3)) if ip<len(edb) else 0  # share of post-peak time near peak = drone
    chroma=librosa.feature.chroma_cqt(y=y,sr=sr,hop_length=2048);notes=len(set(chroma.argmax(0)[e[::4][:chroma.shape[1]]>e.max()*0.2])) if chroma.shape[1] else 0
    return dict(click=round(j,2),onsets=on,t_pk=round(t_pk,2),rerise=round(rerise,1),infra=round(infra,2),body=round(body,3),drone=round(flat,2),notes=notes,dc=round(float(y.mean()),3))
out=[]
for x in S:
    r=chk(x)
    if r: x.update(r);out.append(x)
json.dump(out,open(sys.argv[2],"w"),default=float);print(len(out))
