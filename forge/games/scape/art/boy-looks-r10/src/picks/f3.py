from PIL import Image
i=Image.open('n/F.png').convert('RGBA');i=i.crop(i.getbbox())
h=lambda s:tuple(int(s[k:k+2],16) for k in(0,2,4))+(255,)
O={'52341a':0,'e9ab6d':1,'e08a3c':2,'b77131':3}
def sleeve(j,cols,stripe=None):
    p=j.load()
    for y in range(17,24):
        for x in range(2,6):
            k='%02x%02x%02x'%p[x,y][:3]
            if k in O:
                c=h(cols[O[k]])
                if stripe and y==20 and O[k] in(1,2):c=h(stripe)
                p[x,y]=c
    return j
cream=['524e45','ebdec4','e2d6bc','b9af9a'];teal=['1f434b','62a0aa','3f7f8c','336872']
a=sleeve(i.copy(),cream,'3f7f8c');a.save('n/F1.png')
sleeve(i.copy(),teal).save('n/F2.png')
c=a.copy();p=c.load();m={'2f1f16':'52341a','a48165':'e9ab6d','7a4c30':'e08a3c','643e27':'b77131','4d311f':'8f5524'}
for y in(26,27):
    for x in range(21):
        k='%02x%02x%02x'%p[x,y][:3]
        if p[x,y][3] and k in m:p[x,y]=h(m[k])
c.save('n/F3.png')
o=Image.new('RGBA',(1000,330),(233,225,205,255))
for n,q in enumerate([i,a,Image.open('n/F2.png'),c]):o.alpha_composite(q.resize((210,280),0),(20+n*245,25))
o.save('f3.png')
