# Ambience + footsteps v0.1: placed sounds, rendered as loops. Soft, distant, never harsh.
import sys; sys.path.insert(0, '/home/claude/sound'); from render import *
def pinkn(n): return ss.lfilter([0.049922035, -0.095993537, 0.050612699, -0.004408786], [1, -2.494956002, 2.017265875, -0.522189400], rng.normal(0, 1, n))
def save(L, R, name, target, highcut=7000):
    L, R = lp(hp(L, 40), highcut), lp(hp(R, 40), highcut); f = int(.4 * SR)
    for x in (L, R): x[:f] *= np.linspace(0, 1, f); x[-f:] *= np.linspace(1, 0, f)
    pk = max(abs(L).max(), abs(R).max()); write(L / pk * .8, R / pk * .8, '/home/claude/sound/out/' + name, target=target); print(name, json.dumps(measure('/home/claude/sound/out/' + name + '.ogg')))
D = 24; n = D * SR; t = np.arange(n) / SR
# creek: low rushing bed + small bubbling resonances
bed_ = lp(hp(pinkn(n), 150), 1800) * (1 + .25 * np.sin(2 * np.pi * .13 * t)); L = bed_.copy(); R = lp(hp(pinkn(n), 150), 1800)
for _ in range(260):
    i = rng.integers(0, n - 4000); f = rng.uniform(500, 1400); k = np.arange(2200) / SR
    blip = np.sin(2 * np.pi * (f + 900 * k) * k) * np.exp(-k / .02) * rng.uniform(.05, .18)
    (L if rng.random() < .5 else R)[i:i + 2200] += blip
save(L, R, 'creek-v0.1', -30, 3500)
# crickets: a few distant crickets, soft chirp trains, lowered and reverberant (natural pitch is high; kept quiet and dull)
L = np.zeros(n); R = np.zeros(n)
for c in range(5):
    f = rng.uniform(3600, 4400); per = rng.uniform(.55, .9); pan = rng.uniform(-.8, .8); g = rng.uniform(.25, .6); ph = rng.uniform(0, per)
    for s in np.arange(ph, D - .3, per):
        if rng.random() < .15: continue
        for p in range(3):
            i = int((s + p * .028) * SR); k = np.arange(int(.018 * SR)) / SR
            ch = np.sin(2 * np.pi * f * k) * np.sin(np.pi * k / .018) * g
            L[i:i + len(k)] += ch * (1 - max(0, pan)); R[i:i + len(k)] += ch * (1 + min(0, pan))
L, R = reverb(L, R, mix=.45, sec=1.8, decay=.8, bright=5000)
L += lp(pinkn(n), 600) * .02; R += lp(pinkn(n), 600) * .02
save(L, R, 'crickets-night-v0.1', -34, 5500)
# fire: low breathing roar + crackles + the odd pop
roar = lp(pinkn(n), 300) * (1 + .4 * np.sin(2 * np.pi * .3 * t) * np.sin(2 * np.pi * .07 * t)); L = roar * .6; R = roar * .6
for _ in range(900):
    i = rng.integers(0, n - 600); k = np.arange(400) / SR; c = rng.normal(0, 1, 400) * np.exp(-k / rng.uniform(.002, .008)) * rng.uniform(.1, .6)
    c = hp(c, 900); (L if rng.random() < .5 else R)[i:i + 400] += c
save(L, R, 'campfire-v0.1', -30, 5000)
# wind in the grass: slow swells, no whistle
w = lp(hp(pinkn(n), 120), 900); sw = .5 + .5 * np.sin(2 * np.pi * .06 * t) * np.sin(2 * np.pi * .021 * t + 1)
L = w * sw; R = lp(hp(pinkn(n), 120), 900) * sw
for _ in range(40):
    i = rng.integers(0, n - 30000); k = np.arange(30000) / SR; rust = lp(hp(rng.normal(0, 1, 30000), 1500), 4000) * np.sin(np.pi * k / k[-1]) * .08
    (L if rng.random() < .5 else R)[i:i + 30000] += rust
save(L, R, 'wind-day-v0.1', -32, 4500)
# footsteps: four surfaces, 8 steps each, demo sequence
def step(surface):
    m = int(.18 * SR); k = np.arange(m) / SR; x = rng.normal(0, 1, m)
    if surface == 'grass': y = lp(hp(x, 1200), 5000) * np.exp(-k / .045) * .5 + lp(x, 300) * np.exp(-k / .02) * .3
    if surface == 'dirt': y = lp(x, 1400) * np.exp(-k / .03) * .7 + lp(hp(x, 2000), 4500) * np.exp(-k / .06) * .12
    if surface == 'stone': y = lp(hp(x, 300), 2600) * np.exp(-k / .012) * .8 + np.sin(2 * np.pi * 180 * k) * np.exp(-k / .02) * .25
    if surface == 'wood': y = np.sin(2 * np.pi * rng.uniform(140, 170) * k) * np.exp(-k / .05) * .6 + lp(x, 1800) * np.exp(-k / .01) * .4
    return y
for s in ('grass', 'dirt', 'stone', 'wood'):
    nn = int(5 * SR); L = np.zeros(nn); R = np.zeros(nn)
    for q in range(8):
        i = int((.4 + q * .42 + rng.uniform(-.01, .01)) * SR); y = step(s) * rng.uniform(.8, 1)
        L[i:i + len(y)] += y * (1.1 if q % 2 else .9); R[i:i + len(y)] += y * (.9 if q % 2 else 1.1)
    save(L, R, 'steps-' + s + '-v0.1', -30, 6000)
