from kit7 import *; import json, os
os.makedirs('/tmp/r7/art',exist_ok=True); OUT={}
MOSS=['#2c4a34','#4c7440']
MARK=[(0,-5),(0,-4),(-1,-3),(1,-3),(-2,-2),(2,-2),(-3,-1),(3,-1),(-3,0),(3,0),(-2,1),(2,1),(-1,2),(0,2),(1,2),(0,4),(-4,4),(-3,4),(-2,4),(2,4),(3,4),(4,4),(0,-1)]
def mark(c,x,y,a,b,s=1):
    for i,j in MARK: c.P(x+i*s,y+(j+1)*s,s,s,b); 
    for i,j in MARK: c.P(x+i*s,y+j*s,s,s,a)
# ===== 1 · the cellar under the grey house ======================================================================================
def cellar():
    c=C(480,270,'#0a070c'); S=['#1c1518','#3c2c2a','#5a4238','#775a48','#9a7a5c']; X0,X1,Y0,Y1=104,378,36,226
    c.stones(X0,Y0,X1-X0,74,S,9,(13,24),4); c.flags(X0,110,X1-X0,Y1-110,['#1a1416','#3a2c28','#523c32','#6a5040','#84664c'],5)
    c.P(X0,107,X1-X0,3,'#1a1014'); c.P(X0-6,Y0-6,X1-X0+12,6,WOOD[1]); c.P(X0-6,Y0-6,X1-X0+12,1,WOOD[3])
    for x in range(X0+16,X1,52): c.P(x-1,Y0-6,9,14,WOOD[0]); c.P(x,Y0-6,7,13,WOOD[2]); c.P(x,Y0-6,1,13,WOOD[4]); c.P(x+5,Y0-6,2,13,WOOD[1])
    for x in (150,254): c.P(x-1,Y0,9,72,WOOD[0]); c.P(x,Y0,7,71,WOOD[2]); c.P(x,Y0,2,71,WOOD[3]); c.P(x+5,Y0,2,71,WOOD[1])
    # the steps down from the hatch: against the back wall at the left, moon on them
    for i in range(8):
        x=108+i*4; y=52+i*8; c.P(x-2,y,38,9,'#140e12'); c.P(x-1,y,36,8,S[2]); c.P(x-1,y,36,2,S[4]); c.P(x-1,y+6,36,2,S[1])
        for q in range(3): c.P(x+4+q*10,y+3,3,1,S[3])
    c.P(104,36,44,17,'#06050a'); c.P(108,38,34,14,'#1a2440'); c.P(110,39,30,12,'#2c3a60'); c.P(116,42,1,1,'#dfe8ff'); c.P(131,45,1,1,'#dfe8ff'); c.P(124,40,1,1,'#9fb0e0')
    # shelves of jars
    for yy in (62,84):
        c.P(170,yy,76,3,WOOD[3]); c.P(170,yy,76,1,WOOD[4]); c.P(170,yy+3,76,1,WOOD[0]); x=173; k=0
        while x<240:
            col=['#a83a30','#d08838','#7a9a48','#c8b070','#7a4060','#d8c890','#4a6a8a'][(k*3+yy)%7]; h=8+(k*5+yy)%5; w=6+k%3; c.P(x-1,yy-h-1,w+2,h+1,'#1a1014'); c.P(x,yy-h,w,h,col); c.P(x,yy-h,w,2,'#c8b48c'); c.P(x+1,yy-h+3,1,h-4,'#fff0d0'); x+=w+2+(k%4==0)*4; k+=1
    # strings of onions, a ham, herbs
    for x,k in ((164,0),(205,1),(248,0)):
        c.P(x,Y0,1,8,'#3a2418')
        for q in range(4): c.E(x+(q%2)*2-1,Y0+8+q*3,2,2,'#3a1c14'); c.P(x+(q%2)*2-2,Y0+7+q*3,3,2,['#c87a3a','#e8dcc0'][k])
    # the growing marks on the post: they stop
    for q,(yy,w) in enumerate(((104,4),(99,4),(95,5),(91,4),(88,5),(84,6))): c.P(151,yy,w,1,'#e4cfa8')
    # the rack of casks
    c.P(262,100,112,8,WOOD[0]); c.P(262,100,112,6,WOOD[2]); c.P(262,100,112,1,WOOD[4])
    for i,x in enumerate((282,318,354)): c.cask(x,82,18,WOOD)
    # table with what somebody's put out
    c.shadow(196,160,64,8); c.P(195,138,62,17,WOOD[0]); c.P(196,139,60,14,WOOD[3]); c.P(196,139,60,1,WOOD[4]); c.P(196,144,60,1,WOOD[2]); c.P(196,149,60,1,WOOD[2]); c.P(196,153,60,4,WOOD[1]); 
    for x in (197,250): c.P(x,157,5,9,WOOD[0]); c.P(x+1,157,3,8,WOOD[2])
    for x,b in ((204,'#c8b8a0'),(220,'#c8b8a0'),(236,'#5a86c8')): c.E(x+4,145,6,3,'#2a1a14'); c.E(x+4,144,6,3,b); c.E(x+4,144,4,2,'#a8602c'); c.P(x+2,143,3,1,'#e0a050')
    # odds and ends
    c.crate(330,176,30,14,12,WOOD); c.crate(334,152,20,10,8,WOOD); c.barrel(356,206,WOOD); c.sack(112,206); c.sack(124,214); c.barrel(108,190,WOOD); c.crate(290,216,26,12,10,WOOD)
    c.P(262,216,1,1,'#000000')
    # a small coat on a low hook, navy, brass buttons, for somebody about seven
    c.P(156,66,3,2,'#c8a048'); c.P(152,67,12,17,'#10142a'); c.P(153,68,10,15,'#2c3c6e'); c.P(153,68,2,15,'#4a5e98'); c.P(158,69,1,13,'#10142a'); c.P(159,72,1,1,'#e8c860'); c.P(159,76,1,1,'#e8c860'); c.P(151,69,2,10,'#1c2850'); c.P(163,69,2,10,'#1c2850')
    c.P(X0,Y1,X1-X0,6,'#1c1216'); c.P(X0,Y1,X1-X0,1,'#4a3428'); c.vignette(X0,Y0-6,X1,Y1+6,30,150); c.tint(226,140,90,60,(120,60,10),.55); c.tint(126,80,50,70,(10,30,90),.5)
    c.im.convert('RGB').save('art/cellar7.png')
    # false cask head, swung open
    o=C(44,44); 
    for j in range(-17,18):
        w=int(math.sqrt(17*17-j*j)); o.P(22-w,22+j,w*2,1,'#040306')
    for j in range(-12,13): 
        w=int(math.sqrt(12*12-j*j)); o.P(22-w,22+j,w*2,1,'#0c1a22')
    o.P(18,20,8,2,'#163038'); o.im.save('art/caskopen.png')
    OUT['cellar7']=dict(w=480,h=270,block=[[0,0,480,112],[0,0,X0+4,270],[X1-4,0,480,270],[0,Y1-4,480,270],[194,146,258,160],[328,160,378,180],[286,206,318,220],[104,180,126,194],[108,200,138,218],[352,196,374,210]],stair=[148,122],cask=[354,116])
