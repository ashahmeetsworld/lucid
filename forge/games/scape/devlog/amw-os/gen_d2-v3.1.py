# Scape · Dev Log 2.0 · Instagram motion carousel v3.0 (one post, his structure 6 Dec 19:23): 12 slides in the Dev Log 1.0 style.
# Reuses the 2.x slide designs and approved words; only the cover, haven title, layouts and closing slide are new.
from lib import *
# his call 6 Dec: no quotes of his on slides, clean copy only
quote=lambda *a,**k:''
_bt=bleedtext
def bleedtext(chips,title,body,q,**k): return _bt(chips,title,body,'',**k)
import json
LOGO='''<div style="position:absolute;left:80px;top:88px;z-index:50;display:flex;align-items:center;gap:20px"><div style="display:flex;align-items:center;font-family:Unbounded;font-weight:800;font-size:46px;letter-spacing:.02em;color:#fff;text-shadow:0 2px 14px rgba(0,0,0,.7)">LUC<i style="display:inline-block;width:.2em;height:1.9em;margin:0 .07em;background:linear-gradient(180deg,#7cf7ff00 0%,#7cf7ff 14%,#8f7bff 42%,#ff6bd6 70%,#ff6bd600 100%);box-shadow:0 0 18px #8f7bffaa,0 0 40px #ff6bd655;border-radius:.03em"></i>D</div><span style="font:700 17px 'JetBrains Mono',monospace;letter-spacing:.42em;color:rgba(255,255,255,.88);text-shadow:0 2px 10px rgba(0,0,0,.8)">STUDIOS</span></div>'''
CTA=lambda d:f'<div style="position:absolute;left:80px;bottom:84px;opacity:0;animation:fadeUp .7s {d}s both"><span class="chip c" style="font-size:26px;padding:12px 24px">Follow for more →</span></div>'
exec(open('gen_c2.py').read().split('# ======================= 2.1')[0].split('from lib import *')[1])  # helpers: add, statictext, DIM, hook
P={};D={}
def add(k,html,sec): P[k]=html;D[k]=sec
L='Dev log 2.0';N=12
CL=['s_circle']
CL=['s_haven']
add('d01',hook(L,N,[('circ3.png','The circle'),('spirit-open.png','Spirit wood'),('market-street-3.png','The haven')],
  clip('s_haven',2.5,start=3.6,fx=640,fy=960,dy=60),'SCAPE','Into the dream. A stone circle, a wood full of spirits, a new way to fight and the first haven.','this officially makes the start of dev note 2.0'),8.6)
add('d02',page(f'<div class="full" style="opacity:.42">{clip("s_ranch",1.5,start=0,fx=470,fy=330)}</div>'+DIM
 +'''<div class="beam" style="position:absolute;left:80px;top:470px;height:520px;opacity:0;animation:fadeIn .6s .1s both"></div>
<div style="position:absolute;left:130px;top:460px;right:80px"><div class="mono" style="font-size:20px;color:#7cf7ff;opacity:0;animation:fadeIn .6s .1s both">The brief</div>
<h2 style="font-size:116px;margin-top:30px;line-height:1.02;opacity:0;animation:fadeUp .8s .3s both">Two roads<br>out.</h2>
<p class="b" style="margin-top:44px;opacity:0;animation:fadeUp .8s .7s both">Past the ranch the road forks. One way leads down into the first dungeon. The other climbs to the first haven. The haven’s story stays shut until the dungeon is done.</p></div>'''
 +quote('you will need to do something at the dungeon before you can proceed the storyline via the haven',1.4)+foot(L,2,N),['s_ranch']),4.5)
add('d03',page(f'<div class="full">{clip("r_break",2.5,fx=840,fy=560,dy=150)}</div>'
  +bleedtext(['Section 01','The way down'],'THE CIRCLE','A clearing ringed by old stones. Press Enter at the centre and the rune breaks. The stones part and a stair opens into the ground.','it opens up a passage to walk into',size=120)+foot(L,3,N),['r_break']),5.8)
add('d04',page(f'<div class="full">{clip("s_wood",2,fx=700,fy=470,dy=170)}</div>'
  +bleedtext(['Section 02','The first dungeon'],'SPIRIT WOOD','Night in a clearing. A campfire, a red tent, pines all round. Closer and smaller than the world above.','when u enter a dungeon it gets more intimate and close up',size=110)+foot(L,4,N),['s_wood']),6.0)
add('d05',page(BG+head('02 · Spirit wood','Three spirits.','A wisp, a sprout and an antlered sheet. You don’t fight to kill them.')
  +'<div style="position:absolute;left:80px;top:500px;display:flex;gap:25px">'+''.join(win(290,540,still(f'sp_{k}.png'),l,delay=.3+i*.4) for i,(k,l) in enumerate([('wisp','A wisp'),('sprout','A sprout'),('sheet','An antlered sheet')]))+'</div>'
 +quote('the fight mechanics are cool af',1.8)+foot(L,5,N),[]),4.2)
