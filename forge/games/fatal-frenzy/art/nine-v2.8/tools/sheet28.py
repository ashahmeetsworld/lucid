# Fatal Frenzy nine v2.8: Grappler = exact v2.0 silhouette (pixel-checked), flat-top cut, dark left / neon right lighting.
# Grappler fitted (option B of 3 tried; A and C failed the checker).
from paint import up
from sheet2 import backdrop, F, f
from PIL import Image, ImageDraw
PF = '/mnt/project-files/fatal-frenzy/'
G = '/tmp/v26_GRAPPLER_%s.png'
CAST = [('HUNTERS', [('Rushdown', 'your pick · Newsie (v2.4)', PF + 'costumes-v2.4/native/v24_RUSHDOWN_A.png'),
                     ('Grappler', 'NEW · v2.0 body exactly, flat-top, new lighting (v2.8)', '/tmp/v27_GRAPPLER.png'),
                     ('Assassin', 'keeper (v2.0)', PF + 'nine-v2.0/native/n9_Assassin_native.png')]),
        ('HOLDERS', [('Anchor', 'your pick · Drowned noir (v2.4)', PF + 'costumes-v2.4/native/v24_ANCHOR_B.png'),
                     ('Bouncer', 'your earlier pick · Velvet rope (v2.2)', PF + 'costumes-v2.2/native/v22_BOUNCER_B.png'),
                     ('Warden', 'keeper (v2.0)', PF + 'nine-v2.0/native/n9_Warden_native.png')]),
        ('TWISTERS', [('Hexer', 'keeper (v2.0)', PF + 'nine-v2.0/native/n9_Hexer_native.png'),
                      ('Echo', 'keeper (v2.0)', PF + 'nine-v2.0/native/n9_Echo_native.png'),
                      ('Rocket rider', 'shark rocket, lying flat (v2.5)', PF + 'nine-v2.5/native/v25_ROCKET_RIDER_shark-flat.png')])]
K = 4; CW, CH = 440, 400; BW, BH = CW - 24, 320; GROUND = BH - 14
rows = []
for bucket, cs in CAST:
    r = Image.new('RGBA', (3 * CW + 4 * 16, CH + 50), (10, 9, 14, 255)); dr = ImageDraw.Draw(r); dr.text((16, 12), bucket, font=F, fill=(255, 42, 74))
    for i, (nm, tag, path) in enumerate(cs):
        c = Image.new('RGBA', (CW, CH), (16, 15, 24, 255)); cd = ImageDraw.Draw(c)
        cd.text((12, 10), nm, font=F, fill=(240, 232, 214)); cd.text((12, 40), tag, font=f, fill=(255, 90, 110) if tag.startswith('NEW') else (170, 165, 190))
        bd = backdrop(BW, BH); spr = up(Image.open(path).convert('RGBA'), K); bx = spr.getbbox()
        x = (BW - (bx[2] - bx[0])) // 2 - bx[0]
        if 'ROCKET' in path: y = (GROUND - (bx[3] - bx[1])) // 2 - bx[1]   # floats, centred in the frame
        else: y = GROUND - bx[3]                                             # feet on the ground line
        bd.alpha_composite(spr, (x, y)); c.alpha_composite(bd, (12, 66))
        r.alpha_composite(c, (16 + i * (CW + 16), 44))
    rows.append(r)
W = rows[0].width; H = sum(x.height for x in rows) + 80
o = Image.new('RGBA', (W, H), (10, 9, 14, 255)); ImageDraw.Draw(o).text((16, 24), 'FATAL FRENZY · the nine as they stand · v2.8 · draft', font=F, fill=(240, 232, 214))
y = 80
for x in rows: o.alpha_composite(x, (0, y)); y += x.height
o.convert('RGB').save('/tmp/nine-v2.8.png'); print(o.size)
