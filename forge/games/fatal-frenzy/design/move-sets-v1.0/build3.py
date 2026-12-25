h=open('/home/user/ess2/src/page2.html').read() if __import__('os').path.exists('/home/user/ess2/src/page2.html') else open('../essence-v2.0/src/page2.html').read()
rd=lambda f:open('src/%s.js'%f).read()
css=h[h.index('<style>'):h.index('</style>')]+open('src/extra.css').read()
core=h[h.index("const el=("):h.index("const stages=[];")]
core=core.replace("[...FRAMES,...F.map(f=>({id:'f-'+f.k}))]","F.map(f=>({id:'m-'+f.k}))").replace("(get('picks/frame','pick')?1:0)","0").replace("FRAMES.length+F.length+1+QS.length","F.length+QS.length")
port=h[h.index("/* small standing portraits"):h.index("const B=document.getElementById('board')")]
qs=h[h.index("QS.forEach(([id,q"):h.index("/* ---- the loop")]
p=open('src/page3.html').read()
for k,v in dict(CSS=css,SPR='const SPR='+open('spr.json').read()+';',ENGINE=rd('engine'),DEMOS=rd('demos'),DEMOS2=rd('demos2'),DEMOS3=rd('demos3'),DATA=rd('data3'),CORE=core,PORT=port,QS=qs).items(): p=p.replace('/*%s*/'%k,v)
open('index.html','w').write(p);print(len(p))
