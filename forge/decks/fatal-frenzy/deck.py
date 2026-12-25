import sys; import os; HERE=os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0,os.path.join(HERE,'..','tools'))
from base import brush, page
V='v2.4'
CH={'I':('Value','#3df0ff'),'II':('Product','#ff2fb4'),'III':('World','#a66bff'),'IV':('Strategy','#ffc83d')}
CSS='''
:root{--ink:#06040b;--cream:#f4eee0;--pink:#ff2fb4;--cy:#3df0ff;--vio:#a66bff;--gold:#ffc83d;--lime:#c8ff3d;--red:#f0123f;--mut:#a9a2c0}
body{font-family:Inter,sans-serif;color:var(--cream)}
.s{background:radial-gradient(1400px 520px at 50% 118%,var(--c,#3df0ff)33,transparent 70%),linear-gradient(180deg,#0b0818,#06040b 60%)}
.s::after{content:"";position:absolute;inset:0;pointer-events:none;background:radial-gradient(circle,#ffffff0d 1.4px,transparent 1.6px) 0 0/14px 14px;mix-blend-mode:screen}
.h{left:110px;top:92px;font-family:Archivo;font-style:italic;font-weight:900;font-stretch:125%;text-transform:uppercase;font-size:92px;line-height:.92;color:#fff;letter-spacing:-.01em;text-shadow:7px 7px 0 var(--c),14px 14px 0 #000;z-index:3}
.l{font-size:34px;line-height:1.35;color:var(--cream);z-index:3}
.l b{color:#fff;font-weight:800}
.big{font-family:Archivo;font-style:italic;font-weight:900;font-stretch:125%;text-transform:uppercase;line-height:.9}
.mono{font-family:'Space Mono',monospace}
.card{background:#0d0a1cee;border:3px solid var(--c);padding:30px 34px;clip-path:polygon(0 0,100% 0,calc(100% - 26px) 100%,0 100%)}
.dash{border:3px dashed var(--c)!important;background:#06040bcc}
.glow{filter:drop-shadow(0 0 24px var(--c))}
.shard{clip-path:polygon(6% 0,100% 4%,92% 100%,0 94%)}
'''
pages=[]; titles=[]
def P(title,html,ch=None,toc=True):
    c=CH[ch][1] if ch else '#ff2fb4'
    pages.append(f'<div style="display:none"></div><style>#p{len(pages)+1}{{--c:{c}}}</style>'+html); titles.append((title,ch,toc))
def seam(y,v=1,op=1,thin=False):
    """kit crack, centred on y (content style kit v1.0: seam-1/seam-2 slope, seam-flat level)"""
    if thin:  # the quiet one: same crack, two thirds the height
        return f'<img src="img/kit/seam-{v}.png" style="left:0;top:{y-80}px;width:1920px;height:160px;opacity:{op};z-index:2">'
    top={1:158,2:160,'flat':120}[v]
    return f'<img src="img/kit/seam-{v}.png" style="left:0;top:{y-top}px;width:1920px;opacity:{op};z-index:2">'
def h(t,quiet=True):
    q=seam(222,'flat',.75,True) if quiet and len(t)<=21 else ''
    return f'<div class="h">{t}</div>'+q
KITW={'I':'value','II':'product','III':'world','IV':'strategy'}
STONE='linear-gradient(180deg,#0b1024,#07060c 70%)'


# 1 cover
P('Cover',f'''<img src="img/kit/skyline-backdrop.png" style="inset:0;width:1920px;height:1080px">
<img src="img/kit/skyline-street.png" style="left:0;top:820px;width:1920px">
<div style="inset:0;background:linear-gradient(90deg,#07060cd8 0%,#07060c90 38%,#07060c00 66%)"></div>
<div style="left:110px;top:96px;display:flex;align-items:center;font-family:Unbounded;font-weight:800;font-size:30px;color:#fff;letter-spacing:.02em">LUC<i style="display:inline-block;width:6px;height:56px;margin:0 3px;background:linear-gradient(180deg,#7cf7ff00,#7cf7ff 14%,#8f7bff 42%,#ff6bd6 70%,#ff6bd600);box-shadow:0 0 18px #8f7bffaa"></i>D</div>
<img src="img/title.png" style="left:70px;top:250px;width:860px;filter:drop-shadow(0 0 40px #ff2fb488)">
<div class="l" style="left:116px;top:740px;width:760px;font-size:40px;line-height:1.3">The project deck. What the game gives, what it is, what it stands for, and how it reaches people.</div>
<div class="mono" style="left:116px;top:960px;font-size:24px;letter-spacing:.14em;color:#fff">PROJECT DECK · {V}</div>''',toc=False)
P('Contents','',toc=False); P('Contents','',toc=False)

def divider(rn,line,img=None):
    name,c=CH[rn]
    if rn=='III':  # Skyline: the word is the city
        P(name,f'''<img src="img/kit/skyline-backdrop.png" style="inset:0;width:1920px;height:1080px">
<img src="img/kit/skyline-world-crew.png" style="left:0;top:-10px;width:1920px">
<img src="img/kit/skyline-street.png" style="left:0;top:650px;width:1920px">
<div class="big" style="left:118px;top:70px;font-size:90px;color:#fff;opacity:.9;text-shadow:6px 6px 0 #07060c">{rn}</div>
<div style="left:0;top:950px;width:1920px;height:130px;background:linear-gradient(180deg,#07060c00,#07060c 40%)"></div>
<div class="l" style="left:0;top:995px;width:1920px;text-align:center;font-size:40px;font-style:italic;color:#fff">{line}</div>''',rn)
        return
    cap={'I':'match.jpg','II':'clash.jpg','IV':'hall.jpg'}[rn]
    tint={'I':'#1fb6ff','II':'#e0162b','IV':'#ffc83d'}[rn]
    P(name,f'''<img src="img/{cap}" style="left:0;top:0;width:1920px;height:640px;object-fit:cover;filter:saturate(1.2) brightness(.8)">
<div style="left:0;top:0;width:1920px;height:640px;background:{tint};mix-blend-mode:multiply;opacity:.75"></div>
<div style="left:0;top:0;width:1920px;height:640px;background:linear-gradient(90deg,#07060ccc,#07060c33 60%,#07060c00)"></div>
<div style="left:0;top:600px;width:1920px;height:480px;background:{STONE}"></div>
{seam(610,1)}
<img src="img/kit/word-{KITW[rn]}.png" style="left:90px;top:170px;width:{ {'I':966,'II':1399,'IV':1549}[rn] }px;z-index:3">
<div class="big" style="left:118px;top:70px;font-size:90px;color:{c};text-shadow:6px 6px 0 #07060c;z-index:3">{rn}</div>
<div class="l" style="left:118px;top:780px;width:1600px;font-size:44px;font-style:italic;color:#fff">{line}</div>''',rn)