add('d06',page(BG+head('03 · The fight','Read it,<br>then hit it.','Every spirit breathes between open and guarded. Brackets flicker just before it shuts.')
  +'<div style="position:absolute;left:80px;top:400px;display:flex;flex-direction:column;gap:26px">'
  +win(920,360,clip('fight',0.96,off=96,end=146,fx=480,fy=470,rep=True),'Open · soft glow, hit it',pick=True,delay=.3,labon=1.4)
  +win(920,360,clip('fight',0.96,off=0,end=64,fx=480,fy=560,rep=True),'Guarded · the blow bounces off',delay=.6)+'</div>'+foot(L,6,N),['fight']),5.0)
add('d07',page(BG+head('03 · The fight','More than<br>a punch.','A three-hit combo, a dash-strike, and a charged heavy that cracks a shell.')
  +'<div style="position:absolute;left:80px;top:420px">'+win(920,420,clip('heavy',0.96,off=28,end=118,fx=480,fy=500,rep=True),'Heavy · hold, release',pick=True,delay=.3,labon=1.3)
  +'<div style="display:flex;gap:20px;margin-top:26px">'+win(450,280,clip('fight',0.62,off=96,end=146,fx=600,fy=470,rep=True),'Combo · jab, jab, kick',delay=.6)+win(450,280,still('dash-strike-c.png'),'Dash-strike · through + hit',delay=.8)+'</div></div>'+foot(L,7,N),['heavy','fight']),6.0)
add('d08',page(BG+head('03 · The fight','Dream slip.','His own skill. Hold it and the world slows, every shell drops, and calm hits fill it back up.')
  +'<div style="position:absolute;left:80px;top:420px">'+win(920,760,clip('fight',1.27,off=150,end=210,fx=650,fy=320,rep=True),'Dream slip · every shell drops',pick=True,delay=.3,labon=1.2)+'</div>'+foot(L,8,N),['fight']),4.0)
add('d09',page(f'<div class="full">{clip("s_haven",2.5,fx=640,fy=700,dy=170)}</div>'
  +bleedtext(['Section 04','The first haven'],'THE HAVEN','A safe town on a hill. A cherry-lined stair, a koi pond square, a market street, a lantern café and the homes above.','holy shit the haven looks awesome',size=120)+foot(L,9,N),['s_haven']),6.0)
lay=''.join(win(290,283,still(f'lay{c}.png',fit='contain'),l,pick=(c=='A'),delay=.3+i*.45,labon=(1.5 if c=='A' else None)) for i,(c,l) in enumerate([('A','A · The climb'),('B','B · Crossroads'),('C','C · Long street')]))
add('d10',page(BG+head('04 · The haven','Three layouts.<br>One climb.','Blocked out three ways first. The climb won: gate, cherry stair, koi pond square, homes on the hill.')
  +f'<div style="position:absolute;left:80px;top:410px;display:flex;gap:25px">{lay}</div>'
  +'<div style="position:absolute;left:80px;top:770px">'+win(920,420,clip('s_haven',2,fx=640,fy=960),'A · The climb, in game',delay=2.0)+'</div>'+foot(L,10,N),['s_haven']),5.0)
g=''.join(win(452,340,still(f),l,delay=.3+i*.5) for i,(f,l) in enumerate([('market-street-1.png','Round 1 · Market street'),('cafe-night.png','Round 2 · Lantern café'),('cherry-stair-3.png','Round 3 · Cherry stair')]))
g+=win(452,340,clip('s_haven',1.2,fx=1000,fy=620),'Round 3 · In game',pick=True,delay=1.8,labon=2.6)
add('d11',page(BG+head('04 · The haven','A safe town<br>on a hill.','')
  +f'<div style="position:absolute;left:80px;top:420px;display:grid;grid-template-columns:452px 452px;gap:40px 16px">{g}</div>'+foot(L,11,N),['s_haven']),5.0)
add('d12',page(f'<div class="full">{clip("s_hall",2.5,off=60,end=170,rep=True,fx=642,fy=345,dy=170)}</div>'
  +bleedtext(['Next','Dev log 3.0'],'FOLLOW FOR MORE','Dev Log 3.0 is next. Every dungeon gets its own rule, and each one goes deeper than the last.','',d=1.0,size=110)+foot(L,12,N),['s_hall']),6.0)
for k,h in P.items(): open(f'{k}.html','w').write(h.replace('</head>','<style>.vtag,.mono,.chip,.lab,.foot{display:none!important}</style></head>',1).replace('</body>',(LOGO if k in ('c01','d01') else '')+'</body>',1))
json.dump(D,open('dur_d2.json','w'));print(D)
