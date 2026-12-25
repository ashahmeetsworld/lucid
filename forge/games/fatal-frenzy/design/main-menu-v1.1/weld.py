#!/usr/bin/env python3
"""Make Fault line the toy's main menu: python3 weld.py <in.html> <out.html>. The default, no switch (his pick, 26 Dec 2026).
The menu's keys, targets and actions stay the game's own; only the picture changes. Stops if a hook has moved."""
import re,sys,base64,pathlib
D=pathlib.Path(__file__).parent;s=open(sys.argv[1]).read()
def sub(pat,rep,what):
    global s
    s,n=re.subn(pat,rep,s)
    if n!=1:sys.exit(f'STOP: {what} matched {n} times')
if '/*MENU>*/' in s:sys.exit('STOP: this toy already has the new menu')
b=lambda f:"data:image/png;base64,"+base64.b64encode((D/f).read_bytes()).decode()
mod="/*MENU>*/\n"+(D/'fault-line.js').read_text()+f"FL.city.src='{b('city.png')}';FL.logo.src='{b('logo.png')}';\n"
fn="""/*<MENU*/
/* Home: Fault line (his pick, 26 Dec). Same four targets, keys and actions as before */
function drawTitle(){const u=UIS(),g=gearRect();FL.draw(ctx,{cw,ch,dpr,i:menuI,calm:settings.flash===false||matchMedia('(prefers-reduced-motion: reduce)').matches,shake:!!settings.shake,gear:g}).forEach((p,i)=>hitPoly(p,()=>{menuI=i;},()=>titleAct(i)));
  screenXf();if(menuI!==3){const f=Math.min(12*u,cw/100);T('↑ ↓ or mouse · Space picks · → settings',g[0]-14*u,g[1]+g[3]*0.42,f,'#8f8a9c','right',false);T('L—002 · TOY v'+VERSION,g[0]-14*u,g[1]+g[3]*0.42+f*1.5,f,'#8f8a9c','right',false);}
}
"""
i=s.find('function drawTitle(){');j=s.find('function gearRect(){')
if i<0 or j<i or j-i>12000:sys.exit('STOP: drawTitle has moved')
k=s.rfind('/* Home: three slanted bands',0,i);s=s[:i]+mod+fn+s[j:]
if k>0:s=re.sub(r"/\* Home: three slanted bands[^\n]*\*/\n",'',s,count=1)
s=s.replace('const bandH=[0.42,0.29,0.29],selW=','const selW=')
sub(r"else if\(i===1\)toast=\{s:'CAMPAIGN",lambda m:m[0].replace('toast=','FL.slam(),toast='),'locked campaign')
open(sys.argv[2],'w').write(s);print('welded',len(s))
