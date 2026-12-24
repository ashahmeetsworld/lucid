"""Scape listening harness ("the ear") v0.2
YAMNet (AudioSet, 521 sound classes) for what a clip sounds like + a 1024-d fingerprint,
plus librosa measurements for warmth, brightness, harshness, loudness, key and tempo.
Usage: python ear.py file1 [file2 ...] > report.json
"""
import sys, json, os, csv
import numpy as np
os.environ.setdefault("TF_CPP_MIN_LOG_LEVEL", "3")
HERE = os.environ.get("EAR_MODELS", os.path.dirname(os.path.abspath(__file__)))
sys.path.insert(0, HERE)
import librosa
import tensorflow as tf
import params as yp, yamnet as ym

_P = yp.Params()
_M = ym.yamnet_frames_model(_P)
_M.load_weights(os.path.join(HERE, "yamnet.h5"))
_C = [r["display_name"] for r in csv.DictReader(open(os.path.join(HERE, "yamnet_class_map.csv")))]
KEYS = ["C", "C#", "D", "D#", "E", "F", "F#", "G", "G#", "A", "A#", "B"]
MAJ = np.array([6.35, 2.23, 3.48, 2.33, 4.38, 4.09, 2.52, 5.19, 2.39, 3.66, 2.29, 2.88])
MIN = np.array([6.33, 2.68, 3.52, 5.38, 2.60, 3.53, 2.54, 4.75, 3.98, 2.69, 3.34, 3.17])


def key_of(chroma):
    c = chroma.mean(1)
    best = None
    for i in range(12):
        for name, prof in (("maj", MAJ), ("min", MIN)):
            r = np.corrcoef(c, np.roll(prof, i))[0, 1]
            if best is None or r > best[0]:
                best = (r, f"{KEYS[i]} {name}")
    return best[1], round(float(best[0]), 2)


def listen(path, max_s=120):
    y, sr = librosa.load(path, sr=16000, mono=True, duration=max_s)
    # v0.2: hear every clip at the same level (-20 dBFS), so a quiet in-game level is not misheard as noise
    y = y * (10 ** (-20 / 20) / (np.sqrt(np.mean(y ** 2)) + 1e-9))
    scores, emb, _ = _M(np.clip(y, -1, 1).astype(np.float32))
    s = scores.numpy().mean(0)
    top = [(_C[i], round(float(s[i]), 3)) for i in np.argsort(s)[::-1][:6]]
    y2, sr2 = librosa.load(path, sr=44100, mono=True, duration=max_s)
    S = np.abs(librosa.stft(y2, n_fft=4096, hop_length=1024)) ** 2
    f = librosa.fft_frequencies(sr=sr2, n_fft=4096)
    tot = S.sum() + 1e-12
    band = lambda a, b: float(S[(f >= a) & (f < b)].sum() / tot)
    cent = librosa.feature.spectral_centroid(S=np.sqrt(S), sr=sr2)[0]
    flat = librosa.feature.spectral_flatness(S=np.sqrt(S))[0]
    rms = librosa.feature.rms(y=y2)[0]
    db = 20 * np.log10(rms + 1e-9)
    loud = float(20 * np.log10(np.sqrt(np.mean(y2 ** 2)) + 1e-9))
    chroma = librosa.feature.chroma_cqt(y=y2, sr=sr2, hop_length=4096)
    k, kc = key_of(chroma)
    tempo = float(np.atleast_1d(librosa.beat.beat_track(y=y2, sr=sr2)[0])[0])
    onset = librosa.onset.onset_strength(y=y2, sr=sr2)
    return {
        "file": os.path.basename(path),
        "hears": top,
        "fingerprint": [round(float(v), 4) for v in emb.numpy().mean(0)],
        "warmth_low_share": round(band(20, 300), 3),   # share of energy below 300 Hz
        "mid_share": round(band(300, 2000), 3),
        "bright_share": round(band(4000, 22050), 4),  # share above 4 kHz (squeak/hiss zone)
        "centroid_hz": int(np.median(cent)),            # 'brightness'; warm lo-fi ~ 600-1500
        "noisiness": round(float(np.median(flat)), 4),  # 0 = tonal, 1 = white noise (static/whir)
        "loudness_dbfs": round(loud, 1),
        "dynamics_db": round(float(np.percentile(db, 95) - np.percentile(db, 10)), 1),
        "busyness": round(float(np.mean(onset)), 2),     # onset density; low = calm
        "key": k, "key_conf": kc, "tempo_bpm": round(tempo),
    }


def cos(a, b):
    a, b = np.array(a), np.array(b)
    return float(a @ b / (np.linalg.norm(a) * np.linalg.norm(b) + 1e-9))


if __name__ == "__main__":
    out = [listen(p) for p in sys.argv[1:]]
    json.dump(out, sys.stdout, indent=1)
