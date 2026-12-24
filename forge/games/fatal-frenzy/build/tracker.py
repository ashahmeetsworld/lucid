# Fatal Frenzy live tracker (from Scape). tracker.json -> this script -> /home/claude/fftracker/index.html -> one artifact, republished each round.
import json,html
d=json.load(open('/home/claude/lucid/forge/games/fatal-frenzy/build/tracker.json'))
e=html.escape
ic={'done':'✓','doing':'●','todo':'○'}
steps=''.join(f'<li class="{s}"><span>{ic[s]}</span>{e(t)}</li>' for s,t in d['now_steps'])
done=''.join(f'<li><span>✓</span>{e(a)}<em>{e(v)}{(" · "+e(s)) if s else ""}</em></li>' for a,v,s in d['done'])
also=''.join(f'<li class="{s}"><span>{ic[s]}</span>{e(t)}</li>' for s,t in d.get('also_now',[]))
nxt=''.join(f'<li><span>○</span>{e(x)}</li>' for x in d['next'])
page=f'''<!DOCTYPE html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Fatal Frenzy · build tracker</title>
<style>body{{margin:0;background:#0e0d16;color:#ece6ff;font:16px/1.5 system-ui,sans-serif}}main{{max-width:760px;margin:0 auto;padding:28px 20px}}
h1{{font-size:22px;margin:0 0 4px}}.u{{color:#9a93b8;font-size:13px;margin-bottom:24px}}h2{{font-size:13px;letter-spacing:.12em;text-transform:uppercase;color:#f2d27a;margin:26px 0 10px}}
.now{{background:#1b1830;border:1px solid #3a3360;border-radius:12px;padding:16px 18px}}.now b{{font-size:18px}}ul{{list-style:none;margin:0;padding:0}}li{{padding:7px 0;border-bottom:1px solid #221f36;display:flex;gap:10px;align-items:baseline}}
li span{{width:18px;flex:none;text-align:center}}li em{{margin-left:auto;color:#9a93b8;font-style:normal;font-size:13px;white-space:nowrap}}
.done span,.d span{{color:#7be0a0}}.doing{{color:#fff;font-weight:600}}.doing span{{color:#f2d27a}}.todo{{color:#9a93b8}}.n li{{color:#b9b2d6}}</style></head>
<body><main><h1>Fatal Frenzy · build</h1><div class="u">Updated {e(d['updated'])} · shipped to Catalyst after every round</div>
<h2>Working on now</h2><div class="now"><b>{e(d['now'])}</b><ul>{steps}</ul></div>{('<div class="now" style="margin-top:10px"><b>Alongside</b><ul>'+also+'</ul></div>') if also else ''}
<h2>Finished</h2><ul class="d">{done}</ul><h2>Still to come</h2><ul class="n">{nxt}</ul></main></body></html>'''
open('/home/claude/fftracker/index.html','w').write(page)
