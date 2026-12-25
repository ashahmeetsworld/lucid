#!/usr/bin/env python3
"""Put the menu looks in the toy: python3 weld.py <in.html> <out.html> [number of looks, default 3].
Works on a toy with the old menu and on one that already has any of the looks. Fault line stays the default; a small button left of the gear changes the look and ff.menu remembers it.
Stops if a hook has moved."""
import re,sys,base64,pathlib
D=pathlib.Path(__file__).parent;s=open(sys.argv[1]).read();N=int(sys.argv[3]) if len(sys.argv)>3 else 3
def sub(pat,rep,what):
    global s
    s,n=re.subn(pat,rep,s)
    if n!=1:sys.exit(f'STOP: {what} matched {n} times')
b=lambda f:"data:image/png;base64,"+base64.b64encode((D/f).read_bytes()).decode()
js=(D/'menus.js').read_text();a='const LOOKS=[faultLine,skyline,cityFault];'
if js.count(a)!=1:sys.exit('STOP: LOOKS list has moved')
js=js.replace(a,'const LOOKS=['+','.join(['faultLine','skyline','cityFault'][:N])+'];')
mod="/*MENU>*/\n"+js+f"FL.city.src='{b('city.png')}';FL.logo.src='{b('logo.png')}';\n"
fn="""/*<MENU*/
/* Home: three looks of one menu, Fault line first (his pick, 26 Dec). Same targets, keys and actions in each */
const menuLook=load('ff.menu',{n:0});
function nextLook(){menuLook.n=((menuLook.n|0)+1)%FL.N;save('ff.menu',menuLook);}
function drawTitle(){const u=UIS(),g=gearRect();FL.draw(ctx,{cw,ch,dpr,i:menuI,style:menuLook.n,calm:settings.flash===false||matchMedia('(prefers-reduced-motion: reduce)').matches,shake:!!settings.shake,gear:g}).forEach((p,i)=>hitPoly(p,()=>{menuI=i;},()=>titleAct(i)));
  screenXf();if(menuI!==3){const f=Math.min(12*u,cw/100),x=g[0]-14*u-(FL.N>1?g[2]*1.05:0),y=g[1]+g[3]*0.42,on=menuI===4;T(on?'MENU LOOK '+((menuLook.n%FL.N)+1)+' OF '+FL.N:'↑ ↓ or mouse · Space picks · → settings',x,y,f,on?'#f2e8d5':'#8f8a9c','right',false);T(on?'Space or click shows the next one':'L—002 · TOY v'+VERSION,x,y+f*1.5,f,'#8f8a9c','right',false);}
}
"""
j=s.find('function gearRect(){')
if '/*MENU>*/' in s:i=s.find('/*MENU>*/')
else:
    sub(r"else if\(i===1\)toast=\{s:'CAMPAIGN",lambda m:m[0].replace('toast=','FL.slam(),toast='),'locked campaign')
    s=re.sub(r"/\* Home: three slanted bands[^\n]*\*/\n",'',s,count=1).replace('const bandH=[0.42,0.29,0.29],selW=','const selW=')
    i=s.find('function drawTitle(){');j=s.find('function gearRect(){')
if i<0 or j<i:sys.exit('STOP: drawTitle has moved')
s=s[:i]+mod+fn+s[j:]
if N>1 and 'else if(i===4)nextLook()' not in s:# the keys only need wiring once
    sub(r"menuI=menuI===0\?3:menuI===3\?3:menuI-1","menuI=menuI===0||menuI>2?3:menuI-1",'up key')
    sub(r"menuI=menuI===3\?0:\(menuI\+1\)%3","menuI=menuI>2?0:(menuI+1)%3",'down key')
    sub(r"if\(\(ue&U\.left\)&&menuI===3\)menuI=0;","if((ue&U.left)&&menuI>2)menuI=menuI===3?4:0;",'left key')
    sub(r"else if\(i===2\)enterSelect\('training'\);else\{","else if(i===2)enterSelect('training');else if(i===4)nextLook();else{",'look button')
open(sys.argv[2],'w').write(s);print('welded',len(s),'looks',N)
