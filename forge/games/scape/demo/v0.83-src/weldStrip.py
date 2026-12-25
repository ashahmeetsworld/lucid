# weldStrip.py <in.html> <out.html> [ver]: the dark green strip standing on the empty beach at (5066, 3480) before the harbour is there. The quay's edge colour now waits for the harbour.
import sys,re
a,out=sys.argv[1:3];s=open(a).read()
O="const c = w0(ci, cj); if (!c || !c.data || !(ci === 19 || ci === 21) || cj < 13 || cj > 14 || c.q8) return c;"
N=O.replace("|| c.q8) return c;","|| c.q8 || !(pre47() || has8())) return c;")
if N not in s:assert s.count(O)==1;s=s.replace(O,N)
T='// ---- dawn isn\'t only on the sea:'
K='''// the same four pieces of ground are painted again when the harbour comes (or a save from before it is loaded), or sand would show down the quay's edges
{ let on = null; const w0 = wlChunk; wlChunk = function (ci, cj, m) { if ((ci === 19 || ci === 21) && (cj === 13 || cj === 14)) { const v = !!(pre47() || has8()); if (v !== on) { on = v; for (const C of [WL_CDAY, WL_CC]) for (const k of [...C.keys()]) if (/^(19|21),1[34](,|$)/.test(k)) C.delete(k); } } return w0(ci, cj, m); }; }
'''
if K not in s:assert s.count(T)==1;s=s.replace(T,K+T)
if len(sys.argv)>3:
 m=re.findall(r'demo v0\.99[.\d]*</div>',s);assert len(m)==1;s=s.replace(m[0],f'demo v{sys.argv[3]}</div>')
open(out,'w').write(s)
