from brush import *
from PIL import ImageChops as C, ImageFilter
PAL = dict(K='06030f', N='150c34', D='241557', d='3d2690', m='5c49c9', c='4f9be0', A='7df3f2', W='f6fffb', P='ff4f9e', p='a02a86')
GREY = dict(K='060606', N='141414', D='242424', d='424242', m='6c6c6c', c='9a9a9a', A='dadada', W='ffffff', P='8c8c8c', p='4c4c4c')
def sh(M, x, y): return C.offset(M, x, y)
def sub(a, b): return C.subtract(a, b)
def rim(a, c, M, dx, dy, inside=None):                   # the squares of M on the side facing (dx,dy)
    return a.p(c, sub(M, sh(M, -dx, -dy)), inside)
def angler(pal=PAL, flat=False):
    a = Ink(94, 92, pal); T, F = a.t, a.m
    # ---- tail: the body runs down into two thick curls and a short one
    def ribbon(q, w, base='d', lit='p', dark='D'):
        M = T(q, w); a.p(base, M); a.p(dark, sub(M, sh(M, -1, -2)) if False else C.multiply(M, sh(M, 1, 3)), None); a.p(base, C.multiply(M, sub(M, sh(M, 1, 3)))); rim(a, lit, M, 1, -1); return M
    ribbon([(54,60),(60,72),(72,79),(84,77),(88,69),(83,64),(78,68)], [15,12,9,7,5,3,2], 'd', 'p', 'D')
    ribbon([(50,62),(50,74),(54,83),(62,88)], [13,10,6,1], 'd', 'p', 'D'); a.p('N', T([(50,64),(58,70),(62,75)], [10,8,3]), a.i.getchannel('A')); a.p('K', T([(54,74),(57,79)], [3,1]))
    # ---- spines along the back, webbed, big ones in the middle
    SP = (((42,14),(45,8),(51,3)), ((51,16),(56,8),(65,2)), ((60,22),(68,14),(79,9)), ((67,31),(77,25),(88,23)), ((71,43),(80,40),(89,42)), ((69,55),(76,55),(82,60)))
    web = [(40,16)]
    for i, q in enumerate(SP): web.append(tuple(v+.35*(u-v) for u, v in zip(q[2], q[1]))); web += [tuple(.55*((q[1][k]+SP[i+1][1][k])/2)+.45*((q[0][k]+SP[i+1][0][k])/2) for k in (0, 1))] if i < 5 else []
    a.p('D', F(web+[(60,58),(46,30)], True))
    for q in SP:
        M = T([tuple(v+.5*(v-u) for u, v in zip(q[1], q[0]))]+list(q), [9,7,4,1]); a.p('d', M); a.p('D', sub(M, sh(M, 2, -2))); rim(a, 'P', M, 0, -1) if q[0][0] > 58 else rim(a, 'P', M, 1, 0)
        a.p('m', T([q[0], tuple((u+v)/2 for u, v in zip(q[0], q[1])), q[1]], [2,2,1]), M)
    # ---- body, one long curl
    B = T([(38,30),(52,34),(61,45),(57,58),(44,69),(28,76),(15,74),(10,67),(15,63),(19,67)], [38,33,25,19,14,10,7,5,3,2]); a.p('d', B)
    a.p('D', T([(42,46),(50,46),(54,53),(48,64),(34,74),(20,77),(10,72)], [24,20,14,10,6,3,1]), B); a.p('N', T([(40,52),(46,54),(48,58),(40,67),(28,75)], [12,10,7,5,2]), B)
    a.p('m', T([(52,17),(62,25),(68,36),(69,47),(64,58),(54,68)], [3,4,4,4,2,1]), B)
    for x, y, c in ((56,24,'c'),(60,30,'c'),(63,37,'c'),(63,44,'c'),(55,31,'m'),(58,37,'m'),(58,44,'m'),(60,51,'m'),(53,38,'m'),(54,45,'m'),(34,70,'m'),(28,72,'m'),(22,73,'m')): a.p(c, F([(x,y),(x+2,y),(x+3,y+1),(x+3,y+2),(x+2,y+1),(x,y+1)], True), B)
    edge = T([(50,12),(60,18),(67,28),(72,39),(72,50),(67,60)], [2,2,2,2,2,1]); a.p('m', edge, B)
    # ---- head
    H = F([(8,33),(11,23),(19,14),(31,10),(43,13),(51,22),(53,34),(49,45),(39,53),(27,55),(17,52),(10,45)]); a.p('d', H)
    a.p('D', F([(53,20),(55,40),(47,50),(36,56),(22,57),(26,50),(37,46),(44,37),(45,26),(48,18)]), H); a.p('N', T([(52,38),(46,47),(36,53),(26,54)], [3,7,6,3]), H)
    a.p('m', F([(6,32),(11,21),(20,13),(31,9),(39,12),(33,17),(25,20),(20,27),(15,31),(12,36)]), H); a.p('c', F([(8,30),(12,21),(20,14),(25,13),(20,18),(15,24),(12,31),(10,35)]), H)
    # ---- the jaw: juts out past the face, holds the long mouth
    J = F([(5,43),(10,38),(19,38),(29,40),(37,44),(39,50),(33,56),(22,59),(11,56),(5,50)]); a.p('d', J); a.p('D', F([(14,60),(12,54),(22,54),(33,49),(38,42),(42,52),(32,60)]), J); a.p('m', T([(6,47),(11,42),(20,42),(30,45)], [5,6,4,1]), J); a.p('c', T([(6,46),(10,42),(16,41)], [3,3,1]), J)
    a.p('K', T([(6,41),(12,36),(21,36),(30,39),(35,43),(37,47)], [1,3,4,4,2,1])); a.p('A', T([(7,43),(12,39),(18,39)], [1,1,1]))
    # ---- gill, cheek folds
    a.p('K', T([(45,18),(50,25),(50,33),(46,40)], [1,3,3,1])); a.p('m', T([(43,20),(47,27),(47,33),(44,38)], [1,1,1,1]))
    # ---- eyes. far one bulges past the edge of the face
    E0 = F([(7,25),(9,21),(14,21),(16,27),(13,32),(8,31)]); a.p('c', E0); a.s("""
.KKKKK.
KKKKKKK
KWKKWWK
KWKKWAK
.KWWAK.
..KKK..
""", 7, 23); a.s("mmmmm\n....m", 8, 21)
    a.p('D', F([(21,21),(26,16),(35,16),(40,22),(39,31),(33,35),(25,34),(21,28)])); a.p('m', T([(21,22),(27,16),(35,17),(40,23)], [2,4,3,1])); a.s("""
..KKKKKKKKK..
.KdddddddddK.
KKKKKKKKKKKKK
KAWKKKKWWWWcK
KWKKWKKKWWccK
KWKKKKKKWWccK
KWWKKKKWWWcK.
.KAWWWWWWcK..
..KKWWWcKK...
....KKKK.....
""", 23, 20)
    a.p('N', T([(25,32),(30,34),(36,32)], [1,2,1]))
    # ---- side fin, folded and tired: four fingers of one webbed hand, falling from behind the jaw
    fin = F([(39,44),(46,42),(54,48),(62,58),(67,69),(60,66),(56,75),(50,67),(44,72),(41,60),(38,51)], True); a.p('N', sh(fin, -2, 2), B); a.p('d', fin)
    for q, w in (([(43,45),(54,54),(66,68)], [5,5,1]), ([(42,47),(50,59),(56,74)], [5,5,1]), ([(41,49),(43,60),(44,71)], [4,4,1])): a.p('m', T(q, w), fin)
    for q in ([(47,51),(55,60),(59,66)], [(43,53),(47,61),(50,66)]): a.p('D', T(q, [1,3,4]), fin); a.p('K', T(q[1:], [1,2]), fin)
    a.p('c', T([(42,44),(48,46),(56,54)], [2,2,1]), fin)
    a.p('A', T([(14,19),(18,16),(22,13)], [1,2,1]), H); a.p('c', T([(23,20),(27,18),(33,18)], [1,1,1])); a.dots('A', (24,20),(25,19)); a.p('c', T([(9,31),(13,31),(16,28)], [1,2,1]), H); a.dots('A', (11,21),(12,21))
    a.p('N', T([(16,57),(24,57),(32,54),(37,49)], [1,2,2,1]), J)
    # ---- the lamp
    a.p('D', T([(30,13),(29,5),(21,1),(11,3),(5,10)], [5,3,2,1,1])); a.p('c', T([(29,11),(27,5),(20,1),(11,3),(5,10)], [2,1,1,1,1])); a.s("""
...A...
..AAA..
.AAWAA.
.AWWWA.
AAWWWAA
.AWWWA.
.AAWAA.
..AAA..
...A...
""", 2, 9)
    a.dots('c', (0,9),(1,20),(9,20),(11,8),(4,21)); return tidy(a.i)
def tidy(i):                                             # last pass: a lone square that matches nothing round it takes its neighbours' colour
    p = i.load(); w, h = i.size; keep = [tuple(int(PAL[k][j:j+2], 16) for j in (0, 2, 4)) for k in 'AWc']+[tuple(int(GREY[k][j:j+2], 16) for j in (0, 2, 4)) for k in 'AWc']; src = i.copy().load()
    for y in range(1, h-1):
        for x in range(1, w-1):
            c = src[x, y]; n = [src[x+u, y+v] for u in (-1, 0, 1) for v in (-1, 0, 1) if u or v]
            if c[3] and c[:3] not in keep and c not in n: p[x, y] = max(set(n), key=n.count)
    p[22, 59] = (0, 0, 0, 0); return i
if __name__ == '__main__':
    o = Image.new('RGB', (94*10*2, 920), (12, 8, 26)); x = 0
    for p in (GREY, PAL): i = angler(p).resize((940, 920), 0); o.paste(i, (x, 0), i); x += 940
    o.save('/tmp/ref/ang.png')
