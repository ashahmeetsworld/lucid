# THE LOCKED BOY, 26 Dec 9:21pm (Ashah: "holy shit its perfect"): row 2 of full-circle-v0.1.png.
# 9:33pm: 15 in navy pants, white shoes and purple socks (fifteen-shoes.py B); 20 with the hairline of 15 and 17 (twenty-fringe.py 2).
# Saves locked-15/17/20.png at real size (19 wide for 15 and 17, 18 for 20; middle column 9, 9, 8) and the ten scenes with the party.
# run: PYTHONPATH=/tmp/tn python3 -W ignore locked.py
import os
from PIL import Image,ImageDraw,ImageFont
import importlib.util as U
D=os.path.dirname(os.path.abspath(__file__));
def L(f):s=U.spec_from_file_location(f.replace('-','_'),D+'/'+f+'.py');m=U.module_from_spec(s);s.loader.exec_module(m);return m
F=L('full-circle')
a=Image.new('RGBA',(19,27));a.paste(F.old_matched(),(1,0));HIM={15:a,17:F.grown(),20:F.N20}      # a = the first boy in boots, which fifteen-shoes.py's colours are read from
if __name__=='__main__':
    a.save(D+'/locked-15-boots.png');HIM[17].save(D+'/locked-17.png')
    HIM[15]=L('fifteen-shoes').fifteen(2);HIM[20]=L('twenty-fringe').twenty(True)
    for n,i in HIM.items():i.save(D+'/locked-%d.png'%n)
    import scenes as Z
    from sheet import party
    ft=lambda z,b=0:ImageFont.truetype('/usr/share/fonts/opentype/inter/Inter-%s.otf'%('Bold' if b else 'Regular'),z)
    BG=(232,224,206);INK=(46,34,44);MUT=(118,104,98)
    Z.P[5]=party(5);PL=Z.PL;d_=list(PL['dusk']);d_[5]=(.88,.78,.80);d_[6]=[(240,145,30)];PL['dusk']=tuple(d_)
    PL['night2']=('The trailer, at night',PL['night'][1],(160,72,320,182),(240,151),[(0,210,160),(1,264,164),(2,186,150),(3,292,174),(4,190,178)],PL['night'][5],PL['night'][6])
    G=30;W=2*1200+3*G;rows=[(15,6,['ranch','haven']),(15,6,['dusk','night']),(17,5,['city','house','fire2']),(20,5,['boards','terrace','night2'])]
    ims=[(g,k,[(PL[n][0],Z.scene(n,HIM[g],g).convert('RGB')) for n in L]) for g,k,L in rows]
    H=G+sum(max(i.height for _,i in L)*k+(175 if n!=1 else 85) for n,(g,k,L) in enumerate(ims));o=Image.new('RGB',(W,H),BG);d=ImageDraw.Draw(o);y=G
    for n,(age,k,L) in enumerate(ims):
        if n!=1:d.text((G,y),'At %d'%age,font=ft(58,1),fill=INK);y+=90
        g=(W-2*G-sum(i.width*k for _,i in L))//(len(L)-1);x=G
        for t,i in L:o.paste(i.resize((i.width*k,i.height*k),0),(x,y));d.text((x,y+i.height*k+12),t,font=ft(34),fill=MUT);x+=i.width*k+g
        y+=max(i.height for _,i in L)*k+85
    o.save(D+'/him-in-the-world-locked-v1.1.png')
