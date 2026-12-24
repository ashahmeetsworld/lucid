# Scape · Dev Log 2.0 waterfall: posts 2.1 Into the dream, 2.2 Calm the spirit, 2.3 The first haven · Instagram motion carousels v1.0
# Rules (his notes 6 Dec): calm camera, living still shots, he moves only when the slide is about a move, one moment per slide,
# inside text never moves, hook = rounds roll in + live game + title slam. Approved 2.0 words reused word for word.
from lib import *
import json
P={};D={};LP={}
def add(k,html,sec,loop=0):
    P[k]=html;D[k]=sec
    if loop: LP[k]=loop
def statictext(kicker,title,body,qt):
    return f'''<div class="beam" style="position:absolute;left:80px;top:360px;height:460px"></div>
<div style="position:absolute;left:130px;top:350px;right:80px"><div class="mono" style="font-size:20px;color:#7cf7ff">{kicker}</div>
<h2 style="font-size:116px;margin-top:30px;line-height:1.02">{title}</h2>
<p class="b" style="margin-top:44px">{body}</p></div>'''+quote(qt)
DIM='<div style="position:absolute;inset:0;background:radial-gradient(900px 800px at 40% 45%,rgba(10,9,18,.55),rgba(10,9,18,.92) 75%)"></div>'
def hook(log,N,rnds,live,title,body,q,size=150):
    return page(rounds(rnds,0,.9)+f'<div class="full" style="opacity:0;animation:wipe .6s cubic-bezier(.6,0,.2,1) 3.6s both,fadeIn .01s 3.6s both">{live}</div>'
     +'<div class="vtag" style="position:absolute;left:80px;top:110px;color:#0a0912;background:#7cf7ff;opacity:0;animation:win 1.6s 3.6s">Now · in game</div>'
     +bleedtext(['L—001',log],title,body,q,d=4.6,slam=True,size=size)
     +'<style>.foot{opacity:0;animation:fadeIn .6s 5s both}</style>'+foot(log,1,N,'<span style="display:inline-block;animation:nudge 1s 5.5s infinite">Swipe →</span> · '),CL)
# ======================= 2.1 · Into the dream =======================
L='Dev log 2.1';N=7
CL=['s_circle'];add('e01',hook(L,N,[('circ1.png','Round 1 · the circle'),('circ3.png','Round 3 · the circle'),('open1.png','Round 1 · the stair'),('open3.png','Round 3 · the stair')],
  clip('s_circle',2,start=3.6,fx=840,fy=590,dy=60),'SCAPE','Into the dream. He goes underground: a stone circle and a wood full of spirits.','this officially makes the start of dev note 2.0'),8.6)
add('e02',page(f'<div class="full" style="opacity:.42">{clip("s_circle",1.5,fx=840,fy=600)}</div>'+DIM
  +statictext('The brief','Two roads<br>out.','Past the ranch the road forks. One way leads down into the first dungeon. The other climbs to the first haven. The haven’s story stays shut until the dungeon is done.',
  'you will need to do something at the dungeon before you can proceed the storyline via the haven')+foot(L,2,N),['s_circle']),4.5)
add('e03',page(f'<div class="full">{clip("r_break",2.5,fx=840,fy=560,dy=150)}</div>'
  +bleedtext(['Section 01','The way down'],'THE CIRCLE','A clearing ringed by old stones. Press Enter at the centre and the rune breaks. The stones part and a stair opens into the ground.','it opens up a passage to walk into',size=120)+foot(L,3,N),['r_break']),5.8)
add('e04',page(BG+head('01 · The way down','Three rounds<br>to a stair.','The first stair read like a screen in the floor. Now it’s cut into the stone, steps going dark.')
  +'<div style="position:absolute;left:80px;top:420px">'+win(920,460,clip('r_break',3,off=150,fx=840,fy=590),'Round 3 · The stair',pick=True,delay=1.0,labon=1.8)
  +'<div style="display:flex;gap:20px;margin-top:26px">'+win(450,230,still('open1.png'),'Round 1 · A screen',delay=.3)+win(450,230,still('circle-sinking.png'),'Round 3 · The break',delay=.6)+'</div></div>'+foot(L,4,N),['r_break']),4.0)
add('e05',page(f'<div class="full">{clip("s_wood",2,fx=700,fy=470,dy=170)}</div>'
  +bleedtext(['Section 02','The first dungeon'],'SPIRIT WOOD','Night in a clearing. A campfire, a red tent, pines all round. Closer and smaller than the world above.','when u enter a dungeon it gets more intimate and close up',size=110)+foot(L,5,N),['s_wood']),6.0)
add('e06',page(BG+head('02 · Spirit wood','Three spirits.','A wisp, a sprout and an antlered sheet. You don’t fight to kill them.')
  +'<div style="position:absolute;left:80px;top:360px">'+win(920,820,clip('s_wood',1.6,fx=700,fy=470),delay=.3)+'</div>'+foot(L,6,N),['s_wood']),5.0)
add('e07',page(f'<div class="full">{clip("s_wood",2.5,fx=700,fy=470,dy=170)}</div>'
  +bleedtext(['Next','Dev log 2.2'],'CALM','You don’t kill spirits. You calm them.','',size=150)+foot(L,7,N),['s_wood']),5.0)
