# frame, recording, take, level. G = Grappler 0, B = Bouncer 1
WET=.48;BED=-58;TARGET=-19
G,B=0,1
def swing(fr,who,big=1,k=0,db=-15):
  "air moves, loudest about 2 frames before contact"
  p=panof(fr,who)
  if big>=2:M(fr-3,'794818',7 if k%2 else 4,db,p,whoosh=True,lp=9000,rate=1.0-.06*(k%3))
  else:M(fr-2,['719636','719637'][k%2],0,db-(big<1)*2,p,whoosh=True,lp=8000,rate=(.72 if big else .9)+.06*(k%3))
def coat(fr,who,k=0,db=-20):
  M(fr,'702904',[2,6,8,1,3][k%5],db,panof(fr,who),lp=9000,hp=150,rate=.92 if who==G else 1.06,mx=260)
def step(fr,who,k,db=-19):
  if who==G:M(fr,'405112',[0,1,5,6,7][k%5],db,panof(fr,who),lp=4200,rate=.86,send=-7)
  else:M(fr,'679412',[2,4,6,8,10][k%5],db-3,panof(fr,who),lp=5000,rate=1.08,send=-7)
def slide(fr,who,ms,db=-25):M(fr,'149302',0,db,panof(fr,who),whoosh=True,hp=120,lp=3800,mx=ms)
def light(fr,who,k):
  "a quick fist on a coat: skin on top, a small body under it"
  p=panof(fr,who);contact(fr,'light hit');k%=6
  i,t=[('545179',0),('545179',2),('766864',1),('545179',1),('545179',2),('766864',1)][k]
  H(fr,i,t,-9,p,hp=70,lp=7000,rate=[1.05,1.,1.15,.95,1.,.92][k])
  i,t=[('473805',3),('432278',0),('383882',2),('473805',1),('432278',1),('383882',2)][k]
  H(fr,i,t,-13,p,mx=150,hp=200,lp=6500,rate=[.85,.9,1.05,.8,.85,.92][k],tail=40)
  duck.append((fr,4,50))
def medium(fr,who,k):
  p=panof(fr,who);contact(fr,'solid hit');k%=3
  H(fr,'545179',2,-6,p,lp=6000,rate=[.95,.88,1.][k])
  H(fr,'560327',0,-7,p,hp=60,lp=7000,rate=[.9,.96,.86][k])
  H(fr,'540077',0,-8,p,hp=60,lp=8000,rate=[1.,.92,1.08][k])
  i,t=[('383882',2),('432278',1),('383882',2)][k]
  H(fr,i,t,-10,p,mx=150,hp=180,lp=6500,rate=[.8,.85,.78][k],tail=40)
  duck.append((fr,6,90))
def heavy(fr,who,k,crunch=-17,weight=-9):
  p=panof(fr,who);contact(fr,'heavy hit');k%=3
  H(fr,'144015',0,-3,p,late=1,pre=6,lp=7000,rate=[.88,.82,.94][k],tail=140,send=-6)
  H(fr,'545179',2,-4,p,lp=5000,rate=[.8,.76,.84][k],tail=140,send=-6)
  H(fr,'540077',0,-6,p,hp=60,lp=8000,rate=[.86,.78,.82][k],send=-6)
  i,t=[('383882',2),('432278',1),('383882',2)][k]
  H(fr,i,t,-7,p,mx=180,hp=150,lp=6500,rate=[.78,.7,.72][k],tail=50,send=-6)
  H(fr,'524956',0,weight,p*.4,lp=1500,rate=[1.,.9,.95][k],tail=160)
  if crunch:H(fr,'488659',0,crunch,p,hp=200,lp=5000,rate=.8,dly=14)
  duck.append((fr,9,160))
def floor(fr,who,k,db=-4):
  "a body arrives on the boards"
  p=panof(fr,who);contact(fr,'body lands')
  H(fr,'235702',[0,8,2,0][k%4],db,p,lp=5500,hp=90,rate=[.9,.94,.9,.82][k%4],send=-9)
  H(fr,'862811',4,db-6,p*.5,lp=900,rate=[.95,1.,.9,1.05][k%4],send=-9)
  H(fr,'675927',2,db-6,p,lp=3000,rate=[1.,.93,1.06,.97][k%4],send=-6)
  M(fr+4,'702904',[2,8,6][k%3],db-14,p,lp=4500,mx=200)
def grab(fr,who,k,up=0):
  p=panof(fr,who)
  H(fr,'846612',[7,8,4][k%3],-10+up,p,lp=9000,rate=.95);H(fr,'734550',[0,2,4][k%3],-11+up,p,lp=4500)
