# Fatal Frenzy live tracker (from Scape's). tracker.json -> this script -> <out>/index.html -> one artifact, republished at every ship.
# Usage: python3 tracker.py [out folder]. The central thread owns it; how to update: TRACKER.md.
import html, json, os, sys

here = os.path.dirname(os.path.abspath(__file__))
out = sys.argv[1] if len(sys.argv) > 1 else '/tmp/fftracker'
d = json.load(open(os.path.join(here, 'tracker.json')))
e = html.escape
icon = {'done': '✓', 'doing': '●', 'todo': '○', 'wait': '?'}
word = {'done': 'Done', 'doing': 'Building now', 'todo': 'To do', 'wait': 'Waiting on you'}

def label(text, url=None):
    return f'<a href="{e(url)}">{e(text)}</a>' if url else e(text)

def section(s):
    rows = ''.join(
        f'<li class="{st}"><span role="img" aria-label="{word[st]}">{icon[st]}</span><p>{label(text, *url)}</p><em>{e(tag)}</em></li>'
        for st, text, tag, *url in s['items'])
    note = f'<p class="note">{e(s["note"])}</p>' if s['note'] else ''
    return f'<section><h2>{e(s["title"])}</h2>{note}<ul>{rows}</ul></section>'

run = [i for s in d['sections'] if s.get('run') for i in s['items']]
bar = ''.join(f'<i class="{i[0]}"></i>' for i in run)
count = sum(i[0] == 'done' for i in run)
page = f'''<!DOCTYPE html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>Fatal Frenzy build tracker</title>
<meta name="claude:search" content="Status tracker for the Fatal Frenzy game build: what is being built now, what is settled, which drafts sit behind an off switch, what is waiting on a decision, and what is finished.">
<style>:root{{color-scheme:dark}}*{{box-sizing:border-box}}body{{margin:0;background:#0b0f22;color:#eef2ff;font:16px/1.5 system-ui,sans-serif}}
main{{max-width:760px;margin:0 auto;padding:32px 20px 60px}}h1{{font-size:32px;line-height:1.1;margin:0}}.u,.note{{color:#a9b4d6;font-size:14px;margin:6px 0 0}}
.now{{background:#1433a8;border-radius:12px;padding:20px;margin:24px 0 8px}}.now b{{display:block;font-size:20px;line-height:1.3}}.bar{{display:flex;gap:4px;margin:16px 0 8px}}
.bar i{{flex:1;height:10px;border-radius:3px;background:#0b1c66}}.bar .done{{background:#57e6ff}}.bar .doing{{background:#ff6fb5}}.now small{{font-size:14px;color:#dbe4ff}}
h2{{font-size:20px;margin:34px 0 0}}ul{{list-style:none;margin:10px 0 0;padding:0}}li{{display:flex;gap:12px;padding:10px 0;border-bottom:1px solid #222b52;align-items:baseline}}
li p{{margin:0;flex:1;min-width:0}}li span{{width:16px;flex:none;text-align:center;font-weight:700;color:#a9b4d6}}li em{{font-style:normal;font-size:13px;color:#a9b4d6;flex:none}}
li.done span{{color:#57e6ff}}li.doing span,li.wait span{{color:#ff6fb5}}li.doing p{{font-weight:650}}a{{color:#8fe9ff;text-underline-offset:3px}}</style></head>
<body><main><h1>Fatal Frenzy build tracker</h1><p class="u">Updated {e(d['updated'])}</p>
<div class="now"><b>{e(d['now'])}</b><div class="bar" aria-hidden="true">{bar}</div><small>{count} of {len(run)} pieces in this run built</small></div>
{''.join(section(s) for s in d['sections'])}</main></body></html>'''
os.makedirs(out, exist_ok=True)
open(os.path.join(out, 'index.html'), 'w').write(page)
print(os.path.join(out, 'index.html'))