# ===== 2 · the road the fire masters built ========================================================================================
T=['#0d1419','#1c2c36','#2c4450','#40606a','#62868a']
def road():
    W=1080; c=C(W,270,'#05070b'); c.stones(0,24,W,86,T,11,(16,32),11,MOSS); r=random.Random(5)
    # ribs and blind arches, one lamp niche in each
    c.P(0,18,W,8,T[0]); c.P(0,18,W,2,T[3])
    N=[]
    for i,x in enumerate(range(90,W-20,120)):
        # a pier
        c.P(x-61,20,16,90,T[0]); c.P(x-60,20,14,89,T[2]); c.P(x-60,20,3,89,T[4]); c.P(x-50,20,4,89,T[1]); 
        for y in range(28,108,12): c.P(x-60,y,14,1,T[0]); c.P(x-60,y+1,14,1,T[3])
        c.P(x-63,102,20,8,T[0]); c.P(x-62,102,18,6,T[3]); c.P(x-62,102,18,1,T[4])
        # the arch ring
        for a in range(0,181,6):
            q=math.radians(a); ax=x+math.cos(q)*38; ay=66-math.sin(q)*36; c.P(ax-3,ay-3,7,6,T[0]); c.P(ax-2,ay-2,5,4,T[3] if a%12 else T[4])
        # the niche: a stone bowl on a ledge, soot above
        c.E(x,74,11,15,T[0]); c.E(x,74,9,13,'#080c10'); c.P(x-11,82,23,30-8,T[0]); c.P(x-10,84,21,3,T[4]); c.P(x-10,87,21,4,T[2]); c.P(x-6,78,13,5,'#241a18'); c.P(x-5,78,11,2,'#8a6a44'); c.P(x-4,80,9,3,'#5e4430'); c.P(x-7,91,15,19,T[1]); c.P(x-7,91,1,19,T[3])
        mark(c,x,100,'#8fb0a8',T[0]); N.append([x,78])
    # the floor: big pale paving down the middle, ruts worn into it
    c.P(0,108,W,3,T[0]); c.flags(0,111,W,120,['#0e1418','#22313a','#324650','#465e66','#5e7a7c'],12,MOSS)
    for y0 in (160,186):
        for x in range(W): 
            y=y0+round(math.sin(x*.013)*3); c.P(x,y,1,3,'#16222a'); c.P(x,y+3,1,1,'#58747a')
    # mosaics of the mark, half worn away, every other bay
    for x in (330,690):
        for a in range(0,360,3):
            q=math.radians(a); 
            if r.random()<.8: c.P(x+math.cos(q)*30,174+math.sin(q)*17,3,2,'#8a7440' if a%2 else '#6a5a38')
        for i,j in MARK:
            if r.random()<.88: c.P(x+i*3,174+j*2+1,3,2,'#b89648')
    # what's been dropped on it from above: roots, house footings, a pipe
    for x,n in ((150,5),(405,7),(640,4),(880,6)):
        for k in range(n):
            xx=x+k*5-10; L=r.randint(12,44); 
            for y in range(L): c.P(xx+round(math.sin(y*.2+k)*2),18+y,2 if y<L*.6 else 1,1,'#2e2018' if k%2 else '#4a3626')
    for x in (232,770): c.P(x,0,60,22,'#160f12'); c.stones(x+2,0,56,20,['#1e1416','#4a3028','#6a4434','#885c42','#a87a54'],7,(9,16),x)
    # the way back, fallen in, with blue flowers in the rubble
    for k in range(70):
        x=r.randint(-6,54); y=r.randint(60,226); 
        if x>56-abs(y-150)*.12: continue
        w=r.randint(7,17); h=r.randint(5,11); t=r.choice([1,2,2,3]); c.P(x-1,y-1,w+2,h+2,T[0]); c.P(x,y,w,h,T[t]); c.P(x,y,w,2,T[min(4,t+1)]); c.P(x,y+h-1,w,1,T[t-1])
    for k in range(26): x=r.randint(4,52); y=r.randint(70,220); c.E(x,y,3,2,['#34408a','#2a7080','#5060b0'][k%3]); c.P(x-1,y-1,2,1,'#c8d0ff')
    # puddles, a broken cart wheel, a smuggler's chalk arrow, dropped crate
    for x,y,w in ((470,206,26),(560,132,18),(860,200,30)): c.E(x,y,w,4,'#0e2430'); c.E(x-2,y-1,w-4,2,'#1c4a58'); c.P(x-w//2,y-2,w//2,1,'#7ab8c0')
    c.crate(986,150,24,12,10,WOOD); c.crate(1012,142,18,10,8,WOOD); c.sack(1034,150); c.barrel(960,138,WOOD)
    c.P(0,230,W,10,T[0]); c.P(0,230,W,1,T[3]); 
    for x in range(0,W,17): c.P(x,231,15,5,T[1]); c.P(x,231,15,1,T[2])
    c.im.convert('RGB').save('art/road7.png')
    OUT['road7']=dict(w=W,h=270,block=[[0,0,W,114],[0,0,60,270],[0,226,W,270],[958,128,978,140],[984,136,1052,152]],niches=N)
# ===== 3 · the hollow =================================================================================================================
def shack(c,x,y,w,h,roof,wall,seed,awn=None):
    r=random.Random(seed); c.shadow(x-2,y-2,w+10,8,120); c.P(x-1,y-h-1,w+2,h+2,'#120b0e'); c.P(x,y-h,w,h,wall[1])
    i=x
    while i<x+w: ww=min(r.randint(5,9),x+w-i); t=r.choice([1,2,2]); c.P(i,y-h,ww,h,wall[t]); c.P(i,y-h,1,h,wall[t+1]); c.P(i+ww-1,y-h,1,h,wall[0]); i+=ww
    # a sail for a roof, patched
    for j in range(16):
        k=j/15; a=int(x-6*k-1); b=int(x+w+6*k+1); sag=0; c.P(a,y-h-14+j,b-a,1,roof[1 if j>10 else 2]); 
    c.P(x-8,y-h+1,w+16,3,roof[0]); c.P(x-1,y-h-15,w+2,1,'#120b0e'); c.P(x,y-h-14,w,2,roof[3])
    for q in range(3): px=x+r.randint(2,max(3,w-12)); py=y-h-11+r.randint(0,6); c.P(px,py,9,6,roof[3]); c.P(px,py,9,1,roof[0]); c.P(px+1,py+5,1,1,roof[0]); c.P(px+7,py+5,1,1,roof[0])
    for q in range(x-6,x+w+6,8): c.P(q,y-h+3,5,3,roof[1]); c.P(q,y-h+5,5,1,roof[0])
    for q in range(4): c.P(x-6+r.randint(0,w),y-h-13+r.randint(0,8),r.randint(4,9),2,MOSS[q%2])
def hollow():
    W=760; c=C(W,270,'#04060a'); c.stones(0,8,W,104,T,12,(18,34),21,MOSS); r=random.Random(9)
    # the hall this used to be: three great blind arches, and carved people with fire in their hands
    for x in (130,380,630):
        for a in range(0,181,4):
            q=math.radians(a); ax=x+math.cos(q)*74; ay=88-math.sin(q)*76; c.P(ax-4,ay-3,9,7,T[0]); c.P(ax-3,ay-2,7,5,T[3] if a%8 else T[4])
    for x in (255,505):
        c.P(x-14,20,28,92,T[0]); c.P(x-12,24,24,86,T[2]); c.P(x-12,24,3,86,T[4]); c.P(x+8,24,4,86,T[1]); c.P(x-15,104,30,8,T[3]); c.P(x-15,104,30,1,T[4])
        c.E(x,38,6,7,T[3]); c.P(x-3,33,3,3,T[4]); c.P(x-8,46,16,38,T[3]); c.P(x-8,46,3,38,T[4]); c.P(x+5,46,3,38,T[1]); c.P(x-9,58,18,5,T[4]); c.E(x,55,4,4,'#c8963c'); c.P(x-1,50,2,3,'#f0c860'); c.P(x-6,66,1,16,T[1]); c.P(x+1,66,1,16,T[1])
    c.P(0,110,W,3,T[0]); c.flags(0,113,W,130,['#0e1216','#263038','#38444a','#4e5a5c','#6a7672'],22,MOSS)
    # rugs worn thin over the paving
    for x,y,w,h,A in ((70,160,92,38,('#4a1e24','#7a3430','#a85a3a')),(300,176,120,40,('#1e2c4a','#34507a','#c89a50')),(520,150,70,30,('#2e2a1a','#5e5a34','#9a8a50'))):
        c.P(x,y,w,h,A[0]); c.P(x+2,y+2,w-4,h-4,A[1]); c.P(x+5,y+5,w-10,1,A[2]); c.P(x+5,y+h-6,w-10,1,A[2]); 
        for q in range(x+10,x+w-8,12): c.P(q,y+h//2-2,5,4,A[2]); c.P(q+1,y+h//2-1,3,2,A[0])
        for q in range(x,x+w,3): c.P(q,y+h,1,2,A[2])
    SA=['#1e1a22','#5a5044','#7e705a','#a4947a']; SB=['#1c1622','#5a2e2c','#80443a','#a86a52']; SC=['#14202a','#2c4a54','#44686e','#6e9490']
    WL=['#1a1014','#3e281e','#5c3c2a','#7c5438','#9c7048']
    shack(c,34,128,78,40,SA,WL,1); shack(c,150,122,62,36,SB,WL,2); shack(c,540,124,72,38,SC,WL,4)
    # doors, windows with a blanket behind
    for x,y in ((52,128),(172,122),(560,124)): c.P(x-1,y-29,18,30,'#120b0e'); c.P(x,y-28,16,28,'#241418'); c.P(x,y-28,8,26,['#7a3430','#34507a','#5e5a34'][x%3]); c.P(x,y-28,8,1,'#c8a060'); c.P(x+2,y-28,1,26,'#1a1014')
    for x,y in ((84,104),(194,100),(588,102)): c.P(x-1,y-1,16,13,'#120b0e'); c.P(x,y,14,11,'#3a2418'); c.P(x+6,y,1,11,'#120b0e'); c.P(x,y+5,14,1,'#120b0e')
    # the lamp maker's place: open to the floor, everything within reach
    X,Y=300,150; c.P(X-8,42,166,72,'#100b10'); c.planks(X-6,44,162,68,WL,9,31)
    for yy in (62,82):
        c.P(X,yy,150,3,WOOD[3]); c.P(X,yy,150,1,WOOD[4]); c.P(X,yy+3,150,1,'#120b0e')
        for k in range(11):
            x=X+5+k*13; c.P(x-1,yy-12,9,12,'#120b0e'); c.P(x,yy-10,7,8,['#5a6a74','#6a5a44','#4a5e6a'][k%3]); c.P(x+1,yy-9,2,6,'#a8bcc0'); c.P(x,yy-11,7,1,'#a8783c'); c.P(x-1,yy-2,9,2,'#a8783c'); c.P(x+2,yy-14,3,2,'#6a4424')
    c.P(X-12,34,174,9,'#120b0e'); 
    for j in range(8): c.P(X-10-j,35+j,170+j*2,1,SB[2 if j<5 else 1])
    for q in range(X-14,X+162,9): c.P(q,43,6,4,SB[2]); c.P(q,46,6,1,SB[0])
    c.shadow(X+8,Y-4,140,10,120); c.P(X+9,Y-28,132,14,'#120b0e'); c.P(X+10,Y-27,130,12,WOOD[3]); c.P(X+10,Y-27,130,1,WOOD[4]); c.P(X+10,Y-22,130,1,WOOD[2]); c.P(X+10,Y-15,130,11,WOOD[1]); c.P(X+10,Y-15,130,1,'#120b0e'); 
    for q in range(X+12,X+138,16): c.P(q,Y-13,1,8,WOOD[2])
    for x in (X+12,X+132): c.P(x,Y-5,5,6,WOOD[0]); c.P(x+1,Y-5,3,5,WOOD[2])
    # bench things: glass, a vice, wicks, a row of the same small lamp half made, each turned over so the bottom shows
    for k in range(5): x=X+24+k*13; c.E(x+3,Y-23,5,4,'#120b0e'); c.E(x+3,Y-23,4,3,'#8e5e34'); c.P(x+3,Y-25,1,3,'#2a160e'); c.P(x+1,Y-22,5,1,'#2a160e'); c.P(x+1,Y-25,1,1,'#c8925a')
    c.P(X+96,Y-31,8,9,'#120b0e'); c.P(X+97,Y-30,6,7,'#8ab0b8'); c.P(X+98,Y-29,1,5,'#e0f4f4'); c.P(X+110,Y-26,14,3,'#d8c8a0'); c.P(X+112,Y-28,10,2,'#e8dcc0'); c.P(X+126,Y-32,9,10,'#120b0e'); c.P(X+127,Y-31,7,8,'#4a4e5a'); c.P(X+127,Y-31,7,1,'#8a8e9a')
    # hammocks between the pillars, washing, nets
    for x0,x1,y,A in ((214,244,70,'#8a7454'),(266,296,66,'#7a3430'),(470,494,68,'#34507a')):
        for k in range(x1-x0): yy=y+round(math.sin(k/(x1-x0)*math.pi)*10); c.P(x0+k,yy-1,1,6,'#120b0e'); c.P(x0+k,yy,1,4,A)
    for x in range(618,700,7): c.P(x,60+((x*3)%9),1,26,'#6a5a40'); 
    for y in range(62,86,6): c.P(618,y,80,1,'#6a5a40')
    # tea: a stove made of a buoy, a kettle; crates, casks marked with chalk
    c.barrel(226,150,WOOD); c.crate(118,150,24,12,9,WOOD); c.crate(20,206,28,13,11,WOOD); c.crate(48,214,20,10,8,WOOD); c.sack(16,170); c.barrel(484,152,WOOD); c.crate(620,140,28,14,11,WOOD); c.crate(626,116,18,9,8,WOOD)
    c.P(446,196,20,16,'#120b0e'); c.P(447,197,18,14,'#7a2e28'); c.P(447,197,5,14,'#a84a3a'); c.P(452,203,9,5,'#ff9a3c'); c.P(454,204,5,3,'#ffe08a'); c.P(450,188,12,9,'#120b0e'); c.P(451,189,10,7,'#5a6472'); c.P(452,190,2,4,'#a8b4c0'); c.P(462,190,3,2,'#5a6472'); c.P(445,212,22,2,'#0a0608')
    # benches round it
    for x,y,w in ((400,216,34),(478,218,40)): c.P(x-1,y-8,w+2,9,'#120b0e'); c.P(x,y-7,w,4,WOOD[3]); c.P(x,y-7,w,1,WOOD[4]); c.P(x+2,y-3,3,4,WOOD[1]); c.P(x+w-5,y-3,3,4,WOOD[1])
    # the sea end: a round mouth, rails, a flat boat on a trolley, green water-light
    c.E(724,86,40,58,T[0]); c.E(726,88,34,52,'#0a1c22'); c.E(732,92,24,42,'#12343a'); c.E(740,98,14,30,'#1e5a5a'); c.E(744,100,8,18,'#3a8a80')
    for a in range(100,262,7):
        q=math.radians(a); c.P(724+math.cos(q)*40-4,86-math.sin(q)*56-3,9,7,T[0]); c.P(724+math.cos(q)*40-3,86-math.sin(q)*56-2,7,5,T[3])
    for x in range(560,W,3): y=172-max(0,(x-660))*.35; c.P(x,y,3,2,'#8a92a0'); c.P(x,y+16,3,2,'#8a92a0'); 
    for x in range(562,W,11): y=172-max(0,(x-660))*.35; c.P(x,y-3,4,24,WOOD[1]); c.P(x,y-3,1,24,WOOD[2]); c.P(x,y,4,2,'#a8b0bc'); c.P(x,y+16,4,2,'#a8b0bc')
    c.shadow(576,176,72,10,120); 
    for j in range(18): k=j/17; a=int(572+k*8); b=int(652-k*14); c.P(a-1,150+j,b-a+2,1,'#120b0e'); c.P(a,150+j,b-a,1,WOOD[3 if j<5 else 2 if j%5 else 1])
    c.P(572,149,82,2,WOOD[4]); c.P(584,145,20,6,'#8a7454'); c.P(606,143,16,8,'#6a5038'); c.P(606,143,16,1,'#a88a5c'); 
    for x in (586,630): c.E(x,172,5,5,'#120b0e'); c.E(x,172,3,3,'#5a6472')
    c.P(0,242,W,8,T[0]); c.P(0,242,W,1,T[3]); 
    for x in range(0,W,17): c.P(x,243,15,5,T[1]); c.P(x,243,15,1,T[2])
    c.im.convert('RGB').save('art/hollow7.png')
    OUT['hollow7']=dict(w=W,h=270,block=[[0,0,W,116],[0,0,14,270],[0,238,W,270],[30,0,118,132],[116,0,216,130],[224,136,244,152],[306,0,444,152],[482,140,502,154],[536,0,616,128],[616,0,652,142],[444,200,468,214],[400,208,434,217],[478,210,518,219],[570,158,656,178],[14,190,70,216],[14,160,34,172],[744,0,760,270]],bench=[374,160],sea=[724,170])
if __name__=="__main__": cellar(); road(); hollow(); json.dump(OUT,open('art/rooms7.json','w'))
if __name__=="__main__": o=Image.new("RGB",(1080,810)); o.paste(Image.open('art/cellar7.png'),(0,0)); o.paste(Image.open('art/road7.png'),(0,270)); o.paste(Image.open('art/hollow7.png'),(0,540)); o.save('art/_rooms.png')
