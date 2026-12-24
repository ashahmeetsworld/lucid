# ---- v0.19 sound, first pass: the story's silent sound hook now plays the soft synthesised cues in s19.js
rep("function v17Audio(name, x, y) { /* sound hook (sound is off for now): 'drip', 'dust', 'hum', 'wires', 'fire', 'bell', 'letterbox', 'growl' */ }",
    "function v17Audio(name, x, y) { if (typeof s19Cue === 'function') s19Cue(name, x, y); }   // v0.19: soft synthesised cues (s19.js)")
print('patch_s19 ok')
