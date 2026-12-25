import re,json,base64,io
from PIL import Image
t=open('/home/user/lucid/forge/games/fatal-frenzy/toy/v0.2/index.html').read()
line=[l for l in t.split('\n') if l.startswith('const SPRD=')][0]
out={}
for k in []:
    m=re.search(r'["\']?\b'+k+r'["\']?:\{["\']?src["\']?:["\'](data:image/png;base64,[^"\']+)["\'](.*?)\}\s*[,}]\s*(?:["\']?\w+["\']?:\{["\']?src|;|\}|$)',line)
    if not m: print('no',k);continue
    rest=m.group(2); num=lambda n:float(re.search(r'\b'+n+r'["\']?:([\d.]+)',rest).group(1))
    fr=re.search(r'fr["\']?:\{([^}]*)\}?',rest).group(1); fr={a:int(b) for a,b in re.findall(r'["\']?(\w+)["\']?:(\d+)',fr)}
    ft=re.search(r'foot["\']?:\[([^\]]*)\]',rest); ft=[float(x) for x in ft.group(1).split(',')] if ft else [num('foot')]
    out[k]=dict(src=m.group(1),fw=int(num('fw')),fh=int(num('fh')),ax=num('ax'),foot=ft,fr=fr)
    im=Image.open(io.BytesIO(base64.b64decode(m.group(1).split(',')[1])));print(k,im.size,out[k]['fw'],out[k]['ax'],ft[:3],fr)
POSE=[('idle0',0,1,1),('idle1',.02,1.01,.975),('run0',.12,1,.98),('run1',.08,1.02,.96),('jump',.04,.95,1.05),('wind',-.13,.97,.98),('slash',.2,1.06,.97),('blink',.3,1.1,.94),('hurt',-.24,.96,1),('block',-.04,1.05,.9)]
PAD=22;AX={'tear0':36,'tear':36,'mag':43,'ric':30}
for k in AX:
    im=Image.open(k+'.png').convert('RGBA');W,H=im.size;fy=im.getbbox()[3];px=AX[k];fw,fh=W+2*PAD,H+8;s=Image.new('RGBA',(fw*10,fh))
    for n,(nm,sh,sx,sy) in enumerate(POSE):
        for Y in range(fh):
            y=fy-(fy-(Y-4+.5))/sy
            for X in range(fw):
                x=px+(X-PAD+.5-px-sh*(fy-y))/sx;xi,yi=int(x//1),int(y//1)
                if 0<=xi<W and 0<=yi<H:
                    p=im.getpixel((xi,yi))
                    if p[3]:s.putpixel((n*fw+X,Y),p)
    b=io.BytesIO();s.save(b,'PNG');out[k]=dict(src='data:image/png;base64,'+base64.b64encode(b.getvalue()).decode(),fw=fw,fh=fh,ax=px+PAD,foot=[fy+4],fr={p[0]:i for i,p in enumerate(POSE)})
json.dump(out,open('spr.json','w'));import os;print(os.path.getsize('spr.json'))
