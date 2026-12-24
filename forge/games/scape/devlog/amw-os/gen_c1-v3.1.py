# Scape · Dev Log 1.0 · Instagram carousel v2.1 (motion: living still shots, one moment per slide): C-style hook + A/C insides, real-speed clips from the demo.
from lib import *
# his call 6 Dec: no quotes of his on slides, clean copy only
quote=lambda *a,**k:''
_bt=bleedtext
def bleedtext(chips,title,body,q,**k): return _bt(chips,title,body,'',**k)
LOG='Dev log 1.0';N=11
P={}  # name -> (html, seconds)
# 1 cover: rounds roll in, the live game takes over, SCAPE slams
R=[('demo1c.png','Demo 1 · a clearing'),('r2c.png','v0.2 · the ranch'),('r3c.png','v0.3 · depth + fire'),('dry.png','v0.5 · the full yard')]
P['c01']=(page(rounds(R,0,.9)+f'<div class="full" style="opacity:0;animation:wipe .6s cubic-bezier(.6,0,.2,1) 3.6s both,fadeIn .01s 3.6s both">{clip("s_ranch",2.5,start=3.6,fx=430,fy=290)}</div>'
 +'<div class="vtag" style="position:absolute;left:80px;top:110px;color:#0a0912;background:#7cf7ff;opacity:0;animation:win 1.6s 3.6s">Now · in game</div>'
 +bleedtext(['L—001',LOG],'SCAPE','Finding the look. How a boy, a ranch and the light of our first game came together.','i want the world to look much bigger',d=4.6,slam=True)
 +'<style>.foot{opacity:0;animation:fadeIn .6s 5s both}</style>'+foot(LOG,1,N,'<span style="display:inline-block;animation:nudge 1s 5.5s infinite">Swipe →</span> · '),['s_ranch']),8.6)
# 2 brief: approved layout and words, the land breathing behind it
P['c02']=(page(f'<div class="full" style="opacity:.42">{clip("s_ranch",1.5,start=0,fx=470,fy=330)}</div>'
 +'<div style="position:absolute;inset:0;background:radial-gradient(900px 800px at 40% 45%,rgba(10,9,18,.55),rgba(10,9,18,.92) 75%)"></div>'
 +'''<div class="beam" style="position:absolute;left:80px;top:440px;height:460px;opacity:0;animation:fadeIn .6s .1s both"></div>
<div style="position:absolute;left:130px;top:430px;right:80px"><div class="mono" style="font-size:20px;color:#7cf7ff;opacity:0;animation:fadeIn .6s .1s both">The brief</div>
<h2 style="font-size:116px;margin-top:30px;line-height:1.02;opacity:0;animation:fadeUp .8s .3s both">Big world.<br>Close moments.</h2>
<p class="b" style="margin-top:44px;opacity:0;animation:fadeUp .8s .7s both">Wide and open when he walks the land. Tight and intimate the moment he steps into a dungeon. Everything in this log is the search for that feel.</p></div>'''
 +quote('when u enter a dungeon it gets more intimate and close up',1.4)+foot(LOG,2,N),['s_ranch']),4.5)
# 3 hero rounds: the payoff is the final boy, big and clear
g=''.join(win(280,230,still(f'hr{i}.png',fit='contain'),f'<span style="white-space:nowrap;font-size:15px;letter-spacing:.06em">{l}</span>',delay=.3+i*.45) for i,l in enumerate(['Round 1 · Storybook','Round 3 · Short + dusty','Round 4 · Deeper']))
P['c03']=(page(BG+head('01 · The hero','Four rounds<br>to find him.','Curious, cheeky, brave but scared. Each pick fed the next round.')
 +f'<div style="position:absolute;left:80px;top:400px;display:flex;gap:40px">{g}</div>'
 +'<div style="position:absolute;left:80px;top:700px">'+win(920,500,still('hr3c.png',fit='contain'),'In game · 8-way',pick=True,delay=1.7,labon=2.5)+'</div>'+foot(LOG,3,N),[]),5.0)
