# in-game walk cycles for the turnaround slides: each view plays its own walk frames (cols 2-5 of the game sheet), 2x2 like t-<n>.png
from PIL import Image
SH='/tmp/f3/forge/games/scape/devlog/dev-log-3.0/source/sheets/'
ROWS=[0,4,2,1]  # front, diagonal (down-right), side (right), back
SPEC={'hero':('hero8-v0.1.png',16,28),'grandma':('gran.png',32,32),'ranger':('ranger.png',28,34)}
for n,(f,w,h) in SPEC.items():
    im=Image.open(SH+f).convert('RGBA')
    cells=[[im.crop((c*w,r*h,c*w+w,r*h+h)) for r in ROWS] for c in (2,3,4,5)]
    bs=[x.getbbox() for fr in cells for x in fr]; b=(min(q[0] for q in bs),min(q[1] for q in bs),max(q[2] for q in bs),max(q[3] for q in bs))
    cw,ch=b[2]-b[0],b[3]-b[1]; gap=6; gw,gh=2*cw+gap,2*ch+gap
    strip=Image.new('RGBA',(gw*4,gh))
    for k,fr in enumerate(cells):
        for i,x in enumerate(fr): strip.paste(x.crop(b),(k*gw+(i%2)*(cw+gap),(i//2)*(ch+gap)))
    strip.save(f'img/w-{n}.png'); print(n,gw,gh)
