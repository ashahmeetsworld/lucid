# Shared builder for Lucid dev log motion carousels v1 (C hook + A/C insides). Pages are driven frame by frame by setT(t).
import re,json,os
g=open(os.path.join(os.path.dirname(os.path.abspath(__file__)),'head_gen.py')).read()
HEAD=re.search(r"HEAD='''(.*?)'''",g,re.S).group(1)
def nframes(c): return len([f for f in os.listdir('clips/'+c) if f[-4:] in ('.png','.jpg')])
def panmeta(c,alpha=.045):
    m=json.load(open(f'clips/{c}/meta.json'));k=m['k'];out=[];bnd=[]
    for (hx,hy),(cx,cy),sc in zip(m['hero'],m['cam'],m['scene']):
        out.append([(hx-cx)*k,(hy-14-cx*0+0-cy)*k]);
        SW={'out':(480,300),'house':(320,180),'barn':(320,180),'circle':(560,384),'dungeon':(448,304),'haven':(640,600)}[sc]
        x0,y0=-cx*k,-cy*k;bnd.append([max(0,x0),max(0,y0),min(m['vw'],x0+SW[0]*k)-max(0,x0),min(m['vh'],y0+SW[1]*k)-max(0,y0)])
    # zero-lag smoothing, reset at scene cuts
    def smooth(seq,scn):
        r=[None]*len(seq);v=None
        for i,p in enumerate(seq):
            if v is None or scn[i]!=scn[i-1]: v=list(p)
            else: v=[v[0]+(p[0]-v[0])*alpha,v[1]+(p[1]-v[1])*alpha]
            r[i]=v[:]
        return r
    f=smooth(out,m['scene']);b=smooth(out[::-1],m['scene'][::-1])[::-1]
    pan=[[round((x1+x2)/2,1),round((y1+y2)/2,1)] for (x1,y1),(x2,y2) in zip(f,b)]
    return {'ext':m.get('ext','png'),'n':len(out),'pan':pan,'b':bnd,'clock':m['clock'],'scene':m['scene'],'W':m['vw'],'H':m['vh']}
RT='''<script>
window.META=%s;
window.setT=async t=>{
 for(const a of document.getAnimations()){a.pause();a.currentTime=t*1000;}
 const ps=[];
 document.querySelectorAll('[data-clip]').forEach(el=>{const d=el.dataset,M=META[d.clip],n=M.n;let f=Math.floor((t-(+d.start||0))*30+1e-4)+(+d.off||0);
  if(d.rep&&d.end){const o=+d.off||0,L=+d.end-o;f=o+(((f-o)%%L)+L)%%L;} f=Math.max(+d.off||0,Math.min((+d.end||n)-1,f));
  const s='clips/'+d.clip+'/f'+String(f).padStart(4,'0')+'.'+M.ext;if(el.getAttribute('src')!==s){el.src=s;ps.push(el.decode().catch(()=>{}));}
  const w=el.parentNode.clientWidth,h=el.parentNode.clientHeight,sc=+d.s;el.style.width=M.W*sc+'px';el.style.height=M.H*sc+'px';
  let [px,py]=d.fx?[+d.fx,+d.fy]:M.pan[f];const [bx,by,bw,bh]=M.b[f];
  let L=px*sc-w/2,T=py*sc-h/2+(+d.dy||0);L=Math.max(bx*sc,Math.min((bx+bw)*sc-w,L));T=Math.max(by*sc,Math.min((by+bh)*sc-h,T));
  el.style.transform=`translate(${-L}px,${-T}px)`;el.dataset.f=f;});
 if(window.onT)window.onT(t);await Promise.all(ps);};
</script>'''
EXTRA='''<style>
@keyframes fadeUp{from{opacity:0;transform:translateY(40px)}to{opacity:1;transform:none}}
@keyframes fadeIn{from{opacity:0}to{opacity:1}}
@keyframes win{0%,100%{opacity:1}}
@keyframes slam{0%{opacity:0;transform:scale(1.3);text-shadow:-40px 0 rgba(124,247,255,.9),40px 0 rgba(255,95,208,.9)}60%{opacity:1}100%{opacity:1;transform:none;text-shadow:-6px 0 rgba(124,247,255,.75),6px 0 rgba(255,95,208,.75)}}
@keyframes nudge{0%,100%{transform:translateX(0)}50%{transform:translateX(10px)}}
@keyframes wipe{from{clip-path:inset(0 100% 0 0)}to{clip-path:inset(0 0 0 0)}}
@keyframes ring{from{box-shadow:0 0 0 0 #7cf7ff,0 24px 60px rgba(0,0,0,.6)}to{box-shadow:0 0 0 4px #7cf7ff,0 24px 60px rgba(0,0,0,.6)}}
@keyframes onlab{from{color:rgba(243,241,248,.6)}to{color:#7cf7ff}}
.win{position:relative;overflow:hidden;border-radius:8px;background:#15131f;box-shadow:0 24px 60px rgba(0,0,0,.6)}
.win img{position:absolute;left:0;top:0;image-rendering:pixelated;will-change:transform}
.full{position:absolute;inset:0;overflow:hidden}
.full>img{position:absolute;left:0;top:0;image-rendering:pixelated}
.still{width:100%;height:100%;object-fit:cover;display:block;image-rendering:pixelated}
.vtag{font:700 30px 'JetBrains Mono';letter-spacing:.12em;text-transform:uppercase;padding:14px 20px}
</style>'''
def page(body,clips,extra=''):
    meta={c:panmeta(c) for c in clips}
    return HEAD.replace('</head>',EXTRA+RT%json.dumps(meta)+extra+'</head>')+body+'</body></html>'
