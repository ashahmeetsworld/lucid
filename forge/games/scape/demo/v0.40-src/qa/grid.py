import json,base64,sys
x0,x1,y0,y1=map(int,sys.argv[1:]); d=json.load(open('art/deco40.json')); w,h,b=d['walk']; s=base64.b64decode(b); row=(w+7)//8
ok=lambda x,y:bool(s[(y>>2)*row+(x>>5)]&(128>>((x>>2)&7)))
for y in range(y0,y1,4): print(y,''.join('.' if ok(x,y) else '#' for x in range(x0,x1,4)))
print([q for q in d['deco'] if x0<q[1]<x1 and y0<q[2]<y1+20 and q[0][:4]!='tuft'])
