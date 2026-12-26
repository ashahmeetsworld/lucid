import sys; import os; HERE=os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0,os.path.join(HERE,'..','tools'))
from base import page
V='v3.2'
MIDDLE='--middle' in sys.argv
CH={'I':('Value','#ffd27a'),'II':('Product','#8fe0ff'),'III':('World','#ff9ad1'),'IV':('Strategy','#9aff5a')}
CSS='''
:root{--ink:#0b0a22;--cream:#f4ecd8;--gold:#ffd27a;--mut:#a9a6cf}
body{font-family:'Pixelify Sans',sans-serif;color:var(--cream)}
.s{background:radial-gradient(1200px 600px at 50% 120%,var(--c)2a,transparent 70%),linear-gradient(180deg,#141038,#0b0a22 55%,#07061a)}
.s::before{content:"";position:absolute;inset:0;background:url(img/stars.png) 0 0/1920px 1080px;opacity:.75;image-rendering:pixelated}
.h{left:110px;top:96px;font-family:Silkscreen;font-weight:700;font-size:76px;line-height:1.05;color:#fff;text-shadow:0 0 28px var(--c),4px 4px 0 #0b0a22;z-index:3}
.l{font-size:36px;line-height:1.35;color:var(--cream);z-index:3}
.l b{color:var(--c);font-weight:700}
.px{image-rendering:pixelated}
.pt{font-family:Silkscreen;font-weight:700}
.win{background:linear-gradient(180deg,#2a2f9a,#16186a);border:6px solid #f4ecd8;box-shadow:0 0 0 6px #0b0a22,0 0 40px #4b5bff55;padding:30px 36px}
.win.dash{border-style:dashed}
.back{right:120px;top:36px;font:24px Arial,sans-serif;color:#fff;background:#0b0a22cc;border:1px solid #ffffff44;border-radius:22px;padding:7px 20px;opacity:.7;z-index:9}
.ch{font-family:Silkscreen;font-size:30px;color:#fff}
'''
pages=[]; titles=[]
def P(title,html,ch=None,toc=True):
    c=CH[ch][1] if ch else '#ffd27a'
    back='' if len(pages)<3 else '<a href="#p2" class="back">Back to contents</a>'
    pages.append(f'<style>#p{len(pages)+1}{{--c:{c}}}</style>'+html+back); titles.append((title,ch,toc))
def h(t): return f'<div class="h">{t}</div>'
def star(x,y,c='#fff',s=10): return f'<div style="left:{x-s//2}px;top:{y-s//2}px;width:{s}px;height:{s}px;background:{c};box-shadow:0 0 18px {c}"></div>'
def lines(pts,c='#ffffff66'):
    d=' '.join(f'{x},{y}' for x,y in pts)
    return f'<svg style="left:0;top:0;z-index:1" width="1920" height="1080"><polyline points="{d}" fill="none" stroke="{c}" stroke-width="3" stroke-dasharray="2 10" stroke-linecap="square"/></svg>'

P('Cover',f'''<img src="img/corner-night.png" class="px" style="left:0;top:-60px;width:1920px;height:1222px;object-fit:cover">
<div style="inset:0;background:linear-gradient(90deg,#0b0a22f0 0%,#0b0a22a0 40%,#0b0a2200 72%)"></div>
<div style="left:110px;top:96px;display:flex;align-items:center;font-family:Unbounded;font-weight:800;font-size:30px;color:#fff">LUC<i style="display:inline-block;width:6px;height:56px;margin:0 3px;background:linear-gradient(180deg,#7cf7ff00,#7cf7ff 14%,#8f7bff 42%,#ff6bd6 70%,#ff6bd600);box-shadow:0 0 18px #8f7bffaa"></i>D</div>
<img src="img/title.png" style="left:90px;top:270px;width:760px;filter:drop-shadow(0 0 30px #ffd27a66)">
<div class="l" style="left:116px;top:640px;width:740px;font-size:40px">The project deck. What the game gives, what it is, what it stands for, and how it reaches people.</div>
<div class="pt" style="left:116px;top:960px;font-size:24px;letter-spacing:.12em;color:#fff">PROJECT DECK · {V}</div>''',toc=False)
P('Contents','',toc=False)
P('Contents, cont.','',toc=False)
P('What changed, 26 Dec','',toc=False)

def divider(rn,line,img,pos='center'):
    name,c=CH[rn]
    P(name,f'''<img src="img/{img}" class="px" style="inset:0;width:1920px;height:1080px;object-fit:cover;object-position:{pos};opacity:.42">
<div style="inset:0;background:radial-gradient(900px 600px at 20% 50%,#0b0a22ee,#0b0a2266 70%)"></div>
{lines([(150,230),(420,180),(700,260),(980,200)],c)}{star(150,230,c)}{star(420,180,c,14)}{star(700,260,c)}{star(980,200,c,8)}
<div class="pt" style="left:110px;top:280px;font-size:64px;color:{c};text-shadow:0 0 30px {c}">{rn}</div>
<div class="pt" style="left:104px;top:370px;font-size:170px;line-height:1;color:#fff;text-shadow:0 0 50px {c},6px 6px 0 #0b0a22;white-space:nowrap">{name}</div>
<div class="l" style="left:116px;top:600px;width:1100px;font-size:44px">{line}</div>''',rn)

# ---------- VALUE
divider('I','Why anyone wants this, before a single step is taken.','corner-gold.png')
P('UVP',h('The value line')+'''
<div class="win dash" style="left:260px;top:340px;width:1400px;height:400px;display:flex;align-items:center;justify-content:center;text-align:center"><div class="l" style="font-size:52px;line-height:1.3;color:#fff">A dreamlike pixel RPG for players who live inside their worlds: one to grow up in, and miss when it ends.</div></div>
<div class="l" style="left:110px;top:880px;width:1700px;text-align:center;color:var(--mut)">Draft for your words. It sits under Lucid's line: vivid worlds to step inside and belong to.</div>''','I')

forms=[('Identity','The boy grows up, and his road looks a lot like yours.','#ffd27a','boy.png'),
('Pleasure','Wonder. Havens you want to come home to.','#8fe0ff','corner-gold.png'),
('Belonging','A crew, a haven, a dog who follows you.','#ff9ad1','dog1.png'),
('Meaning','A story that means more the longer you think about it.','#c79bff','square-night.png')]
cards=''
for i,(t,d,c,img) in enumerate(forms):
    x=110+i*432
    art=(f'<img src="img/{img}" class="px" style="left:{x+200}px;top:780px;transform:translate(-50%,-100%);height:{190 if "boy" in img else 100}px">' if img in('boy.png','dog1.png') else f'<img src="img/{img}" class="px" style="left:{x+30}px;top:620px;width:350px;height:170px;object-fit:cover;border:4px solid {c}">')
    cards+=f'<div class="win" style="left:{x}px;top:290px;width:400px;height:530px;--c:{c}"><div class="pt" style="font-size:38px;color:{c}">{t}</div><div class="l" style="margin-top:24px;font-size:32px">{d}</div></div>'+art
P('Value creation',h('Four kinds of want')+cards+'<div class="l" style="left:110px;top:880px;width:1700px">One relief under all four: <b>a warm world away from the noise</b>, where nothing is trying to sell you a scroll.</div>','I')

rows=[('Dream outcome','People miss the world when it ends','Playtesters finish Act 1 and ask for Act 2'),
('Likelihood','Act 1 season playable · whole game in design','The whole-game draft, played on special accounts'),
('Time delay','Shown now, playable later, on purpose','Early access opens, about month 3'),
('Effort','Plays in the browser on Catalyst','Same: a key and a click')]
tb=''.join(f'''<div style="left:110px;top:{300+i*150}px;width:1700px;height:130px;border-bottom:3px dotted #ffffff33"></div>
<div class="pt" style="left:110px;top:{330+i*150}px;font-size:34px;color:#fff">{a}</div>
<div class="l" style="left:700px;top:{326+i*150}px;width:520px;font-size:31px">{b}</div>
<div class="l win dash" style="left:1270px;top:{308+i*150}px;width:540px;font-size:29px;padding:14px 22px">{c}</div>''' for i,(a,b,c) in enumerate(rows))
P('Value equation',h('Now, then proven')+'<div class="pt" style="left:700px;top:250px;font-size:24px;color:var(--c)">NOW</div><div class="pt" style="left:1300px;top:250px;font-size:24px;color:var(--c)">PROVEN</div>'+tb+'<div class="l" style="left:110px;top:930px;color:var(--mut)">The gap between the columns is the build plan. Here the wait is part of the value.</div>','I')

