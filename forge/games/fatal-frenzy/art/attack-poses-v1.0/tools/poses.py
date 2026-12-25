# The poses. Three beats each: w = wind-up, s = strike, r = recover. Move shapes: design/move-sets-v1.0 (his go, 26 Dec 03:21).
from poselib import *

def gnd(k): B = BASE[k]['J']; return max(B['toe_f'][1], B['toe_b'][1])
def shield(d, J, p):
    """Warden: the same barrier, turned and slid about his gauntlet; floor = its point stands on the ground"""
    ang, dx, dy = p.get('shield', (0, 0, 0))[:3]; wf = J['wr_f']; i = part(d, 'shield')
    if p.get('floor') is not None: dy = gnd('ward') + p['floor'] - max(rot(q, wf, ang)[1] for q in d['P'][i][2])
    T = lambda q: (lambda r: (r[0] + dx, r[1] + dy))(rot(q, wf, ang))
    d['P'][i] = ('shield', 'barrier', [T(q) for q in d['P'][i][2]])
    d['px'] = [((T(q) if c in ('#bcd8ff', '#9ac0ff') else q), c) for q, c in d['px']]
def sleeve(d, J, p):
    """Grappler: the torn sleeve follows the arm it hangs from"""
    if 'sl' in p: setpart(d, 'sleeveB', [rot(q, J['sh_b'], p['sl']) for q in d['P'][part(d, 'sleeveB')][2]])
    clip(d)

GRAP = {   # takes hold: arms wide open like a hug, jaws shut, hauls you into his chest
 'w': dict(lean=-16, head=8, h=.93, fl=(20, 0, 0), bl=(-18, 0, 0), tw=1, fa=(30, 62, 1.05), ba=(158, 112, 1.1), sl=75),
 's': dict(lean=28, head=-18, x=7, h=.84, fl=(24, 0, 0), bl=(-25, 0, 0), fa=(34, -14, 1.45), ba=(-38, 8, 1.75), sl=-20),
 'r': dict(lean=-20, head=30, x=-4, h=.86, fl=(18, 0, 0), bl=(-14, 0, 0), fa=(-22, 74, 1.1), ba=(-26, 52, 1.5), sl=-42),
}
WARD = {   # the shield goes up, comes down like a slab, and sticks in the floor
 'w': dict(lean=-14, head=-2, h=.95, fl=(15, 0, 0), bl=(-14, 0, 0), tw=3, fa=(30, 100, 1.45), ba=(128, 86, 1.55), shield=(-84, -15, 1)),
 's': dict(lean=34, head=-10, x=4, h=.66, fl=(17, 0, 0), bl=(-23, 0, 0), fa=(-14, -4, 1.3), ba=(-34, 2, 1.3), shield=(30, -2, 0), floor=0, sway=-8, tuck=.55),
 'r': dict(lean=-14, head=14, x=-8, h=.79, fl=(12, 0, 0), bl=(-12, 0, 0), fa=(-46, -26, 1.2), ba=(-44, -26, 1.6), shield=(16, -2, 0), floor=0, sway=5),
}
def glow(d, J, p):
    """Rushdown: the lit cracks turn with the forearms and never leave the skin"""
    B = BASE['rush']['J']; A = lambda j, q: math.degrees(math.atan2(j['wr_' + q][1] - j['el_' + q][1], j['wr_' + q][0] - j['el_' + q][0]))
    out = []
    for i, (q, c) in enumerate(d['px']):
        s = 'f' if i < 15 else 'b' if i < 20 else None
        out.append((rot(q, J['el_' + s], A(J, s) - A(B, s)) if s else q, c))
    if 'fist' in p: setpart(d, 'ffist', H.ell(J['wr_f'], p['fist'], p['fist'], 12))
    d['px'] = out; clip(d)
