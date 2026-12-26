"""usage: board.py <room picture> <out>. One picture: in the real room, then every pose beside the party at game size."""
import sys
from PIL import Image, ImageDraw, ImageFont
import greeter as g
from room import room
A='../../../';F=lambda n,f='JetBrainsMono-Regular':ImageFont.truetype('/mnt/skills/examples/canvas-design/canvas-fonts/'+f+'.ttf',n)
B=A+'demo/the-boy/art/approved-ten.png'
cut=lambda i:i.crop(i.getbbox())
boy=cut(Image.open(B).convert('RGBA'));ran=cut(Image.open('../master/ranger-full-colour-native.png').convert('RGBA'))
o=Image.new('RGB',(2640,1800),(14,24,28));d=ImageDraw.Draw(o);ink=(236,240,226)
d.text((40,26),'THE GREETER',font=F(76,'PixelifySans-Medium'),fill=ink,features=['-liga'])
for k,(p,t) in enumerate(((g.still,'waiting'),(g.bow,'the bow'))):
    r=room(sys.argv[1],B,p,at=(126,55)).crop((40,24,250,140)).resize((1260,696),0);x=40+k*1300;o.paste(r,(x,140));d.text((x,850),t,font=F(34),fill=ink)
z=8;x=40;fl=1690;d.rectangle((0,940,2640,2050),fill=(24,42,44))
row=[('the boy',boy,8),('Ranger',ran,8),('waiting',cut(g.still().img(g.GREEN)),8),('spent, hit it now',cut(g.spent().img(g.GREEN)),8),('beaten, clean again',cut(g.beaten().img(g.BLUE)),8)]
sh=cut(g.still().img(g.GREEN));al=sh.split()[3];row.append(('solid black',Image.merge('RGBA',[al.point(lambda v:0)]*3+[al]),8))
gap=(2560-sum(i.width*z for _,i,z in row))//(len(row)-1)
for t,i,z in row:
    u=i.resize((i.width*z,i.height*z),0)
    if t=='solid black': d.rectangle((x-20,fl-u.height-20,x+u.width+20,fl+10),fill=(128,146,142))
    o.paste(u,(x,fl-u.height),u);d.text((x+u.width//2,fl+34),t,font=F(28),fill=ink,anchor='ma');x+=u.width+gap
o.save(sys.argv[2])