grp=[('Movers-in','Make a favourite haven their second home.',380,'#ffd27a'),('Finders','Hunt every side quest, egg and hard feat.',600,'#8fe0ff'),('Interpreters','Argue for years about what it meant.',820,'#ff9ad1')]
g=lines([(560,380),(960,600),(1360,820)],'#ffffff55')
for i,(n,d,y,c) in enumerate(grp):
    x=560+i*400
    g+=star(x,y,c,22)+f'<div class="pt" style="left:{x+40 if i<2 else x-560}px;top:{y-40}px;width:520px;{"text-align:right;" if i==2 else ""}font-size:40px;color:{c}">{n}</div><div class="l" style="left:{x+40 if i<2 else x-560}px;top:{y+14}px;width:520px;{"text-align:right;" if i==2 else ""}font-size:30px">{d}</div>'
P('Segmentation & ICP',h('Who it is worth most to')+g+'<div class="l" style="left:110px;top:940px;width:1700px">Worth most to the <b>interpreters</b>: every theory they post pulls someone new into the world.</div>','I')

P('Differentiation',h('Where else can they get it?')+'''
<div class="win" style="left:110px;top:300px;width:520px;height:420px;background:linear-gradient(180deg,#3a2a1a,#1f160d)"><div class="pt" style="font-size:36px;color:#ffd27a">Cosy games</div><div class="l" style="margin-top:24px">Give comfort, and stop there.</div></div>
<div class="win" style="left:700px;top:300px;width:520px;height:420px;background:linear-gradient(180deg,#2a1030,#12061a)"><div class="pt" style="font-size:36px;color:#ff9ad1">Dark games</div><div class="l" style="margin-top:24px">Give dread, and lose the warmth.</div></div>
<div class="win" style="left:1290px;top:300px;width:520px;height:420px"><div class="pt" style="font-size:36px;color:#8fe0ff">Scape</div><div class="l" style="margin-top:24px">Both in one world: funny and odd, then it aches. And a story people keep turning over.</div></div>
<div class="l" style="left:110px;top:820px;width:1700px">Scarce because no one else owns this world, these havens, this crew, or this dog.</div>''','I')

q='''<div style="left:560px;top:250px;width:800px;height:680px;border-left:4px solid #ffffff55;border-bottom:4px solid #ffffff55"></div>
<div class="l" style="left:180px;top:270px;width:360px;text-align:right;color:var(--mut);font-size:28px">more wanted</div>
<div class="l" style="left:1200px;top:950px;width:300px;color:var(--mut);font-size:28px">harder to get</div>
<div class="pt" style="left:610px;top:300px;font-size:30px;color:#ffffff88">Commodity</div><div class="pt" style="left:1000px;top:300px;font-size:30px;color:var(--c)">Value</div>
<div class="pt" style="left:610px;top:870px;font-size:30px;color:#ff6f8f">Pollution</div><div class="pt" style="left:1000px;top:870px;font-size:30px;color:#ffffff55">Indifference</div>
<div style="left:960px;top:250px;width:3px;height:680px;background:#ffffff33"></div><div style="left:560px;top:590px;width:800px;height:3px;background:#ffffff33"></div>'''+star(1210,400,'#ffd27a',34)+'''<div class="pt" style="left:1250px;top:380px;font-size:30px;color:#fff">Scape</div>'''+star(700,440,'#a9a6cf',18)+'''<div class="l" style="left:620px;top:470px;width:320px;font-size:26px;color:#a9a6cf">cosy clones</div>'''+star(700,770,'#ff6f8f',18)+'''<div class="l" style="left:620px;top:800px;width:300px;font-size:26px;color:#ff9ab0">endless loops and slop</div>'''
# DRAFT by Scape project, 21 Dec 2026 (from his cult classic notes 13 Dec): the A·M·W OS completes
tk=['Their favourite haven','The companion they connected with most','What the dog meant','Their favourite episode','The strangest people they met','What the ending means','The dungeon that challenged them most','What they found the second time']
tz=''.join(f'<div class="win dash" style="left:{110+(i%2)*860}px;top:{250+(i//2)*150}px;width:820px;height:120px;padding:0 30px;display:flex;align-items:center"><span class="l" style="font-size:34px;color:#fff">{t}</span></div>' for i,t in enumerate(tk))
P('What they talk about',h('What they talk about')+'<div class="l" style="left:110px;top:186px;width:1700px;font-size:28px;color:#ffd27a">Draft from the game team, for the A·M·W OS to complete</div>'+tz+'<div class="l" style="left:110px;top:900px;width:1700px">Shared interpretation, not shared competition. <b>"You have to experience this world."</b></div>','I')
P('The quadrant',h('Where it sits')+q,'I')

# ---------- STRATEGY
# ---------- PRODUCT + WORLD: open, filled from the Scape project (one store)
divider('II','What you actually play, from one swing to a whole season.','cap-lighthouse.jpg')
def shot(img,x,y,w,h,c='#f4ecd8',pos='center'): return f'<img src="img/{img}" class="px" style="left:{x}px;top:{y}px;width:{w}px;height:{h}px;object-fit:cover;object-position:{pos};border:6px solid {c};box-shadow:0 0 0 6px #0b0a22,0 0 40px {c}44">'
# --- II Product: ported from the older game deck (v1.8, pages 05, 06, 21, 32, 34), words kept, pictures from build v0.35.3
facts=[('Players','Solo','Host-your-own server later'),('Platform','PC','Browser first, if it holds up'),('Fights','Hack + slash','Real time, top-down. Sword and sorcery.'),('Heart','The party','A JRPG-style crew'),('Shape','Rogue-like','+ JRPG, in one game'),('Tone','PG13 to M','Restraint, never censorship')]
ff=''.join(f'<div style="left:110px;top:{236+i*104}px;width:760px;height:94px;border-bottom:3px dotted #ffffff33"></div><div class="pt" style="left:110px;top:{254+i*104}px;font-size:26px;color:var(--c)">{a}</div><div class="pt" style="left:330px;top:{246+i*104}px;font-size:38px;color:#fff">{b}</div><div class="l" style="left:330px;top:{290+i*104}px;font-size:26px;color:var(--mut)">{c}</div>' for i,(a,b,c) in enumerate(facts))
P('The idea',h('The idea')+ff+shot('cap-haven.jpg',960,250,850,560,'#8fe0ff','50% 40%')+'<div class="l" style="left:110px;top:880px;width:1700px;font-size:44px;color:#fff">A pixel adventure across the havens, the outlands and the dungeons below, with a party at your side.</div>','II')
places=[('Havens','People, shops, story. The JRPG side.','cap-kindlewick.jpg','#ffd27a'),('Outlands','Explore and scavenge.','cap-highway.jpg','#9aff5a'),('Dungeons','Dive, fight, return. The rogue-like side.','cap-dive.jpg','#c79bff')]
pp=''.join(shot(img,110+i*580,260,540,420,c)+f'<div class="pt" style="left:{110+i*580}px;top:716px;font-size:44px;color:{c};text-shadow:0 0 24px {c}">{n}</div><div class="l" style="left:{110+i*580}px;top:780px;width:540px;font-size:32px">{d}</div>' for i,(n,d,img,c) in enumerate(places))
P('Three kinds of place',h('Three kinds of place')+pp+'<div class="l" style="left:110px;top:910px;width:1700px">Each with its own job. You keep moving between all three, and <b>each one changes how you play</b>.</div>','II')
pl=[('Watch','Foes show openings. You learn to read them.','cap-dive.jpg','#8fe0ff'),('Together','The people you bring along change what you can do.','cap-party.jpg','#9aff5a'),('Calm','Spirits are calmed, not simply killed.','cap-spirits.jpg','#c79bff'),('Adapt','Below, the rules change and old tricks stop working.','cap-overpass.jpg','#ff9ad1'),('Rest','Havens give you somewhere to return and breathe.','cap-haven.jpg','#ffd27a')]
pz=''.join(shot(img,110+i*346,260,316,380,c)+f'<div class="pt" style="left:{110+i*346}px;top:680px;font-size:40px;color:{c};text-shadow:0 0 22px {c}">{n}</div><div class="l" style="left:{110+i*346}px;top:740px;width:316px;font-size:28px">{d}</div>' for i,(n,d,img,c) in enumerate(pl))
P('How it plays',h('How it plays')+pz+'<div class="l" style="left:110px;top:930px;width:1700px">The ideas live in the hands, not the text. <b>You learn by doing, never by being told what to believe.</b></div>','II')
goals=['Learn the swing in one minute.','Every fight is a party fight.','Falling costs seconds, not minutes.','Warm up top, wild below.','The deeper, the weirder.','Runs smooth in a browser, party on screen.']
gg=''.join(f'<div class="win" style="left:{110+(i%3)*580}px;top:{260+(i//3)*290}px;width:540px;height:250px"><div class="pt" style="font-size:64px;color:var(--c);text-shadow:0 0 24px var(--c)">{i+1}</div><div class="l" style="margin-top:14px;font-size:36px;color:#fff">{t}</div></div>' for i,t in enumerate(goals))
P('Design goals',h('Design goals')+gg+'<div class="l" style="left:110px;top:900px;width:1700px"><b>Every decision gets checked against these.</b></div>','II')
P('Pass the swing','<img src="img/cap-dive.jpg" class="px" style="left:960px;top:0;width:960px;height:1080px;object-fit:cover;object-position:44% 50%">'+'<div style="left:960px;top:0;width:260px;height:1080px;background:linear-gradient(90deg,#0b0a22,#0b0a2200)"></div>'+h('Pass the<br>swing')+
 '<div class="l" style="left:110px;top:330px;width:760px;font-size:46px;color:#fff">Mid-combo, tap and a friend finishes the combo from where they stand.</div>'
 '<div class="l" style="left:110px;top:620px;width:760px">The one move only Scape has. One button swings. One button passes. <b>Pass again and it becomes a relay.</b></div>','II')
