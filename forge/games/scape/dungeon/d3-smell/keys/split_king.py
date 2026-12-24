# The king's four pictures, split into him and his seat, so he can get up. python3 split_king.py
from PIL import Image
S = '../room1/art/d3-skeleton-king-'
def king(p, blue):
    r, g, b, a = p
    if a == 0: return False
    return (b - r > 34 and b > 90) or min(r, g, b) > 170 or (b > 60 and b - g > 38) if blue else (g - r > 26 and g - b > 8) or (r > 150 and g > 170)
seat = None
for n in ['idle0', 'idle1', 'tell', 'fade']:
    im = Image.open(f'{S}{n}.png').convert('RGBA'); k = Image.new('RGBA', im.size); t = im.copy(); K, T, I = k.load(), t.load(), im.load()
    for y in range(im.height):
        for x in range(im.width):
            if king(I[x, y], n == 'fade'): K[x, y] = I[x, y]; T[x, y] = (0, 0, 0, 0)
    k.save(f'art/king-{n}.png')
    if seat is None: seat = t
# fill the hole he leaves with the seat's own darks, row by row
T = seat.load()
for y in range(seat.height):
    xs = [x for x in range(seat.width) if T[x, y][3]]
    if len(xs) < 2: continue
    for x in range(xs[0], xs[-1]):
        if T[x, y][3] == 0 and 20 < x < 60: T[x, y] = (16, 23, 28, 255) if (x + y) % 5 else (22, 31, 37, 255)
for y in range(seat.height):
    for x in range(seat.width):
        r, g, b, a = T[x, y]
        if a and (x < 19 or x > 61) and y < 62: T[x, y] = (0, 0, 0, 0)      # the outline of his raised arms
        elif a and g > r + 8 and g > b: T[x, y] = (r // 2 + 4, g // 3 + 4, b // 2 + 8, 255)
seat.save('art/king-seat.png')
s = 4; o = Image.new('RGBA', (80 * s * 5, 88 * s), (40, 56, 62, 255))
for i, n in enumerate(['seat', 'idle0', 'idle1', 'tell', 'fade']): o.alpha_composite(Image.open(f'art/king-{n}.png').resize((80 * s, 88 * s), 0), (i * 80 * s, 0))
o.save('/tmp/r9/k.png')
