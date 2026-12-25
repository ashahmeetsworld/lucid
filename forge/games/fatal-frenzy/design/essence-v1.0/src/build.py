import re
p=open('src/page.html').read()
for k,f in(('ENGINE','engine'),('DEMOS','demos'),('DATA','data')): p=p.replace('/*%s*/'%k,open('src/%s.js'%f).read())
p=p.replace('/*SPR*/','const SPR='+open('spr.json').read()+';');open('index.html','w').write(p);print(len(p))