P('The party',h('The party')+shot('cap-party.jpg',110,250,1000,600,'#8fe0ff')+
 '<div class="l" style="left:1180px;top:260px;width:630px;font-size:40px;color:#fff">A JRPG-style party dynamic.</div>'
 '<div class="l" style="left:1180px;top:380px;width:630px">The crew trails behind you in a line, and <b>breaks off only on a danger alert</b>.</div>'
 '<div class="l" style="left:1180px;top:540px;width:630px">Switch to anyone mid-fight. <b>Every dungeon needs its newest member</b> to get through.</div>' '<div class="win dash" style="left:1180px;top:740px;width:630px;padding:18px 24px"><div class="l" style="font-size:28px;color:var(--mut)">How many go down at once is still open.</div></div>'
 '<div class="l" style="left:110px;top:910px;width:1700px">It starts with the main character and grows through the story.</div>','II')

dg=[('Sight','Watch, then strike. Being reworked for the new tone.',0),('Hearing','A mine with no light left. Find your way by sound in the dark.',0),('Smell','Follow clean air in, then the stench to its source.',0),('Taste','Hesitation costs.',0),('Touch','Split apart. Reach each other through the walls.',0),('Thinking','You go in alone.',0),('Ego','Your perfect selves, beaten by your flaws.',0),('Memory','A desert that loops. Old lessons, tested.',0),('Awareness','The one below.',0)]
dz=''.join(f'<div class="win{"" if b else " dash"}" style="left:{110+(i%3)*580}px;top:{240+(i//3)*210}px;width:540px;height:180px;padding:22px 30px{"" if b else ";background:#0d0b2a"}"><div class="pt" style="font-size:30px;color:var(--c)">{i+1} · {n}</div><div class="l" style="margin-top:12px;font-size:30px;color:#fff">{d}</div></div>' for i,(n,d,b) in enumerate(dg))
P('One rule per dungeon',h('One rule per dungeon')+dz+'<div class="l" style="left:110px;top:900px;width:1700px">Each rule is taught once, then turns up in new places. <b>Nine dungeons, nine ways to see.</b></div>','II')


# --- the new direction, 26 Dec 2026 (his words that day). Solid = locked by him. Dashed = draft or open.
def tag(t,x,y,c='#a9a6cf'): return f'<div class="pt" style="left:{x}px;top:{y}px;font-size:22px;color:{c};border:3px dashed {c};padding:3px 12px">{t}</div>'
mq=lines([(200,470),(620,470),(1040,470),(1460,470),(1740,470)],'#ffffffcc')+''.join(star(x,470,'#fff',26) for x in (200,620,1040,1460,1740))+''.join(lines([(x,470),(x+130,y),(x+300,y)],'#8fe0ff')+star(x+300,y,'#8fe0ff',22) for x,y in ((200,360),(620,580),(1040,360),(1460,580)) if x<1400)
P('Side quests get you ready',h('Side quests get you ready')+mq+
 '<div class="pt" style="left:1010px;top:510px;width:800px;text-align:right;font-size:28px;color:#fff">Main quest: moves the story</div>'
 '<div class="pt" style="left:1380px;top:336px;width:430px;font-size:28px;line-height:1.3;color:var(--c)">Side quests:<br>get you ready for it</div>'
 '<div class="l" style="left:110px;top:640px;width:1700px;font-size:42px;color:#fff">You grow by what you go and do. <b>Closer to a skill tree than to levels.</b></div>'
 +''.join(f'<div class="l win" style="left:{x}px;top:740px;width:820px;height:190px;padding:22px 30px;font-size:32px"><span style="color:#a9a6cf">Now: {a}</span><br><span style="color:#fff">Next build: {b}</span></div>' for x,a,b in ((110,'nothing in a shop touches a fight.','what you do outside changes how you play.'),(990,'corners with nothing in them.','something worth finding when you look.'))),'II')
wy='<svg style="left:0;top:0;z-index:1" width="1920" height="1080" fill="none" stroke-linecap="square">'\
 '<path d="M250 560H640" stroke="#fff" stroke-width="8"/>'\
 '<path d="M640 560C760 330 900 300 1090 300S1450 330 1600 560" stroke="#ff9ad1" stroke-width="7" stroke-dasharray="4 16"/>'\
 '<path d="M640 560C850 520 900 600 1090 540S1400 520 1600 560" stroke="#ff6f5a" stroke-width="7"/>'\
 '<path d="M640 560C740 800 900 810 1120 800S1500 790 1600 560" stroke="#8fe0ff" stroke-width="7"/></svg>'
P('More than one way through',h('More than one way through')+wy+star(250,560,'#fff',34)+star(640,560,'#fff',34)+star(1600,560,'#ffd27a',44)+
 ''.join(f'<div class="pt" style="left:{x-200}px;top:{y}px;width:400px;text-align:center;font-size:{fs}px;color:{c}">{t}</div>' for x,y,t,c,fs in ((250,600,'Mountain pass','#fff',30),(560,600,'The mine','#fff',30),(1735,600,'Kindlewick','#ffd27a',27)))+
 ''.join(f'<div class="l" style="left:{x}px;top:{y}px;width:520px;text-align:center;font-size:32px;color:{c}">{t}</div>' for x,y,t,c in ((830,238,'Hidden, with something to find','#ff9ad1'),(830,570,'Short and dangerous','#ff8f7a'),(850,820,'Longer, with people on it','#8fe0ff')))+
 '<div class="l" style="left:110px;top:900px;width:1700px"><b>One way at the big thresholds, two or three ways between them.</b> They always meet again, and a landmark shows where the story is, so no choice is wrong. First place to try it: the road to Kindlewick, 3 to 5 episodes.</div>','II')
