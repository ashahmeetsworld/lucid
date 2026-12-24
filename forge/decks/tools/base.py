import random, json
def brush(w,h,color,seed=1,op=1):
    r=random.Random(seed); pts=[]
    n=18
    for i in range(n+1):
        x=w*i/n; pts.append((x+r.uniform(-8,8), r.uniform(0,h*0.22)))
    pts.append((w+r.uniform(10,40),h*0.45))
    for i in range(n,-1,-1):
        x=w*i/n-h*0.25; pts.append((x+r.uniform(-8,8), h-r.uniform(0,h*0.22)))
    pts.append((-r.uniform(10,50),h*0.6))
    # spikes
    sp=''
    for k in range(10):
        y=r.uniform(h*0.15,h*0.85); x0=r.choice([0,w]); L=r.uniform(40,140)*(1 if x0 else -1)
        sp+=f'<polygon points="{x0},{y-3} {x0+L},{y+r.uniform(-6,6)} {x0},{y+3}" fill="{color}"/>'
    p=' '.join(f'{x:.0f},{y:.0f}' for x,y in pts)
    return f'<svg width="{w}" height="{h}" viewBox="-60 0 {w+120} {h}" style="overflow:visible;opacity:{op}"><polygon points="{p}" fill="{color}"/>{sp}</svg>'

SCALE_JS='''<script>
(function(){var r=location.search.indexOf('render')>-1;function f(){document.documentElement.style.setProperty('--z',r?1:Math.min(1,innerWidth/1920))}f();addEventListener('resize',f)})();
</script>'''
def page(html_pages, css, title, fonts, desc):
    body=''.join(f'<section class="s" id="p{i+1}">{h}</section>\n' for i,h in enumerate(html_pages))
    return f'''<!doctype html><html lang="en-AU"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>{title}</title><meta name="claude:search" content="{desc}">
<link href="https://fonts.googleapis.com/css2?{fonts}&display=swap" rel="stylesheet">
<style>html,body{{margin:0;background:#000;color-scheme:dark}}*{{box-sizing:border-box;margin:0;padding:0}}
.s{{position:relative;width:1920px;height:1080px;overflow:hidden;zoom:var(--z,1);margin:0 auto 0}}
.s>*{{position:absolute}} a{{color:inherit;text-decoration:none}} img.px{{image-rendering:pixelated}}
{css}</style></head><body>{body}{SCALE_JS}</body></html>'''