def boards(fr,p,db=-1):
  "the whole stage takes the blow"
  H(fr,'675969',[1,3,5][0],db,p,lp=2600,rate=.8,tail=250,send=-4,pre=3,late=1,dly=2)
  H(fr,'529396',1,db-5,0,lp=900,rate=.8,tail=200,send=-8)

swing(14,B,1,0);medium(14,G,0);coat(18,G,0);coat(6,B,1,-24);floor(32,G,3,-11);slide(37,G,220);coat(45,G,3,-23)
swing(77,B,1,1,-12);coat(70,G,4,-21);coat(80,B,2,-23)
M(95,'391448',4,-15,panof(95,G),whoosh=True,lp=4500);step(95,G,1,-15);step(105,G,2,-17)
swing(129,G,2,0,-14);coat(118,G,1,-20);heavy(129,B,0,crunch=-21);boards(129,panof(129,B),-8);coat(138,B,2,-19);floor(158,B,0,-3)
swing(174,B,1,2);medium(174,G,1);coat(183,G,1);floor(192,G,1,-9);slide(196,G,260)
swing(198,B,0,1,-13);coat(196,B,3,-23)
coat(215,G,4,-20);grab(218,B,0,-6);medium(223,B,2);swing(231,G,2,1,-17);coat(232,B,0,-18)
# magnet: air drawn in, then the catch
M(242,'260555',0,-12,panof(242,G)*.5,whoosh=True,hp=60,lp=1800,send=-6);M(241,'391448',2,-17,0,whoosh=True,lp=3500,rate=.8)
grab(243,B,1);contact(243,'magnet catch');floor(247,B,2,-9);slide(250,B,240,-22)
swing(262,G,0,0);light(262,B,0);coat(264,B,1,-24);swing(275,G,0,1);light(275,B,1);step(295,G,3,-15);swing(301,G,1,0);light(301,B,2);H(301,'545179',2,-7,panof(301,B),lp=4000,rate=.9);coat(304,B,4,-21)
H(323,'545179',2,-2,panof(323,B),lp=5000,rate=.75,tail=160);coat(312,G,2,-17);step(314,G,6,-14);swing(323,G,2,3,-10);heavy(323,B,1,crunch=-14,weight=-3);H(323,'540077',0,-10,panof(323,B),lp=4200,rate=.8);coat(333,B,0,-17);floor(346,B,1,-3)
swing(369,B,0,2,-16);coat(367,B,1,-23);swing(379,B,0,3,-16);swing(388,B,0,0,-16);coat(386,G,3,-21)
coat(401,G,1,-18);step(402,G,0,-14);step(407,G,1,-13);swing(412,G,2,1,-15);heavy(412,B,2,crunch=-19);H(412,'483943',1,-14,panof(412,B),lp=4000,rate=.9);coat(422,B,2,-18);floor(434,B,2,-5)
coat(434,G,2,-18);M(443,'391448',4,-19,panof(443,B),whoosh=True,lp=4500,rate=1.1);swing(447,G,2,2,-12);heavy(447,B,0,crunch=None,weight=-2);boards(447,0,-5);coat(455,B,0,-19);floor(466,B,3,-5)
for i,f in enumerate((476,487,500)):swing(f,B,0,i);light(f,G,3+i)
H(500,'545179',2,-6,panof(500,G),lp=4500,rate=.95);coat(506,G,0,-19);slide(516,G,280);step(513,G,5,-12)
swing(547,B,1,1,-13);coat(536,B,3,-23);coat(549,B,2,-23)
coat(555,G,4,-19);grab(556,B,2,-5);swing(562,G,2,0,-14);heavy(562,B,1,crunch=-20);coat(572,B,2,-17);floor(585,B,0,-2);boards(585,panof(585,B),-12)
# feet: a step each time the run cycle plants, read from the game's own log
for w in(0,1):
  n=0
  for f in range(1,600):
    a,b=LOG[f-1],LOG[f];q=b['F'][w]
    if q['st']=='idle' and q['g'] and abs(q['vx'])>1.2 and not q['bl'] and (b['tick']>>3)&1 and not (a['tick']>>3)&1:
      step(f,w,n,-17);n+=1;marks.append((f,'step'))

for f,w,k,d in((129,G,0,-19),(174,B,1,-25),(231,G,0,-18),(323,G,0,-17),(412,G,0,-19),(447,G,0,-18),(562,G,0,-18),(77,B,1,-24),(198,B,7,-26),(547,B,8,-24)):
  M(f-3,'349863',k,d,panof(f,w),whoosh=True,hp=150,lp=5500)

# the Grappler's own feet under his charge and his lunge
step(212,G,3,-16);step(219,G,5,-17);step(421,G,2,-15);step(427,G,4,-15);slide(424,G,300,-24)
