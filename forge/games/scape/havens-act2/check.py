"""check.py · can he get everywhere he can see? Floods the walking ground from the start; lists cut-off patches, blocked doors and people standing in walls"""
import json, sys, numpy as np; from PIL import Image; from collections import deque
for n in sys.argv[1:]:
    m = json.load(open(f'out/{n}.json')); w = np.array(Image.open(f'out/{n}-walk.png').convert('L')) > 128; H, W = w.shape; ok = w.copy(); ok[:, 1:] &= w[:, :-1]; ok[:, :-1] &= w[:, 1:]
    seen = np.zeros_like(w); q = deque([(m['start'][0] // 4, m['start'][1] // 4)]); 
    if not ok[q[0][1], q[0][0]]: print(n, 'START BLOCKED')
    seen[q[0][1], q[0][0]] = 1
    for a in m.get('acts_from', []): q.append((a[0] // 4, a[1] // 4)); seen[a[1] // 4, a[0] // 4] = 1
    while q:
        x, y = q.popleft()
        for a, b in ((1, 0), (-1, 0), (0, 1), (0, -1)):
            i, j = x + a, y + b
            if 0 <= i < W and 0 <= j < H and ok[j, i] and not seen[j, i]: seen[j, i] = 1; q.append((i, j))
    lost = ok & ~seen; print(n, 'reached', int(seen.sum()), 'cut off', int(lost.sum()))
    if lost.sum() > 20: ys, xs = np.where(lost); print('  e.g.', sorted({(int(x) * 4 // 60 * 60, int(y) * 4 // 60 * 60) for x, y in zip(xs, ys)})[:14])
    for d in m.get('doors', []): 
        r = d.get('r', 17) // 4; y, x = d['y'] // 4, d['x'] // 4; print('  door', d['label'], bool(seen[max(0, y - r):y + r, max(0, x - r):x + r].any()))
    for f in m.get('folk', []):
        for x, y in f.get('path') or ([] if f.get('hide') or f.get('dy') else [(f['x'], f['y'])]):
            if not w[int(y) // 4, int(x) // 4]: print('  person off the floor', f['r'], x, y)
        if f.get('path'):
            (a, b), (c, d) = f['path'][:2]
            for k in range(41):
                x, y = a + (c - a) * k / 40, b + (d - b) * k / 40
                if not w[int(y) // 4, int(x) // 4]: print('  path blocked', f['r'], int(x), int(y)); break
