#!/usr/bin/env python3
"""Put the match setup screens in the toy: python3 weld.py <in.html> <out.html>. Fighters in Fault line, then the arena in Skyline (his ask, 26 Dec 2026).
Needs a toy that already has the three menu looks. Replaces the menu drawing block, the select logic (enterSelect to tickSelect), selOpt, botKinds and drawSelect. Stops if a hook has moved."""
import re,sys,base64,pathlib,subprocess,tempfile
D=pathlib.Path(__file__).parent;MENU=D.parent/'main-menu-v1.2';s=open(sys.argv[1]).read()
def once(a,b,what):
    global s
    if s.count(a)!=1:sys.exit(f'STOP: {what} matched {s.count(a)} times')
    s=s.replace(a,b)
def cut(a,b,new,what):
    global s
    i=s.find(a);j=s.find(b,i)
    if i<0 or j<0 or s.count(a)!=1:sys.exit(f'STOP: {what} has moved')
    s=s[:i]+new+s[j:]
b=lambda f:"data:image/png;base64,"+base64.b64encode(f.read_bytes()).decode()
if 'introTimes' in s:sys.exit('STOP: this toy has the match intro. Weld the setup first, then add the intro')
if '/*MENU>*/' not in s:sys.exit('STOP: put the menu looks in first, main-menu-v1.2/weld.py')
js=(MENU/'menus.js').read_text();ret='return{draw,M,N:LOOKS.length,city,logo,'
if js.count(ret)!=1:sys.exit('STOP: menus.js has moved')
js=js.replace(ret,(D/'setup.js').read_text()+ret+'setup:(c,o)=>screen(c,o,fightersScene),arena:(c,o)=>screen(c,o,arenaScene),PLACE,shards:()=>FL_SH,pulse(v=1){M.pulse=v;},')
js+=f"FL.city.src='{b(MENU/'city.png')}';FL.logo.src='{b(MENU/'logo.png')}';\n"+''.join(f"(FL.PLACE['{p.stem}']=new Image()).src='{b(p)}';" for p in sorted((D/'places').glob('*.png')))+'\n'
cut('/*MENU>*/','/*<MENU*/','/*MENU>*/\n'+js,'the menu block')
L=(D/'logic.js').read_text();part=lambda n:L.split('/*== '+n+' ==*/')[1].split('/*== ')[0].strip()+'\n'
if '/*SETUP>*/' in s:
    cut('/*SETUP>*/','/*<SETUP*/','/*SETUP>*/\n'+part('choose'),'setup logic');cut('/*SETUPDRAW>*/','/*<SETUPDRAW*/','/*SETUPDRAW>*/\n'+part('draw'),'setup drawing')
else:
    cut('function enterSelect(mode){','function startMatch(o){','/*SETUP>*/\n'+part('choose')+'/*<SETUP*/\n','the select logic')
    cut('function selOpt(cfg,ch_){','function tick(){','','selOpt')
    cut('function botKinds(){','function drawToast(){','','botKinds')
    cut('function drawSelect(){','function drawSettings(){','/*SETUPDRAW>*/\n'+part('draw')+'/*<SETUPDRAW*/\n','drawSelect')
    once("lucidId:user?user.id:null},o||{});","lucidId:user?user.id:null,botKinds:o?null:sel.bots},o||{});",'the match options')
    once("else if(screen==='select'){tickSelect();","else if(screen==='select'){tickSelect();\n  }else if(screen==='arena'){tickArena();",'the select tick')
    once("else if(screen==='select')drawSelect();","else if(screen==='select')drawSelect();else if(screen==='arena')drawArena();",'the select draw')
    once("if(screen==='title'||screen==='select')drawToast();","if(screen==='title'||screen==='select')drawToast();\n  if(screen==='arena')drawToast();",'the toast')
    once("DEF={players:1,p1:'ass',p2:'rush',bots:1,level:'easy',arena:'hall'}","DEF={players:1,p1:'ass',p2:'rush',bots:1,level:'easy',arena:'hall',botK:[null,null,null]}",'the saved settings')
    once("sel={cur:[0,1],pick:[null,null],p2on:false,row:0,cfg:0,prev:[0,0]}","sel={cur:[0,1],pick:[null,null],p2on:false,row:0,cfg:0,slot:0,prev:[0,0]}",'sel')
    once("row:sel.row,cfg:sel.cfg}","row:sel.row,cfg:sel.cfg,slot:sel.slot,arena:settings.arena,botK:settings.botK}",'FF.menu')
open(sys.argv[2],'w').write(s);print('welded',len(s))