divider('I','Why anyone wants this, before a single frame is drawn.')
P('UVP',h('The value line')+'''
<div style="left:660px;top:300px;width:600px;height:600px;border-radius:50%;border:4px dashed var(--c);box-shadow:0 0 80px #3df0ff44 inset"></div>
<div class="big" style="left:360px;top:430px;width:1200px;text-align:center;font-size:66px;color:#fff;text-shadow:5px 5px 0 #000">A free cult arcade fighter for crews who play to win, where every match becomes a story.</div>
<div class="l" style="left:110px;top:930px;width:1700px;text-align:center;color:var(--mut)">Draft for your words. It sits under Lucid's line: vivid worlds to step inside and belong to.</div>''','I')

forms=[('Identity','Your main is your colours. You pick a fighter the way you pick a side.','#3df0ff','assassin'),
('Pleasure','The snap of a clean hit, the shake when someone frenzies, the X-RAY.','#ff2fb4','echo'),
('Belonging','A club you support. Friendly rivals, your crew, the bracket on Friday.','#ffc83d','bouncer'),
('Meaning','Matches people retell. "Run that back" is the whole point.','#a66bff','hexer')]
cards=''.join(f'<div class="card" style="left:{110+i*430}px;top:290px;width:400px;height:520px;--c:{c}"><div class="big" style="font-size:41px;color:{c}">{t}</div><div class="l" style="margin-top:26px;font-size:30px">{d}</div></div><img src="img/f-{f}.png" class="px" style="left:{110+i*430+200}px;top:800px;transform:translate(-50%,-100%);height:200px;filter:drop-shadow(0 0 16px {c})">' for i,(t,d,c,f) in enumerate(forms))
P('Value creation',h('Four kinds of want')+cards+'<div class="l" style="left:110px;top:840px;width:1700px">One relief under all four: it is <b>free and plays in the browser</b>. Nothing stands between a clip and a match.</div>','I')

rows=[('Dream outcome','Every match feels like an event','Strangers yell, then ask to go again'),
('Likelihood','Toy 0.2.11 · nine fighters · QA 3.0 of 5','5 new players, 3 ask for a rematch'),
('Time delay','One click on Catalyst','Same: no download, no wait'),
('Effort','Mash and have fun · master for years','Beginners and masters both hooked')]
tb=''.join(f'''<div style="left:110px;top:{300+i*150}px;width:1700px;height:130px;border-bottom:2px solid #ffffff22"></div>
<div class="big" style="left:110px;top:{330+i*150}px;font-size:44px;color:#fff">{a}</div>
<div class="l" style="left:700px;top:{336+i*150}px;width:520px;font-size:30px">{b}</div>
<div class="l dash" style="left:1270px;top:{316+i*150}px;width:540px;font-size:30px;padding:16px 22px">{c}</div>''' for i,(a,b,c) in enumerate(rows))
P('Value equation',h('Now, then proven')+'<div class="mono" style="left:700px;top:250px;font-size:24px;color:var(--c);letter-spacing:.1em">NOW</div><div class="mono" style="left:1270px;top:250px;font-size:24px;color:var(--c);letter-spacing:.1em">PROVEN</div>'+tb+'<div class="l" style="left:110px;top:930px;color:var(--mut)">The gap between the columns is the build plan.</div>','I')

crowd=[('The casual crowd','Plays with friends because it is hilarious and chaotic.',300,'rocket'),('The competitive crowd','Puts in hundreds of hours on mains, matchups and combos.',300,'assassin'),('The aesthetic crowd','Loves the fighters, the music and the look as culture.',420,'echo')]
ccs=''
for i,(t,d,s,fs) in enumerate(crowd):
    x=330+i*560
    ccs+=f'<img src="img/f-{fs}.png" class="px" style="left:{x}px;top:640px;transform:translate(-50%,-100%);height:{150 if fs=="rocket" else 230}px;z-index:2">'+f'<div style="left:{x-s//2}px;top:{540-s//2}px;width:{s}px;height:{s}px;border-radius:50%;background:radial-gradient(circle,{"#3df0ff" if i<2 else "#ff2fb4"}aa,transparent 70%)"></div><div class="big" style="left:{x-250}px;top:720px;width:500px;text-align:center;font-size:40px;color:#fff">{t}</div><div class="l" style="left:{x-240}px;top:790px;width:480px;text-align:center;font-size:28px">{d}</div>'
P('Segmentation & ICP',h('Three crowds, one heart')+ccs+'<div class="l" style="left:110px;top:300px;width:1500px">Worth most to the <b>aesthetic crowd</b>: they turn a game into culture, and they bring the other two.</div>','I')

P('Differentiation',h('Where else can they get it?')+'''
<div class="card" style="left:110px;top:330px;width:780px;height:470px;--c:#6b6680"><div class="big" style="font-size:46px;color:#a9a2c0">Other fighters</div><div class="l" style="margin-top:30px;color:#a9a2c0">Sell a roster and a ranked ladder. Polished, crowded, and mostly the same night out.</div></div>
<div class="card" style="left:1010px;top:330px;width:800px;height:470px"><div class="big" style="font-size:46px;color:var(--c)">Fatal Frenzy</div><div class="l" style="margin-top:30px">Sells an attitude: noir grit cracked open by psychic energy, a signature X-RAY, three ways to fight, and a game built in the open with the people who play it.</div></div>
<div class="big" style="left:900px;top:520px;font-size:70px;color:#fff">VS</div>
<div class="l" style="left:110px;top:880px;width:1700px">Scarce because nobody else owns this world, these nine, or this way of growing a game.</div>''','I')

