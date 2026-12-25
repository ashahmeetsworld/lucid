"""render.py <outdir> [track ...]: draws every stem as a seamless loop, checks it, writes mp3 + score.json"""
import sys, json, subprocess, os, time
import numpy as np, soundfile as sf
from synth import SR
from tracks import ALL, swell
PADS = int(.1 * SR)  # each file carries .1 s of the loop's own end before it and start after it, so mp3 padding can't leave a gap
MONO = ('kick', 'bass', 'heart')
SUSTAIN = ('pad', 'tune', 'lounge', 'dust', 'groan', 'deep', 'arp', 'lead')
# level of each stage into the glue, set from measure.py so calm sits lowest and chaos highest
TRIM = json.load(open(os.path.join(os.path.dirname(__file__), 'trim.json')))
BUS = {'kick': 'beat', 'heart': 'beat', 'bass': 'low'}
out = sys.argv[1]; names = sys.argv[2:] or list(ALL)
os.makedirs(out + '/wav', exist_ok=True)
sp = out + '/score.json'
score = json.load(open(sp)) if os.path.exists(sp) else {}


def save(name, x, wrap, kbps):
    if wrap:
        x = np.concatenate([x[-PADS:], x, x[:PADS]])
    w = f'{out}/wav/{name}.wav'
    sf.write(w, x.astype(np.float32), SR, subtype='FLOAT')
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', w, '-c:a', 'libmp3lame', '-b:a', f'{kbps}k', f'{out}/{name}.mp3'], check=True)


for t in names:
    t0 = time.time()
    B, stems, mix = ALL[t]()
    info = {}
    used = {k for m in mix for k in m} | {'frz', 'frz2'}
    for k, x in stems.items():
        assert k in used, k
        pk = np.abs(x).max()
        g = max(1.0, pk / .95)  # keep room in the file, the score puts the level back
        mono = k.startswith(MONO)
        # seam: the step from the last sample to the first against the usual step in the loop
        step = np.abs(np.diff(x[:, 0]))
        seam = abs(x[0, 0] - x[-1, 0]) / (np.percentile(step, 99.9) + 1e-9)
        save(f'{t}-{k}', (x.mean(1) if mono else x) / g, True, 96 if mono else 128)
        info[k] = dict(bars=len(x) // (4 * B), g=round(g, 4), bus=next((v for p, v in BUS.items() if k.startswith(p)), 'air' if k.startswith(SUSTAIN) else 'open' if k.startswith('frz') else 'beat'),
                       hold=k.startswith(SUSTAIN) or k.startswith('frz'))
        print(f'{t:7}{k:9} bars {info[k]["bars"]:3} peak {pk:.2f} rms {20*np.log10(np.sqrt((x**2).mean())+1e-9):6.1f} seam {seam:.2f}')
    x = swell(B)
    save(f'{t}-swell', x / max(1, np.abs(x).max() / .95), False, 128)
    score[t] = dict(beat=B / SR, bpm=round(60 * SR / B, 1), pad=PADS / SR, stems=info, mix=mix,
                    frz=[None] * 3 if 'frz' not in stems else ['frz', 'frz', 'frz2' if 'frz2' in stems else 'frz'], trim=TRIM[t], land=2 * B / SR)
    json.dump(score, open(sp, 'w'), indent=1)
    print(t, round(time.time() - t0, 1), 's')
