"""Pack the art and the drawing code into one drop-in: ../arenas.js"""
import base64,io,json,os,glob,sys
from PIL import Image
D=os.path.dirname(os.path.abspath(__file__));O=D+'/../out/';ids=[a for a in('breaks','sinks','splits') if os.path.exists(f'{D}/{a}.js')]
art,meta={},{}
def b64(p):
    i=Image.open(p).convert('RGBA');b=io.BytesIO()
    if len(i.getcolors(1<<24))<=256:i.quantize(256,method=Image.Quantize.FASTOCTREE,dither=0).save(b,'PNG',optimize=True)
    else:i.save(b,'PNG',optimize=True)
    return base64.b64encode(b.getvalue()).decode()
for d in ['shared']+ids:
    for p in sorted(glob.glob(O+d+'/*.png')):art[('' if d=='shared' else d+'_')+os.path.basename(p)[:-4]]=b64(p)
    if d!='shared':
        meta[d]=json.load(open(O+d+'/meta.json'))
        for k,m in meta[d].items():
            if isinstance(m,dict) and os.path.exists(f'{O}{d}/{k}_whole.png'):m['w']=Image.open(f'{O}{d}/{k}_whole.png').width
r=lambda f:open(f'{D}/{f}.js').read()
core=r('core').replace("const PX=4,IM={};","const PX=4,IM={};\n  const META="+json.dumps(meta,separators=(',',':'))+";\n  const ART="+json.dumps(art,separators=(',',':'))+";")
js=core+r('shared')+''.join(r(a) for a in ids)+'  return{'+','.join(ids)+',preload(){for(const k in ART)im(k);}};\n})();\n'
open(D+'/../arenas.js','w').write(js);print(len(js)//1024,'KB',{k:len(v)//1024 for k,v in sorted(art.items(),key=lambda x:-len(x[1]))[:8]})