q='''<div style="left:560px;top:250px;width:800px;height:680px;border-left:3px solid #ffffff55;border-bottom:3px solid #ffffff55"></div>
<div class="l" style="left:180px;top:270px;width:360px;text-align:right;color:var(--mut);font-size:26px">more wanted</div>
<div class="l" style="left:1200px;top:950px;width:300px;color:var(--mut);font-size:26px">harder to get</div>
<div class="big" style="left:620px;top:300px;font-size:34px;color:#ffffff88">Commodity</div><div class="big" style="left:1010px;top:300px;font-size:34px;color:var(--c)">Value</div>
<div class="big" style="left:620px;top:860px;font-size:34px;color:#ff4d6d">Pollution</div><div class="big" style="left:1010px;top:860px;font-size:34px;color:#ffffff55">Indifference</div>
<div style="left:960px;top:250px;width:2px;height:680px;background:#ffffff33"></div><div style="left:560px;top:590px;width:800px;height:2px;background:#ffffff33"></div>
<div style="left:1190px;top:380px;width:40px;height:40px;border-radius:50%;background:var(--c);box-shadow:0 0 40px var(--c)"></div><div class="l" style="left:1250px;top:378px;font-size:28px;font-weight:800">Fatal Frenzy</div>
<div style="left:690px;top:430px;width:26px;height:26px;border-radius:50%;background:#a9a2c0"></div><div class="l" style="left:620px;top:470px;width:320px;font-size:24px;color:#a9a2c0">roster clones</div>
<div style="left:690px;top:740px;width:26px;height:26px;border-radius:50%;background:#ff4d6d"></div><div class="l" style="left:620px;top:780px;width:320px;font-size:24px;color:#ff8da1">slop, noise, brainrot</div>'''
P('The quadrant',h('Where it sits')+q,'I')
# DRAFT by Fatal Frenzy project, 21 Dec 2026 (from his game philosophies v1.0, section 10)
chain=['Depth','Mastery','Expression','Identity','Attachment','Culture']
cs=''
for i,t in enumerate(chain):
    x=110+i*290; y=760-i*84
    cs+=f'<div style="left:{x}px;top:{y}px;width:270px;height:{1000-y-90}px;background:linear-gradient(180deg,#3df0ff40,#3df0ff00);border-top:6px solid var(--c)"></div><div class="big" style="left:{x+18}px;top:{y+26}px;font-size:{29 if len(t)>9 else 38}px;color:#fff">{t}</div>'
    if i<5: cs+=f'<div class="big" style="left:{x+250}px;top:{y-58}px;font-size:40px;color:var(--c)">›</div>'
P('Depth becomes culture',h('Depth becomes culture')+cs+'<div class="l" style="left:110px;top:290px;width:820px">Not the biggest platform fighter. <b>The most recognisable one.</b> Each step feeds the next, and the last one gives the game a life of its own.</div>','I')


# ---------- THE GAME
divider('II','The fighter itself: how a match plays, and why you want one more.')
vc=[('The bite of a fighter','#3df0ff',560,470),('The chaos of a party','#ff2fb4',860,470),('The soul of a cult art piece','#a66bff',710,730)]
v=''.join(f'<div style="left:{x-250}px;top:{y-250}px;width:500px;height:500px;border-radius:50%;border:4px solid {c};background:radial-gradient(circle,{c}38,{c}10 70%);mix-blend-mode:screen"></div>' for t,c,x,y in vc)
lab=[('The bite of','a fighter','#3df0ff',470,400),('The chaos of','a party','#ff2fb4',950,400),('The soul of a','cult art piece','#a66bff',710,850)]
v+=''.join(f'<div style="left:{x-130}px;top:{y-40}px;width:260px;text-align:center"><div class="l" style="position:static;font-size:28px">{a}</div><div class="big" style="position:static;font-size:34px;color:{c};margin-top:6px">{b}</div></div>' for a,b,c,x,y in lab)
v+='<img src="img/title.png" style="left:600px;top:520px;width:220px;filter:drop-shadow(0 0 18px #000)">'
P('Three games in one',h('Fighter. Party. Cult art.')+v+'''<div class="l" style="left:1290px;top:400px;width:520px">Real fighting-game satisfaction, party-game chaos and a look you know in two seconds, all at once.</div>
<div class="l" style="left:1290px;top:680px;width:520px;font-weight:800;color:#fff">Not just a good fighter. One people get obsessed with.</div>''','II')

P('The match',f'''<img src="img/match.jpg" style="left:0;top:0;width:1920px;height:1080px;object-fit:cover;opacity:.9">
<div style="inset:0;background:linear-gradient(180deg,#06040bee 0%,#06040b55 35%,#06040b00 60%,#06040bdd 100%)"></div>
<div class="h" style="font-size:84px">Knock them into the glow</div>
<div style="left:0;top:820px;width:1920px;height:260px;background:#07060cee;z-index:1"></div>{seam(822,1)}
<div class="l" style="left:110px;top:930px;width:1700px;z-index:3">Two to four fighters over the abyss. Hits drain the bar, a broken fighter flies, and the abyss takes them.</div>''','II')

import random as _r
rr=_r.Random(4)
rnd_dots=''.join(f'<div style="left:{150+rr.random()*700}px;top:{330+rr.random()*400}px;width:16px;height:16px;border-radius:50%;background:#ffffff55"></div>' for _ in range(34))
cx,cy=1400,500
em=''
for k in range(14):
    import math
    a=k/14*6.283+0.2; r1=60; r2=140+((k*37)%5)*30
    x1,y1=cx+r1*math.cos(a),cy+r1*math.sin(a); x2,y2=cx+r2*math.cos(a),cy+r2*math.sin(a)
    em+=f'<line x1="{x1:.0f}" y1="{y1:.0f}" x2="{x2:.0f}" y2="{y2:.0f}" stroke="#ff2fb4" stroke-width="5"/><circle cx="{x2:.0f}" cy="{y2:.0f}" r="10" fill="#fff"/>'
em=f'<svg style="left:0;top:0" width="1920" height="1080">{em}<circle cx="{cx}" cy="{cy}" r="34" fill="#ff2fb4"/></svg>'
P('Chaos, never random',h('Chaos, never random')+rnd_dots+em+'''
<div class="big" style="left:110px;top:770px;font-size:52px;color:#ffffffaa">Random</div><div class="l" style="left:110px;top:840px;width:760px">Takes the choice away from you.</div>
<div class="big" style="left:1010px;top:770px;font-size:52px;color:var(--c)">Emergent</div><div class="l" style="left:1010px;top:840px;width:800px">Gives your choice somewhere wild to go.</div>
<div style="left:960px;top:300px;width:3px;height:600px;background:#ffffff22"></div>
<div class="l" style="left:110px;top:950px;width:1700px;font-weight:800;color:#fff">Survive absolute chaos while becoming more and more dangerous.</div>''','II')

