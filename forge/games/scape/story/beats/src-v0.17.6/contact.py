# Contact sheet of every page: build/shots/p*.png -> build/story-beats-v0.17.6-contact.png
import glob, os
from PIL import Image, ImageDraw
B = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'build')
fs = sorted(glob.glob(f'{B}/shots/p*.png'))
W, H, C, G = 480, 270, 6, 12
rows = (len(fs) + C - 1) // C
sheet = Image.new('RGB', (C*W + (C+1)*G, rows*(H+G) + G), (8, 10, 20))
for i, f in enumerate(fs):
    im = Image.open(f).convert('RGB').resize((W, H), Image.LANCZOS)
    sheet.paste(im, (G + (i % C)*(W+G), G + (i // C)*(H+G)))
sheet.save(f'{B}/story-beats-v0.17.6-contact.png', optimize=True)
print('contact', len(fs), sheet.size)
