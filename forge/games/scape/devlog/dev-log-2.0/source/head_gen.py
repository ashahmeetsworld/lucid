# Scape · Dev Log 1.0 · Instagram carousel v1.0 (1080x1350). Lucid dev log look: Unbounded display, beam, chips, chromatic title.
import os
import sys
N=int(globals().get('NN',11))
LOG=globals().get('LOG','Dev log 1.0')
HEAD='''<!doctype html><html><head><meta charset=utf-8>
<link rel=stylesheet href="https://fonts.googleapis.com/css2?family=Unbounded:wght@600;800;900&family=Inter:wght@400;500;600&family=JetBrains+Mono:wght@500;700&display=swap">
<style>*{box-sizing:border-box;margin:0}html,body{width:1080px;height:1350px;overflow:hidden;background:#0a0912;color:#F3F1F8;font-family:Inter,sans-serif;position:relative}
.pix{image-rendering:pixelated}
.mono{font-family:'JetBrains Mono',monospace;letter-spacing:.14em;text-transform:uppercase}
.chip{display:inline-block;font:700 19px 'JetBrains Mono';padding:9px 14px;border:1.5px solid rgba(243,241,248,.35);margin-right:10px;background:rgba(5,4,12,.55)}
.chip.c{color:#7cf7ff;border-color:#7cf7ff}
.beam{width:8px;border-radius:8px;background:linear-gradient(180deg,#7cf7ff,#9b7bff 50%,#ff5fd0);box-shadow:0 0 24px rgba(155,123,255,.8)}
h1.big{font:900 150px/1 Unbounded;letter-spacing:.02em;text-shadow:-6px 0 rgba(124,247,255,.75),6px 0 rgba(255,95,208,.75)}
h2{font:800 66px/1.05 Unbounded;letter-spacing:-.01em}
p.b{font-size:31px;line-height:1.45;color:rgba(243,241,248,.78)}
.tile{border-radius:8px;overflow:hidden;background:#15131f;box-shadow:0 24px 60px rgba(0,0,0,.6);position:relative}
.tile img{width:100%;height:100%;object-fit:cover;display:block}
.tile.pick{box-shadow:0 0 0 4px #7cf7ff,0 24px 60px rgba(0,0,0,.6)}
.lab{font:700 18px 'JetBrains Mono';letter-spacing:.12em;text-transform:uppercase;color:rgba(243,241,248,.6);margin-top:14px}
.lab.on{color:#7cf7ff}
.foot{position:absolute;left:80px;right:80px;bottom:56px;display:flex;justify-content:space-between;font:500 17px 'JetBrains Mono';letter-spacing:.14em;text-transform:uppercase;color:rgba(243,241,248,.45)}
</style></head><body>'''
n=[0]
def foot(extra=''):
    n[0]+=1
    return f'<div class="foot"><span>Scape · {LOG}</span><span>{extra}{n[0]:02d} / {N:02d}</span></div></body></html>'