tri=[('Hunters','get in your face',960,300,'#ff2fb4','rushdown'),('Holders','own the space',560,800,'#3df0ff','anchor'),('Twisters','bend the fight',1360,800,'#a66bff','hexer')]
t='<svg style="left:0;top:0" width="1920" height="1080"><polygon points="960,420 640,800 1280,800" fill="none" stroke="#ffffff44" stroke-width="3" stroke-dasharray="10 10"/></svg>'
for n,d,x,y,c,f in tri:
    t+=f'<img src="img/f-{f}.png" class="px" style="left:{x-90}px;top:{y-190}px;height:190px;filter:drop-shadow(0 0 18px {c})"><div class="big" style="left:{x-220}px;top:{y+10}px;width:440px;text-align:center;font-size:48px;color:{c}">{n}</div><div class="l" style="left:{x-220}px;top:{y+70}px;width:440px;text-align:center;font-size:30px;font-style:italic">{d}</div>'
P('Three ways to fight',h('Three ways to fight')+t,'II')

names=[('Rushdown','#c8ff3d','rushdown'),('Grappler','#ff3b4e','grappler'),('Assassin','#3df0ff','assassin'),('Anchor','#2fe0c0','anchor'),('Bouncer','#ffc83d','bouncer'),('Warden','#4d8cff','warden'),('Hexer','#a66bff','hexer'),('Echo','#ff2fb4','echo'),('Rocket rider','#ff8a2f','rocket')]
g=''
for i,(n,c,f) in enumerate(names):
    x=110+i*190;
    g+=f'<div style="left:{x}px;top:330px;width:176px;height:460px;background:linear-gradient(180deg,#0d0a1c,{c}22);border-bottom:6px solid {c}"></div><img src="img/f-{f}.png" class="px" style="left:{x+88}px;top:{780}px;transform:translate(-50%,-100%);max-width:200px;height:{180 if f=="rocket" else 300}px;object-fit:contain"><div class="big" style="left:{x}px;top:810px;width:176px;text-align:center;font-size:24px;color:{c}">{n}</div>'
P('The nine',h('Nine to start')+g+'<div class="l" style="left:110px;top:900px;width:1700px;color:var(--mut)">Working names on the kits. You name every fighter before anyone outside sees them.</div>','II')

P('Frenzy',f'''{h('Fill it. Break the city.')}
<div style="left:110px;top:420px;width:1100px;height:80px;border:4px solid #fff;transform:skewX(-14deg)"></div>
<div style="left:118px;top:428px;width:1084px;height:64px;transform:skewX(-14deg);background:linear-gradient(90deg,#3df0ff,#4d8cff 30%,#a66bff 55%,#ff2fb4 80%,#ffc83d)"></div>
<div class="big" style="left:1260px;top:390px;font-size:130px;color:#fff;text-shadow:6px 6px 0 var(--c)">TAB</div>
<div class="l" style="left:110px;top:580px;width:820px">Take hits and the meter fills faster. Hit Tab and your fighter frenzies: a new state, a new rhythm.</div>
<div class="l" style="left:1000px;top:580px;width:810px">The arena answers. Every fighter shakes the whole map their own way: lightning on the floor, the lights going out, gravity flipping.</div>''','II')

P('The X-RAY',f'''<div style="inset:0;background:#f0123f"></div>
<div class="shard" style="left:-40px;top:120px;width:1200px;height:860px;background:#06040b"></div>
<div class="shard" style="left:980px;top:-40px;width:1000px;height:640px;background:#f4eee0;transform:rotate(4deg)"></div>
<img src="img/xray.jpg" style="left:40px;top:220px;width:1080px;height:640px;object-fit:cover;clip-path:polygon(6% 0,100% 4%,92% 100%,0 94%)">
<div class="big" style="left:1080px;top:120px;font-size:190px;color:#06040b;transform:rotate(-6deg)">X-RAY</div>
<div class="l" style="left:1180px;top:640px;width:640px;color:#fff;font-size:36px;font-weight:600">Frenzy, then a finisher on a broken fighter. The screen cuts in, the bones flash, the room loses it.</div>
<div class="l" style="left:1180px;top:900px;width:640px;color:#06040b;font-weight:800;font-size:30px">No gore. Just the flash.</div>''','II')

shouts=[('HOW DID YOU SURVIVE THAT?',60,110,356,-3,'#fff'),('RUN THAT BACK.',112,260,440,-5,'#ff2fb4'),('DID YOU SEE THAT?',60,820,640,3,'#fff'),('I&#8217;M NOT LOSING TO YOU AGAIN.',50,110,750,-2,'#3df0ff')]
sh=''.join(f'<div class="big" style="left:{x}px;top:{y}px;font-size:{s}px;color:{c};transform:rotate({r}deg);text-shadow:6px 6px 0 #000;white-space:nowrap">{t}</div>' for t,s,x,y,r,c in shouts)
P('Every match is an event',f'''<img src="img/clash.jpg" style="inset:0;width:1920px;height:1080px;object-fit:cover;opacity:.42">
<div style="inset:0;background:linear-gradient(180deg,#06040bee 0%,#06040b66 30%,#06040b88 70%,#06040bf0 100%)"></div>
<div style="left:0;top:0;width:1920px;height:262px;background:#e0162b;mix-blend-mode:multiply;opacity:.55"></div>
<div style="left:0;top:872px;width:1920px;height:208px;background:#07060c;opacity:.85"></div>
{seam(262,2)}{seam(872,1)}{h('Every match is an event',False)}{sh}
<div class="l" style="left:110px;top:950px;width:1700px;z-index:3">Comebacks, finishers cut off mid-swing, one player nobody can put away. The best fights are the ones the room makes together.</div>''','II')

P('Easy to start, deep to master',h('Mash today. Master for years.')+'''
<svg style="left:110px;top:330px" width="1700" height="520"><path d="M0,500 C300,480 420,120 900,90 S1500,40 1700,20" fill="none" stroke="#ff2fb4" stroke-width="8"/><path d="M0,500 L1700,500" stroke="#ffffff44" stroke-width="3"/></svg>
<img src="img/f-rocket.png" class="px" style="left:120px;top:690px;height:120px"><div class="card" style="left:420px;top:640px;width:520px"><div class="big" style="font-size:38px;color:#fff">Day one</div><div class="l" style="margin-top:16px;font-size:29px">Buttons do something loud and fun. A first-timer still lands a frenzy.</div></div>
<img src="img/f-assassin.png" class="px" style="left:1690px;top:380px;height:170px"><div class="card" style="left:1080px;top:470px;width:560px"><div class="big" style="font-size:38px;color:#fff">Year two</div><div class="l" style="margin-top:16px;font-size:29px">Spacing, recovery, matchups. The better player wins, every time.</div></div>''','II')