cl=[('Ranch + valley','#9aff5a'),('Cliff country','#8fe0ff'),('Kindlewick','#ffd27a'),('The port','#ff9ad1')]
def bar(y,w): return ''.join(f'<div style="left:{330+i*w}px;top:{y}px;width:{w-8}px;height:120px;background:{c}{"" if w>300 else "aa"};box-shadow:0 0 24px {c}55"></div>' for i,(n,c) in enumerate(cl))
P('Same places, twice the time',h('Same places, twice the time')+
 '<div class="pt" style="left:110px;top:345px;font-size:36px;color:#fff">Now</div><div class="pt" style="left:110px;top:560px;font-size:36px;color:#fff">Next</div>'+bar(310,185)+bar(525,370)+
 ''.join(f'<div class="pt" style="left:{330+i*370}px;top:660px;width:362px;text-align:center;font-size:27px;color:{c}">{n}</div>' for i,(n,c) in enumerate(cl))+
 '<div class="l" style="left:1110px;top:325px;width:700px;font-size:32px;color:#fff">Act 1 story: about 4 hours<br><span style="color:#a9a6cf">Our estimate. Nobody has been timed yet.</span></div>'
 '<div class="l" style="left:110px;top:760px;width:1700px;font-size:42px;color:#fff">The aim for the whole game: <b style="font-family:Silkscreen;font-weight:400">50 to 55</b> <b>hours</b>, side quests included.</div>'
 '<div class="l" style="left:110px;top:850px;width:1700px">Act 1 keeps its 2 havens, 3 dungeons and the same friends. What grows is the time inside them, and the space between them. Every playtest checks the hours, and how it feels.</div>','II')
wo=[('Your moves','Swap moves in and out of Space, Shift and Q. No row of number keys.',1),('Nights','The story waits. Fight the first few packs, take what only night creatures carry, and make new moves.',1),('Camp','Swap moves, talk, sleep, or head back out.',1),('Between acts','Dungeon mode, on its own. Play whoever you&#39;ve unlocked in the story, with clear spaces for the rest.',1),('New game+','It was all a dream, then a premonition, in cycles. You can save the dog from that day, but not from time.',1),('Going back in','The rogue-like side of the dungeons: what changes when you return to one.',0)]
P('Outside the story',h('Outside the story')+''.join(f'<div class="win{"" if k else " dash"}" style="left:{110+(i%3)*580}px;top:{240+(i//3)*350}px;width:540px;height:320px;padding:26px 30px;{"" if k else "background:#0d0b2a"}"><div class="pt" style="font-size:31px;color:var(--c)">{a}</div><div class="l" style="margin-top:16px;font-size:33px;color:#fff">{b}</div></div>' for i,(a,b,k) in enumerate(wo))+'<div class="l" style="left:110px;top:950px;width:1700px;color:var(--mut)">Dashed: wanted, but how it works is still open. Only dungeon mode exists so far.</div>','II')

divider('III','The land you walk, the mind you think with, the dream below.','cap-kindlewick.jpg')
P('The heart of it','<img src="img/cap-trailer-dusk.jpg" class="px" style="left:480px;top:0;width:1920px;height:1080px;object-fit:cover"><div style="inset:0;background:linear-gradient(90deg,#0b0a22 0%,#0b0a22 25%,#0b0a22c0 46%,#0b0a2200 66%)"></div><div class="pt" style="left:110px;top:150px;font-size:36px;color:var(--c)">The heart of it</div><div class="l" style="left:110px;top:240px;width:960px;font-size:76px;line-height:1.16;font-weight:600;color:#fff;text-shadow:0 0 30px #0b0a22,4px 4px 0 #0b0a22">Modern people living beside something ancient they&#39;ve stopped talking about, and a boy who walks towards it.</div>','III')
gn=[('Dark fantasy','The land is losing. Every country has to change because of the rot.','#c79bff',1),('Urban + contemporary','Utes, shops and trains are how normal life has bent itself round the rot.','#ffd27a',1),('Cosmic horror','What&#39;s below doesn&#39;t care about you, and it makes less sense the deeper you go.','#9aff5a',1),('Sword and sorcery','Small, grown-up stakes. He&#39;s looking for his grandma.','#ff8f7a',1),('Magical realism','Nobody is amazed, and nobody explains.','#8fe0ff',0),('Coming of age','Why it has to be him.','#ff9ad1',0)]
P('What makes it Scape',h('What makes it Scape')+''.join(f'<div class="win{"" if b else " dash"}" style="left:{110+(i%3)*580}px;top:{240+(i//3)*300}px;width:540px;height:270px;{"" if b else "background:#0d0b2a"}"><div class="pt" style="font-size:27px;white-space:nowrap;color:{c}">{n}</div><div class="l" style="margin-top:18px;font-size:33px;color:#fff">{d}</div></div>' for i,(n,d,c,b) in enumerate(gn))+'<div class="l" style="left:110px;top:870px;width:1700px;font-size:42px;color:#fff">The dark lord to blame is really <b>the ego</b>, as an idea.</div><div class="l" style="left:110px;top:950px;width:1700px;font-size:28px;color:var(--mut)">Dashed: part of the mix, but the line is still a draft.</div>','III')
fl=[('The fight','You think you know what you&#39;re fighting. It turns out to be something much bigger.'),('The everyday','An odd, ordinary world that never winks at you.'),('The towns','Modern, lived-in, with a threat creeping in.'),('The quiet','Time to breathe, and wonder nobody explains.'),('The hard thing','It happens on screen, and nobody rushes to cheer you up.'),('The road','Each town has its own trouble, and you leave it different.')]
P('How it should feel',h('How it should feel')+lines([(140,300),(140,960)],'#ff9ad1')+''.join(star(140,300+i*125,'#ff9ad1',22)+f'<div class="pt" style="left:200px;top:{278+i*125}px;font-size:34px;color:var(--c);white-space:nowrap">{a}</div><div class="l" style="left:640px;top:{274+i*125}px;width:1170px;font-size:37px;color:#fff">{b}</div>' for i,(a,b) in enumerate(fl)),'III')
gu=['Jokes that wink','Objects with faces','Generic medieval fantasy','Pity scenes and explained feelings','Gloom for its own sake']
P('Let the wonder shine','<img src="img/cap-fireflies.jpg" class="px" style="left:760px;top:0;width:1160px;height:1080px;object-fit:cover;object-position:52% 50%"><div style="left:760px;top:0;width:420px;height:1080px;background:linear-gradient(90deg,#0b0a22,#0b0a2200)"></div>'+h('Let the wonder shine')+'<div class="l" style="left:110px;top:210px;width:640px;font-size:42px;color:#fff">Take out the whimsy so the wonder can shine.</div><div class="pt" style="left:110px;top:350px;font-size:30px;color:var(--c)">What goes</div>'+''.join(f'<div class="l" style="left:110px;top:{405+i*74}px;font-size:38px;color:#c9c5e6;text-decoration:line-through;text-decoration-color:#ff6f8f;text-decoration-thickness:4px">{t}</div>' for i,t in enumerate(gu))+'<div class="l" style="left:110px;top:805px;width:640px">Humour stays. <b>It&#39;s good, but the game isn&#39;t a joke.</b></div><div class="l" style="left:110px;top:920px;width:640px">The first dungeon gets reworked to match.</div>','III')
P('An honest story','<div style="left:0;top:520px;width:1920px;height:560px;background:linear-gradient(180deg,#1c3f7acc,#0b0a22)"></div><div style="left:0;top:516px;width:1920px;height:6px;background:#8fe0ff"></div><svg style="left:0;top:0;z-index:1" width="1920" height="1080" shape-rendering="crispEdges"><path d="M1290 520V440H1330V360H1390V290H1450V250H1530V310H1580V390H1640V450H1690V520Z" fill="#f4ecd8"/><path d="M1530 250V310H1580V390H1640V450H1690V520H1560V400H1500V250Z" fill="#c9c5e6"/><path d="M1190 526H1790V640H1750V760H1680V860H1600V950H1500V1000H1430V920H1350V820H1270V700H1190Z" fill="#4b5bff" opacity=".45"/></svg>'+h('An honest story')+
 '<div class="pt" style="left:110px;top:270px;font-size:46px;color:#fff">What happens</div><div class="l" style="left:110px;top:340px;width:1020px;font-size:42px;color:#fff">Told plainly, on screen. The story never gets held back.</div>'
 '<div class="pt" style="left:110px;top:570px;font-size:46px;color:#8fe0ff">What it means</div><div class="l" style="left:110px;top:640px;width:1020px;font-size:42px">Stays under the surface, for you to find.</div>'
 '<div class="l" style="left:110px;top:780px;width:1020px">Between PG13 and M. <b>Restraint, never censorship.</b></div><div class="l" style="left:110px;top:860px;width:1020px;font-size:32px">To fix: cliff country never made it clear that the Ranger lost his dad.</div>','III')
