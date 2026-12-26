import sys;sys.path[:0]=['/tmp/boy/r8']
import os
from hair import *
from collections import Counter
os.chdir('/tmp/pb')
o=Image.new('RGBA',(1560,1000),(110,130,110,255))
d=Image.open('img/hero-day.png')
for i in range(8):o.alpha_composite(d.crop((0,i*28,16,i*28+28)).resize((160,280),0),(10+i*190,20))
for n,no in enumerate(five):
    b=boy(no,NOW[no]);print(no,b.size,b.getbbox());o.alpha_composite(b.resize((b.width*10,b.height*10),0),(n*300-60,340))
p=Image.open('img/heroPunch-day.png')
for i,(f,r) in enumerate([(1,0),(1,1),(1,2),(1,4),(1,6),(4,0)]):o.alpha_composite(p.crop((f*32,r*34,f*32+32,r*34+34)).resize((256,272),0),(i*250,700))
o.save('v3.png')
def dump(im):
    c=Counter(p for p in im.getdata() if p[3]);k={};S='ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789'
    for i,(p,n) in enumerate(c.most_common()):k[p]=S[i%62]
    for y in range(im.height):print('%2d '%y+''.join(k.get(im.getpixel((x,y)),'.') for x in range(im.width)))
    print({v:'%02x%02x%02x'%p[:3] for p,v in k.items()})
dump(d.crop((0,0,48,28)));dump(d.crop((48,0,96,28)));dump(d.crop((0,56,96,84)))
b=boy(3,1);dump(b)
print({k:len(v) for k,v in HA.items()})
for k in('choppy','windy','tuft'):print(k,*HA[k],sep='\n')