P('The five-minute test',h('Five minutes. Then five hours.')+'''
<div class="big" style="left:110px;top:330px;font-size:300px;color:#fff;text-shadow:12px 12px 0 var(--c)">5<span style="font-size:120px"> MIN</span></div>
<div class="l" style="left:120px;top:680px;width:700px">An incredible time on the very first go.</div>
<div class="big" style="left:860px;top:440px;font-size:120px;color:var(--c)">›</div>
<div class="big" style="left:1040px;top:330px;font-size:300px;color:#fff;text-shadow:12px 12px 0 #a66bff">5<span style="font-size:120px"> HRS</span></div>
<div class="l" style="left:1050px;top:680px;width:760px">Spent trying to get better, and wanting more.</div>
<div class="l" style="left:110px;top:900px;width:1700px;font-weight:800;color:#fff">The standard every build is held to.</div>''','II')

tags=[('Your main',560,300),('Your game plan',1360,300),('Your combos',480,620),('Your style',1440,620),('Your rivals',960,820)]
tg=''.join(f'<div class="card" style="left:{x-170}px;top:{y}px;width:340px;text-align:center;padding:22px 20px"><div class="big" style="font-size:36px;color:#fff">{t}</div></div>' for t,x,y in tags)
P('Play it your way',h('Your own way to play')+'''<div style="left:760px;top:330px;width:400px;height:400px;border-radius:50%;background:radial-gradient(circle,#3df0ff55,transparent 70%)"></div>
<img src="img/f-assassin.png" class="px" style="left:960px;top:740px;transform:translate(-50%,-100%);height:380px;filter:drop-shadow(0 0 20px #3df0ff)">'''+tg+'''
<div class="l" style="left:110px;top:950px;width:1700px">Nobody just learns Fatal Frenzy. They grow their own way of playing it.</div>''','II')

pairs=[('Chaos','with structure'),('Easy in','never shallow'),('Spectacle','with purpose'),('Expression','through mechanics'),('Competition','never stale'),('Depth','never clutter'),('Personality','in every detail')]
pt=''
for i,(a,b) in enumerate(pairs):
    row=i//4; col=i%4
    x=(110+col*430) if row==0 else (325+col*430)
    y=330 if row==0 else 560
    pt+=f'<div class="card" style="left:{x}px;top:{y}px;width:400px;height:190px"><div class="big" style="font-size:32px;color:#fff">{a}</div><div class="big" style="font-size:30px;color:var(--c);margin-top:16px">{b}</div></div>'
P('Seven pairs',h('Seven pairs')+pt+'<div class="l" style="left:110px;top:830px;width:1700px">Every call has to make the match stronger.</div>','II')

lines=[('Spectacle never costs readability.','Even at full frenzy, you can read the fight.'),('Easy never costs depth.','Mashing is fun. On hard it is never the best plan.'),('More never beats better.','Fewer outstanding fighters and arenas, never many average ones.')]
ln=''.join(seam(344+i*200,'flat',1,True)+f'<div class="big" style="left:110px;top:{378+i*200}px;font-size:52px;color:#fff">{a}</div><div class="l" style="left:110px;top:{444+i*200}px;width:1700px;font-size:30px">{b}</div>' for i,(a,b) in enumerate(lines))
P('Three lines',h('Three lines we never cross')+ln,'II')

steps=[('Brief','in progress',1),('Toy','0.2.11 · nine in',1),('First playable','one match + rematch',0),('Vertical slice','10 minutes, real look',0),('MVP','5 new players, 3 ask again',0)]
st=''
for i,(n,d,on) in enumerate(steps):
    x=110+i*350
    st+=f'<div style="left:{x}px;top:520px;width:60px;height:60px;border-radius:50%;{"background:var(--c);box-shadow:0 0 40px var(--c)" if on else "border:4px dashed #ffffff88"}"></div><div class="big" style="left:{x}px;top:620px;width:320px;font-size:38px;color:#fff">{n}</div><div class="l" style="left:{x}px;top:680px;width:320px;font-size:27px">{d}</div>'
P('Where it stands',h('Where it stands')+'<div style="left:140px;top:548px;width:1420px;height:4px;background:linear-gradient(90deg,var(--c) 22%,#ffffff33 26%)"></div>'+st+'<div class="l" style="left:110px;top:880px;width:1700px;color:var(--mut)">Read live from the game\'s own record in the studio store. QA on the roster: 3.0 of 5. The answers to its six questions now shape the next big build.</div>','II')

# ---------- THE CANON
divider('III','What makes it a cult classic: the world, the look, the sound and the people.')
P('The world',f'''<img src="img/city.jpg" style="inset:0;width:1920px;height:1080px;object-fit:cover">
<div style="inset:0;background:linear-gradient(180deg,#06040bf0 0%,#06040b44 40%,#06040b00 70%)"></div>
{h('A city built to hold it down')}
<div class="l" style="left:110px;top:300px;width:900px;text-shadow:2px 2px 0 #000">A noir metropolis stacked over a psychic abyss. It keeps building upward, away from the glow. The fighters drink it in, and the frenzy breaks through.</div>''','III')

P('Found at 1 AM',f'''<img src="img/hall.jpg" style="inset:0;width:1920px;height:1080px;object-fit:cover;object-position:50% 30%">
<div style="inset:0;background:linear-gradient(90deg,#06040bf4 0%,#06040bcc 36%,#06040b00 62%)"></div>
{h('Found at 1 AM')}
<div class="l" style="left:110px;top:300px;width:760px;text-shadow:2px 2px 0 #000">An underground arcade in a noir metropolis. Street culture, electronic music, underground art and psychedelic imagination, all colliding.</div>
<div class="l" style="left:110px;top:640px;width:760px;text-shadow:2px 2px 0 #000">The first arena: a black deco hall, the abyss glow pouring up through its window. Six to twelve in all, each a piece of the city.</div>''','III')

sw=[('#06040b','Noir black'),('#1b1f4a','Fog indigo'),('#3df0ff','Abyss cyan'),('#a66bff','Violet'),('#ff2fb4','Frenzy pink'),('#ffc83d','Window amber'),('#f0123f','Impact red')]
s=''.join(f'<div style="left:{110+i*246}px;top:640px;width:226px;height:200px;background:{c};border:2px solid #ffffff33"></div><div class="l" style="left:{110+i*246}px;top:860px;width:226px;font-size:24px">{n}</div>' for i,(c,n) in enumerate(sw))
ten=[('Grit','gloss'),('Restraint','eruption'),('Menace','swagger'),('Edge','beauty')]
tt=''.join(f'<div class="big" style="left:{110+i*430}px;top:330px;font-size:54px;color:#fff">{a}</div><div class="big" style="left:{110+i*430}px;top:400px;font-size:54px;color:var(--c)">× {b}</div>' for i,(a,b) in enumerate(ten))
P('The look',h('Noir grit, neon swagger')+tt+'<div class="l" style="left:110px;top:510px;width:1700px">Four tensions held at once. Mostly black, hard light, one neon per fighter, colour that surges with the frenzy.</div>'+s,'III')

