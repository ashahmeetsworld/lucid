# Dream piece v0.1 (stones, spirit wood, late night): C lydian, ~56 bpm, wide pads, sparse e-piano, deeper wobble and reverb. A lean, not a departure.
import sys; sys.path.insert(0, '/home/claude/sound'); from render import *
bpm = 56; beat = 60 / bpm; bar = 4 * beat
prog = [(48, [55, 59, 62, 66]), (50, [54, 57, 60, 64]), (52, [55, 59, 62, 66]), (45, [52, 57, 59, 64])]   # Cmaj7#11 D/C-ish Em9 Am(add9)
bars = 12; n = int((bars * bar + 10) * SR); L = np.zeros(n); R = np.zeros(n)
def add(sig, t0, pan=0., g=1.):
    i = int(t0 * SR); j = min(n, i + len(sig)); s = sig[:j - i] * g
    L[i:j] += s * (1 - max(0, pan)); R[i:j] += s * (1 + min(0, pan))
mel = {1: [(1, 71, 3)], 2: [(0, 74, 2), (2, 72, 2)], 3: [(1, 66, 3)], 5: [(0, 71, 2), (2, 76, 2)], 6: [(0, 74, 4)], 7: [(2, 66, 2)], 9: [(0, 71, 3)], 10: [(1, 67, 3)]}
for b in range(bars):
    t0 = 2 + b * bar; root, notes = prog[b % 4]
    add(pad([root + 12] + notes[1:], bar * 1.1, .34), t0, g=1.0)
    add(sub(root - 12, bar), t0, g=.2)
    for q, m in enumerate(notes):
        if (b + q) % 3 == 0: add(epiano(m, beat * 2, .25), t0 + q * beat * .75 + .3, pan=(q - 1.5) * .3, g=.45)
    for (bt, m, ln) in mel.get(b, []): add(felt_piano(m, ln * beat, .3), t0 + bt * beat, pan=-.15, g=.65)
L, R = reverb(L, R, mix=.48, sec=5.0, decay=3.0, bright=1800)
L, R = wow(L, depth=.004, rate=.18), wow(R, depth=.004, rate=.17)
L, R = master(L, R, highcut=5000, drive=1.3)
write(L, R, '/home/claude/sound/out/dream-v0.1', target=-26)
print(json.dumps(measure('/home/claude/sound/out/dream-v0.1.ogg')))
