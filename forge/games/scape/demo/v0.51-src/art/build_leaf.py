# the leaflet's first picture as a shadow: only what's printed dark (and the red) stops the light. Cut from the leaflet's own art, doubled.
import sys
from PIL import Image
I = Image.open(sys.argv[1]).convert('RGBA')
def cut(box, name):
    c = I.crop(box); o = Image.new('RGBA', c.size)
    for y in range(c.height):
        for x in range(c.width):
            r, g, b, a = c.getpixel((x, y))
            if a and r + g + b < 260 and not (r > 120): o.putpixel((x, y), (26, 14, 20, 255))
            elif a and r > 150 and g < 110: o.putpixel((x, y), (150, 40, 30, 255))
    b = o.getbbox(); o = o.crop(b); o.resize((o.width * 2, o.height * 2), 0).save(name); print(name, o.size)
cut((38, 60, 68, 91), 'leafman51.png'); cut((69, 46, 106, 90), 'leafbeast51.png')
