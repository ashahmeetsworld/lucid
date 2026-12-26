from j import *
V='0.3'
K=9;W=2000;L=430;CX=[L+190+n*390 for n in range(4)];RH=420;T=330
O=T+6*RH;Ht=O+420
o=Image.new('RGBA',(W,Ht),BG);d=ImageDraw.Draw(o);LN=(206,194,170)
d.text((60,44),'One jumper, growing up',font=ft(54,'Bold'),fill=INK)
d.text((62,116),'v%s draft. Every colour comes from the boys you picked. Same kid in every row.'%V,font=ft(28),fill=MUT)
H=[('10','too big, so he ties it on'),('15','it fits, so he wears it'),('20, a third thing','too small, so he cuts the sleeves off'),('20, full circle','too small, so it goes back on his waist')]
for x,(a,b) in zip(CX,H):
    d.text((x,196),a,font=ft(32,'Bold'),fill=INK,anchor='ma')
    w=b.split();m=(len(w)+1)//2+(0 if len(w)<7 else 0)
    for k,t in enumerate((' '.join(w[:m]),' '.join(w[m:]))):d.text((x,238+k*28),t,font=ft(23),fill=MUT,anchor='ma')
def put_(i,cx,by,k):
    i=i.crop(i.getbbox());i=i.resize((i.width*k,i.height*k),0);o.alpha_composite(i,(cx-i.width//2,by-i.height))
for r,(a,b,c) in enumerate(SET):
    by=T+(r+1)*RH-50;d.line((60,T+r*RH,W-60,T+r*RH),fill=LN,width=2)
    d.text((60,by-250),'ABCDEF'[r],font=ft(54,'Bold'),fill=INK);d.text((60,by-178),a.split(' over ')[0]+' jumper',font=ft(28,'SemiBold'),fill=INK);d.text((60,by-142),'over '+a.split(' over ')[1],font=ft(25),fill=MUT);d.text((60,by-106),'colours from '+b,font=ft(23),fill=MUT)
    for x,f in zip(CX,F4):
        d.ellipse((x-9*K,by-2*K,x+9*K,by+2*K),fill=(205,194,170,255));put_(f(c).img(),x,by+4,K)
d.line((60,O,W-60,O),fill=LN,width=2);by=O+370
d.text((60,by-200),'As black shapes',font=ft(28,'SemiBold'),fill=INK)
for x,f in zip(CX,F4):
    i=f(SET[0][2]).img();z=Image.new('RGBA',i.size,(30,22,28,255));z.putalpha(i.getchannel('A'));put_(z,x,by,K)
o.convert('RGB').save('one-jumper-v%s.png'%V)
