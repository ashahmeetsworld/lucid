from PIL import Image
k=7;w=Image.open('/tmp/pb/out10/walk10.png')
o=Image.new('RGBA',(26*8*k,31*4*k+30*k),(110,140,90,255))
for d in range(8):
    for r,c in enumerate((0,1,3,5)):o.alpha_composite(w.crop((c*26,d*31,c*26+26,d*31+31)).resize((26*k,31*k),0),(d*26*k,r*31*k))
kn=Image.open('/tmp/pb/out10/kneel10.png');o.alpha_composite(kn.resize((114*k,30*k),0),(0,31*4*k));o.save('/tmp/pb/g10.png')
k=4
o=Image.new('RGBA',(44*12*k,42*8*k),(110,140,90,255))
for t,(cw,ch),x0 in(('punch',(38,38),0),('moves',(44,42),6)):
    i=Image.open(f'/tmp/pb/out10/{t}10.png')
    for d in range(8):
        for f in range(6):o.alpha_composite(i.crop((f*cw,d*ch,f*cw+cw,d*ch+ch)).resize((cw*k,ch*k),0),((x0+f)*44*k,d*42*k))
o.save('/tmp/pb/g10f.png')
