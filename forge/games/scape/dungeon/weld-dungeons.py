import base64,sys
src=open('/home/claude/lucid/forge/platform/builds/scape/0.35.3/index.html').read()
sml=open('/home/claude/smell-v0.1.1.html','rb').read()
add='''<script type="text/plain" id="smlSrc">'''+base64.b64encode(sml).decode()+'''</script>
<script>
// v0.35.4 · Dungeon Mode gains a Dungeons list (his 19 Dec call: Arena + Dungeons). Title menu untouched.
(function () {
  const arena = openDungeon, opts = [['Arena', 'dngSrc'], ['Smell dungeon · entrance + room 1 (test, 6/10)', 'smlSrc']];
  let sel = 0, el = null;
  function close() { if (el) { el.remove(); el = null; window.__dngPickKey = null; } }
  function draw() { el.querySelectorAll('button').forEach((b, i) => { b.style.outline = i === sel ? '2px solid #f2d27a' : 'none'; }); }
  function go(i) { close(); const id = opts[i][1]; if (id === 'dngSrc') return arena();
    if (document.getElementById('dngFrame')) return;
    const fr = document.createElement('iframe'); fr.id = 'dngFrame';
    fr.style.cssText = 'position:fixed;inset:0;width:100vw;height:100vh;border:0;z-index:99999;background:#000';
    fr.srcdoc = new TextDecoder().decode(Uint8Array.from(atob(document.getElementById(id).textContent.trim()), c => c.charCodeAt(0)));
    document.body.appendChild(fr); try { if (window.S20 && S20.hold) S20.hold(true); } catch (e) {}
    fr.addEventListener('load', () => { try { const d = fr.contentDocument, row = d.querySelector('#pause .row');
      if (row && !d.getElementById('toTitle2')) { const b = d.createElement('button'); b.className = 'btn'; b.id = 'toTitle2'; b.textContent = 'Back to title';
        b.onclick = () => window.postMessage('scape-dungeon-exit', '*'); row.appendChild(b); }
      fr.contentWindow.focus(); } catch (e) {} });
  }
  function key(e) { if (!el) return; e.stopImmediatePropagation(); e.preventDefault();
    if (e.key === 'ArrowUp' || e.key === 'w') sel = (sel + opts.length - 1) % opts.length;
    else if (e.key === 'ArrowDown' || e.key === 's') sel = (sel + 1) % opts.length;
    else if (e.key === 'Enter' || e.key === ' ') return go(sel);
    else if (e.key === 'Escape') return close();
    draw(); }
  openDungeon = function () { if (el || document.getElementById('dngFrame')) return; sel = 0;
    el = document.createElement('div'); el.id = 'dngPick';
    el.style.cssText = 'position:fixed;inset:0;z-index:99998;background:rgba(6,6,14,.88);display:flex;flex-direction:column;align-items:center;justify-content:center;gap:14px;font:16px monospace;color:#e8e4ff';
    el.innerHTML = '<div style="letter-spacing:3px;margin-bottom:8px">DUNGEON MODE</div>' + opts.map((o, i) => '<button data-i="' + i + '" style="min-width:420px;padding:12px 18px;background:#1b1930;color:#f2f4ff;border:1px solid #4a4470;font:15px monospace;cursor:pointer">' + o[0] + '</button>').join('') + '<div style="opacity:.6;font-size:12px;margin-top:6px">Enter to pick · Esc to go back</div>';
    el.querySelectorAll('button').forEach(b => b.onclick = () => go(+b.dataset.i));
    document.body.appendChild(el); window.__dngPickKey = key; draw(); };
})();
</script>
'''
i=src.rfind('</body>'); assert i>0
out=src[:i]+add+src[i:]
h=out.find('<head>'); assert h>0
out=out[:h+6]+"<script>addEventListener('keydown', e => { if (window.__dngPickKey) window.__dngPickKey(e); }, true);</script>"+out[h+6:]
out=out.replace('demo v0.35.3</div>','demo v0.35.4</div>',1)
open('/home/claude/weld/index-0.35.4.html','w').write(out); print(len(out))
