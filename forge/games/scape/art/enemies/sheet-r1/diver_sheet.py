"""The diver up close: before, resting, attacking. python3 diver_sheet.py <out dir> <version> <old rest png> <old rise png>"""
import sys, os
from PIL import Image, ImageDraw, ImageFont
OD, VER, *OLD = sys.argv[1:]; H = os.path.dirname(os.path.abspath(__file__)); FN = lambda n, f='JetBrainsMono-Regular': ImageFont.truetype('/mnt/skills/examples/canvas-design/canvas-fonts/' + f + '.ttf', n)
im = Image.new('RGBA', (3300, 1330), (44, 31, 70, 255)); d = ImageDraw.Draw(im); d.rectangle((0, 0, 780, 1330), fill=(34, 24, 54)); d.text((40, 24), 'before', font=FN(44, 'JetBrainsMono-Bold'), fill=(200, 194, 214)); d.text((830, 24), 'THE DIVER', font=FN(72, 'JetBrainsMono-Bold'), fill=(255, 246, 228)); d.text((830, 116), 'It went down for something shiny. The street came back up wearing it.', font=FN(38), fill=(200, 194, 214)); d.text((3260, 40), f'Resting, then attacking. v{VER}', font=FN(32), fill=(255, 214, 120), anchor='ra')
def put(p, x, y, z): i = Image.open(p).convert('RGBA'); i = i.crop(i.getbbox()); i = i.resize((i.width * z, i.height * z), 0); im.alpha_composite(i, (x, y - i.height)); return i.width
put(OLD[0], 60, 700, 3); put(OLD[1], 60, 1270, 3); w = put(f'{H}/folk/diver-rest.png', 830, 1290, 5); print(w, put(f'{H}/folk/diver-rise.png', 830 + w + 70, 1290, 5)); im.convert('RGB').save(f'{OD}/diver-v{VER}.png')
