# Scape ear v0.1 (listening harness)
- `ear.py file...` prints JSON per clip: what YAMNet (AudioSet, 521 classes) hears, a 1024-d fingerprint, and warmth/brightness/noise/loudness/key/tempo.
- Model code: tensorflow/models research/audioset/yamnet (Apache-2.0). Weights: https://storage.googleapis.com/audioset/yamnet.h5 (put in this folder, not committed).
- Run: `uv run --python 3.12 --with tensorflow-cpu --with tf_keras --with librosa --with soundfile python ear.py a.mp3 b.mp3`
- refs/: measurements of his reference tracks (numbers only; the audio stays on his PC, never in the repo or game).
