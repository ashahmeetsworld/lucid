"""Every earlier version of the grinning Smell ghost on one numbered sheet. python3 smell_versions.py <out png>"""
import sys
from PIL import Image, ImageDraw, ImageFont
import glob, os
A = '/mnt/project-files/scape/art/'; E = A + 'enemies/'
MONO = [f for f in glob.glob('/home/user/forge/**/*etBrainsMono*.ttf', recursive=True) + glob.glob('/usr/share/fonts/**/*Mono*.ttf', recursive=True)]
def FT(size, bold=False):
    c = [f for f in MONO if ('Bold' in f) == bold and 'Italic' not in f and 'Oblique' not in f] or MONO
    f = ImageFont.truetype(c[0], size)
    if bold and '[' in c[0]: f.set_variation_by_axes([700])
    return f
def fr(base, names=('idle0', 'idle1', 'tell')): return [Image.open(f'{E}{base}-{n}.png').convert('RGBA') for n in names]
V = [('The one on the line-up', fr('d2-d3-v0.2/d3-grinning')), ('The sneer', fr('smell-r1/grin-sneer')),
     ('The gnash', fr('smell-r1/grin-gnash')), ('The flamehead', fr('smell-r1/flamehead')), ('The tongue', fr('smell-r1/tongue')),
     ('Nearly all rotted', fr('smell-r1/ghost-heavy')), ('Half and half', fr('smell-r1/ghost-half')), ('Barely touched', fr('smell-r1/ghost-light')),
     ('Clean', fr('smell-r1/ghost-clean')), ('Mean eyes', fr('d2-d3-v0.2/d3-floating-eye')), ('Mean eyes, cracked', fr('smell-r1/eye-cracked')),
     ('Mean eyes, drooling', fr('smell-r1/eye-drool')), ('Style test 1', [Image.open(f'{A}style-test-r1/smell-spirit-{n}.png').convert('RGBA') for n in ('idle0', 'idle1', 'tell')]),
     ('Style test 2', [Image.open(f'{A}style-test-r2/smell-spirit-{n}.png').convert('RGBA') for n in ('idle0', 'idle1', 'tell')])]
S, CW, CH, G, C = 8, 1010, 420, 20, 3
R = -(-len(V) // C); W = C * CW + (C + 1) * G; H = 160 + R * (CH + G)
im = Image.new('RGBA', (W, H), (14, 12, 24, 255)); d = ImageDraw.Draw(im)
d.text((G + 10, 24), 'THE GRINNING SMELL GHOST, EVERY VERSION SO FAR', font=FT(56, True), fill=(255, 246, 228))
d.text((G + 12, 100), 'Nothing new here, all drawn before. Three frames each: two resting, one about to attack.', font=FT(30), fill=(200, 194, 214))
for i, (name, frames) in enumerate(V):
    x, y = G + (i % C) * (CW + G), 160 + (i // C) * (CH + G)
    d.rectangle((x, y, x + CW - 1, y + CH - 1), fill=(22, 40, 30))
    d.text((x + 24, y + 18), str(i + 1), font=FT(52, True), fill=(255, 210, 110)); d.text((x + 100, y + 28), name, font=FT(36, True), fill=(255, 246, 228))
    X = x + 40
    for f in frames:
        u = f.resize((f.width * S, f.height * S), Image.NEAREST); im.alpha_composite(u, (X, y + CH - 22 - u.height)); X += 320
im.convert('RGB').save(sys.argv[1]); print(im.size)