# 4 face
g=''.join(win(290,600,still(f'h4c{i}.png','center 35%'),l,pick=(i==1),delay=.3+i*.4,labon=(2.0 if i==1 else None)) for i,l in enumerate(['A · Soft','B · Deeper','C · Night rim']))
P['c04']=(page(BG+head('01 · The hero','Flat to deep.','Same boy, three takes on the face and the light. Deeper won: a one-dot mouth and a fourth tone of shade.')
 +f'<div style="position:absolute;left:80px;top:480px;display:flex;gap:25px">{g}</div>'+quote('i quite like B',2.2)+foot(LOG,4,N),[]),4.2)
# 5 home: full bleed inside the house
P['c05']=(page(f'<div class="full">{clip("home",5,start=0,off=218,dy=200)}</div>'
 +bleedtext(['Section 02','Home'],'HOME','Wide and shallow, true to the house outside. Lamp light, a fire, a cat asleep in the window light.','i wouldnt change a thing',d=.8)+foot(LOG,5,N),['home']),4.3)
# 6 clearing to ranch
g=''.join(win(452,340,still(f),l,delay=.3+i*.5) for i,(f,l) in enumerate([('demo1c.png','Demo 1 · A clearing'),('r2c.png','v0.2 · The ranch'),('r3c.png','v0.3 · Depth + fire')]))
g+=win(452,340,clip('s_dry',.6,start=0,fx=470,fy=300),'v0.5 · The full yard',pick=True,delay=1.8,labon=2.6)
P['c06']=(page(BG+head('02 · Home','From a clearing<br>to a ranch.','A patch of grass grew into his family’s ranch: depth, doors, a fire, then a whole yard.')
 +f'<div style="position:absolute;left:80px;top:420px;display:grid;grid-template-columns:452px 452px;gap:40px 16px">{g}</div>'+foot(LOG,6,N),['s_dry']),5.0)
# 7 two worlds
P['c07']=(page(BG+head('02 · Home','One home,<br>two worlds.','Same layout, same house inside, two moods.')
 +'<div style="position:absolute;left:80px;top:400px;display:flex;flex-direction:column;gap:34px">'
 +win(920,370,clip('s_dry',1,start=0,fx=480,fy=290),'Setting 1 · Dry outlands',delay=.3)+win(920,370,clip('s_green',1,start=0,fx=480,fy=290),'Setting 2 · Green countryside',delay=.5)+'</div>'
 +quote('both versions are so good',1.4)+foot(LOG,7,N),['s_dry','s_green']),5.0)
