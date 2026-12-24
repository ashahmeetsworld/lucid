"""haven.py · the first haven's own people, drawn with the people kit: nobody shares the boy's height, hair or jacket (python3 haven.py -> ../haven53.png)"""
import pathlib; from PIL import Image
import folkkit as F
P = F.Person
HAVEN = [
  # the grocer: wide and round, bald on top, big ginger moustache, striped apron, always half leaning on the counter
  P('vendor', skin='#e8b48c', hair='#a8522c', style='tufts', beard='tache', beardc='#b85e30', hw=13, hh=11, sw=15, bw=15, th=10, lh=3, depth=10, belly=3, coat='#5d7f5a', apron='#ece0c4', sleeve='#e4d8bc', legs='#4a4438', boots='#3a2a24', wear='vest', blush=True, mouth='smile'),
  # the cafe regular: long, thin, dark, small round hat, always the same coat
  P('sitter', skin='#6f4a38', hair='#cfc8bc', style='crop', hat='bowler', hatc='#6a4458', band='#d8a24c', glasses=True, beard='stubble', hw=9, hh=11, sw=9, bw=9, th=11, lh=5, depth=5, coat='#7a5268', under='#e8dcc4', scarf='#d8a24c', legs='#4a4250', boots='#2c2028', wear='longcoat'),
  # the sweeper: tiny, bent over, headscarf, a skirt that sweeps the ground before the broom does
  P('sweeper', skin='#c98f68', hair='#d8d2c8', style='bun', hat='kerchief', hatc='#c25a48', band='#f0dcae', hw=11, hh=10, sw=11, bw=13, th=8, lh=2, depth=8, stoop=2, coat='#4f6e8a', shawl='#d8b46a', apron='#e4dcc8', legs='#3a3a48', boots='#4a342a', wear='skirt', lash=True),
  # the gardener: broad straw hat, long silver plait, green dungarees
  P('gardener', skin='#d9a27c', hair='#cbc6bc', style='plait', hat='wide', hatc='#dcbc6c', band='#7a9a4a', hw=11, hh=10, sw=13, bw=13, th=9, lh=3, depth=8, belly=1, coat='#4f7a48', under='#e8dcc0', sleeve='#e8c8b0', apron='#7a9a5a', legs='#4f6a4a', boots='#7a4a2c', wear='tunic', blush=True, lash=True),
  # the button seller: white bun, spectacles, mustard shawl over plum
  P('buttons', skin='#efc6a2', hair='#f0ece2', style='bun', glasses=True, hw=11, hh=10, sw=11, bw=13, th=8, lh=2, depth=7, stoop=1, coat='#6a4a78', shawl='#d8a43c', legs='#3a3444', boots='#33262a', wear='skirt', blush=True, lash=True),
  # come out to look: a small one in a yellow raincoat, a baker in white, a tall neighbour in a towel-blue robe
  P('raincoat', skin='#8c5c42', hair='#2a2024', style='curls' if 'curls' in open(F.__file__).read() else 'tufts', hat='hood' if "'hood'" in open(F.__file__).read() else 'beanie', hatc='#ecc044', hw=11, hh=10, sw=11, bw=11, th=6, lh=2, depth=7, coat='#ecc044', trim='#c08a2c', legs='#3a4a6a', boots='#c24a3c', wear='coat', blush=True),
  P('baker', skin='#a9704e', hair='#33241f', style='short', hat='beanie', hatc='#f2ece0', beard='full', hw=11, hh=11, sw=15, bw=13, th=10, lh=4, depth=9, belly=2, coat='#e6ddcc', apron='#f4eee2', sleeve='#e6ddcc', legs='#7a7484', boots='#4a3a34', wear='tunic'),
  P('neighbour', skin='#f0caa8', hair='#c8642e', style='long', hw=9, hh=11, sw=9, bw=11, th=11, lh=4, depth=6, coat='#6aa0a8', under='#f0e6d0', trim='#e8d49a', legs='#8a6a6a', boots='#b86a5a', wear='robe', lash=True),
  # the second lamp on the night round: hood, red cape, wide
  P('second_lamp', skin='#c98f68', hair='#4a4048', style='short', hat='hood', hatc='#8e3a38', beard='full', beardc='#4a4048', hw=11, hh=11, sw=15, bw=13, th=10, lh=4, depth=9, belly=1, coat='#7a3434', trim='#d8a24c', cape='#8e3a38', legs='#3f3a3c', boots='#2a2024', wear='tunic', badge='#e8cf86'),
]
F.COLS = F.COLS + ['lantern', 'lantern_a', 'lantern_b', 'lantern_away', 'lantern_brim']
if __name__ == '__main__':
    im = Image.new('RGBA', (F.W * len(F.COLS), F.H * len(HAVEN)), (0, 0, 0, 0))
    for r, p in enumerate(HAVEN):
        for c, n in enumerate(F.COLS): im.paste(p.pose(n), (c * F.W, r * F.H))
    im.save(pathlib.Path(__file__).parent.parent / 'haven53.png'); print(im.size, F.COLS)
    v = Image.new('RGBA', (24 * 14, im.height), (150, 146, 126, 255))
    for i, c in enumerate((0, 2, 4, 11, 13, 14, 15, 16, 20, 21, 22, 23, 24, 25)): v.alpha_composite(im.crop((c * 24, 0, c * 24 + 24, im.height)), (i * 24, 0))
    v.resize((v.width * 4, v.height * 4), 0).save('/tmp/w/s/haven.png')
