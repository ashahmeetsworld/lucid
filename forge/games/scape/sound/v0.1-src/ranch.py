# Ranch theme v0.1 ("home"): F major, ~66 bpm, drumless. Felt piano chords + a drifting low melody, soft pad, sub.
import sys; sys.path.insert(0, '/home/claude/sound'); from render import *
bpm = 66; beat = 60 / bpm; bar = 4 * beat
# Fmaj9 | Em7 A7sus | Dm9 | Bbmaj7 Bbm6   (x2), wistful lean on the minor iv
prog = [[(53, [57, 60, 64, 67])], [(52, [55, 59, 62]), (45, [52, 55, 59, 62])], [(50, [53, 57, 60, 64])], [(46, [53, 57, 62]), (46, [53, 56, 62])]]
bars = 18; n = int((bars * bar + 8) * SR); L = np.zeros(n); R = np.zeros(n)
def add(sig, t0, pan=0., g=1.):
    i = int(t0 * SR); j = min(n, i + len(sig)); s = sig[:j - i] * g
    L[i:j] += s * (1 - max(0, pan)) ; R[i:j] += s * (1 + min(0, pan))
melody = {2: [(0, 72, 1.5), (2, 69, 1), (3, 67, 1)], 3: [(1, 69, 2.5)], 4: [(0, 65, 1), (1.5, 67, 1), (2.5, 69, 1.5)], 5: [(.5, 72, 3)],
          6: [(0, 74, 1), (1, 72, 1), (2, 69, 2)], 7: [(1, 67, 1.5), (2.5, 65, 1.5)], 8: [(0, 69, 4)],
          11: [(0, 72, 1.5), (2, 74, 1), (3, 72, 1)], 12: [(1, 69, 2.5)], 13: [(0, 65, 1), (1.5, 64, 1), (2.5, 65, 1.5)], 14: [(.5, 67, 3)], 15: [(0, 69, 2), (2.5, 72, 1.5)], 16: [(0, 69, 4)]}
for b in range(bars):
    t0 = 2 + b * bar; chords = prog[b % 4]; half = bar / len(chords)
    for k, (root, notes) in enumerate(chords):
        tc = t0 + k * half
        for q, m in enumerate(notes):   # rolled, soft
            add(felt_piano(m, half * .95, .32 + .04 * rng.random()), tc + q * .045 + rng.uniform(0, .015), pan=(q - 1.5) * .12, g=.55)
        add(sub(root - 12, half), tc, g=.28)
        if b % 2 == 0 and k == 0: add(pad([root + 12, notes[1], notes[-1]], bar * 2), tc, g=.9)
    for (bt, m, ln) in melody.get(b, []):
        add(felt_piano(m - 12 + 12, ln * beat, .45), t0 + bt * beat + rng.uniform(0, .02), pan=.1, g=.75)
    if b in (9, 10): add(pluck(57 + (b - 9) * 3, 2.5, .35), t0 + beat, pan=-.25, g=.5)
L, R = reverb(L, R, mix=.32, sec=3.4, decay=1.9, bright=2000)
L, R = master(L, R, highcut=6500, drive=1.5)
write(L, R, '/home/claude/sound/out/ranch-theme-v0.1', target=-24)
print(json.dumps(measure('/home/claude/sound/out/ranch-theme-v0.1.ogg')))