# ======================= 2.2 · Calm the spirit =======================
L='Dev log 2.2';N=5
CL=['fight'];add('g01',hook(L,N,[('spirit-open.png','Open'),('deflect.png','Guarded'),('dash-strike.png','Dash-strike'),('heavy-release.png','Heavy')],
  clip('fight',2,start=3.6,off=95,fx=787,fy=396,dy=120),'CALM','You don’t kill spirits. You calm them. Hit one while its glow is soft and it settles. Hit it while its shell is up and the blow bounces off.','the fight mechanics are cool af'),8.4)
add('g02',page(BG+head('03 · The fight','Read it,<br>then hit it.','Every spirit breathes between open and guarded. Brackets flicker just before it shuts.')
  +'<div style="position:absolute;left:80px;top:400px;display:flex;flex-direction:column;gap:26px">'
  +win(920,400,clip('fight',1.5,off=96,end=146,fx=837,fy=493,rep=True),'Open · soft glow, hit it',pick=True,delay=.3,labon=1.4)
  +win(920,400,clip('fight',1.6,off=0,end=64,fx=634,fy=604,rep=True),'Guarded · the blow bounces off',delay=.6)+'</div>'+foot(L,2,N),['fight']),5.0)
add('g03',page(BG+head('03 · The fight','More than<br>a punch.','A three-hit combo, a dash-strike, and a charged heavy that cracks a shell.')
  +'<div style="position:absolute;left:80px;top:420px">'+win(920,400,clip('heavy',1.6,off=28,end=118,fx=630,fy=539,rep=True),'Heavy · hold, release',pick=True,delay=.3,labon=1.3)
  +'<div style="height:26px"></div>'+win(920,400,clip('fight',1.5,off=96,end=146,fx=837,fy=493,rep=True),'Combo · jab, jab, kick',delay=.6)+'</div>'+foot(L,3,N),['heavy','fight']),6.0)
add('g04',page(BG+head('03 · The fight','Dream slip.','His own skill. Hold it and the world slows, every shell drops, and calm hits fill it back up.')
  +'<div style="position:absolute;left:80px;top:420px">'+win(920,760,clip('fight',2.5,off=150,end=210,fx=750,fy=261,rep=True),'Dream slip · every shell drops',pick=True,delay=.3,labon=1.2)+'</div>'+foot(L,4,N),['fight']),4.0)
add('g05',page(f'<div class="full" style="opacity:.42">{clip("fight",1.5,off=640,fx=660,fy=330)}</div>'+DIM
  +statictext('Next','Deeper,<br>stranger.','Every dungeon gets its own rule. The first rooms teach it safely; the deeper rooms make you use it. Each one harder than the last.','as u go deeper it gets more difficult')+foot(L,5,N),['fight']),4.5)
# ======================= 2.3 · The first haven =======================
L='Dev log 2.3';N=4
CL=['s_haven'];add('h01',hook(L,N,[('cherry-stair-1.png','Round 1 · cherry stair'),('market-street-1.png','Round 1 · market street'),('cherry-stair-3.png','Round 3 · cherry stair'),('market-street-3.png','Round 3 · market street')],
  clip('s_haven',2.5,start=3.6,fx=640,fy=700,dy=170),'THE HAVEN','A safe town on a hill. A cherry-lined stair, a koi pond square, a market street, a lantern café and the homes above.','holy shit the haven looks awesome',size=120),8.6)
add('h02',page(BG+head('04 · The haven','Three layouts.<br>One climb.','Blocked out three ways first. The climb won: gate, cherry stair, koi pond square, homes on the hill.')
  +'<div style="position:absolute;left:0;right:0;top:410px;display:flex;justify-content:center">'+win(720,702,still('layA.png',fit='contain'),'A · The climb, the keeper',pick=True,delay=.3,labon=1.2)+'</div>'+foot(L,2,N),[]),3.0)
spots=[('Cherry stair',640,960),('Koi pond square',640,640),('Market street',1000,620),('Lantern café',300,600)]
g=''.join(win(452,400,clip('s_haven',2,fx=x,fy=y),l,delay=.3+i*.3) for i,(l,x,y) in enumerate(spots))
add('h03',page(BG+head('04 · The haven','A safe town<br>on a hill.','')
  +f'<div style="position:absolute;left:80px;top:300px;display:grid;grid-template-columns:452px 452px;gap:44px 16px">{g}</div>'+foot(L,3,N),['s_haven']),5.0)
add('h04',page(f'<div class="full">{clip("s_hall",2.5,fx=642,fy=300,dy=170)}</div>'
  +bleedtext(['04 · The haven','The hall'],'THE HALL','The doors stay shut until the spirits in the wood are calm. Then they open. What waits inside is the next chapter.','you will need to do something at the dungeon before you can proceed',size=120)+foot(L,4,N),['s_hall']),5.6)
for k,h in P.items(): open(f'{k}.html','w').write(h)
json.dump(D,open('dur_c2.json','w'));json.dump(LP,open('loop_c2.json','w'));print(D,LP)