pins=['05','22','26','47','66','18']
pp=''.join(f'<img src="img/pin{p}.jpg" style="left:{110+i*286}px;top:290px;width:270px;height:560px;object-fit:cover">' for i,p in enumerate(pins))
P('Where the look comes from',h('From the board')+pp+'<div class="l" style="left:110px;top:900px;width:1700px">The graphic design moved on from the comic page: duotone night, a prismatic rupture, deco skylines in searchlight, hot-pink brushwork.</div>','III')

sil=''
order=[('rushdown','#c8ff3d'),('grappler','#ff3b4e'),('assassin','#3df0ff'),('anchor','#2fe0c0'),('bouncer','#ffc83d'),('warden','#4d8cff'),('hexer','#a66bff'),('echo','#ff2fb4'),('rocket','#ff8a2f')]
for i,(f,c) in enumerate(order):
    x=110+i*190+88
    sil+=f'<img src="img/f-{f}.png" class="px" style="left:{x}px;top:700px;transform:translate(-50%,-100%);max-width:200px;height:{150 if f=="rocket" else 280}px;object-fit:contain;filter:brightness(0) drop-shadow(0 0 3px {c}) drop-shadow(0 0 18px {c})">'
P('Known by shape alone',h('Known by shape alone')+'<div style="left:0;top:330px;width:1920px;height:420px;background:linear-gradient(90deg,transparent,#a66bff2a 20%,#a66bff2a 80%,transparent)"></div>'+sil+'''
<div class="l" style="left:110px;top:800px;width:1700px">Nine shapes you can name in the dark. Each one should move, hit and sound its own way: the Grappler heavy and slow to turn, the Assassin there and gone.</div>''','III')

sig=[('The slash','The hot-pink brush title, on every screen, tile and shirt.'),('The X-RAY','One flash people know from across a room.'),('The surge','Colour climbs with the frenzy, then red and black at the peak.'),('The percent','A chunky meter you read without thinking.')]
sg=''.join(f'<div class="card" style="left:{110+(i%2)*860}px;top:{300+(i//2)*290}px;width:820px;height:250px"><div class="big" style="font-size:50px;color:var(--c)">{a}</div><div class="l" style="margin-top:20px;font-size:31px">{b}</div></div>' for i,(a,b) in enumerate(sig))
P('Signatures',h('Known in two seconds')+sg+'<div class="l" style="left:110px;top:900px;width:1700px">The test: a two-second clip, no logo, and people still know what they are watching.</div>','III')

bars=''.join(f'<div style="left:{110+i*28}px;top:{620-hgt}px;width:18px;height:{hgt*2}px;background:linear-gradient(180deg,#ff2fb4,#a66bff,#3df0ff);opacity:.85"></div>' for i,hgt in enumerate([30,60,110,80,150,210,140,90,180,240,200,120,70,160,230,190,110,60,140,220,170,100,50,90,160,130,80,40,110,190,250,210,150,90,60,120,180,140,80,40,70,130,180,120,70,30,60,100,140,90,50,30,50,80,60,40,20,40,60,30]))
P('The sound',h('Turn it up')+bars+'<div class="l" style="left:110px;top:900px;width:1700px">Hits that sound wet, bright and ethereal. Music with a deep low end and a hit of industrial energy. A soundtrack people play when they are not playing.</div>','III')

rings=[('The match',85),('The fighters',150),('The arenas',215),('The sound',280),('The secrets',345),('The city',410)]
rg=''.join(f'<div style="left:{660-r}px;top:{630-r}px;width:{2*r}px;height:{2*r}px;border-radius:50%;border:3px solid {"var(--c)" if i==0 else "#a66bff"+("aa" if i<3 else "55")};{"background:#a66bff55;" if i==0 else ""}"></div>' for i,(t,r) in enumerate(rings))
rg+=''.join(f'<div class="big" style="left:510px;top:{(614 if i==0 else 630-r+20)}px;width:300px;white-space:nowrap;text-align:center;font-size:{30 if i==0 else 24}px;color:{"#fff" if i==0 else "#d8cfff"}">{t}</div>' for i,(t,r) in enumerate(rings))
P('Bigger than the match','<img src="img/kit/skyline-backdrop.png" style="inset:0;width:1920px;height:1080px;opacity:.3">'+h('Bigger than the match')+rg+'''
<div class="l" style="left:1190px;top:380px;width:620px">A screenshot, a bar of music or one silhouette should read as Fatal Frenzy with no logo.</div>
<div class="l" style="left:1190px;top:660px;width:620px;font-weight:800;color:#fff">The world grows out of the game. Nothing gets bolted on.</div>''','III')

js=''
for i,(n,c,f) in enumerate(names[:5]):
    x=150+i*340
    js+=f'''<svg style="left:{x}px;top:300px" width="300" height="360" viewBox="0 0 300 360"><path d="M90,10 L150,40 L210,10 L295,70 L255,140 L230,120 L230,350 L70,350 L70,120 L45,140 L5,70 Z" fill="#0d0a1c" stroke="{c}" stroke-width="6"/><text x="150" y="250" text-anchor="middle" font-family="Archivo" font-style="italic" font-weight="900" font-size="110" fill="{c}">0{i+1}</text></svg><div class="big" style="left:{x}px;top:680px;width:300px;text-align:center;font-size:30px;color:{c}">{n}</div>'''
P('Wear your main',h('Wear your main')+js+'<div class="l" style="left:110px;top:800px;width:1700px">The sports club, applied to merch. You back a fighter like a club, and you wear its colours to prove it.</div>','III')

made=[('Clips','"Did you see that?"'),('Tier lists','the arguments'),('Fan art','the fighters, redrawn'),('Combo videos','the deep end'),('Playlists','the sound, taken home'),('Tournaments','the stories, made live')]
mm=''.join(f'<div style="left:{110+(i%3)*580}px;top:{330+(i//3)*250}px;width:540px;height:210px;border-left:8px solid var(--c);padding-left:30px"><div class="big" style="font-size:52px;color:#fff">{a}</div><div class="l" style="margin-top:14px;font-style:italic">{b}</div></div>' for i,(a,b) in enumerate(made))
P('The culture',h('What the people make')+mm+'<div class="l" style="left:110px;top:880px;width:1700px">A cult classic is what players make of it. Every match should leave something worth sharing.</div>','III')

