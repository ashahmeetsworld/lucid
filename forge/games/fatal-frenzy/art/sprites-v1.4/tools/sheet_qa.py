import sys; sys.path.insert(0,'..')
from pix import *
from PIL import ImageDraw, ImageFont
import rushBC, grapBC, assBC
F = '/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf'
def sprites():
    return [('Rushdown A', rushBC.A()), ('Rushdown B', rushBC.B()), ('Rushdown C', rushBC.C()),
            ('Grappler A', grapBC.A()), ('Grappler B', grapBC.B()), ('Grappler C', grapBC.C()),
            ('Assassin A', assBC.A()), ('Assassin B', assBC.B()), ('Assassin C', assBC.C())]
if __name__ == '__main__':
    out = sys.argv[1] if len(sys.argv) > 1 else '/tmp/qa/hunters_qa.png'
    k = 6; cw, ch = 48 * k + 20, 38 * k + 50
    can = Image.new('RGBA', (cw * 3, ch * 3), (30, 36, 62, 255)); d = ImageDraw.Draw(can); f = ImageFont.truetype(F, 18)
    for i, (n, im) in enumerate(sprites()):
        x, y = (i % 3) * cw, (i // 3) * ch
        d.text((x + 10, y + 8), n + f'  ({im.width}x{im.height})', font=f, fill='white')
        u = up(im, k); can.alpha_composite(u, (x + 10, y + ch - 10 - u.height))
        im.save(f'/tmp/qa/{n.replace(" ", "_")}_native.png')
    can.save(out); print(out)
