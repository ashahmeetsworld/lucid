"""BREAKS: a skyscraper still being built, near the top of the city. Sky, far crowns, mid towers with cranes."""
from kit import *
import sys
OUT='../out/breaks/'
def sky():
    W,H=640,460;l=L(W,H);rng=np.random.default_rng(5);yy,xx=grid(H,W);t=yy/H
    n=noise(H,W,26,120,rng,5);n2=noise(H,W,60,200,rng,4)
    # clouds: long banks lit from underneath
    bank=np.clip((n-.47)*4.2,0,1);under=np.clip(np.roll(bank,6,0)*0+bank-np.roll(bank,-5,0),0,1)
    f=.10+.62*t**1.25+.10*(n2-.5)
    l.ramp(f+bank*(.05+.10*t),['#040310','#07051a','#0a0726','#0e0a35','#130d46','#1a1360','#222086','#2f3cb4','#3d66de','#57b4fb'],d=.55)
    l.tint(under*1.0*(.2+.8*t),'#5a40d8',n=5,d=.6)
    l.tint(np.clip(under*2-.6,0,1)*np.clip(t*1.6-.4,0,1)*.8,'#ff6bd0',n=4,d=.6)
    for _ in range(120):
        x,y=int(rng.integers(W)),int(rng.integers(H*.5))
        if bank[y,x]<.2:l.px(x,y,'#8f9cff' if rng.random()<.7 else '#e6ecff')
    return l
def far():
    W,H=640,420;oy=230;l=L(W,H);rng=np.random.default_rng(11);yy,xx=grid(H,W)
    pal=('#0e0a3c','#151052','#2c2f96')
    x=-10
    while x<W+20:
        hw=rng.integers(7,20);top=oy-rng.integers(0,70)-(14 if hw<11 else 0);t=[(hw,top+int(rng.integers(26,46))),(hw*.66,top+12),(hw*.4,top)][:int(rng.integers(2,4))]
        tower(l,x,H,t,rng,pal,fog=.95,lit=.07,up='#4f86ff',crown=['spire','step','mast','spire'][rng.integers(4)],bay_w=3,rim=.25,glow_to=.7,fins=False);x+=hw*rng.uniform(1.4,2.3)
    # the one tower everything else looks up to
    tower(l,418,H,[(44,190),(35,142),(27,104),(19,74),(12,52)],rng,('#0b0834','#141052','#3a42bc'),fog=.55,lit=.14,up='#6fc4ff',crown='fan',bay_w=4,rim=.5,glow_to=.55)
    l.tint(np.clip((yy-oy+30)/190,0,1)**1.2*.9,'#4a9cff',l.a,n=9,d=.6)
    return l
def mid():
    W,H=720,470;oy=270;l=L(W,H);rng=np.random.default_rng(23);yy,xx=grid(H,W)
    pal=('#060418','#100c38','#2c30a0')
    T=lambda x,tiers,c,**k:tower(l,x,H,tiers,rng,pal,fog=.12,lit=k.pop('lit',.16),up='#57c8ff',crown=c,rim=.7,glow_to=k.pop('g',.55),dim=oy+85,**k)
    T(218,[(15,262),(9,240)],'mast');T(300,[(19,296),(13,274),(7,262)],'step');T(388,[(14,300),(8,286)],'spire');T(452,[(18,276),(12,252)],'mast')
    T(158,[(30,232),(24,196),(15,170),(8,152)],'step',lit=.2);T(520,[(24,250),(18,216),(10,190)],'fan')
    T(92,[(26,190),(18,150),(10,120)],'spire');T(590,[(34,206),(27,160),(19,128),(10,104)],'spire',lit=.2)
    T(18,[(44,120),(34,70),(20,34)],'step',lit=.2);T(690,[(46,150),(36,92),(24,48)],'step',lit=.2)
    for a,b,y in[(116,130,250),(234,284,316),(318,376,332),(543,558,268),(400,436,312),(60,68,214)]: # streets in the air
        l.rect(a,y,b-a,5,'#070519');l.rect(a,y,b-a,1,'#3a3fc0');l.rect(a,y+5,b-a,1,'#9be8ff')
        for k in range(a+2,b-2,4):l.rect(k,y+2,2,1,'#ffc266')
    l.tint(np.clip((yy-oy+5)/185,0,1)**1.4*.8,'#3f8dff',l.a,n=9,d=.6);l.tint(np.clip((yy-oy-70)/120,0,1)**1.3*.85,'#7fe6ff',l.a,n=9,d=.6)
    return l
def crane(flip=False,W=250,H=470,mast_x=70,jib=170,lamp='#ff3a4a'):
    """a tower crane: lattice mast, long jib, counterweight, lit cab"""
    l=L(W,H);d,e='#070517','#5a62d6';my=58
    def lattice(x0,y0,x1,y1,w,step):
        hor=y0==y1
        if hor:
            l.rect(x0,y0,x1-x0,1,d);l.rect(x0,y0+w,x1-x0,2,d);l.rect(x0,y0+w+1,x1-x0,1,e)
            for k,x in enumerate(range(x0,x1,step)):l.line([(x,y0+(w if k%2 else 0)),(x+step,y0+(0 if k%2 else w))],d)
        else:
            l.rect(x0,y0,2,y1-y0,d);l.rect(x0+w,y0,2,y1-y0,d);l.rect(x0+w+1,y0,1,y1-y0,e)
            for k,y in enumerate(range(y0,y1,step)):l.line([(x0+1,y),(x0+w,y+step)] if k%2 else [(x0+w,y),(x0+1,y+step)],d);l.rect(x0,y,w,1,d)
    lattice(mast_x,my+8,mast_x,H,10,10)
    lattice(mast_x+12,my,mast_x+jib,my,7,7);lattice(mast_x-46,my,mast_x,my,7,7)
    l.rect(mast_x-46,my+4,16,16,d);l.rect(mast_x-46,my+19,16,1,e)
    l.poly([(mast_x,my),(mast_x+12,my),(mast_x+7,18),(mast_x+5,18)],d);l.rect(mast_x+5,14,2,5,d);l.rect(mast_x+5,11,2,3,lamp)
    l.line([(mast_x+6,19),(mast_x+jib*.62,my)],d);l.line([(mast_x+6,19),(mast_x+jib*.96,my)],d);l.line([(mast_x+6,19),(mast_x-40,my)],d)
    l.rect(mast_x+13,my+9,12,12,d);l.rect(mast_x+16,my+11,8,6,'#ffc266');l.rect(mast_x+16,my+14,8,3,'#e0862e');l.rect(mast_x+13,my+21,12,1,e)
    l.rect(mast_x+jib-1,my-2,2,2,lamp);l.rect(mast_x-46,my-2,2,2,lamp)
    if flip:l.c=l.c[:,::-1].copy();l.a=l.a[:,::-1].copy()
    return l
if __name__=='__main__':
    import os;os.makedirs(OUT,exist_ok=True)
    s,f,m,c=sky(),far(),mid(),crane()
    for n,x in[('sky',s),('far',f),('mid',m),('crane',c)]:x.img().save(OUT+n+'.png')
    v=Image.new('RGBA',(500,281));v.paste(s.img(),(-70,-120));
    for im,x,y in[(f.img(),-70,140-230+22),(m.img(),-110,178-270),(c.img(),-40,-20)]:v.alpha_composite(im.crop((max(0,-x),max(0,-y),max(0,-x)+500,max(0,-y)+281)),(max(0,x),max(0,y)))
    v.convert('RGB').resize((1500,843),Image.NEAREST).save('/tmp/b.png')
