# The first boy, the teal one in the game now, and the winner at 15, 17 and 20 (26 Dec, 9:16pm). Real sprites, one pixel size.
# run: PYTHONPATH=/tmp/tn python3 -W ignore side.py . Also saves the winner at real size: winner-15/17/20.png
import os
from PIL import Image,ImageDraw,ImageFont
from two import two
D=os.path.dirname(os.path.abspath(__file__))
if __name__=='__main__':
    ft=lambda z,b=0:ImageFont.truetype('/usr/share/fonts/opentype/inter/Inter-%s.otf'%('Bold' if b else 'Regular'),z)
    BG=(232,224,206);AL=(222,212,188);SHD=(206,196,174);INK=(46,34,44);MUT=(118,104,98)
    old=Image.open(D+'/old-boy.png').convert('RGBA').resize((16,27),0)
    teal=Image.open(D+'/../boy-looks-r11/teal-boy-15.png').convert('RGBA')
    new={a:two(a) for a in(15,17,20)}
    for a,i in new.items():i.save(D+'/winner-%d.png'%a)
    K=22;W=2640;o=Image.new('RGBA',(W,1010),BG);d=ImageDraw.Draw(o);d.rectangle((1080,0,W,1010),fill=AL)
    for i,cx,c,t,s in((old,300,8,'OLD','the first boy'),(teal,790,9,'IN THE GAME NOW','teal, tied at the waist'),(new[15],1370,9,'NEW, 15',''),(new[17],1870,9,'NEW, 17',''),(new[20],2350,8,'NEW, 20','')):
        y=800;d.ellipse((cx-9*K,y-2*K,cx+9*K,y+K),fill=SHD)
        o.alpha_composite(i.resize((i.width*K,i.height*K),0),(cx-c*K,y-i.height*K))
        d.text((cx,855),t,font=ft(46,1),fill=INK,anchor='mt');d.text((cx,920),s,font=ft(34),fill=MUT,anchor='mt')
    o.convert('RGB').save(D+'/old-and-new-side-by-side-v0.1.png')
