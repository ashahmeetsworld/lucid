# Haven tune v0.1: D major, 72 bpm, plucked guitar arpeggios + warm e-piano melody, soft pad. Lived-in, gentle, a little brighter than home.
import sys; sys.path.insert(0, '/home/claude/sound'); from render import *
bpm = 72; beat = 60 / bpm; bar = 4 * beat
prog = [(50, [54, 57, 61, 64]), (47, [54, 57, 59, 62]), (43, [54, 57, 59, 62]), (45, [52, 55, 57, 61])]   # Dmaj9 Bm11 Gmaj7 A6sus-ish
bars = 16; n = int((bars * bar + 8) * SR); L = np.zeros(n); R = np.zeros(n)
def add(sig, t0, pan=0., g=1.):
    i = int(t0 * SR); j = min(n, i + len(sig)); s = sig[:j - i] * g
    L[i:j] += s * (1 - max(0, pan)); R[i:j] += s * (1 + min(0, pan))
cache = {}
def pl(m, d, v):
    k = (m, round(d, 1), round(v, 2))
    if k not in cache: cache[k] = pluck(m, d, v)
    return cache[k]
pattern = [0, 2, 1, 3, 2, 1, 3, 2]   # eighth-note arpeggio, a fingerpicked feel
mel = {2: [(0, 69, 1), (1, 71, 1), (2, 73, 2)], 3: [(1, 71, 3)], 4: [(0, 69, 1.5), (2, 66, 2)], 5: [(0, 64, 4)],
       6: [(0, 69, 1), (1, 73, 1), (2, 76, 2)], 7: [(0, 74, 1), (1, 73, 3)], 8: [(0, 71, 2), (2, 69, 2)], 9: [(0, 66, 4)],
       11: [(1, 69, 1), (2, 71, 1), (3, 73, 1)], 12: [(0, 74, 3)], 13: [(0, 73, 1), (1, 71, 1), (2, 69, 2)], 14: [(0, 66, 2), (2, 69, 2)]}
for b in range(bars):
    t0 = 2 + b * bar; root, notes = prog[b % 4]
    if b >= 1:
        for s, q in enumerate(pattern): add(pl(notes[q] + (12 if q == 3 and s % 4 == 3 else 0), beat * .9, .3), t0 + s * beat / 2 + rng.uniform(0, .012), pan=-.25 + q * .1, g=.6)
        add(pl(root, beat * 2, .35), t0, pan=0, g=.4)
    if b % 2 == 0: add(pad([root + 12, notes[1], notes[3]], bar * 2), t0, g=.7)
    for (bt, m, ln) in mel.get(b, []): add(epiano(m, ln * beat * .95, .42), t0 + bt * beat + rng.uniform(0, .015), pan=.18, g=.8)
L, R = reverb(L, R, mix=.26, sec=2.6, decay=1.3, bright=2600)
L, R = master(L, R, highcut=6800, drive=1.4)
write(L, R, '/home/claude/sound/out/haven-tune-v0.1', target=-24)
print(json.dumps(measure('/home/claude/sound/out/haven-tune-v0.1.ogg')))
