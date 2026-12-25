# Three candidates for the open Twister spot, on the house rig (v1.0). Orange is the one free neon in the set.
from var24 import *
import sys
O='#ff7a2a'; O2='#ffe0c0'
def slit(x,y,h,bow=2):
    """a tear in the air: white-hot core, orange lips"""
    out=[]
    for i in range(-h,h+1):
        w=max(0,round(bow*(1-(i/h)**2)))
        for dx in range(-w-1,w+2): out.append(((x+dx,y+i),O if abs(dx)>w else ('#ffffff' if abs(dx)<=w-1 else '#ffc890')))
    return out
TEAR=dict(W=100,H=74,J=dict(head=(38,9),neck=(37,16),chest=(36,23),pelvis=(34,38),sh_f=(40,20),el_f=(48,25),wr_f=(56,23),sh_b=(33,20),el_b=(28,29),wr_b=(31,37),
    hip_f=(36,39),kn_f=(44,51),an_f=(43,68),toe_f=(49,71),hip_b=(32,39),kn_b=(27,53),an_b=(20,68),toe_b=(26,71)),
    Wd=dict(up=4,fore=3.6,fist=2.4,thigh=5.6,shin=4.2,foot=3,sw=11,ww=6.5,neck=3,hrx=4.4,hry=5.6,chest=1.5))
def tear(open_=True):
    S=TEAR;J=S['J'];B=body(J,S['Wd']);h,n,pl=J['head'],J['neck'],J['pelvis']
    B['torso']=('coat',torso(n,pl,12,7,2));mats_arms(B,'coat','coat_b')
    for k in('fthigh','fshin','bthigh','bshin','hips'):B[k]=('slk',B[k][1])
    if open_:B['ffist']=None
    eb={'bup':[('tailB','coat',rel(pl,[(-6,-14),(4,-10),(2,8),(-3,24),(-6,20),(-10,31),(-13,24),(-19,30),(-16,14)]))],
        'fthigh':[('flapF','coat',rel(pl,[(0,-3),(6,-3),(9,10),(10,22),(6,27),(3,12)]))]}
    ea={'head':[('hairT','hair',rel(h,[(-5,2),(-6,-3),(-4,-7),(1,-9),(7,-8),(3,-6),(5,-4),(0,-4),(-3,-1)])),('hairL','hair',rel(h,[(-5,0),(-9,3),(-10,9),(-7,7),(-4,4)]))],
        'torso':[('lapA','lap',rel(n,[(-6,2),(-8,-6),(-4,-4),(-1,2),(4,1),(5,6),(1,12),(-1,6)]))],
        # the fist arrives somewhere else, through the second tear
        'END':[] if not open_ else [('far1','coat',limb((82,28),(89,28),4.4,4,0)),('farfist','glove',ell((92,28),3.2,3,10))]}
    m=M(coat=('#0a0908','#15120f','#2a231c'),coat_b=('#060504','#0b0908','#15120f'),slk=('#07070a','#0e0e12','#1a1a20'),lap=('#1a0e06','#33200e','#5a3a18'),hair=('#0c0a0a','#181414','#2e2624'))
    px=(slit(58,23,9)+slit(81,28,9) if open_ else [])+[(p,O) for p in rel(h,[(2,-4),(2,-3),(3,-2),(2,-1),(3,0),(3,1),(2,2),(2,3)])]+[(rel(h,[(4,-1)])[0],'#ffffff')]
    return C(S,assemble(B,eb,ea),m,O,O2,px,'TEAR','','','')
MAG=dict(W=92,H=74,J=dict(head=(46,19),neck=(45,26),chest=(44,32),pelvis=(42,45),sh_f=(50,30),el_f=(58,36),wr_f=(66,30),sh_b=(39,30),el_b=(31,37),wr_b=(24,32),
    hip_f=(45,46),kn_f=(55,54),an_f=(56,68),toe_f=(62,71),hip_b=(40,46),kn_b=(31,55),an_b=(29,68),toe_b=(35,71)),
    Wd=dict(up=5.5,fore=5.5,fist=3.6,thigh=8,shin=6,foot=3.6,sw=14,ww=9,neck=4,hrx=4.7,hry=5.5,chest=2.2))
