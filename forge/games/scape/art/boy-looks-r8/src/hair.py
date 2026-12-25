from skin import *
import nine as N
H=[('Dark',N.DK),('Brown',N.HB),('Chestnut',N.CH_),('Sandy',N.SDY)]
five=(2,3,5,6,8);NOW={2:2,3:1,5:3,6:1,8:1}
def boy(no,h):
    keep=(N.HB,N.CH_,N.SDY,N.DK);N.HB=N.CH_=N.SDY=N.DK=H[h][1]
    try:return cut(N.P[no-1][2]().img())
    finally:N.HB,N.CH_,N.SDY,N.DK=keep
if __name__=='__main__':
    W=1500;h=300;o=Image.new('RGBA',(W,220+5*h+20),BG);d=ImageDraw.Draw(o)
    d.text((60,36),'Same outfits, every hair colour',font=ft(48,'Bold'),fill=INK);d.text((62,96),'v1.9 draft. The dot marks the hair each one had before.',font=ft(26),fill=MUT)
    for c in range(4):d.text((330+c*320,168),H[c][0],font=ft(30,'Bold'),fill=INK,anchor='ma')
    for r,no in enumerate(five):
        y=220+r*h;by=y+262
        if r%2==0:d.rectangle((0,y,W,y+h),fill=(224,215,193))
        d.text((60,by-150),str(no),font=ft(60,'Bold'),fill=INK)
        for c in range(4):
            cx=330+c*320;shadow(d,cx,by-4,17,7);o.alpha_composite(up(boy(no,c),7),(cx-140,by-boy(no,c).height*7))
            if NOW[no]==c:d.ellipse((cx+92,by-24,cx+108,by-8),fill=INK)
    o.convert('RGB').save('hair-colours-v1.9.png')