RUSH = {   # drum roll: up on the toes, a dart, and the other fist is already out
 'w': dict(lean=-14, head=6, h=1.02, fl=(9, 3, -24), bl=(-9, 3, -24), tw=-3, fa=(212, 300), ba=(-30, 96)),
 's': dict(lean=26, head=-24, x=8, h=.9, tw=3, fl=(6, 0, 0), bl=('fk', 205, 198, 215), fa=(3, 0, 1.4), ba=(205, 150), fist=3.1, sway=-32),
 'r': dict(lean=12, head=-10, x=6, h=.92, tw=-4, fl=(-13, 2, -20), bl=(14, 0, 0), fa=(212, 320), ba=(2, 8, 1.3)),
}
ASS = {   # hand on the hilt, one draw cut up and through, then down on a knee with the blade behind her
 'w': dict(lean=6, head=6, x=-4, h=.76, tw=-4, fl=(13, 0, 0), bl=(-14, 0, 0), fa=(-150, 215), ba=(-152, 200, 1.2), blade=(204, 1.6)),
 's': dict(lean=2, head=-4, x=8, h=.66, tw=-5, fl=(20, 0, 0), bl=(-24, 0, 0), fa=(205, 190), ba=(22, 30, 1.3), blade=(34, 1.5)),
 'r': dict(lean=-46, head=40, x=6, h=.68, fl=(14, 0, 0), bl=(-16, 0, 0), fa=(-70, -10), ba=(228, 238), blade=(240, 1.2)),
}
BOUN = {   # side on, one arm perfectly straight, the rest of him bored
 'w': dict(lean=-14, head=6, x=-4, fl=(9, 0, 0), bl=(-9, 0, 0), h=.96, tw=2, fa=(-22, 90, 1.3), ba=(-150, -60), sway=3, palm=1.15),
 's': dict(lean=5, head=-4, x=4, h=.94, fl=(16, 0, 0), bl=(-15, 0, 0), tw=3, fa=(1, 0, 1.45), ba=(-150, -70), sway=-7, palm=1.35),
 'r': dict(lean=-22, head=8, x=-3, h=.93, fl=(17, 0, 0), bl=(-8, 0, 0), tw=1, fa=(-6, -14, 1.3), ba=(-164, -128), sway=6, palm=1.15),
}
def anchor(d, J, p):
    """Anchor: his own anchor and chain, swung on a straight chain. anc = (hand, chain angle, chain length, anchor on the end)"""
    hd, ang, ln, on = p['anc']; h = J['wr_' + hd]; ring = pol(h, ln, ang); deg = 230.7 - ang
    if on: setpart(d, 'chain', limb(h, pol(h, ln + 2, ang), 2, 2, 0))
    else:   # let out after the thrown anchor: a shallow sag, link by link
        i = part(d, 'chain'); c = [pol(h, ln * t, ang) for t in [n / 80 for n in range(81)]]; c = [(q[0], q[1] + 16 * t * (1 - t)) for q, t in zip(c, [n / 80 for n in range(81)])]
        run = [c[0]]
        for q in c:
            if math.dist(q, run[-1]) >= (4 if len(run) % 2 else 3): run.append(q)
        d['P'][i:i + 1] = [('chain', 'chain', limb(a, b, *((3.4, 3.4, -.2) if n % 2 == 0 else (.5, .5, .2)))) for n, (a, b) in enumerate(zip(run, run[1:]))]
    for nm in ('shank', 'stock', 'fluke'):
        if on: setpart(d, nm, [rot((q[0] - 16 + ring[0], q[1] - 56 + ring[1]), ring, deg) for q in d['P'][part(d, nm)][2]])
        else: drop(d, nm)
    if p.get('up'): front(d, 'chain', 'shank', 'stock', 'fluke')
