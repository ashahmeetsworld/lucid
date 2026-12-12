# Fatal Frenzy sound v1.1 (sound test, 12 Dec 2026)
Redo of the rejected v1.0, following Scape's process: real recordings, scored, picked by ear on a sound test page.
- Source: Freesound, CC0 only (HQ previews). 25 searches from his brief, 202 candidates.
- Ear: tools/fs_ear.py (librosa: wet/tail, low, low-mid, high, air, centroid, flatness, rise) on each candidate's first event.
- His 4 refs are streaming tracks and could not be measured as audio, so scoring targets come from his brief words: wet, full low-mids, bright not harsh, synthetic, kicks yes, no hats/snares.
- tools/fs_pick2.py picks 7 per moment (light, heavy, special, launch, charge, invert incl. 3 reversed swells, finisher). tools/st_build.py trims, levels to -18 dBFS RMS, encodes and builds sound-test-v1.1.html from tpl.html.
- Next: his picks (IDs + levels) get wired into the toy. Credits: Freesound IDs in candidates.json.
- 12 Dec 23:45 his pick: Light = L1, 'needs to be more subby and less transient'. v1.3 adds L1a/b/c (tools/l1var.py).
