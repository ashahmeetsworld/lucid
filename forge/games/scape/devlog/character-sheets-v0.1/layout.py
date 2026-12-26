"""Scape dev log sheets: the shared layout (characters and monsters use the same one). 1920x1080, whole-number sprite scale.
import it, build a list of pages, call save(pages). shot.js turns the html into png."""
import os
from PIL import Image
W,H,M=1920,1080,110
FONTS='<link rel=stylesheet href="https://fonts.googleapis.com/css2?family=Silkscreen:wght@400;700&family=Unbounded:wght@600;800;900&family=Inter:wght@400;500&display=block">'
CSS='''<style>*{box-sizing:border-box;margin:0}html,body{width:1920px;height:1080px;overflow:hidden;background:#0a0912;color:#F3F1F8;font-family:Inter,sans-serif;position:relative}
img{image-rendering:pixelated;display:block}
h1,h2{font-family:Unbounded;font-weight:800;color:#fff;letter-spacing:-.01em;text-shadow:0 0 14px rgba(124,247,255,.35),0 0 40px rgba(143,123,255,.35),0 6px 30px rgba(0,0,0,.8)}
h1{font-size:150px;line-height:1}h2{font-size:84px;line-height:1.02}
p.s{font-size:38px;line-height:1.4;color:rgba(243,241,248,.9);text-shadow:0 2px 10px #000}
.beam{position:absolute;width:10px;border-radius:8px;background:linear-gradient(180deg,#7CF7FF,#8F7BFF 50%,#FF6BD6);box-shadow:0 0 24px rgba(143,123,255,.8)}
.glow{position:absolute;border-radius:50%;background:radial-gradient(closest-side,rgba(143,123,255,.30),rgba(124,247,255,.10) 55%,transparent)}
.pick{position:relative}.pick:before{content:"";position:absolute;inset:-34px;border-radius:50%;background:radial-gradient(closest-side,rgba(124,247,255,.62),rgba(143,123,255,.28) 60%,transparent)}.pick img{position:relative}
.row{display:flex;align-items:flex-end}.sw{display:flex;gap:10px;justify-content:center;margin-top:34px}.sw i{width:44px;height:44px;border-radius:9px}
.wm{display:flex;align-items:center;font-family:Unbounded;font-weight:800;font-size:44px;color:#F1F0F7}.wm i{display:inline-block;width:9px;height:58px;margin:0 6px;border-radius:3px;background:linear-gradient(#7CF7FF,#8F7BFF,#FF6BD6);box-shadow:0 0 18px #8F7BFF,0 0 40px rgba(255,107,214,.6)}
.pxw{position:relative;display:inline-block;font-family:Silkscreen;font-weight:700;font-size:230px;line-height:.9;letter-spacing:.02em;transform:scaleY(1.15);transform-origin:50% 80%}
.pxw .o{color:#0d1a1a;-webkit-text-stroke:22px #0d1a1a}
.pxw .f{position:absolute;left:0;top:0;background:linear-gradient(180deg,#fff 0%,#fff 50%,#BFF3E2 62%,#5FD3B4 82%,#3FA894 100%);-webkit-background-clip:text;background-clip:text;color:transparent;filter:drop-shadow(0 0 12px rgba(120,230,200,.5))}
.dlv{font-family:Silkscreen;font-weight:700;font-size:60px;letter-spacing:.08em;color:#fff;text-shadow:0 0 12px rgba(255,255,255,.35),0 4px 18px rgba(0,0,0,.85)}</style>'''
HEAD='<!doctype html><html><head><meta charset=utf-8>'+FONTS+CSS+'</head><body>'
WM='<div class="wm" style="position:absolute;%s">LUC<i></i>D</div>'
SHADE='<div style="position:absolute;inset:0;background:linear-gradient(0deg,rgba(5,4,12,.95) 0%,rgba(5,4,12,.7) 26%,rgba(5,4,12,0) 52%)"></div>'
def spr(f,k,pick=False,flip=False):
    """a sprite at k times its real size; pick = the glow behind the chosen one"""
    w,h=Image.open(f).size;return f'<div class="{"pick" if pick else ""}"><img src="{f}" style="width:{w*k}px;height:{h*k}px{";transform:scaleX(-1)" if flip else ""}"></div>'
def row(items,gap=60,between=False,width=None):
    s=f'justify-content:{"space-between" if between else "center"};gap:{0 if between else gap}px'+(f';width:{width}px' if width else '')
    return f'<div class="row" style="{s}">'+''.join(items)+'</div>'
def page(title,body,sub='',glow=(1500,900),gap=26):
    """headline top left, the pictures centred in what's left"""
    t=250 if title else 0
    hd=f'<div class="beam" style="left:{M}px;top:96px;height:{150 if sub else 110}px"></div><div style="position:absolute;left:{M+40}px;top:104px"><h2>{title}</h2>'+(f'<p class="s" style="margin-top:14px">{sub}</p>' if sub else '')+'</div>' if title else ''
    return HEAD+f'<div class="glow" style="left:{(W-glow[0])//2}px;top:{t+(H-t-glow[1])//2}px;width:{glow[0]}px;height:{glow[1]}px"></div>{hd}<div style="position:absolute;left:0;right:0;top:{t}px;bottom:{70 if title else 0}px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:{gap}px">{body}</div></body></html>'
def bleed(f,k,title='',x=50,y=50,extra=''):
    """a full-page game picture at k times its real size"""
    w,h=Image.open(f).size;t=f'<div style="position:absolute;left:{M}px;bottom:{M-20}px"><h1>{title}</h1></div>' if title else ''
    return HEAD+f'<img src="{f}" style="position:absolute;left:{round((W-w*k)*x/100)}px;top:{round((H-h*k)*y/100)}px;width:{w*k}px;height:{h*k}px">{SHADE if t or extra else ""}{t}{extra}</body></html>'
def cover(f,k,line,x=50,y=50):
    return bleed(f,k,'',x,y,WM%f'left:{M}px;top:{M-20}px'+f'<div style="position:absolute;left:{M}px;bottom:{M-10}px"><div class="dlv">DEV LOG</div><div class="pxw" style="margin-top:30px"><span class="o">SCAPE</span><span class="f">SCAPE</span></div><p class="s" style="margin-top:40px">{line}</p></div>')
def save(P,out='pages'):
    os.makedirs(out,exist_ok=True)
    for i,s in enumerate(P):open(f'p{i+1:02d}.html','w').write(s)
    print(len(P),'pages')
