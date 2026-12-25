from looks import *
from PIL import ImageDraw,ImageFont
I='/usr/share/fonts/opentype/inter/Inter-%s.otf'
ft=lambda s,w='Regular':ImageFont.truetype(I%w,s)
BG=(233,225,205,255);INK=(46,34,40);MUT=(120,104,96)
F_='/home/user/lucid/forge/games/scape/';D=F_+'dungeon/v0.3.1-src/'
def crew(n,w=40,h=52,row=0):
    p='/mnt/project-files/scape/art/crew/ranger-bandage-v0.2/ranger8-bandage-A.png' if n=='ranger' else F_+'devlog/dev-log-3.0/source/sheets/hero8-v0.1.png' if n=='boy' else D+n+'.png'
    if n=='ranger':w,h=28,34
    if n=='boy':w,h=16,28
    i=Image.open(p).convert('RGBA').crop((0,row*h,w,(row+1)*h));return i.crop(i.getbbox())
def trim(i):
    x0,y0,x1,y1=i.getbbox();r=max(24-x0,x1-24);return i.crop((24-r,y0,24+r,y1))  # keeps his feet on the centre line
def sil(i,c=(28,20,26)):
    o=Image.new('RGBA',i.size);o.paste(c+(255,),mask=i.getchannel('A').point(lambda v:255 if v>100 else 0));return o
def up(i,k):return i.resize((i.width*k,i.height*k),0)
def put(o,i,cx,by,k):
    j=up(i,k);o.alpha_composite(j,(int(cx-j.width/2),by-j.height))
LOOK=[('A','The blanket','It never grows. He does.',A),('B','The hair','Loose, then tied up, then worn long.',B),('C','The pack','He picks things up. It fills up.',Cc)]
def shadow(d,cx,by,w,k,c=(205,194,170,255)):d.ellipse((cx-w*k/2,by-2*k,cx+w*k/2,by+2*k),fill=c)
def looks():
    W_,RH=2100,600;o=Image.new('RGBA',(W_,150+3*RH),BG);d=ImageDraw.Draw(o)
    d.text((60,44),'Three looks for the boy',font=ft(48,'Bold'),fill=INK)
    d.text((62,108),'v0.2 draft',font=ft(24),fill=MUT)
    for r,(k,t,s,f) in enumerate(LOOK):
        y=150+r*RH;d.line((60,y+6,W_-60,y+6),fill=(206,194,170),width=2)
        d.text((60,y+40),k,font=ft(76,'Bold'),fill=INK);d.text((60,y+140),t,font=ft(38,'SemiBold'),fill=INK)
        w=s.split();lines=[];cur=''
        for q in w:
            if d.textlength(cur+' '+q,font=ft(26))>240:lines.append(cur);cur=q
            else:cur=(cur+' '+q).strip()
        for i,l in enumerate(lines+[cur]):d.text((60,y+196+i*36),l,font=ft(26),fill=MUT)
        for i,a in enumerate((10,15,20)):
            x=370+i*575;b=y+RH-82
            im=trim(f(a,'front').img());shadow(d,x+150,b,18,9);put(o,im,x+150,b+4,9)
            for j,v in enumerate(('side','back')):
                q=trim(f(a,v).img());cx=x+355+j*132;shadow(d,cx,b,14,4);put(o,q,cx,b+2,4)
            d.text((x+150,b+34),str(a),font=ft(30,'SemiBold'),fill=INK,anchor='ma')
    o.convert('RGB').save('boy-looks-v0.2.png')
def silh():
    P=[('boy','today'),('trickster','trickster'),('breaker','Breaker'),('striker','hustler')]
    W_=2100;o=Image.new('RGBA',(W_,1010),BG);d=ImageDraw.Draw(o)
    d.text((60,44),'The black shape test',font=ft(48,'Bold'),fill=INK)
    d.text((62,108),'If you can tell who it is with the lights off, it works. Small row = the size on screen.',font=ft(26),fill=MUT)
    items=[(crew(n),l) for n,l in P]+[(trim(f(a,'front').img()),k+' '+str(a)) for k,_,_,f in LOOK for a in(10,15,20)]
    st=(W_-130)/len(items)
    for i,(im,l) in enumerate(items):
        cx=80+st*(i+.5)+(0 if i<4 else 14);k=5 if im.width<30 else 4
        put(o,sil(im),cx,480,4);put(o,im,cx,720,4);put(o,sil(im),cx,870,3)
        d.text((cx,910),l,font=ft(25,'SemiBold'),fill=INK,anchor='ma')
    d.line((80+st*4+4,190,80+st*4+4,950),fill=(190,176,152),width=3)
    o.convert('RGB').save('boy-silhouettes-v0.2.png')
def stand(g,im,cx,by):
    s=Image.new('RGBA',g.size);ImageDraw.Draw(s).ellipse((cx-9,by-3,cx+8,by+2),fill=(20,24,20,80));g.alpha_composite(s);g.alpha_composite(im,(int(cx-im.width/2),int(by-im.height+1)))
def game():
    R_=Image.open('cap/ranch.png').convert('RGBA');o=Image.new('RGBA',(1708,960+3*400+90),BG);d=ImageDraw.Draw(o)
    g=R_.copy();spots=[(150,160),(196,150),(219,146),(268,205)]
    for im,(x,y) in sorted(zip([crew('boy')]+[trim(f(10,'front').img()) for _,_,_,f in LOOK],spots),key=lambda q:q[1][1]):stand(g,im,x,y)
    o.alpha_composite(up(g,4),(0,0))
    V_=Image.open('cap/valley.png').convert('RGBA')
    y=990
    d.text((40,y),'With the crew, at 10, 15 and 20',font=ft(40,'Bold'),fill=INK);y+=70
    for k,t,_,f in LOOK:
        s=V_.crop((0,88,427,176));s=V_.crop((0,180,427,240)) if 0 else s
        base=Image.new('RGBA',(427,96));base.alpha_composite(GR);
        xs=[26,66,108,150,182,214,250,298]
        for im,x in zip([trim(f(a,'front').img()) for a in(10,15,20)]+[crew(n) for n in('ranger','controller','striker','breaker','trickster')],xs):stand(base,im,x,75)
        o.alpha_composite(up(base,4),(0,y));d.rounded_rectangle((16,y+16,76,y+76),12,fill=BG);d.text((46,y+22),k,font=ft(40,'Bold'),fill=INK,anchor='ma');y+=400
    o.crop((0,0,1708,y-16)).convert('RGB').save('boy-in-game-v0.2.png')
# plain grass strip from the game's own valley frame
_v=Image.open('cap/valley.png').convert('RGBA');GR=Image.new('RGBA',(427,96))
GR.alpha_composite(_v.crop((0,144,427,240)))
if __name__=='__main__':looks();silh();game();GR.save('gr.png')
