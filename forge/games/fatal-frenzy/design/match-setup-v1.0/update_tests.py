#!/usr/bin/env python3
"""Move the toy's own tests to the new flow (fighters, arena, fight): python3 update_tests.py <tests dir>. Safe to run twice."""
import sys,pathlib
D=pathlib.Path(sys.argv[1])
E={'keys.js':[("await tap('KeyS');await tap('KeyS');await tap('KeyD');st=","for(let i=0;i<6;i++)await tap('KeyA');await tap('Enter');for(let i=0;i<6;i++)await tap('KeyD');st="),
 (" await tap('Enter');await frames(5);\n st=await ev(()=>({scr:FF.screen,n:"," await tap('Enter');await p.waitForTimeout(80);await tap('Enter');await frames(5);\n st=await ev(()=>({scr:FF.screen,n:"),("> bots +1 > FIGHT (Enter)","> bots 2 > ARENA > FIGHT (Enter)")],
'mouse.js':[("H=await hits();c=mid(H[1]);await p.mouse.move(c[0],c[1]);await W(400);m=await M();ok('select: hover","H=await hits();c=mid(H[3]);await p.mouse.move(c[0],c[1]);await W(400);m=await M();ok('select: hover"),
 ("H=await hits();c=mid(H[1]);await p.mouse.click(c[0],c[1]);await W(300);m=await M();ok('select: click picks","H=await hits();c=mid(H[3]);await p.mouse.click(c[0],c[1]);await W(300);m=await M();ok('select: click picks"),
 ("H.slice(9,12)","H.slice(10,13)"),
 ("await W(400);ok('select: click the FIGHT banner starts the fight'","await W(400);ok('select: click ARENA opens the arena screen',await scr()==='arena',{});\n H=await hits();c=mid(H[H.length-2]);await p.mouse.click(c[0],c[1]);await W(400);ok('arena: click the FIGHT banner starts the fight'")],
'feel-newcomer.js':[("await shot('picked');await tap('Space');await wait(300);","await shot('picked');await tap('Space');await wait(500);await shot('arena');await tap('Space');await wait(300);")],
'feel-child.js':[("await key('Space');await go(20);await key('Space');await go(20);await shot('3-start');","await key('Space');await go(20);await key('Space');await go(60);await shot('2-arena');await key('Space');await go(20);await shot('3-start');")]}
for f,L in E.items():
    p=D/f;s=p.read_text()
    for a,b in L:
        if b in s:continue
        if s.count(a)!=1:sys.exit(f'STOP: {f} has moved: {a[:50]}')
        s=s.replace(a,b)
    p.write_text(s);print('updated',f)
