"""pack the boy into one/boys.json: his day sheets, the light tables, his clothes colours"""
import ten
from fight import *
from ten import CFG,H,ksheet,SKT
import io,base64
def png(i):b=io.BytesIO();i.save(b,'PNG',optimize=True);return base64.b64encode(b.getvalue()).decode()
os.makedirs('one',exist_ok=True)
old=json.load(open('build/boys.json'));c=CFG[10];t=lambda k:['#'+x for x in c[k]]
P=dict(walk=png(walksheet(10,1)),punch=png(fsheet(10,1,'p')[0]),moves=png(fsheet(10,1,'m')[0]),kneel=png(ksheet(10,1)),pants=t('pants'),shoe=t('shoe'),skin=['#'+x for x in SKT],sock='#d8603a')
json.dump(dict(boy=P,light=old['light'],geo=old['geo']),open('one/boys.json','w'),separators=(',',':'));print(os.path.getsize('one/boys.json'),old['geo'],SKT)