def bleed(img,chips,title,body,quote,pos='center',swipe=False,size=150):
    ch=''.join(f'<span class="chip{" c" if i==0 else ""}">{c}</span>' for i,c in enumerate(chips))
    return HEAD+f'''<img class="pix" src="src/{img}" style="position:absolute;inset:0;width:1080px;height:1350px;object-fit:cover;object-position:{pos}">
<div style="position:absolute;inset:0;background:linear-gradient(0deg,rgba(5,4,12,.97) 0%,rgba(5,4,12,.88) 36%,rgba(5,4,12,0) 66%),linear-gradient(180deg,rgba(5,4,12,.55),transparent 20%)"></div>
<div style="position:absolute;left:80px;right:80px;bottom:150px">
<div>{ch}</div>
<h1 class="big" style="margin-top:30px;font-size:{size}px">{title}</h1>
<p class="b" style="margin-top:28px;color:rgba(243,241,248,.9);text-shadow:0 2px 8px #000">{body}</p>
<div class="mono" style="margin-top:30px;font-size:18px;color:rgba(243,241,248,.6)">“{quote}”</div></div>'''+foot('Swipe → · ' if swipe else '')
def head(kicker,title,body):
    return f'''<div class="beam" style="position:absolute;left:80px;top:96px;height:{170 if body else 110}px"></div>
<div style="position:absolute;left:118px;top:90px;right:80px"><div class="mono" style="font-size:19px;color:#7cf7ff">{kicker}</div>
<h2 style="margin-top:18px">{title}</h2>{f'<p class="b" style="margin-top:20px;font-size:28px">{body}</p>' if body else ''}</div>'''
BG='<div style="position:absolute;inset:0;background:radial-gradient(800px 700px at 60% 65%,rgba(155,123,255,.14),transparent 65%),#0a0912"></div>'
def tile(img,w,h,lab,pick=False,pos='center',fit='cover'):
    return f'''<div style="width:{w}px"><div class="tile{' pick' if pick else ''}" style="width:{w}px;height:{h}px"><img class="pix" src="src/{img}" style="object-fit:{fit};object-position:{pos}"></div>
<div class="lab{' on' if pick else ''}">{lab}{' ✓' if pick else ''}</div></div>'''
def quote(q): return f'<div class="mono" style="position:absolute;left:80px;right:80px;bottom:110px;font-size:18px;color:rgba(243,241,248,.5)">“{q}”</div>'
S=[]
# 1 cover
S.append(bleed('green.png',['L—001','Dev log 1.0'],'SCAPE','Finding the look. How a boy, a ranch and the light of our first game came together.','i want the world to look much bigger',pos='38% center',swipe=True))
# 2 brief
S.append(HEAD+BG+'''<div class="beam" style="position:absolute;left:80px;top:360px;height:460px"></div>
<div style="position:absolute;left:130px;top:350px;right:80px"><div class="mono" style="font-size:20px;color:#7cf7ff">The brief</div>
<h2 style="font-size:116px;margin-top:30px;line-height:1.02">Big world.<br>Close moments.</h2>
<p class="b" style="margin-top:44px">Wide and open when he walks the land. Tight and intimate the moment he steps into a dungeon. Everything in this log is the search for that feel.</p></div>'''+quote('when u enter a dungeon it gets more intimate and close up')+foot())
# 3 hero rounds
g=''.join(tile(f'hr{i}.png',420,350,l,pk,fit='contain') for i,(l,pk) in enumerate([('Round 1 · Storybook',0),('Round 3 · Short + dusty',0),('Round 4 · Deeper',0),('In game · 8-way',1)]))
S.append(HEAD+BG+head('01 · The hero','Four rounds<br>to find him.','Curious, cheeky, brave but scared. Each pick fed the next round.')+f'<div style="position:absolute;left:80px;top:410px;display:grid;grid-template-columns:420px 420px;gap:26px 60px;margin-left:20px">{g}</div>'+foot())
# 4 face
g=''.join(tile(f'h4c{i}.png',290,412,l,pk,fit='cover') for i,(l,pk) in enumerate([('A · Soft',0),('B · Deeper',1),('C · Night rim',0)]))
S.append(HEAD+BG+head('01 · The hero','Flat to deep.','Same boy, three takes on the face and the light. Deeper won: a one-dot mouth and a fourth tone of shade.')+f'<div style="position:absolute;left:80px;top:500px;display:flex;gap:25px">{g}</div>'+quote('i quite like B')+foot())
# 5 home
S.append(bleed('house.png',['Section 02','Home'],'HOME','Wide and shallow, true to the house outside. Lamp light, a fire, a cat asleep in the window light.','i wouldnt change a thing',pos='50% center'))
# 6 clearing to ranch
g=''.join(tile(f,452,340,l,pk) for f,l,pk in [('demo1c.png','Demo 1 · A clearing',0),('r2c.png','v0.2 · The ranch',0),('r3c.png','v0.3 · Depth + fire',0),('dry.png','v0.5 · The full yard',1)])
S.append(HEAD+BG+head('02 · Home','From a clearing<br>to a ranch.','A patch of grass grew into his family’s ranch: depth, doors, a fire, then a whole yard.')+f'<div style="position:absolute;left:80px;top:420px;display:grid;grid-template-columns:452px 452px;gap:40px 16px">{g}</div>'+foot())
# 7 two worlds
g=''.join(tile(f,920,310,l,0) for f,l in [('dry.png','Setting 1 · Dry outlands'),('green.png','Setting 2 · Green countryside')])
S.append(HEAD+BG+head('02 · Home','One home,<br>two worlds.','Same layout, same house inside, two moods.')+f'<div style="position:absolute;left:80px;top:400px;display:flex;flex-direction:column;gap:34px">{g}</div>'+quote('both versions are so good')+foot())
# 8 day to night
g=''.join(tile(f,920,220,l,pk) for f,l,pk in [('gold.png','Golden hour',0),('dusk.png','Dusk',0),('night.png','Night · moonlit blue',1)])
S.append(HEAD+BG+head('03 · Day to night','As the clock turns.','A full day passes in fifteen real minutes. Night turns blue, not black.')+f'<div style="position:absolute;left:80px;top:400px;display:flex;flex-direction:column;gap:22px">{g}</div>'+foot())
# 9 enter
g=tile('pr2.png',920,520,'Keycap · the keeper',1)+'<div style="display:flex;gap:20px;margin-top:30px">'+tile('pr0.png',450,250,'Tag')+tile('pr1.png',450,250,'Bubble')+'</div>'
S.append(HEAD+BG+head('04 · Entering','Press Enter.','Walk up to a door, a small keycap appears, and you’re inside.')+f'<div style="position:absolute;left:80px;top:340px">{g}</div>'+foot())
# 10 punch
g=tile('pun1.png',920,420,'Smear · a speed arc',pos='center 55%')+'<div style="display:flex;gap:20px;margin-top:26px">'+tile('pun0.png',450,280,'Jab · quick and tight',pos='center 55%')+tile('pun2.png',450,280,'Haymaker · big hook',pos='center 55%')+'</div>'
S.append(HEAD+BG+head('05 · Punching','Three ways<br>to throw it.','Chickens go flying and land dazed, never hurt. A crate breaks after three hits.')+f'<div style="position:absolute;left:80px;top:410px">{g}</div>'+foot())
# 11 next
S.append(bleed('circ3.png',['Next','Dev log 2.0'],'INTO THE DREAM','The look is found. Next: a stone circle, a wood full of spirits, a new way to fight and the first haven.','ill lyk when dev log 1.0 ends',pos='center',size=96))
assert len(S)==N
os.makedirs('html',exist_ok=True)
for i,s in enumerate(S): open(f'c{i+1:02d}.html','w').write(s)
print(len(S))