P('Ordinary life, bent round it',h('Ordinary life, bent round it')+shot('cap-bus.jpg',110,250,830,540,'#ffd27a','42% 55%')+shot('cap-trailer-night.jpg',980,250,830,540,'#8f7bff','55% 65%')+'<div class="pt" style="left:110px;top:825px;font-size:36px;color:#ffd27a">The bus</div><div class="pt" style="left:980px;top:825px;font-size:36px;color:#b7a8ff">The trailer</div><div class="l" style="left:110px;top:895px;width:1700px">People making a home out of what they&#39;ve got, with the land turning round them. <b>These are the moments to lean into. This side of Scape has been really missing so far.</b></div>','III')
# --- III World: ported from the older game deck (v1.8, pages 09, 10, 11, 25, 26, 27), words kept, pictures from build v0.35.3
sc=[('Landscape','The world you walk: the outlands','cap-highway.jpg','#9aff5a'),('Mindscape','The world you think: the havens','cap-room.jpg','#ffd27a'),('Dreamscape','The world below: the dungeons','cap-spirits.jpg','#c79bff')]
ss=''.join(shot(img,110+i*580,410,540,330,c)+f'<div class="pt" style="left:{110+i*580}px;top:770px;font-size:42px;color:{c};text-shadow:0 0 24px {c}">{n}</div><div class="l" style="left:{110+i*580}px;top:830px;font-size:30px">{d}</div>' for i,(n,d,img,c) in enumerate(sc))
P('What Scape means',h('What Scape means')+'<div class="l" style="left:110px;top:220px;width:1700px;font-size:40px;color:#fff">The journey into the subconscious to find yourself and reshape the reality of the world you live in.</div>'+ss+'<div class="l" style="left:110px;top:940px;width:1700px">"It\'s this use of the word scape that carries the meaning." All three are linked to make one place, and it\'s malleable. <b>The mind creates reality.</b></div>','III')
P('The world we arrive in',h('The world we arrive in')+shot('cap-haven.jpg',110,250,820,420,'#ffd27a','50% 70%')+shot('cap-overpass.jpg',990,250,820,420,'#8f7bff')+
 '<div class="pt" style="left:110px;top:700px;font-size:40px;color:#ffd27a">The only real safe place</div><div class="l" style="left:110px;top:760px;width:820px;font-size:31px">Each haven is governed by its own leaders, with its own rules and culture.</div>'
 '<div class="pt" style="left:990px;top:700px;font-size:40px;color:#c79bff">A lawless realm, no owner</div><div class="l" style="left:990px;top:760px;width:820px;font-size:31px">People crossed it to get between places. Over time it grew more dangerous, so people stay in the havens and don&#39;t venture far.</div>'
 '<div class="l" style="left:110px;top:960px;width:1700px;color:var(--mut)">Scape will have its own lore, and there will be other games and media within the same world.</div>','III')
ac=[('I','A boy','2 havens · 3 dungeons<br>30 to 40 episodes, loosely','Loss','#ffd27a'),('II','A teenager','2 years on<br>3 havens · 3 dungeons','Reunion','#ff9ad1'),('III','A young man','3 years on<br>2 havens · 3 dungeons','Letting go','#c79bff')]
az=lines([(380,330),(960,330),(1540,330)],'#ffffff77')+''.join(star(380+i*580,330,c,30)+f'<div class="pt" style="left:{130+i*580}px;top:390px;width:500px;text-align:center;font-size:34px;color:{c}">Act {n} · aged {(15,17,20)[i]}</div><div class="pt" style="left:{130+i*580}px;top:440px;width:500px;text-align:center;font-size:44px;white-space:nowrap;color:#fff;text-shadow:0 0 26px {c}">{a}</div><div class="l" style="left:{130+i*580}px;top:516px;width:500px;text-align:center;font-size:30px">{b}</div><div class="win" style="left:{230+i*580}px;top:640px;width:300px;height:96px;padding:0;display:flex;align-items:center;justify-content:center"><span class="pt" style="font-size:32px;color:{c}">{l}</span></div>' for i,(n,a,b,l,c) in enumerate(ac))
P('Three acts, one life',h('Three acts, one life')+az+'<div class="l" style="left:110px;top:790px;width:1700px">Life moves one way. You never go back to an earlier act, so <b>you feel the years pass</b> instead of reading about them.</div><div class="l" style="left:110px;top:915px;width:1700px;color:var(--mut)">Released one act at a time, like seasons: Act 1 ends as the boat sails off.</div><div class="l" style="left:110px;top:970px;width:1700px;color:var(--mut)">Every episode a small fable; each game a new cast, one franchise of parables.</div>','III')
ag=[('15','boy-15.png','Act I','#ffd27a',12),('17','boy-17.png','Act II','#ff9ad1',12),('20','boy-20.png','Act III','#c79bff',12)]
P('He starts at fifteen',h('He starts at fifteen')+'<div style="left:110px;top:610px;width:860px;height:6px;background:#ffffff44"></div>'+''.join(f'<img src="img/{im}" class="px" style="left:{250+i*290}px;top:612px;transform:translate(-50%,-100%)"><div class="pt" style="left:{120+i*290}px;top:636px;width:260px;text-align:center;font-size:54px;color:{c}">{a}</div><div class="pt" style="left:{120+i*290}px;top:704px;width:260px;text-align:center;font-size:26px;color:#fff">{n}</div>' for i,(a,im,n,c,k) in enumerate(ag))+
 '<div class="l" style="left:110px;top:770px;width:860px;font-size:28px;color:var(--mut)">15 is the boy in the game now, with his missing tooth filled in. The drawing for 17 is a draft: it was first drawn as 15. The game itself hasn&#39;t changed yet, and it may never say his age.</div>'
 +''.join(f'<div class="win" style="left:1050px;top:{240+i*215}px;width:760px;height:190px;padding:20px 30px"><div class="pt" style="font-size:30px;color:var(--c)">{a}</div><div class="l" style="margin-top:10px;font-size:31px;color:#fff">{b}</div></div>' for i,(a,b) in enumerate((('The ranch','Just another day. He already knows the chores.'),('Grandma','She needs him more than he needs her. When she disappears, it feels like his failure too.'),('The witch','They bicker, but it&#39;s loving. Brother and sister.'))))
 +'<div class="l" style="left:110px;top:930px;width:1700px"><b>Old enough to take seriously,</b> so the story can grow up with him.</div>','III')
