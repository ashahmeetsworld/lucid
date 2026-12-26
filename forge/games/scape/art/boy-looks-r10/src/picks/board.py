from PIL import Image,ImageDraw,ImageFont
ft=lambda s,w='Regular':ImageFont.truetype('/usr/share/fonts/opentype/inter/Inter-%s.otf'%w,s)
BG=(233,225,205,255);INK=(46,34,40);MUT=(110,94,88);LN=(206,194,170)
im=lambda n:(lambda i:i.crop(i.getbbox()))(Image.open('n/%s.png'%n).convert('RGBA'))
G=[('The five you shortlisted','"Let\'s stick with these 5 for now." Shown with matching sleeves, as they are in the game.',
 [('1',['five2'],'Yellow jumper','"this"'),('2',['five3'],'Orange jumper','"this"'),('3',['five5'],'Blue tee, white jumper','"this"'),('4',['five6'],'Mint jumper','"this"'),('5',['five8'],'Rust jumper','"this"')]),
('The ones you liked most','',
 [('6',['og10','og15','og20'],'OG boy, the big hair way','"I quite like 2 a lot"'),('7',['hair10','hair15','hair20'],'The first big hair boy','"B is still the best", just not orange'),('8',['g6'],'Gap-tooth grin','"I like this one a lot"')]),
('Your other picks','',
 [('9',['cocoa10'],'Cocoa','"lead with this one"'),('10',['A'],'Jumper round his waist','"this"'),('11',['F'],'Cream jumper','"and this"'),('12',['p7'],'Washed blue tee','"this"'),('13',['p8'],'Teal pullover','"this"')]),
('Liked, with a note','',
 [('14',['r5_4_15'],'Plum over gold, 15','"maybe the best" at 15'),('15',['r5_4_10'],'Gold stripe tee','"like a real kid"'),('16',['r5_8_10'],'Navy stripe tee','"I like his fit"'),('17',['r5_7_10'],'Red coat','"a decent look"'),('18',['plum15'],'Plum over mint, 15','"don\'t hate this"'),('19',['navy10'],'Navy and white','"this one is okay"')]),
('Only a part of it','These are here for one thing each, not the whole boy.',
 [('20',['B'],'The jumper on','"tiny bit of this"'),('21',['shirt'],'His cheeky vibe','"some of this vibe"'),('22',['pack10'],'Pack boy, no pack','"looks ok too"'),('23',['E'],'The blue','"this colour is nice"'),('24',['rust15'],'Plum, rust, blue, 15','"or these", the colours'),('25',['mint20'],'Mint, blue, red, 20','"these colours too"')])]
K=8;CW=330;W=60+7*CW+40;RH=470
o=Image.new('RGBA',(W,170+sum(RH+90 for _ in G)),BG);d=ImageDraw.Draw(o)
d.text((60,44),"Every boy you've picked",font=ft(50,'Bold'),fill=INK);d.text((62,112),'v1.0. Age 10 unless it says so. Your own words are in quotes, with the spelling tidied.',font=ft(26),fill=MUT)
y=170
for t,s,L in G:
    d.line((60,y,W-60,y),fill=LN,width=2);d.text((60,y+22),t,font=ft(36,'Bold'),fill=INK)
    if s:d.text((60+d.textlength(t,font=ft(36,'Bold'))+24,y+33),s,font=ft(25),fill=MUT)
    x=60;by=y+90+RH-120
    for n,ims,a,b in L:
        w=CW*len(ims)-(40 if len(ims)>1 else 0)*0
        for i,q in enumerate(ims):
            cx=x+CW//2+i*CW;j=im(q);j=j.resize((j.width*K,j.height*K),0)
            d.ellipse((cx-9*K,by-2*K,cx+9*K,by+2*K),fill=(205,194,170,255));o.alpha_composite(j,(cx-j.width//2,by-j.height+4))
            if len(ims)>1:d.text((cx,by+18),str((10,15,20)[i]),font=ft(22,'SemiBold'),fill=MUT,anchor='ma')
        d.text((x+8,by-335),n,font=ft(40,'Bold'),fill=INK)
        k=26 if len(ims)>1 else 0
        cx=x+w//2;d.text((cx,by+22+k),a,font=ft(25,'SemiBold'),fill=INK,anchor='ma');d.text((cx,by+54+k),b,font=ft(23),fill=MUT,anchor='ma')
        x+=w
    y+=RH+90
o.convert('RGB').save('picks-v1.0.png');print(o.size)
