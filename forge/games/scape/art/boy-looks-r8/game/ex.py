import re,base64,hashlib,io,sys
from PIL import Image
s=open('/tmp/live.html','rb').read()
P=[(m.start(),m.end()) for m in re.finditer(rb'<script[^>]*>',s)]
srcs={'main':None};main=[];last=0
for a,b in P:
    if a<last:continue
    e=s.find(b'</script',b);tag=s[a:b].decode();body=s[b:e];last=e
    m=re.search(r'id="(\w+)"',tag)
    print(a,len(body),tag[:90],body[:30])
    if m and b'text/plain' in s[a:b]:
        t=body.strip()
        try:t2=base64.b64decode(t,validate=True)
        except Exception:t2=t
        srcs[m[1]]=t2;open('src/%s.html'%m[1],'wb').write(t2)
    else:main.append(body)
srcs['main']=b'\n'.join(main);open('src/main.js','wb').write(srcs['main'])
for k,t in srcs.items():
    out=re.sub(rb'[A-Za-z0-9+/=]{300,}',lambda m:b'<B64:%d>'%len(m[0]),t);open('src/%s.lite.js'%k,'wb').write(out);print(k,len(t),len(out))
