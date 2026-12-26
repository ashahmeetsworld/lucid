import sys;sys.path[:0]=['/tmp/og11']
from accent import *
def boy():
    o=[i.copy() for i in B]
    for k in('socks','collar'):
        for q in range(3):
            for x,y,c in AC[k][q]:o[q].putpixel((x,y),c)
    return o
if __name__=='__main__':
    I=boy();W=2600;o=Image.new('RGBA',(W,1290),BG);d=ImageDraw.Draw(o)
    d.rectangle((0,820,W,1290),fill=(224,215,193))
    for x,i,t in zip((560,1300,2040),I,('10','15','20')):
        put(o,d,i,x,690,20);d.text((x,735),t,font=ft(48,'Bold'),fill=INK,anchor='mt')
    put(o,d,I[2],230,1220,9)
    for q,z in enumerate(F.C_):put(o,d,S.trk('deep') if z=='trickster' else fri(z),230+350*(q+1),1220,9,OFF[z])
    o.convert('RGB').save('collar-and-socks-v0.1.png')