# ---------- STRATEGY
divider('IV','How the value reaches people, how they hear about it, and when.')
def opener(name,items):
    it=''.join(f'<div class="l" style="left:{600}px;top:{440+i*min(110,560//len(items))}px;width:900px;font-size:42px"><span class="big" style="color:var(--c);font-size:40px;margin-right:24px">{j}</span>{t}</div>' for i,(j,t) in enumerate(items))
    P(name,f'<div style="left:460px;top:-200px;width:1000px;height:700px;border-radius:50%;background:radial-gradient(circle,#ffc83d44,transparent 65%)"></div><div class="big" style="left:0;top:270px;width:1920px;text-align:center;font-size:100px;white-space:nowrap;color:#fff;text-shadow:8px 8px 0 #ffc83d55">{name}</div>'+it,'IV')
opener('Delivering value',[('01','Free, in the browser'),('02','Built in the open'),('03','The studio hosts the fights'),('04','How it earns'),('05','One store, many windows'),('06','The tournament loop')])
P('Free, in the browser',h('One click. You are in.')+'''
<div style="left:560px;top:330px;width:800px;height:470px;border:4px solid #fff;border-radius:18px;background:#0d0a1c;overflow:hidden"><img src="img/city.jpg" style="left:0;top:0;width:100%;height:100%;object-fit:cover;opacity:.8"><div class="big" style="left:270px;top:180px;padding:18px 40px;background:var(--c);color:#06040b;font-size:54px">PLAY</div></div>
<div class="l" style="left:110px;top:870px;width:1700px">Free to play on Catalyst in the browser, with an optional desktop app. Catalyst launches on Fatal Frenzy's open multiplayer.</div>''','IV')
P('Built in the open',h('Unfinished is the story')+'''
<div style="left:110px;top:560px;width:1700px;height:4px;background:#ffffff44"></div>'''+''.join(f'<div style="left:{150+i*330}px;top:{560-(40+i*45)}px;width:220px;height:{80+i*90}px;background:linear-gradient(180deg,#ffc83d,#ff2fb4);opacity:{.35+i*.13}"></div><div class="mono" style="left:{150+i*330}px;top:{600}px;font-size:24px;color:#fff">0.{i+1}</div>' for i in range(5))+'''
<div class="l" style="left:110px;top:720px;width:1700px">A living work that changes in public. Each update lands better than the last, and still feels meant. The players watch it grow, then help it grow.</div>''','IV')
P('Tournaments',h('The studio hosts the fights')+'''
<svg style="left:110px;top:300px" width="1100" height="560"><g stroke="#ffc83d" stroke-width="5" fill="none">
<path d="M0,40 H160 V120 H0"/><path d="M0,200 H160 V280 H0"/><path d="M0,360 H160 V440 H0"/><path d="M0,500 H160 V560 H0"/>
<path d="M160,80 H380 V240 H160"/><path d="M160,400 H380 V530 H160"/><path d="M380,160 H620 V465 H380"/><path d="M620,312 H900"/></g>
<circle cx="960" cy="312" r="56" fill="#ffc83d"/></svg>
<div class="l" style="left:1180px;top:330px;width:640px">Opt-in tournaments, run by Lucid and promoted on social.</div>
<div class="l" style="left:1180px;top:560px;width:640px">Every bracket is an alpha test and a gathering at once: we learn the game while the cult forms.</div>
<div class="l" style="left:1180px;top:790px;width:640px">Belonging through support and friendly competition.</div>''','IV')
P('How it earns',h('Paid for by fans')+'''
<div class="card" style="left:110px;top:330px;width:800px;height:420px"><div class="big" style="font-size:60px;color:var(--c)">Tournaments</div><div class="l" style="margin-top:30px">Entry, events and the nights people travel for.</div></div>
<div class="card" style="left:1010px;top:330px;width:800px;height:420px"><div class="big" style="font-size:60px;color:var(--c)">Merch</div><div class="l" style="margin-top:30px">Your main, worn. Merch that means you belong to a side.</div></div>
<div class="l" style="left:110px;top:840px;width:1700px">The game stays free. No squeezing players with paid tricks inside it.</div>''','IV')
# systems pages, moved into Strategy (his 21 Dec 1:35pm: spine = Value, Product, World, Strategy)
P('One store',h('One store, many windows')+'''
<div style="left:760px;top:420px;width:400px;height:240px;background:#0d0a1c;border:4px solid var(--c);box-shadow:0 0 60px #c8ff3d55"></div><div class="big" style="left:760px;top:490px;width:400px;text-align:center;font-size:44px;color:#fff">The studio store</div>
'''+''.join(f'<div style="left:{x}px;top:{y}px;width:360px;height:110px;border:3px solid #ffffff55;padding:22px 26px" class="l">{t}</div>' for x,y,t in [(150,300,'The game project'),(1410,300,'This deck'),(150,700,'Catalyst'),(1410,700,'The Zeitgeist Hub')])+'''
<svg style="left:0;top:0" width="1920" height="1080"><g stroke="#c8ff3d" stroke-width="3" stroke-dasharray="8 8"><path d="M510,355 L760,470"/><path d="M1160,470 L1410,355"/><path d="M510,755 L760,610"/><path d="M1160,610 L1410,755"/></g></svg>
<div class="l" style="left:110px;top:900px;width:1700px">The game project writes every decision to one place. The deck, the platform and the Hub only read it.</div>''','IV')
loop=[('Sign up',960,300),('Bracket',1330,470),('Clips',1240,800),('Medals',680,800),('Merch',590,470)]
lp='<svg style="left:0;top:0" width="1920" height="1080"><circle cx="960" cy="580" r="300" fill="none" stroke="#c8ff3d55" stroke-width="4" stroke-dasharray="14 12"/></svg>'+''.join(f'<div style="left:{x-130}px;top:{y-50}px;width:260px;height:100px;background:#06040b;border:4px solid var(--c);display:flex;align-items:center;justify-content:center" class="big"><span style="font-size:38px;color:#fff">{n}</span></div>' for n,x,y in loop)
P('The tournament loop',h('The tournament loop',False)+lp+'<div class="l" style="left:110px;top:960px;width:1700px;text-align:center">Each lap pulls the next player in. Medals carry over to every Lucid game on Catalyst.</div>','IV')
opener('Communicating value',[('01','Made for the clip'),('02','Two clubs, one launch')])
P('Made for the clip',h('Built for twelve seconds')+'''
<div style="left:110px;top:310px;width:340px;height:604px;border:4px solid #fff;border-radius:28px;overflow:hidden;background:#000"><img src="img/target.png" style="left:-240px;top:120px;height:360px"><div class="big" style="left:24px;top:480px;font-size:30px;color:#fff">RUN THAT BACK</div></div>
<div class="l" style="left:540px;top:330px;width:1270px"><b>Clips</b> of matches that erupt. <b>Tournament</b> highlights. <b>Fighter edits</b> with the fighters as mascots. <b>Dev notes</b> from the open build.</div>
<div class="l" style="left:540px;top:600px;width:1270px">World posts lead with image and feeling first. Lucid content starts in week three of January, opening with a seven-day stream.</div>''','IV')
P('Two clubs, one launch',h('Two clubs, one launch',False)+'''
<div style="left:220px;top:300px;width:700px;height:700px;border-radius:50%;background:radial-gradient(circle,#ff2fb455,transparent 68%);border:3px solid #ff2fb4"></div>
<div style="left:1000px;top:300px;width:700px;height:700px;border-radius:50%;background:radial-gradient(circle,#ffd27a44,transparent 68%);border:3px solid #ffd27a"></div>
<div class="big" style="left:320px;top:520px;font-size:64px;color:#fff">Fatal Frenzy</div><div class="l" style="left:320px;top:610px;width:500px">The club you <b>support</b>. Your main, your crew, friendly rivals.</div>
<div class="big" style="left:1240px;top:520px;font-size:64px;color:#fff">Scape</div><div class="l" style="left:1240px;top:610px;width:400px">The club you <b>belong</b> to. A world you live in.</div>
<div class="l" style="left:110px;top:200px;width:1700px;color:var(--mut)">Released as a pair. One hit could be luck. Two is proof.</div>''','IV')
opener('Roadmap',[('01','Working dates'),('02','Still open')])
tl=[('Jan','Fatal Frenzy open on Catalyst','set up by about 15 Jan'),('Jan · wk 3','Lucid content starts','the seven-day stream'),('About month 3','Scape opens wider','ramp or trigger, to decide'),('Jun 2027','Demo target','soft, not firm')]
tt=''.join(f'<div style="left:{150+i*430}px;top:500px;width:40px;height:40px;border-radius:50%;border:4px dashed var(--c)"></div><div class="big" style="left:{150+i*430}px;top:580px;font-size:32px;color:var(--c)">{a}</div><div class="l" style="left:{150+i*430}px;top:640px;width:380px;font-size:31px;font-weight:700">{b}</div><div class="l" style="left:{150+i*430}px;top:740px;width:380px;font-size:27px;color:var(--mut)">{c}</div>' for i,(a,b,c) in enumerate(tl))
P('Working dates',h('Working dates')+'<div style="left:170px;top:518px;width:1400px;height:0;border-top:4px dashed #ffffff55"></div>'+tt+'<div class="l" style="left:110px;top:900px;width:1700px">Dashed means still thinking. Week by week, with A·M·W first in early January.</div>','IV')
opn=['Why do they fight?','Original names for all nine before anyone outside sees them','Tournament format, prizes and cadence','Who makes the merch, and when it drops','When the desktop app follows the browser']
oo=''.join(f'<div class="l dash" style="left:{110+(i%2)*860}px;top:{300+(i//2)*190}px;width:820px;height:160px;padding:30px 34px;font-size:33px">{t}</div>' for i,t in enumerate(opn))
P('Still open',h('Still open')+oo,'IV')

