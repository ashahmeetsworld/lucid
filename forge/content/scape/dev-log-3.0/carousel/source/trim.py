# make 1x (game pixel) sprite sheets, trimmed to the art; turnarounds become 2x2 (front, diagonal / side, back)
from PIL import Image
def g1(n):
    im=Image.open(f'img/{n}.png').convert('RGBA'); return im.resize((im.width//8,im.height//8),Image.NEAREST)
def cellsplit(im,cols,rows):
    cw,ch=im.width//cols,im.height//rows
    return [im.crop((c*cw,r*ch,(c+1)*cw,(r+1)*ch)) for r in range(rows) for c in range(cols)]
def union(cells):
    bs=[c.getbbox() for c in cells if c.getbbox()]
    return (min(b[0] for b in bs),min(b[1] for b in bs),max(b[2] for b in bs),max(b[3] for b in bs))
def grid(cells,cols,gap):
    b=union(cells);cs=[c.crop(b) for c in cells];w,h=cs[0].size;rows=(len(cs)+cols-1)//cols
    out=Image.new('RGBA',(cols*w+(cols-1)*gap,rows*h+(rows-1)*gap))
    for i,c in enumerate(cs): out.paste(c,((i%cols)*(w+gap),(i//cols)*(h+gap)))
    return out
import sys
for n in ['hero','grandma','ranger']+[f'crew-{i}' for i in range(1,6)]:
    im=g1(f'{n}-turnaround'); grid(cellsplit(im,4,1),2,6).save(f'img/t-{n}.png')
grid(cellsplit(g1('dog-poses'),2,2),2,6).save('img/t-dog.png')
grid(cellsplit(g1('locals-1'),3,3),3,5).save('img/t-locals-1.png')
grid(cellsplit(g1('locals-2'),3,2),3,5).save('img/t-locals-2.png')
for f in ['hero','grandma','ranger','crew-1','crew-5','dog','locals-1','locals-2']: print(f,Image.open(f'img/t-{f}.png').size)
