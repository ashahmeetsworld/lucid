# side-by-sides at play zoom: entrance vs his pictures, room vs his pictures
import sys; from PIL import Image
O, R = sys.argv[1], '/tmp/h/ref/'; f = lambda p, h: (lambda i: i.resize((int(i.width * h / i.height), h), 0))(Image.open(p).convert('RGB'))
for n, L in (('side-entrance', [O + '/e1.png', R + 'p-000.png', R + 'n71.png']), ('side-room', [O + '/r2.png', O + '/plant.png', R + 'p-001.png', R + 'p-002.png'])):
    I = [f(p, 600) for p in L]; c = Image.new('RGB', (sum(i.width for i in I) + 12 * len(I), 600), '#333'); x = 0
    for i in I: c.paste(i, (x, 0)); x += i.width + 12
    c.save(f'{O}/{n}.png')