# Act 1's four countries (his locks 19-24 Dec). Text only until each country is in the live build, then real captures.
cn=[('Ranch + valley','Home, then a haven that shuts its gates. The land starts to turn.','Pushed away','#9aff5a'),('Cliff country','Dark, behind the mountain. Fireflies, and someone keeping watch.','Found','#8fe0ff'),('Kindlewick','A town of fire that welcomes everyone. The fire has a cost.','Finally arrived','#ffd27a'),('The port','Nobody&#39;s from here. Nobody asks for papers.','Leaving','#ff9ad1')]
cy=lines([(310,640),(740,520),(1175,400),(1610,560)],'#ffffff77')+''.join(star(x,y,c,30)+f'<div class="pt" style="left:{x-205}px;top:{y+44}px;width:410px;text-align:center;font-size:36px;white-space:nowrap;color:#fff;text-shadow:0 0 26px {c}">{n}</div><div class="l" style="left:{x-190}px;top:{y+98}px;width:380px;text-align:center;font-size:27px">{d}</div><div class="pt" style="left:{x-205}px;top:{y-72}px;width:410px;text-align:center;font-size:26px;color:{c}">{f}</div>' for (x,y),(n,d,f,c) in zip([(310,640),(740,520),(1175,400),(1610,560)],cn))
P('Act 1, the world gets bigger',h('Act 1, the world gets bigger')+cy+'<div class="l" style="left:110px;top:900px;width:1700px"><b>Low valley, dark cliffs, a town of fire, then the sea.</b> The same four countries, with more time in each, and three outsiders who find each other.</div>','III')
P('Havens',h('Havens')+shot('cap-haven.jpg',110,250,560,600,'#ffd27a','50% 30%')+shot('cap-kindlewick.jpg',680,250,560,600,'#ff9ad1')+shot('cap-room.jpg',1250,250,560,600,'#ffb347')+'<div class="l" style="left:110px;top:910px;width:1700px">Different cities, different styles, each a refuge. <b>Each has a little too much of its own gift.</b></div>','III')
P('Outlands',h('Outlands')+shot('cap-highway.jpg',110,250,560,600,'#9aff5a')+shot('cap-lighthouse.jpg',680,250,560,600,'#ff9a4a')+shot('cap-overpass.jpg',1250,250,560,600,'#8f7bff')+'<div class="l" style="left:110px;top:910px;width:1700px">More than the space between: <b>a sense of exploring and scavenging</b>. Packs roam, sparse early and denser later, and you can go round them.</div>','III')
dep=[('Shallow','Spirits','Same vibe, but lesser. A part of the world everyone has accepted.','#8fe0ff',True),('Deeper','Dream beasts','Flat colour, black shapes, green smoke. The rules of the world start to bend.','#9aff5a',False),('Deepest','Deities','More cosmic and surreal as the game goes on. Godlike, even interdimensional.','#c79bff',False)]
dd=''
for i,(a,b,c,col,built) in enumerate(dep):
    x=110+i*580
    dd+=(shot('cap-spirits.jpg',x,250,540,300,col) if built else f'<div class="win dash" style="left:{x}px;top:250px;width:540px;height:300px;background:linear-gradient(180deg,#14103a,#07061a);border-color:{col}55"></div>')
    dd+=f'<div class="pt" style="left:{x}px;top:590px;font-size:28px;color:{col}">{i+1} · {a}</div><div class="pt" style="left:{x}px;top:636px;font-size:46px;color:#fff;text-shadow:0 0 24px {col}">{b}</div><div class="l" style="left:{x}px;top:706px;width:540px;font-size:30px">{c}</div>'
rf=[('Shadow','Down the cliffs,<br>before the mine','mon-shadow.png','#8fe0ff','linear-gradient(180deg,#2b3a63,#10142e)',1,250),('Toxic fire','Into the land,<br>before the shrine','sub-fire.png','#9aff5a','linear-gradient(180deg,#0d2a1c,#07150f)',0,0),('Neon','Into the city,<br>before Taste','sub-neon.png','#ff6bd6','linear-gradient(180deg,#2c1b4a,#120a26)',0,0),('Heat haze','Over the land,<br>before Memory','sub-haze.png','#ffb347','linear-gradient(180deg,#5a2436,#24101f)',0,0)]
P('It reaches you first',h('It reaches you first')+''.join(f'<div style="left:{110+i*435}px;top:240px;width:395px;height:400px;background:{bg};border:6px {"solid" if b else "dashed"} {c}"></div><img src="img/{im}" class="px" style="{f"left:{307+i*435}px;top:620px;transform:translate(-50%,-100%);max-width:350px;max-height:{mh}px" if mh else f"left:{116+i*435}px;top:246px;width:383px;height:388px"}"><div class="pt" style="left:{110+i*435}px;top:670px;width:395px;font-size:38px;color:{c};text-shadow:0 0 22px {c}">{n}</div><div class="l" style="left:{110+i*435}px;top:726px;width:395px;font-size:31px;color:#fff">{d}</div>' for i,(n,d,im,c,bg,b,mh) in enumerate(rf))+
 '<div class="l" style="left:110px;top:850px;width:1700px"><b>Every dungeon has its own substance, and it gets to you before the dungeon does,</b> bringing its new enemies with it.</div><div class="l" style="left:110px;top:965px;width:1700px;font-size:28px;color:var(--mut)">Shadow is in the game. The dashed three aren&#39;t built yet, and their monsters are being redrawn. The other five are open.</div>','III')
P('Deeper, weirder',h('The deeper, the weirder')+dd+'<div class="l" style="left:110px;top:930px;width:1700px">Otherworldly from the first one, and <b>they confront you. Never demons.</b> Every dungeon is cleared, with a boss.</div>','III')
cw=[('Boy','crew-boy.png','Sees first, swings second.',1),('Ranger','crew-ranger.png','A young veteran who never got a childhood.',1),('Witch','crew-witch.png','Stuck-up and spotless, until she isn&#39;t.',0),('Hustler','crew-hustler.png','A deluded optimist you can&#39;t help rooting for.',0),('Mender','crew-mender.png','An empath shaped by pain. Her hurt becomes healing.',0),('Breaker','crew-breaker.png','A powerlifter with a big heart.',1),('Trickster','crew-trickster.png','A cheeky devil who never explains herself.',0)]
cz=''.join(f'<div class="win" style="left:{110+i*246}px;top:250px;width:226px;height:520px;padding:18px"><img src="img/{img}" class="px" style="position:static;display:block;width:190px;height:158px;object-fit:contain;margin:6px auto 0;{"" if b else "opacity:.7"}"><div class="pt" style="margin-top:22px;font-size:24px;color:var(--c)">{n}</div><div class="l" style="margin-top:12px;font-size:25px;line-height:1.3">{d}</div></div>' for i,(n,img,d,b) in enumerate(cw))
P('The crew',h('The crew')+cz+'<div class="l" style="left:110px;top:850px;width:1700px">Each brings a different way through the world, and an emotion players see themselves in. <b>Early friends the boy changes; late friends change him.</b> And the dog walks beside him, never in the line.</div>','III')
lr=[('Act I','Loss','The dog. Then Grandma.','cap-ranch.jpg','#ffd27a'),('Act II','Reunion','The dog comes back, as a spirit. The one time the camera comes in close.',None,'#ff9ad1'),('Act III','Letting go','Grandma again, and knowing she isn&#39;t really there.',None,'#c79bff')]
lz=''.join((shot(img,110+i*580,250,540,360,c,'20% 40%') if img else f'<div class="win dash" style="left:{110+i*580}px;top:250px;width:540px;height:360px;background:#0d0b2a;border-color:{c}66"></div>')+f'<div class="pt" style="left:{110+i*580}px;top:650px;font-size:28px;color:{c}">{a}</div><div class="pt" style="left:{110+i*580}px;top:696px;font-size:52px;color:#fff;text-shadow:0 0 26px {c}">{t}</div><div class="l" style="left:{110+i*580}px;top:776px;width:540px;font-size:30px">{d}</div>' for i,(a,t,d,img,c) in enumerate(lr))
P('Loss, reunion, letting go',h('Loss, reunion, letting go')+lz+'<div class="l" style="left:110px;top:950px;width:1700px">What we love can stay with us after it&#39;s gone. <b>Perhaps they remember the dog.</b></div>','III')
P('The rot','<img src="img/cap-overpass.jpg" class="px" style="left:700px;top:0;width:1920px;height:1080px;transform:scale(1.35);transform-origin:40% 20%"><div style="inset:0;background:linear-gradient(90deg,#0b0a22 0%,#0b0a22 45%,#0b0a2200 75%)"></div>'+h('The rot')+'''
<div class="l" style="left:110px;top:260px;width:900px;font-size:44px;color:#fff">The land is losing. Every country changes because of it.</div>
<div class="l" style="left:110px;top:400px;width:900px">Neglect, disconnection, and a self grown too big for everything around it.</div>
<div class="l" style="left:110px;top:540px;width:900px">A door below was opened long ago. Grandma kept it shut. <b>The boy opened it again</b>, and never quite knows it was him.</div>
<div class="l" style="left:110px;top:720px;width:900px">What&#39;s to blame is <b>the ego</b>. At the bottom it waits as a god. Winning takes <b>perspective, not power</b>.</div>''','III')
st=[('The call','In the dream','Someone below calls to the hero in dreams. In a way, their shadow self.'),('The meeting','Face to face','A recognition, and a sense of revelation even.'),('The end','Ego death','You defeat the one below. Destroying the self to rebuild the self.')]
tt=lines([(380,300),(960,300),(1540,300)],'#c79bff')+''.join(star(380+i*580,300,'#c79bff',26)+f'<div class="pt" style="left:{130+i*580}px;top:350px;width:500px;text-align:center;font-size:28px;color:var(--c)">{i+1} · {a}</div><div class="pt" style="left:{130+i*580}px;top:396px;width:500px;text-align:center;font-size:42px;white-space:nowrap;color:#fff">{b}</div><div class="l" style="left:{130+i*580}px;top:466px;width:500px;text-align:center;font-size:32px">{c}</div>' for i,(a,b,c) in enumerate(st))
P('The one below','<img src="img/cap-spirit-wood.jpg" class="px" style="left:0;top:720px;width:1920px;height:360px;object-fit:cover;object-position:50% 12%">'+'<div class="l" style="left:110px;top:636px;width:1700px;text-align:center;font-size:38px;color:#fff;z-index:4">Hostile, yet unfazed. <b>It doesn&#39;t care.</b> Every town&#39;s trouble is a small version of it.</div>'+'<div style="left:0;top:720px;width:1920px;height:120px;background:linear-gradient(180deg,#0b0a22,#0b0a2200)"></div>'+h('The one below')+tt,'III')
P('What it leaves behind','''<img src="img/cap-kindlewick.jpg" class="px" style="left:0;top:0;width:1920px;height:1080px;object-fit:cover;opacity:.32"><div style="inset:0;background:radial-gradient(1000px 640px at 50% 50%,#0b0a22ee,#0b0a2299)"></div><div class="pt" style="left:0;top:250px;width:1920px;text-align:center;font-size:92px;line-height:1.15;color:#fff;text-shadow:0 0 40px #ff9ad1">The feeling of having<br>lived a little life.</div>
<div class="l" style="left:360px;top:560px;width:1200px;text-align:center;font-size:40px">A dream you can walk around inside. Full of wonder, never shallow. Meaningful, never preachy. <b>Warm, even when it aches.</b></div>
<div class="l" style="left:360px;top:820px;width:1200px;text-align:center;color:var(--mut)">What happens is told plainly. What it means is yours to find, and you miss the world when it ends.</div>''','III')
divider('IV','How the value reaches people, how they hear about it, and when.','square-night.png')
def opener(name,items):
    it=''.join(f'<div class="l" style="left:640px;top:{440+i*min(110,560//len(items))}px;width:900px;font-size:42px"><span class="pt" style="color:var(--c);margin-right:28px">▸</span>{t}</div>' for i,t in enumerate(items))
    P(name,f'<div style="left:560px;top:-220px;width:800px;height:700px;border-radius:50%;background:radial-gradient(circle,#9aff5a33,transparent 65%)"></div><div class="pt" style="left:0;top:290px;width:1920px;text-align:center;font-size:84px;color:#fff;text-shadow:0 0 34px var(--c)">{name}</div>'+it,'IV')