def mag():
    S=MAG;J=S['J'];B=body(J,S['Wd']);h,n,pl,wf,wb=J['head'],J['neck'],J['pelvis'],J['wr_f'],J['wr_b']
    B['torso']=('vest',torso(n,pl,15,9,3));mats_arms(B,'skin','skin_b')
    for k in('fthigh','fshin','bthigh','bshin','hips'):B[k]=('trou',B[k][1])
    for k in('bfoot','ffoot'):B[k]=('boot',foot(J['an_'+k[0]],J['toe_'+k[0]],5,3))
    B['ffore']=('coil',limb(J['el_f'],wf,7.5,8.5,0));B['bfore']=('coil',limb(J['el_b'],wb,7,8,0))
    B['ffist']=('iron',ell(wf,4.2,4,10));B['bfist']=('iron',ell(wb,4,3.8,10))
    # a horseshoe yoke that rises over both shoulders and frames the head
    c=(45,17)
    U=[(c[0]-10,c[1]+16),(c[0]-17,c[1]+10),(c[0]-19,c[1]),(c[0]-17,c[1]-14),(c[0]-10,c[1]-14),(c[0]-11,c[1]),(c[0]-9,c[1]+6),(c[0]-2,c[1]+10),(c[0]+4,c[1]+10),(c[0]+11,c[1]+6),(c[0]+13,c[1]),(c[0]+12,c[1]-14),(c[0]+19,c[1]-14),(c[0]+21,c[1]),(c[0]+19,c[1]+10),(c[0]+10,c[1]+16)]
    eb={'bup':[('yoke','iron',U)]}
    ea={'head':[('bun','hair',rel(h,[(-5,1),(-6,-3),(-4,-6),(-6,-10),(-2,-8),(0,-12),(2,-8),(5,-10),(4,-6),(5,-3),(1,-4),(-2,-2)])),('gog','lens',rel(h,[(0,-3),(6,-3),(6,0),(0,0)]))],
        'hips':[('apron','lea',rel(pl,[(-3,-3),(7,-3),(10,8),(8,14),(1,14),(-1,5)]))]}
    m=M(vest=('#0b0a0c','#161418','#28242a'),trou=('#08080c','#101016','#1e1e28'),iron=('#14161e','#2c303e','#5a6078'),coil=('#1c0e06','#4a2410','#8a4a20'),lea=('#120a06','#23150c','#3c2616'),lens=('#5a2408','#d0641a','#ffd0a0'),hair=('#0c0a0a','#1a1414','#322824'),skin=('#0e0a0d','#1c1418','#34262c'),skin_b=('#070507','#0d090c','#181014'))
    px=[]
    for x in range(26,36): px+=[((x,3),'#ffffff' if x%2 else '#ffd0a0'),((x,4),O)]          # hot pole
    for x in range(57,65): px+=[((x,3),'#d8f0ff' if x%2 else '#9fd4ff'),((x,4),'#6fb8ff')]   # cold pole
    for i in range(3): px+=[((59+i*2+1,33-i+dy),O) for dy in(-2,-1,0,1)]
    for(x,y)in((72,14),(77,22),(74,38),(82,31),(14,20),(9,30),(16,43)): px+=[((x,y),'#8a90a8'),((x+1,y),'#c8cede'),((x,y+1),'#3a3e50'),((x+1,y+1),O)]
    return C(S,assemble(B,eb,ea),m,O,O2,px,'MAGNET','','','')
RIC=dict(W=76,H=58,J=dict(head=(45,17),neck=(41,22),chest=(36,25),pelvis=(25,32),sh_f=(41,26),el_f=(48,34),wr_f=(53,43),sh_b=(35,23),el_b=(28,16),wr_b=(20,12),
    hip_f=(27,34),kn_f=(41,36),an_f=(36,50),toe_f=(43,54),hip_b=(24,34),kn_b=(25,45),an_b=(12,49),toe_b=(16,54)),
    Wd=dict(up=5.5,fore=4.2,fist=3.2,thigh=7.5,shin=5,foot=3.6,sw=14,ww=10,neck=4,hrx=5.4,hry=5.8,chest=2.5))
def ric():
    S=RIC;J=S['J'];B=body(J,S['Wd']);h,n,pl,wf,wb=J['head'],J['neck'],J['pelvis'],J['wr_f'],J['wr_b']
    B['torso']=('puff',torso(n,pl,17,13,3.5));mats_arms(B,'puff','puff_b')
    for k in('fthigh','bthigh','hips'):B[k]=('trou',B[k][1])
    for k in('fshin','bshin'):B[k]=('wrap',B[k][1])
    B['ffist']=('wrap',ell(wf,3.8,3.4,10));B['bfist']=('wrap',ell(wb,3.8,3.4,10))
    eb={'bup':[('scarf','scf',rel(n,[(-3,0),(-12,-5),(-22,-4),(-32,-9),(-36,-5),(-26,1),(-16,2),(-5,4)]))]}
    ea={'head':[('helm','puff',rel(h,[(-6,4),(-7,-2),(-4,-7),(1,-8),(6,-5),(6,-3),(0,-3),(-1,3),(-3,6)])),('gogR','lens',ell(rel(h,[(4,-1)])[0],2.8,2.8,12)),('scarfN','scf',rel(n,[(-4,-2),(5,0),(8,3),(3,5),(-4,3)]))],
        'torso':[('rib1','puff_b',rel(J['chest'],[(-3,-6),(-1,-7),(3,6),(1,7)])),('rib2','puff_b',rel(J['chest'],[(-9,-3),(-7,-4),(-3,8),(-5,9)]))]}
    m=M(puff=('#0c0a0a','#191514','#302824'),puff_b=('#070606','#0d0b0b','#191514'),trou=('#08080c','#101016','#1e1e28'),wrap=('#2a231c','#4e4234','#8a7a62'),scf=('#4a1a06','#a8400e','#ff7a2a'),lens=('#5a2408','#ff9a4a','#fff0dc'))
    px=[(rel(h,[(4,-2)])[0],'#ffffff'),(rel(h,[(5,-2)])[0],'#ffffff')]
    px+=crack(wf,[(1,3),(3,1)],O)
    return C(S,assemble(B,eb,ea),m,O,O2,px,'RICOCHET','','','')
if __name__=='__main__':
    from PIL import Image
    ims=[paint21(f()) for f in(tear,mag,ric)]
    paint21(tear(False)).save('/tmp/w/tear0.png')
    for im,nm in zip(ims,('tear','mag','ric')): im.save('/tmp/w/%s.png'%nm)
    ref=[Image.open('/home/user/lucid/forge/games/fatal-frenzy/art/nine-v2.0/native/n9_%s_native.png'%k) for k in('Hexer','Echo')]
    al=ims+ref;K=5;s=Image.new('RGBA',(sum(i.width for i in al)*K+60,400),(30,36,74,255));x=10
    for i in al: u=i.resize((i.width*K,i.height*K),0);s.alpha_composite(u,(x,390-u.height));x+=u.width+10
    s.save('/tmp/w/new3.png')
