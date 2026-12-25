import random
W,H=1500,900
o=[]
def t(x,y,s,sz=22,c='#eef2ff',w=400,a='start'): o.append(f'<text x="{x}" y="{y}" font-size="{sz}" fill="{c}" font-weight="{w}" text-anchor="{a}">{s}</text>')
def crack(x,y0,y1,seed,w=5):
    r=random.Random(seed);y=y0;px=x;d=f'M{x} {y0}'
    while y>y1:
        y-=r.randint(16,26);px+=r.choice([-13,-8,8,13]);px=min(max(px,x-16),x+16);d+=f'L{px} {max(y,y1)}'
    o.append(f'<path d="{d}" stroke="#57e6ff" stroke-width="{w*3}" opacity=".25" fill="none"/><path d="{d}" stroke="#c9f8ff" stroke-width="{w}" fill="none"/>')
def slab(x,y,w,gap=0):
    if gap:
        g=110;m=x+w*.52
        o.append(f'<path d="M{x} {y}H{m-g/2}l-14 12 8 14H{x}z" fill="#46548c"/><path d="M{m+g/2} {y}H{x+w}v26H{m+g/2-12}l10-12z" fill="#46548c"/>')
        for dx,dy,a in((-24,60,20),(20,95,-30),(0,135,50)): o.append(f'<rect x="{m+dx-14}" y="{y+dy}" width="28" height="16" fill="#46548c" transform="rotate({a} {m+dx} {y+dy})"/>')
    else: o.append(f'<rect x="{x}" y="{y}" width="{w}" height="26" fill="#46548c"/>')
def fcr(x,y,w,n,seed):
    r=random.Random(seed)
    for k in range(n):
        cx=x+w*(k+1)/(n+1);d=f'M{cx} {y}l{r.choice([-8,8])} 9 {r.choice([-10,10])} 7 {r.choice([-6,6])} 10'
        o.append(f'<path d="{d}" stroke="#57e6ff" stroke-width="13" opacity=".3" fill="none"/><path d="{d}" stroke="#c9f8ff" stroke-width="4" fill="none"/>')
def fig(x,y,c,n=0,s=1):
    o.append(f'<g transform="translate({x} {y}) scale({s})"><circle cx="0" cy="-66" r="13" fill="{c}"/><path d="M-17 0L-11 -50h22l6 50z" fill="{c}"/>')
    for k in range(n):
        yy=-44+k*15; o.append(f'<path d="M-9 {yy}l8 6 -4 5 11 5" stroke="#e8fdff" stroke-width="3.5" fill="none"/>')
    o.append('</g>')
P=[('1. The fight starts','The light is far below. Nothing has cracked'),('2. Hits crack people and floors','Cracked is powerful, and close to breaking'),('3. A floor breaks open','The cracks climb. The city builds above')]
for i,(h,s) in enumerate(P):
    X=40+i*490; t(X,48,h,28,w=700); t(X,80,s,19,'#a9b4d6')
    o.append(f'<rect x="{X}" y="100" width="440" height="710" fill="#121836"/>')
    o.append(f'<rect x="{X}" y="730" width="440" height="80" fill="url(#g)"/>')
    o.append(f'<rect x="{X+34}" y="{150 if i==2 else 290}" width="24" height="{580 if i==2 else 440}" fill="#26305e"/><rect x="{X+382}" y="{150 if i==2 else 290}" width="24" height="{580 if i==2 else 440}" fill="#26305e"/>')
    if i: crack(X+46,730,[0,600,440][i],i); crack(X+394,730,[0,640,470][i],i+9)
    slab(X+20,600,400,i==2); slab(X+20,440,400); slab(X+20,290,400)
    if i==0: fig(X+130,600,'#ff6fb5');fig(X+300,600,'#ffd36a');fig(X+220,440,'#7dffb0')
    if i==1: fcr(X+20,600,400,4,3); fig(X+130,600,'#ff6fb5',3);fig(X+300,600,'#ffd36a',1);fig(X+220,440,'#7dffb0')
    if i==2:
        fcr(X+20,440,400,3,5); fig(X+140,440,'#ff6fb5',3); fig(X+300,290,'#7dffb0',1)
        o.append(f'<rect x="{X+20}" y="150" width="400" height="26" fill="#7b8bd6"/>'); t(X+220,140,'new floor',18,'#c9d4ff',600,'middle')
        fig(X+228,722,'#ffd36a',3,.8)
t(40,862,'Same crack, same light, in the city and in the people.',22,'#c9f8ff',600)
t(1460,862,'Shows the logic, not the look · v1.1',19,'#a9b4d6',a='end')
open('b.html','w').write(f'<body style="margin:0;background:#0b0f22"><svg width="{W}" height="{H}" font-family="Inter,system-ui,sans-serif"><defs><linearGradient id="g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2f6bff"/><stop offset="1" stop-color="#7a35e8"/></linearGradient></defs>{"".join(o)}</svg>')