opener('Delivering value',['Shown, not played','Keys for the few','Finish everything','Free, when it lands','How it earns','One store, many windows','The medal shelf'])
P('Shown, not played',f'''<img src="img/menu.jpg" class="px" style="left:1120px;top:0;width:800px;height:1080px;object-fit:cover">
<div style="left:1120px;top:0;width:200px;height:1080px;background:linear-gradient(90deg,#0b0a22,#0b0a2200)"></div>
{h('Shown, not played')}
<div class="l" style="left:110px;top:330px;width:880px">The world goes out in pictures, clips and posts. The game stays closed, because the story is the thing worth protecting.</div>
<div class="l" style="left:110px;top:620px;width:880px">You can see every haven. You cannot walk in. Yet.</div>''','IV')
P('Keys for the few',h('Keys for the few')+f'''
<img src="img/square-day.jpg" class="px" style="left:110px;top:280px;width:1700px;height:560px;object-fit:cover;opacity:.55">
<div class="win" style="left:560px;top:420px;width:800px;height:270px"><div class="l" style="font-size:40px;color:#fff">A key has been given to you. Enter Scape?</div><div class="ch" style="margin-top:40px">▸ Yes&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;No</div></div>
<div class="l" style="left:110px;top:900px;width:1700px">Friends and playtesters get special accounts that open the game, with medals on the account to prove they were there first.</div>''','IV')
med=[('Side quests','#ffd27a'),('Easter eggs','#ff9ad1'),('Hard feats','#8fe0ff'),('Every haven','#9aff5a'),('Every dungeon','#c79bff')]
mm=''.join(f'<div style="left:{170+i*330}px;top:360px;width:200px;height:200px;background:{c};clip-path:polygon(50% 0,62% 35%,100% 38%,70% 60%,80% 100%,50% 78%,20% 100%,30% 60%,0 38%,38% 35%);filter:drop-shadow(0 0 20px {c})"></div><div class="pt" style="left:{120+i*330}px;top:600px;width:300px;text-align:center;font-size:28px;color:#fff">{n}</div>' for i,(n,c) in enumerate(med))
P('Finish everything',h('Finish everything')+mm+'<div class="l" style="left:110px;top:760px;width:1700px">Medals for the completionists, kept on your Catalyst account and shared across Lucid games. The hard feats tie into Fatal Frenzy\'s tournaments.</div>','IV')
P('Free, when it lands',h('Free, when it lands')+'''
<div class="win" style="left:110px;top:320px;width:800px;height:420px"><div class="pt" style="font-size:40px;color:var(--c)">Before</div><div class="l" style="margin-top:28px">A free early-access sign-up. Your name on the list while the world is still being built.</div></div>
<div class="win" style="left:1010px;top:320px;width:800px;height:420px"><div class="pt" style="font-size:40px;color:var(--c)">Release</div><div class="l" style="margin-top:28px">Free to play, on purpose: the release itself is the wow.</div></div>
<div class="l" style="left:110px;top:840px;width:1700px">A free game removes the last reason not to step inside.</div>''','IV')
P('How it earns',h('How it earns')+f'''
<div class="win" style="left:110px;top:320px;width:800px;height:470px"><div class="pt" style="font-size:40px;color:var(--c)">Plushies</div><div class="l" style="margin-top:28px">Something soft from the world to keep close. Dropped later, with a launch moment of its own.</div></div>
<img src="img/dog1.png" class="px" style="left:620px;top:640px;height:120px">
<div class="win" style="left:1010px;top:320px;width:800px;height:470px"><div class="pt" style="font-size:40px;color:var(--c)">Early patrons</div><div class="l" style="margin-top:28px">The audience backs the studio directly. Their thanks lasts for good and lives outside the story.</div></div>
<div class="l" style="left:110px;top:880px;width:1700px">Nothing sold inside the game. The paid edition comes with a poster and more.</div>''','IV')
# systems pages, moved into Strategy (his 21 Dec 1:35pm: spine = Value, Product, World, Strategy)
P('One store',h('One store, many windows')+star(960,540,'#c79bff',40)+lines([(960,540),(380,330)],'#c79bff')+lines([(960,540),(1540,330)],'#c79bff')+lines([(960,540),(380,780)],'#c79bff')+lines([(960,540),(1540,780)],'#c79bff')+'''
<div class="pt" style="left:760px;top:600px;width:400px;text-align:center;font-size:30px;color:#fff">The studio store</div>'''+''.join(f'<div class="win" style="left:{x}px;top:{y}px;width:380px;height:110px;padding:24px 28px"><div class="l" style="font-size:30px">{t}</div></div>' for x,y,t in [(150,270,'The game project'),(1390,270,'This deck'),(150,720,'Catalyst'),(1390,720,'The Zeitgeist Hub')])+'''
<div class="l" style="left:110px;top:920px;width:1700px">The game project writes every decision to one place. The deck, the platform and the Hub only read it.</div>''','IV')
loop=[('Play',960,300),('Find',1300,480),('Medal',1180,800),('Show it',740,800),('Others want in',620,480)]
lp='<svg style="left:0;top:0" width="1920" height="1080"><circle cx="960" cy="570" r="290" fill="none" stroke="#c79bff77" stroke-width="4" stroke-dasharray="2 14" stroke-linecap="square"/></svg>'+''.join(f'<div class="win" style="left:{x-150}px;top:{y-50}px;width:300px;height:100px;padding:0;display:flex;align-items:center;justify-content:center"><span class="pt" style="font-size:26px;color:#fff">{n}</span></div>' for n,x,y in loop)
P('The medal shelf',h('The medal shelf')+lp+'<div class="l" style="left:110px;top:960px;width:1700px;text-align:center">Medals sit on your Catalyst account, so every Lucid game adds to one shelf.</div>','IV')
opener('Communicating value',['Build the wait','Two clubs, one launch'])
P('Build the wait',h('Build the wait')+f'''
<img src="img/corner-night.png" class="px" style="left:110px;top:290px;width:820px;height:522px;object-fit:cover;border:6px solid #f4ecd8">
<div class="l" style="left:1010px;top:300px;width:800px"><b>Dev logs</b> show the craft, month by month.</div>
<div class="l" style="left:1010px;top:470px;width:800px"><b>The Scape Gazette</b> on Instagram: the places and the people, feeling first.</div>
<div class="l" style="left:1010px;top:640px;width:800px">The hidden meanings get <b>teased, never confirmed</b>. Plot stays out.</div>
<div class="l" style="left:110px;top:900px;width:1700px">The longer people wait, the more the world is worth to them.</div>''','IV')
P('Two clubs, one launch',h('Two clubs, one launch')+'''
<div style="left:220px;top:300px;width:700px;height:700px;border-radius:50%;background:radial-gradient(circle,#ff2fb444,transparent 68%);border:4px dashed #ff2fb4"></div>
<div style="left:1000px;top:300px;width:700px;height:700px;border-radius:50%;background:radial-gradient(circle,#ffd27a44,transparent 68%);border:4px dashed #ffd27a"></div>
<div class="pt" style="left:320px;top:540px;font-size:46px;color:#fff">Fatal Frenzy</div><div class="l" style="left:320px;top:620px;width:480px">The club you <b>support</b>. Your main, your crew.</div>
<div class="pt" style="left:1180px;top:540px;font-size:46px;color:#fff">Scape</div><div class="l" style="left:1180px;top:620px;width:440px">The club you <b>belong</b> to. A world you live in.</div>
<div class="l" style="left:110px;top:210px;width:1700px;color:var(--mut)">Released as a pair. One hit could be luck. Two is proof.</div>''','IV')
opener('Roadmap',['Working dates','Still open'])
tl=[('25 Dec','Christmas alpha','a goal, on special accounts'),('Jan','Fatal Frenzy opens','Scape shown beside it'),('Jan · wk 3','Lucid content starts','dev logs and world posts'),('About month 3','Scape opens wider','ramp or trigger, to decide')]
tt=''.join(star(170+i*430,520,'#9aff5a',24)+f'<div class="pt" style="left:{150+i*430}px;top:580px;font-size:30px;color:var(--c)">{a}</div><div class="l" style="left:{150+i*430}px;top:640px;width:390px;font-size:33px;color:#fff">{b}</div><div class="l" style="left:{150+i*430}px;top:740px;width:380px;font-size:28px;color:var(--mut)">{c}</div>' for i,(a,b,c) in enumerate(tl))
P('Working dates',h('Working dates')+lines([(170,520),(600,520),(1030,520),(1460,520)],'#9aff5a99')+tt+'<div class="l" style="left:110px;top:900px;width:1700px">Dotted means still thinking. The Christmas alpha is a goal: getting it right comes first.</div>','IV')
opn=['Month 3: a slow ramp, or one big opening?','How many keys, and who gets one','How early patrons are thanked, for good','When the plushies drop','Where the early-access sign-up lives']
oo=''.join(f'<div class="win dash" style="left:{110+(i%2)*860}px;top:{290+(i//2)*200}px;width:820px;height:170px"><div class="l" style="font-size:33px;color:#fff">{t}</div></div>' for i,t in enumerate(opn))
P('Still open',h('Still open')+oo,'IV')

