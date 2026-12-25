p=open('src/page2.html').read()
for k,f in(('ENGINE','engine'),('DEMOS','demos'),('DEMOS2','demos2'),('DATA','data2')): p=p.replace('/*%s*/'%k,open('src/%s.js'%f).read())
p=p.replace('/*SPR*/','const SPR='+open('spr.json').read()+';');open('index.html','w').write(p);print(len(p))
