from rend import *
for no in(3,5):
    a=image(walk(no,H[NOW[no]][1],0,0),44,31,20,29);b=boy(no,NOW[no]);z=Image.new('RGBA',(44,31));z.paste(b,(0,2))
    c={}
    K='ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789'
    f=lambda p:'.' if not p[3] else c.setdefault(p,K[len(c)])
    for y in range(17,30):print('%2d '%y+''.join(f(z.getpixel((x,y))) for x in range(10,32))+'  '+''.join(f(a.getpixel((x,y))) for x in range(10,32)))