ANCH = {   # leans right back, slings it, then digs a heel in and feels for the tug
 'w': dict(lean=-30, head=14, x=-3, h=.92, fl=(20, 0, 0), bl=(-11, 0, 0), fa=(6, 20), ba=(150, 128), anc=('b', 158, 6, 1), sway=3),
 's': dict(lean=22, head=-16, x=8, h=.85, fl=(18, 0, 0), bl=(-22, 0, 0), fa=(2, -16, 1.1), ba=(-6, -14, 1.3), anc=('f', -20, 9, 1), up=1, sway=-8),
 'r': dict(lean=-34, head=22, x=-8, h=.84, fl=(18, 0, 16), bl=(-5, 0, 0), fa=(0, 6, 1.1), ba=(-26, 14, 1.1), anc=('f', -5, 40, 0), up=1, sway=6),
}
def staff(d, J, p):
    """Hexer: the same staff, turned in her hand. staff = (lean from upright, slide along the grip)"""
    if p.get('dim'): drop(d, 'sash')
    ang, sl = p['staff']; wb = J['wr_b']
    if sl is None: sl = (gnd('hex') - wb[1]) / math.cos(math.radians(ang)) - 44   # stands on the floor
    T = lambda q: rot((q[0], q[1] + sl), wb, ang)
    setpart(d, 'staff', [T(q) for q in limb((wb[0] + 1, wb[1] + 44), (wb[0], wb[1] - 9), 1.8, 1.8, 0)]); setpart(d, 'hook', [T(q) for q in d['P'][part(d, 'hook')][2]])
    if p.get('dim'): d['px'] = [(q, c) for q, c in d['px'] if math.dist(q, J['wr_f']) > 9 or math.dist(q, J['head']) < 6]   # the sigil has left her hand
    if p.get('up'): front(d, 'bup', 'staff', 'hook', 'bfore', 'bfist')
def palm(d, J, p):
    """Bouncer: the flat hand reads a touch bigger as it comes at you"""
    c = J['wr_f']; k = p.get('palm', 1); setpart(d, 'ffist', [(c[0] + (x - c[0]) * k, c[1] + (y - c[1]) * k) for x, y in d['P'][part(d, 'ffist')][2]])
HEX = {   # staff up high, throws the curse off the end of it, doubles over laughing
 'w': dict(lean=-16, head=-4, h=1, fl=(6, 0, 0), bl=(-7, 0, 0), fa=(-40, 60), ba=(150, 116, 1.1), staff=(-16, -8), sway=5),
 's': dict(lean=28, head=-18, x=5, h=.9, fl=(17, 0, 0), bl=(-14, 0, 0), fa=(205, 170), ba=(-22, 4, 1.3), staff=(86, -18), up=1, sway=-10, dim=1),
 'r': dict(lean=44, head=0, x=-4, h=.9, fl=(9, 0, 0), bl=(-9, 0, 0), fa=(-140, -190), ba=(-30, 12, 1.5), staff=(5, None), sway=2, hrot=22, dim=1),
}
ECHO = {   # a lazy high side kick; the shadow is always one beat behind
 'w': dict(lean=-10, head=8, x=-2, fl=('fk', 38, -76, -30), bl=(-3, 0, 0), fa=(-118, -30), ba=(-130, -40)),
 's': dict(lean=-36, head=24, x=0, h=.98, fl=('fk', 24, 20, 74), bl=(-1, 0, 0), fa=(-140, -60), ba=(188, 160), sway=6),
 'r': dict(lean=10, head=2, x=0, h=1, fl=(11, 0, 0), bl=(-7, 0, 0), fa=(-36, 24), ba=(-150, -126)),
}
def shadow(n):
    prev = {'w': None, 's': 'w', 'r': 's'}[n]; return (make('echo', ECHO[prev] if prev else None), -28, 0, '#ff3ad0')
SET = dict(grap=(GRAP, sleeve), ward=(WARD, shield), rush=(RUSH, glow), ass=(ASS, None), boun=(BOUN, palm), anch=(ANCH, anchor), hex=(HEX, staff), echo=(ECHO, None, shadow))
