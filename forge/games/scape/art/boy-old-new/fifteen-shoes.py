# Ashah, 26 Dec 9:26pm: 15 in the same pants and shoes as 17 and 20. run: python3 -W ignore fifteen-shoes.py
import os,sys
from PIL import Image,ImageDraw,ImageFont
D=os.path.dirname(os.path.abspath(__file__));sys.path.insert(0,D+'/../../demo/the-boy/first-boy')
import pack as P
def fifteen(kind):                               # 0 boots and jeans, 1 navy pants + white shoes, 2 + purple socks
    w=P.swap(P.S['walk'].copy())
    if kind:w=P.dress(w,'walk',kind==2)
    o=Image.new('RGBA',(19,27));o.paste(w.crop((0,1,16,28)),(1,0));return o
if __name__=='__main__':
    ft=lambda z,b=0:ImageFont.truetype('/usr/share/fonts/opentype/inter/Inter-%s.otf'%('Bold' if b else 'Regular'),z)
    BG=(232,224,206);AL=(222,212,188);SHD=(206,196,174);INK=(46,34,44);MUT=(118,104,98)
    H17=Image.open(D+'/locked-17.png').convert('RGBA');H20=Image.open(D+'/twenty-2.png').convert('RGBA')
    K=20;R=860;o=Image.new('RGBA',(2400,3*R),BG);d=ImageDraw.Draw(o)
    for n,(t,s) in enumerate((('Now','blue jeans and brown boots'),('A','navy pants and white shoes'),('B','navy pants, white shoes\nand the purple socks'))):
        Y=n*R
        if n%2:d.rectangle((0,Y,2400,Y+R),fill=AL)
        d.text((70,Y+300),t,font=ft(130,1),fill=INK);d.text((74,Y+480),s,font=ft(38),fill=MUT,spacing=10)
        for i,cx,c,g in((fifteen(n),850,9,'15'),(H17,1420,9,'17'),(H20,1990,8,'20')):
            y=Y+720;d.ellipse((cx-9*K,y-2*K,cx+9*K,y+K),fill=SHD);o.alpha_composite(i.resize((i.width*K,i.height*K),0),(cx-c*K,y-i.height*K))
            d.text((cx,Y+765),g,font=ft(50,1),fill=MUT,anchor='mt')
    o.convert('RGB').save(D+'/fifteen-shoes-v0.1.png')
