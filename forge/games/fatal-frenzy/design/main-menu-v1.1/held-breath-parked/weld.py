#!/usr/bin/env python3
"""Weld the Held breath menu into a toy build: python3 weld.py <in.html> <out.html>
Adds one Settings row (DRAFT · NEW MAIN MENU, off by default, saved as settings.dMenu), wherever the rows are up to. Stops if a hook has moved."""
import re,sys,base64,pathlib
D=pathlib.Path(__file__).parent;s=open(sys.argv[1]).read()
def sub(pat,rep,what):
    global s
    s,n=re.subn(pat,rep,s,count=2)
    if n!=1:sys.exit(f'STOP: {what} matched {n} times')
if 'const HB=(()=>' in s:sys.exit('STOP: already welded')
sub(r"else if\(i===(\d+)&&ok\)screen='controls';else if\(i===(\d+)&&ok\)screen='title'",lambda m:f"else if(i==={m[1]})settings.dMenu=settings.dMenu!==true;else if(i==={int(m[1])+1}&&ok)screen='controls';else if(i==={int(m[2])+1}&&ok)screen='title'",'settings actions')
sub(r"(screen==='settings'\)\{const n=)(\d+);",lambda m:f'{m[1]}{int(m[2])+1};','settings row count')
sub(r"\['CONTROLS','▸'\]",lambda m:"['DRAFT · NEW MAIN MENU · HELD BREATH',settings.dMenu===true?'ON':'OFF'],"+m[0],'settings rows')
mod=(D/'held-breath.js').read_text()+"HB.city.src='data:image/png;base64,"+base64.b64encode((D/'city.png').read_bytes()).decode()+"';\n"
fn="""/* DRAFT, off by default: the Held breath title (settings.dMenu). Same four targets and the same keys as today's title */
function drawTitleHB(){const u=UIS(),acts=HB.draw(ctx,{cw,ch,dpr,i:menuI,calm:settings.flash===false||matchMedia('(prefers-reduced-motion: reduce)').matches,first:settings.p1,gear:gearRect()});
  screenXf();acts.forEach((p,i)=>hitPoly(p,()=>{menuI=i;},()=>titleAct(i)));
  const f=Math.min(13*u,cw/90);ctx.fillStyle='rgba(7,6,12,.82)';ctx.fillRect(0,ch-14-f*1.5,cw,14+f*1.5);T('↑ ↓ or mouse choose · Space, Enter or click pick · → settings',16,ch-14,f,'#aaa','left',false);T('L—002 · TOY v'+VERSION,cw-16,ch-14,f,CREAM,'right',false);}
"""
sub(r"function drawTitle\(\)\{\n",lambda m:mod+fn+"function drawTitle(){if(settings.dMenu===true){drawTitleHB();return;}\n",'drawTitle')
open(sys.argv[2],'w').write(s);print('welded',len(s))
