"""small.py <workdir> <gamedir>: the same loops as small Opus files for the game, plus their score.json.
stems/ stays as the full-quality set. Rates: lows are single-channel and need little; wide, shimmering layers get the most.
A loop whose second half is the same as its first is stored once."""
import sys, os, json, subprocess
import numpy as np, soundfile as sf
from concurrent.futures import ThreadPoolExecutor
RATE = [('kick', 36), ('heart', 28), ('bass', 36), ('dust', 32), ('groan', 32), ('deep', 32), ('pad', 40), ('swell', 48), ('frz', 56), ('halves', 56)]
W, G = sys.argv[1:3]; P = 4800
os.makedirs(G, exist_ok=True)
score = {t: json.load(open(f'{W}/{t}/score.json'))[t] for t in ('menu', 'breaks', 'sinks', 'splits')}


def one(a):
    t, k = a; w = f'{W}/{t}/wav/{t}-{k}.wav'; x, sr = sf.read(w, dtype='float32'); note = ''
    if k != 'swell':
        n = len(x) - 2 * P; h = n // 2; y = x[P:P + n]
        while score[t]['stems'][k]['bars'] % 2 == 0 and np.abs(y[:h] - y[h:2 * h]).max() < 1e-3 * np.abs(y).max():
            n, h = h, h // 2; y = y[:n]; score[t]['stems'][k]['bars'] //= 2; note = f' {t}-{k} stored once: {score[t]["stems"][k]["bars"]} bars\n'
        x = np.concatenate([y[-P:], y, y[:P]])
    r = next((v for p, v in RATE if k.startswith(p)), 48)
    ch = 1 if x.ndim == 1 else 2
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-f', 'f32le', '-ar', str(sr), '-ac', str(ch), '-i', '-', '-c:a', 'libopus', '-b:a', f'{r}k', f'{G}/{t}-{k}.ogg'], input=x.tobytes(), check=True)
    return note


with ThreadPoolExecutor(4) as ex:
    print(''.join(ex.map(one, [(t, k) for t in score for k in [*score[t]['stems'], 'swell']])), end='')
json.dump(score, open(G + '/score.json', 'w'), indent=1)
