# weld the "stuck with nothing on screen" fix (Ashah's photo at the goat climb, 25 Dec 2026 5:05pm AEDT): python3 weldS.py <in.html> <out.html>
# Goes after the last module. Patches any built page and carries nothing else.
import sys
s = open(sys.argv[1], encoding='utf-8').read(); assert 'STUCK FIX S' not in s
a = "window.__slot = {SLOT, slotKey, slotCur, slotUse, slotFilled, slotLabel, ev: s => eval(s)};\n"; assert s.count(a) == 1
new = r"""// STUCK FIX S. A speech box sits by whoever is speaking. When the view looks away from them (the goats on the climb in ep 11), that spot is off the
// screen: the talk waits for an Enter nobody can see, and the boy can't move. Any box that would be cut off now sits along the bottom of the picture.
{ const p0 = placeTalk; placeTalk = function (cx, cy) { p0(cx, cy); if (!talk.on) return; const h = talkEl.offsetHeight, top = parseFloat(talkEl.style.top), left = parseFloat(talkEl.style.left), w = talkEl.offsetWidth;
    if (!h || top >= 0 && top + h <= innerHeight && left >= 0 && left + w <= innerWidth) return; const r = cv.getBoundingClientRect(), b = Math.min(innerHeight, r.bottom);
    talkEl.style.left = Math.round(Math.max(0, r.left + r.width / 2 - w / 2)) + 'px'; talkEl.style.top = Math.round(Math.max(0, b - h - 18)) + 'px'; talkEl.classList.add('notail'); talkEl.classList.remove('below'); }; }
// The net under eps 9 to 13: a scene that holds the boy but has nothing left to play and nobody talking lets go after 10 seconds, camera and all.
{ const N = {t: 0, x: 0, y: 0}, u0 = update; update = function (rdt) { u0(rdt); if (!X39.busy) { N.t = 0; return; }
    if (scene !== 'wild' || TITLE || cut || convo || pending || blackout > 0 || X40.mine || X6t.game || CARRY.on || uiOpen() || !has4() || has5() && r5().done13 || Math.hypot(hero.x - N.x, hero.y - N.y) > 1) { N.t = 0; N.x = hero.x; N.y = hero.y; return; }
    N.t += Math.min(rdt, .1); if (N.t > 10) { N.t = 0; X39.busy = false; X38.pan = null; X39.sit = X39.lie = null; questSync(); } }; }
"""
open(sys.argv[2], 'w', encoding='utf-8').write(s.replace(a, new + a))
