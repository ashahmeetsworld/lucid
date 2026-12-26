"""pack the five boys into build/boys.json: base sheets (hair in marker colours), hair ramps, light tables, clothes colours"""
from fight import *
import io,base64
MARK=['ff00f%d'%i for i in range(5)]
H.append(('mark',MARK));hi=len(H)-1
def png(i):b=io.BytesIO();i.quantize(256,dither=0).save(b,'PNG',optimize=True) if 0 else i.save(b,'PNG',optimize=True);return base64.b64encode(b.getvalue()).decode()
r=np.array(Image.open('img/hero-day.png'));m=r[...,3]>0;LT={}
for s in('gold','dusk','night','in'):
    a=np.array(Image.open(f'img/hero-{s}.png'));X=np.c_[r[m][:,:3],np.ones(m.sum())].astype(float);Y=a[m][:,:3].astype(float);w=np.ones(len(X),bool)
    for _ in range(8):
        A=np.linalg.lstsq(X[w],Y[w],rcond=None)[0];e=np.abs(X@A-Y).max(1);w=e<max(8,np.percentile(e,80))
    LT[s]=np.round(A,4).tolist()
P={}
for no in five:
    c=CFG[no];t=lambda k:['#'+c[k][i] for i in range(5)]
    P[no]=dict(walk=png(walksheet(no,hi)),punch=png(fsheet(no,hi,'p')[0]),moves=png(fsheet(no,hi,'m')[0]),kneel=png(ksheet(no,hi)),top=t('top'),pants=t('pants'),shoe=t('shoe'),hair=NOW[no])
G_=dict(walk=[WW,WH,WOX,WOY],punch=CW['p'],moves=CW['m'],kneel=KW)
json.dump(dict(boys=P,order=list(five),hair=[[n,list(h)] for n,h in H[:4]],light=LT,geo=G_),open('build/boys.json','w'),separators=(',',':'))
print(os.path.getsize('build/boys.json'),G_)
