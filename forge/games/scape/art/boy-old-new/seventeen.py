# 17 as the bridge from 15 to 20: his own hair shape, fringe in soft brown instead of black, a bit of 15's hair light, and a gentler mouth.
from PIL import Image
from face import ed
import ages
HAIR={4:'     vwwww',5:'   vwwwww',6:'  wwwwww',8:'abbbcbbbbbebbcbccea',9:'abbcbbbcbSbbbbSccea',10:'abccgbcbSfSbbShccea',11:'acecgSSifffSihhcea',12:' aeggffkffffkhhcea',13:'  BglffffflfhlhBa'}
M=lambda d:{**HAIR,**d}
A=ed(ages.raw(17),M({14:'   Bggffmmfhhl'}))                                        # smirk: one corner up
B=ed(ages.raw(17),M({13:'  BglfffffffhlhBa',14:'   Bggffmmfhhl'}))                # calm: level mouth, no corners
if __name__=='__main__':
    from PIL import ImageDraw,ImageFont
    import os
    F='/usr/share/fonts/opentype/inter/Inter-%s.otf';ft=lambda z,b=0:ImageFont.truetype(F%('Bold' if b else 'Regular'),z)
    v=ages.V[3];K=24;o=Image.new('RGBA',(2640,1080),(232,224,206));d=ImageDraw.Draw(o);d.rectangle((660,0,1979,1080),fill=(224,215,193))
    for n,(i,t,s) in enumerate(((ages.S15R,'15',''),(A,'17 A','smirk'),(B,'17 B','calm'),(ages.raw(20),'20','not touched'))):
        i=ages.recol(i,v[2],v[3]);cx=330+n*660;b=830;d.ellipse((cx-9*K,b-2*K,cx+9*K,b+K),fill=(206,196,174))
        o.alpha_composite(i.resize((i.width*K,i.height*K),0),(cx-(9*K if n==3 else 19*K//2),b-i.height*K))
        d.text((cx,890),t,font=ft(64,1),fill=(46,34,44),anchor='mt');d.text((cx,975),s,font=ft(40),fill=(118,104,98),anchor='mt')
    o.convert('RGB').save(os.path.dirname(os.path.abspath(__file__))+'/boy-seventeen-v0.1.png')