# 8 day to night: one continuous change, timeline lights up
mk=''.join(f'<div class="mk" data-h="{h}" style="flex:1;padding-top:22px;position:relative;border-top:4px solid rgba(243,241,248,.15)"><i class="fl" style="position:absolute;left:0;top:-4px;height:4px;width:0;background:#7cf7ff;box-shadow:0 0 10px rgba(124,247,255,.6)"></i><div class="lab" style="margin-top:0;white-space:nowrap">{l}</div></div>' for l,h in [('Golden hour','17:30'),('Dusk','18:45'),('Night · moonlit blue','20:30')])
P['c08']=(page(BG+head('03 · Day to night','As the clock turns.','A full day passes in fifteen real minutes. Night turns blue, not black.')
 +f'''<div style="position:absolute;left:80px;top:400px;width:920px">{win(920,600,clip('s_daynight',2,start=.3,fx=420,fy=320),delay=0)}
<div style="display:flex;gap:16px;margin-top:30px">{mk}</div></div>'''+foot(LOG,8,N)+'''<style>.mk.on .lab{color:#7cf7ff}.mk.pick .lab:after{content:" ✓"}</style><script>
window.onT=t=>{const m=META.s_daynight;const f=Math.max(0,Math.min(m.n-1,Math.floor((t-.3)*30+1e-4)));const ph=m.clock.map(c=>c.split('|')[1]);const S=['golden hour','dusk','night'].map(p=>[ph.indexOf(p),ph.lastIndexOf(p)]);const k=S.findIndex(([a,b])=>f>=a&&f<=b);document.querySelectorAll('.mk').forEach((e,i)=>{const [a,b]=S[i];const w=f>b?1:f<a?0:(f-a+1)/(b-a+1);e.querySelector('.fl').style.width=(w*100).toFixed(2)+'%';const on=f>=a;e.classList.toggle('on',on);e.classList.toggle('pick',i==2&&f>=a)});};</script>''',['s_daynight']),9.0)
# 9 enter
P['c09']=(page(BG+head('04 · Entering','Press Enter.','Walk up to a door, a small keycap appears, and you’re inside.')
 +'<div style="position:absolute;left:80px;top:340px">'+win(920,480,clip('s_door',3,start=0,fx=414,fy=170),'Keycap · the keeper',pick=True,delay=0,labon=2.2)
 +'<div style="display:flex;gap:20px;margin-top:30px">'+win(450,300,still('pr0a.png'),'Tag',delay=.5)+win(450,300,still('pr1a.png'),'Bubble',delay=.7)+'</div></div>'+foot(LOG,9,N),['s_door']),5.0)
# 10 punching
P['c10']=(page(BG+head('05 · Punching','Three ways<br>to throw it.','Chickens go flying and land dazed, never hurt. A crate breaks after three hits.')
 +'<div style="position:absolute;left:80px;top:410px">'+win(920,420,clip('p_smear',4,start=0,fx=470,fy=285),'Smear · a speed arc',delay=0)
 +'<div style="display:flex;gap:20px;margin-top:26px">'+win(450,280,clip('p_jab',3,start=0,fx=470,fy=285),'Jab · quick and tight',delay=.3)+win(450,280,clip('p_hay',3,start=0,fx=470,fy=285),'Haymaker · big hook',delay=.5)+'</div></div>'+foot(LOG,10,N),['p_smear','p_jab','p_hay']),3.6)
# 11 next
P['c11']=(page(f'<div class="full">{clip("s_circle",2,start=0,fx=840,fy=610,dy=170)}</div>'
 +bleedtext(['Next','Dev log 2.0'],'FOLLOW FOR MORE','The look is found. Dev Log 2.0 goes underground: a stone circle, a wood full of spirits, a new way to fight and the first haven.','',d=1.0,size=110)+foot(LOG,11,N),['s_circle']),6.0)
import json
LOGO='''<div style="position:absolute;left:80px;top:88px;z-index:50;display:flex;align-items:center;gap:20px"><div style="display:flex;align-items:center;font-family:Unbounded;font-weight:800;font-size:46px;letter-spacing:.02em;color:#fff;text-shadow:0 2px 14px rgba(0,0,0,.7)">LUC<i style="display:inline-block;width:.2em;height:1.9em;margin:0 .07em;background:linear-gradient(180deg,#7cf7ff00 0%,#7cf7ff 14%,#8f7bff 42%,#ff6bd6 70%,#ff6bd600 100%);box-shadow:0 0 18px #8f7bffaa,0 0 40px #ff6bd655;border-radius:.03em"></i>D</div><span style="font:700 17px 'JetBrains Mono',monospace;letter-spacing:.42em;color:rgba(255,255,255,.88);text-shadow:0 2px 10px rgba(0,0,0,.8)">STUDIOS</span></div>'''
for k,(h,s) in P.items(): open(f'{k}.html','w').write(h.replace('</head>','<style>.vtag,.mono,.chip,.lab,.foot{display:none!important}</style></head>',1).replace('</body>',(LOGO if k in ('c01','d01') else '')+'</body>',1))
json.dump({k:s for k,(h,s) in P.items()},open('dur_c1.json','w'))
print({k:s for k,(h,s) in P.items()})