P('End',f'''<img src="img/kit/skyline-backdrop.png" style="inset:0;width:1920px;height:1080px">
<img src="img/kit/skyline-street.png" style="left:0;top:660px;width:1920px">
<img src="img/title.png" style="left:530px;top:250px;width:860px;filter:drop-shadow(0 0 40px #ff2fb488)">
<div class="big" style="left:0;top:770px;width:1920px;text-align:center;font-size:72px;color:#fff;text-shadow:6px 6px 0 #ff2fb4">One more match.</div>
<div style="left:0;top:930px;width:1920px;height:150px;background:linear-gradient(180deg,#07060c00,#07060c 45%)"></div>
<div class="mono" style="left:0;top:1000px;width:1920px;text-align:center;font-size:24px;letter-spacing:.14em;color:#fff">PROJECT DECK · {V} · 26 DEC 2026</div>''',toc=False)

# contents
items=[(i+1,t,ch) for i,(t,ch,toc) in enumerate(titles) if toc]
def col(lst):
    out='';cur=None;y=0
    for n,t,ch in lst:
        name,c=CH[ch]
        if t==name:
            out+=f'<a href="#p{n}" style="display:block;margin-top:{0 if y==0 else 26}px" class="big"><span style="font-size:44px;color:{c}">{ch} · {name}</span></a>';y+=1;continue
        out+=f'<a href="#p{n}" style="display:flex;justify-content:space-between;font-size:31px;line-height:1.5;color:#f4eee0;border-bottom:1px solid #ffffff18"><span>{t}</span><span class="mono" style="color:{c}">{n:02d}</span></a>'
    return out
half=[x for x in items if x[2] in ('I','II')], [x for x in items if x[2] in ('III',)], [x for x in items if x[2] in ('IV','V')]
pages[1]='<style>#p2{--c:#ff2fb4}</style>'+h('Contents')+f'<div style="left:110px;top:270px;width:800px">{col([x for x in items if x[2]=='I'])}</div><div style="left:1010px;top:270px;width:800px">{col([x for x in items if x[2]=='II'])}</div>'
pages[2]='<style>#p3{--c:#ff2fb4}</style>'+h('Contents')+f'<div style="left:110px;top:270px;width:800px">{col(half[1])}</div><div style="left:1010px;top:270px;width:800px">{col(half[2])}</div>'
fonts='family=Archivo:ital,wdth,wght@1,125,900&family=Inter:wght@400;600;700;800&family=Space+Mono:wght@400;700&family=Unbounded:wght@800'
open(os.path.join(HERE,'index.html'),'w').write(page(pages,CSS,f'Fatal Frenzy · Project Deck {V}',fonts,'Fatal Frenzy project deck: value, the game, the canon, strategy and systems for a free cult arcade platform fighter by Lucid.'))
print(len(pages),'pages')
import json; json.dump([t for t,_,_ in titles],open(os.path.join(HERE,'titles.json'),'w'))