def clip(c,s,start=0,off=0,end=None,fx=None,fy=None,dy=0,rep=False):
    a=f' data-fx="{fx}" data-fy="{fy}"' if fx is not None else ''
    return f'<img data-clip="{c}" data-s="{s}" data-start="{start}" data-off="{off}" data-end="{end or ""}" data-dy="{dy}"{a}{" data-rep=1" if rep else ""}>'
def win(w,h,inner,lab='',pick=False,delay=0,labon=None,cls=''):
    ring=f';animation:ring .4s {labon}s both' if (pick and labon is not None) else ''
    pk=' pick' if (pick and labon is None) else ''
    lb=''
    if lab:
        la=f'animation:onlab .3s {labon}s both' if (pick and labon is not None) else ''
        tick=f'<span style="opacity:0;animation:fadeIn .3s {labon}s both"> ✓</span>' if (pick and labon is not None) else (' ✓' if pick else '')
        lb=f'<div class="lab{" on" if pick and labon is None else ""}" style="{la}">{lab}{tick}</div>'
    an=f'opacity:0;animation:fadeUp .7s {delay}s both' if delay and delay>0 else ''
    return f'''<div style="width:{w}px;{an}" class="{cls}"><div class="win tile{pk}" style="width:{w}px;height:{h}px{ring}">{inner}</div>{lb}</div>'''
def still(img,pos='center',fit='cover'): return f'<img class="still" src="src/{img}" style="object-position:{pos};object-fit:{fit};position:static">'
BG='<div style="position:absolute;inset:0;background:radial-gradient(800px 700px at 60% 65%,rgba(155,123,255,.14),transparent 65%),#0a0912"></div>'
SHADE='<div style="position:absolute;inset:0;background:linear-gradient(0deg,rgba(5,4,12,.97) 0%,rgba(5,4,12,.88) 36%,rgba(5,4,12,0) 66%),linear-gradient(180deg,rgba(5,4,12,.55),transparent 20%)"></div>'
def head(kicker,title,body,d=0):
    return f'''<div class="beam" style="position:absolute;left:80px;top:96px;height:{170 if body else 110}px;opacity:0;animation:fadeIn .5s {d}s both"></div>
<div style="position:absolute;left:118px;top:90px;right:80px"><div class="mono" style="font-size:19px;color:#7cf7ff;opacity:0;animation:fadeIn .5s {d}s both">{kicker}</div>
<h2 style="margin-top:18px;opacity:0;animation:fadeUp .7s {d+.1}s both">{title}</h2>{f'<p class="b" style="margin-top:20px;font-size:28px;opacity:0;animation:fadeUp .7s {d+.3}s both">{body}</p>' if body else ''}</div>'''
def quote(q,d=1.5): return f'<div class="mono" style="position:absolute;left:80px;right:80px;bottom:110px;font-size:18px;color:rgba(243,241,248,.5);opacity:0;animation:fadeIn .8s {d}s both">“{q}”</div>'
def foot(log,i,N,extra=''): return f'<div class="foot"><span>Scape · {log}</span><span>{extra}{i:02d} / {N:02d}</span></div>'
def bleedtext(chips,title,body,q,d=0,size=150,slam=False):
    ch=''.join(f'<span class="chip{" c" if i==0 else ""}">{c}</span>' for i,c in enumerate(chips))
    ta=f'animation:slam .55s {d+.2}s both' if slam else f'animation:fadeUp .8s {d+.2}s both'
    return f'''<div style="position:absolute;inset:0;opacity:0;animation:fadeIn .8s {d}s both">{SHADE}</div><div style="position:absolute;left:80px;right:80px;bottom:150px">
<div style="opacity:0;animation:fadeUp .5s {d+(.8 if slam else 0)}s both">{ch}</div>
<h1 class="big" style="margin-top:30px;font-size:{size}px;opacity:0;{ta}">{title}</h1>
<p class="b" style="margin-top:28px;color:rgba(243,241,248,.9);text-shadow:0 2px 8px #000;opacity:0;animation:fadeUp .7s {d+(1.0 if slam else .5)}s both">{body}</p>
{f'<div class="mono" style="margin-top:30px;font-size:18px;color:rgba(243,241,248,.6);opacity:0;animation:fadeIn .8s {d+1.3}s both">“{q}”</div>' if q else ''}</div>'''
def rounds(items,t0=0,step=.9,pos='38% center'):
    """C-style: each round wipes in over the last, with a big version tag; returns html"""
    h=''
    for i,(im,l) in enumerate(items):
        st=t0+i*step
        an='' if i==0 else f'opacity:0;animation:wipe .55s cubic-bezier(.6,0,.2,1) {st}s both,fadeIn .01s {st}s both'
        h+=f'<img src="src/{im}" style="position:absolute;inset:0;width:1080px;height:1350px;object-fit:cover;object-position:{pos};image-rendering:pixelated;{an}">'
        tg='opacity:1;animation:none;' if False else f'opacity:0;animation:win {step+(.01 if i==0 else 0)}s {st}s'
        h+=f'<div class="vtag" style="position:absolute;left:80px;top:110px;color:#7cf7ff;background:rgba(5,4,12,.8);{tg}">{l}</div>'
    return h