P('End',f'''<img src="img/corner-gold.png" class="px" style="left:0;top:-60px;width:1920px;height:1222px;object-fit:cover;opacity:.6">
<div style="inset:0;background:radial-gradient(800px 500px at 50% 45%,#0b0a22cc,#0b0a2244)"></div>
<img src="img/title.png" style="left:580px;top:280px;width:760px;filter:drop-shadow(0 0 30px #ffd27a66)">
<div class="pt" style="left:0;top:700px;width:1920px;text-align:center;font-size:52px;color:#fff;text-shadow:0 0 30px #ffd27a">Come home soon.</div>
<div class="pt" style="left:0;top:960px;width:1920px;text-align:center;font-size:24px;letter-spacing:.12em;color:#fff">PROJECT DECK · {V} · 26 DEC 2026</div>''',toc=False)

items=[(i+1,t,ch) for i,(t,ch,toc) in enumerate(titles) if toc]
def col(lst):
    out=''; fs,lh=(26,1.36) if len(lst)>14 else (30,1.5)
    for n,t,ch in lst:
        name,c=CH[ch]
        if t==name:
            out+=f'<a href="#p{n}" class="pt" style="display:block;margin-top:24px;font-size:38px;color:{c};text-shadow:0 0 18px {c}">{ch} · {name}</a>';continue
        out+=f'<a href="#p{n}" style="display:flex;justify-content:space-between;font-size:{fs}px;line-height:{lh};border-bottom:2px dotted #ffffff22"><span>{t}</span><span class="pt" style="color:{c}">{n:02d}</span></a>'
    return out
A=[x for x in items if x[2]=='I']; B=[x for x in items if x[2]=='II']; C=[x for x in items if x[2]=='III']; IV=[x for x in items if x[2]=='IV']
def cpage(i,left,right,t): pages[i]=f'<style>#p{i+1}{{--c:#ffd27a}}</style>'+h(t)+f'<div style="left:110px;top:230px;width:800px">{col(left)}</div><div style="left:1010px;top:230px;width:800px">{col(right)}</div>'
cpage(1,A,B,'Contents'); cpage(2,C,IV,'Contents')
num={t:i+1 for i,(t,_,_) in enumerate(titles)}
chg=[('He was 10, 15 and 20','He&#39;s 15, 17 and 20','He starts at fifteen'),('Whimsy','Wonder. PG13 to M','Let the wonder shine'),('Too much left unspoken','An honest story, told plainly','An honest story'),('Act 1 in 21 episodes','Same places, twice the time','Same places, twice the time'),('One road through','Two or three ways between thresholds','More than one way through'),('Side quests beside the game','Side quests that get you ready','Side quests get you ready'),('Monsters wait in the dungeon','A dungeon&#39;s substance reaches you first','It reaches you first'),('A town of light','A town of fire','Act 1, the world gets bigger')]
pages[3]='<style>#p4{--c:#ffd27a}</style>'+h('What changed, 26 Dec')+'<div class="pt" style="left:110px;top:222px;font-size:26px;color:#a9a6cf">Was</div><div class="pt" style="left:760px;top:222px;font-size:26px;color:var(--c)">Now</div>'+''.join(f'<a href="#p{num[t]}" style="left:110px;top:{264+i*76}px;width:1700px;height:70px;border-bottom:2px dotted #ffffff33;display:block"></a><div class="l" style="left:110px;top:{272+i*76}px;font-size:36px;color:#a9a6cf;pointer-events:none">{a}</div><div class="l" style="left:760px;top:{272+i*76}px;font-size:36px;color:#fff;pointer-events:none">{b}</div><div class="pt" style="left:1710px;top:{276+i*76}px;width:100px;text-align:right;font-size:32px;color:var(--c);pointer-events:none">{num[t]}</div>' for i,(a,b,t) in enumerate(chg))+'<div class="l" style="left:110px;top:905px;width:1700px;font-size:32px">New pictures from the game as it is today, with the new boy. <b>A dashed box means it&#39;s a draft, still open or not built yet.</b></div><a href="#p2" class="back">Back to contents</a>'
fonts='family=Silkscreen:wght@400;700&family=Pixelify+Sans:wght@400;500;600;700&family=Unbounded:wght@800'
open(os.path.join(HERE,'index.html'),'w').write(page(pages,CSS,f'Scape · Project Deck {V}',fonts,'Scape project deck: value, product, world and strategy for a dreamlike pixel RPG by Lucid.'))
print(len(pages),'pages')
