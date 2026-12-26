import sys;sys.path[:0]=['/tmp/og11']
from boy5 import *
def him(socks=False):
    a=boy(socks,True);return [a[0],a[1],boy(True,False)[2]]
if __name__=='__main__':
    W=2600;RH=620;o=Image.new('RGBA',(W,2*RH+90+480),BG);d=ImageDraw.Draw(o)
    for x,t in((800,'10'),(1450,'15'),(2100,'20')):d.text((x,30),t,font=ft(46,'Bold'),fill=INK,anchor='mt')
    for r,(n,a,k) in enumerate((('1','Tips at 10 and 15',False),('2','Tips and socks at 10 and 15',True))):
        y=90+r*RH;b=y+560
        if r%2==0:d.rectangle((0,y,W,y+RH),fill=(224,215,193))
        d.text((60,b-300),n,font=ft(100,'Bold'),fill=INK);d.text((62,b-170),a,font=ft(34,'Bold'),fill=INK)
        for x,i in zip((800,1450,2100),him(k)):put(o,d,i,x,b,16)
    y=90+2*RH;d.rectangle((0,y,W,y+480),fill=(224,215,193));put(o,d,him()[2],230,y+410,9)
    for q,z in enumerate(F.C_):put(o,d,S.trk('deep') if z=='trickster' else fri(z),230+350*(q+1),y+410,9,OFF[z])
    o.convert('RGB').save('him-three-ages-v0.1.png')
