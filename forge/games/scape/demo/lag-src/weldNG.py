# NEW GAME FREEZE FIX NG (25 Dec 2026). python3 weldNG.py <in.html> <out.html>
# The cliff country's working memory (X39) was only filled in when a save was LOADED. A New Game played without a reload froze the whole game
# as soon as the cliffs came into the drawing range (the west road by the first haven). It now starts filled in. cd is left out on purpose: step39 resets on it.
import sys
s = open(sys.argv[1], encoding='utf-8').read(); assert 'NEW GAME FREEZE FIX NG' not in s
a = "const X39 = {}; const reset39 = () =>"
assert s.count(a) == 1, s.count(a)
s = s.replace(a, "/* NEW GAME FREEZE FIX NG */ const X39 = {busy: false, lost: 0, sil: null, vol: null, pan: 0, panT: 0, sit: null, rsit: null, lie: null, fly: [], stuck: [], eyes: [], give: 0, seen: {}, py: null, save: null, warm: 0, bed: 0, fireT: 0}; const reset39 = () =>")
open(sys.argv[2], 'w', encoding='utf-8').write(s)
