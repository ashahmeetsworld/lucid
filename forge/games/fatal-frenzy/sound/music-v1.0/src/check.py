"""check.py <outdir> <track>: is every loop seamless after mp3, and in time with its neighbours?"""
import sys, json, subprocess, numpy as np
d = f'{sys.argv[1]}/{sys.argv[2]}'; sc = json.load(open((sys.argv[3] if len(sys.argv) > 3 else d) + '/score.json'))[sys.argv[2]]; bad = 0
import soundfile as sf
for k, st in sc['stems'].items():
    f = f'{d}/{sys.argv[2]}-{k}'
    raw = subprocess.run(['ffmpeg', '-v', 'error', '-i', (sys.argv[3] + '/' + sys.argv[2] + '-' + k + '.ogg') if len(sys.argv) > 3 else f + '.mp3', '-ac', '1', '-f', 'f32le', '-'], capture_output=True).stdout
    x = np.frombuffer(raw, '<f4').copy(); w = sf.read(f'{d}/wav/{sys.argv[2]}-{k}.wav')[0]; w = w.mean(1) if w.ndim > 1 else w
    p = 4800; n = round(st['bars'] * 4 * sc['beat'] * 48000); assert len(w) >= n + 2 * p
    a, b = x[p:p + 4800].copy(), x[p + n:p + n + 4800].copy()
    r = np.arange(960) / 960; x[p + n - 960:p + n] = x[p + n - 960:p + n] * (1 - r) + x[p - 960:p] * r  # the join music.js makes on load
    # play the join as the game will (end of the loop straight into its start) and look for a click:
    # the sharpest corner within 2 ms of the join, against the sharpest corner anywhere else in the loop
    lap = np.concatenate([x[p + n // 2:p + n], x[p:p + n // 2]]); corner = np.abs(np.diff(lap, 2)); j = n - n // 2
    click = corner[j - 100:j + 100].max() / (max(corner[:j - 200].max(), corner[j + 200:].max()) + 1e-9)
    # and the mp3 must be the same shape on both sides of the join
    err = 20 * np.log10((np.abs(a - b).max() + 1e-6) / np.abs(x).max())
    # slide the whole loop against the original to see if it is early or late
    c = np.fft.irfft(np.conj(np.fft.rfft(w[p:p + n])) * np.fft.rfft(x[p:p + n]), n); lag = int(np.argmax(c)); B = round(sc['beat'] * 48000); lag = (lag + B // 2) % B - B // 2  # a steady kick matches itself on every beat
    # a join is fine if it's no sharper than an ordinary drum hit (the market's slam lands right on the join); 5 samples is a tenth of a millisecond
    ok = click < 1.2 and err < (-6 if len(sys.argv) > 3 else -12) and abs(lag) <= 5; bad += not ok
    if not ok: print(sys.argv[2], k, f'click {click:.2f} err {err:.0f} dB lag {lag}')
print(sys.argv[2], len(sc['stems']), 'stems,', bad, 'bad')
