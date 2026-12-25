#!/usr/bin/env python3
"""Puts the match intro into a Fatal Frenzy toy build. Run: python3 add_intro.py <in index.html> <out index.html>
Works on any build that has the FL menu block (0.2.44 on; tested on 0.2.48). Every anchor must be found exactly, or nothing is written."""
import sys,pathlib
D=pathlib.Path(__file__).parent;src,out=sys.argv[1:3];s=pathlib.Path(src).read_text()
if 'function introTimes' in s or 'const introTimes' in s:sys.exit('This build already has the intro. Start from one without it.')
def sub(a,b,n=1):
    global s
    if s.count(a)!=n:sys.exit(f'Expected {n} of this, found {s.count(a)}: {a[:90]}')
    s=s.replace(a,b)
# letters and numbers the menu never needed, same cut
sub("' ':[34]};\nconst GP={}","""' ':[34],
D:[76,[0,0,60,0,76,16,76,84,60,100,0,100],[27,23,49,23,49,77,27,77]],H:[78,[0,0,27,0,27,38,51,38,51,0,78,0,78,100,51,100,51,61,27,61,27,100,0,100]],J:[66,[39,0,66,0,66,86,52,100,14,100,0,86,0,62,26,62,26,77,39,77]],K:[80,[0,0,27,0,27,37,50,0,81,0,53,45,83,100,52,100,34,65,27,75,27,100,0,100]],
Q:[86,[14,0,62,0,76,14,76,74,88,88,72,106,60,100,14,100,0,86,0,14],[27,23,49,23,49,77,27,77]],V:[80,[-3,0,26,0,40,60,54,0,83,0,54,100,26,100]],X:[80,[-3,0,28,0,40,27,52,0,83,0,55,49,83,100,52,100,40,73,28,100,-3,100,25,49]],
1:[44,[18,0,44,0,44,100,17,100,17,32,0,32,0,16]],2:[70,[12,0,56,0,70,14,70,46,34,77,72,77,65,100,0,100,0,70,43,38,43,23,27,23,27,34,0,34,0,12]]};
const GP={}""")
sub("return{draw,M,N:LOOKS.length,city,logo,",(D/'intro.js').read_text()+"return{draw,intro,introTimes,introWarm,M,N:LOOKS.length,city,logo,")
# the match flow: menus start a fight through here, tests and the tutorial still go straight in
sub("function endMatch(){","""/* the match intro. The fight is frozen until the bands tear away; any button skips to that moment. Rematches get the short one */
let IN=null;
function beginIntro(short){if(!S||S.opts.tutorial||S.opts.training||S.F.length<2||S.F.length>4||S.F.some(f=>!sprOk(f.kind)))return;const hum=S.F.filter(f=>!f.isBot).length;
  IN={t:0,short:!!short,ready:0,who:S.F.map(f=>({k:f.kind,name:(ROSTER.find(r=>r&&r.k===f.kind)||{name:''}).name,col:pcol(f),tag:f.isBot?null:hum>1?'P'+(f.slot+1):'YOU'}))};IN.T=FL.introTimes(IN.who.length,IN.short);screen='intro';}
function introTick(skip){if(!IN)return;if(!IN.ready){if(!FL.introWarm(IN.who)&&++IN.wait<90)return;IN.ready=1;}
  if(screen==='intro'){const held=humanInputs(S.opts.players).map(b=>b|0);if(IN.held&&held.some((b,i)=>b&~IN.held[i]))skip=1;IN.held=held;}
  if(skip&&IN.t<IN.T.tear)IN.t=IN.T.tear;IN.t+=1/60;if(screen==='intro'&&IN.t>=IN.T.tear){screen='play';const held=humanInputs(S.opts.players);S.F.forEach(f=>{if(!f.isBot)f.prev=held[f.slot]|0;});}if(IN.t>=IN.T.end)IN=null;}
function drawIntro(){FL.intro(ctx,{t:IN.t,short:IN.short,who:IN.who,cw,ch,dpr,shake:!!settings.shake,calm:settings.flash===false||matchMedia('(prefers-reduced-motion: reduce)').matches});if(screen==='intro')hitRect(0,0,cw,ch,()=>{},()=>introTick(1));}
function rematch(){startMatch(Object.assign({},lastOpts,{seed:(lastOpts.seed+1)|0}));beginIntro(true);}
function endMatch(){""")
sub("IN={t:0,short:!!short,ready:0,","IN={t:0,wait:0,short:!!short,ready:0,")
s=s.replace("function rematch(){startMatch(Object","function rematch(){start_Match(Object")
sub("startMatch(Object.assign({},lastOpts,{seed:(lastOpts.seed+1)|0}))","rematch()",3)
s=s.replace("start_Match(","startMatch(")
sub("save('ff.settings',settings);startMatch();}","save('ff.settings',settings);startMatch();beginIntro(false);}")
sub("function startMatch(o){","function startMatch(o){IN=null;")
sub("  else if(screen==='play'){\n    if(ue&U.pause)","  else if(screen==='intro')introTick(ue);\n  else if(screen==='play'){if(IN)introTick(0);\n    if(ue&U.pause)")
sub("  if(screen==='title'||screen==='select')drawToast();","  if(screen==='intro'&&IN){drawIntro();return;}\n  if(screen==='title'||screen==='select')drawToast();")
sub("if(fx.cutin)drawCutin();","if(fx.cutin)drawCutin();if(IN)drawIntro();")
sub("if(S.tick<150&&!S.ending&&!S.opts.tutorial){","if(S.tick<150&&!IN&&!S.ending&&!S.opts.tutorial){")
pathlib.Path(out).write_text(s);print('intro added ->',out)
