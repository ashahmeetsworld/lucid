# Rebuilt 11 Dec 2026 (original lost with /tmp): adds the Dungeon Mode button under Continue and the dungeon page inline,
# sets the <title>. usage: python3 menu_dng.py IN OUT "Title"
import sys, re, base64
i, o, title = sys.argv[1], sys.argv[2], sys.argv[3]
t = open(i).read()
def rep(a, b):
    global t; assert t.count(a) == 1, (t.count(a), a[:80]); t = t.replace(a, b)
rep('<button data-m="cont">Continue</button>', '<button data-m="cont">Continue</button>\n    <button data-m="dng">Dungeon Mode</button>\n    <button data-m="jump">Jump to a story beat</button>')
t = re.sub(r'<title>.*?</title>', '<title>%s</title>' % title, t, count=1)
d = open('/mnt/project-files/scape/dungeon/scape-dungeon-v0.4.html', 'rb').read()
js = r"""
<script>
function openDungeon() {
  if (document.getElementById('dngFrame')) return;
  const fr = document.createElement('iframe'); fr.id = 'dngFrame';
  fr.style.cssText = 'position:fixed;inset:0;width:100vw;height:100vh;border:0;z-index:99999;background:#000';
  fr.srcdoc = new TextDecoder().decode(Uint8Array.from(atob(document.getElementById('dngSrc').textContent.trim()), c => c.charCodeAt(0)));
  document.body.appendChild(fr); try { if (window.S20 && S20.hold) S20.hold(true); } catch (e) {}
  fr.addEventListener('load', () => { try { fr.contentWindow.focus(); } catch (e) {} });
}
addEventListener('message', e => { if (e.data === 'scape-dungeon-exit') { const f = document.getElementById('dngFrame'); if (f) f.remove(); try { if (window.S20 && S20.hold) S20.hold(false); } catch (er) {} focus(); } });
</script>
"""
blk = '<script type="text/plain" id="dngSrc">' + base64.b64encode(d).decode() + '</script>\n'
k = t.rindex('</body>'); t = t[:k] + js + blk + t[k:]
open(o, 'w').write(t); print('menu_dng ok', len(t))
