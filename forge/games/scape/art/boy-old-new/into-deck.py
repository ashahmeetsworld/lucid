# Puts the winner (winner-15/17/20.png) into the project deck's pictures. Run once, on the pictures that still hold the teal boy.
import os
import numpy as np
from PIL import Image
D=os.path.dirname(os.path.abspath(__file__));I=D+'/../../../../decks/scape/img/'
W={a:Image.open(D+'/winner-%d.png'%a).convert('RGBA') for a in(15,17,20)}
teal=Image.open(D+'/../boy-looks-r11/teal-boy-15.png').convert('RGBA')
up=lambda i,k:i.resize((i.width*k,i.height*k),0)
for f in('corner-gold','corner-night'):                      # same spot, same light: 5 px a square, top left 415,241
    im=np.array(Image.open(I+f+'.png').convert('RGB'));X,Y,K=415,241,5
    t=np.array(teal);n=np.array(W[15]);assert t.shape==n.shape
    s=im[Y+2:Y+27*K:K,X+2:X+19*K:K].astype(float);m=t[...,3]>0
    fit=[np.polyfit(t[...,c][m].astype(float),s[...,c][m],1) for c in range(3)]
    print(f,[max(abs(np.polyval(fit[c],t[...,c][m].astype(float))-s[...,c][m])) for c in range(3)])
    for y in range(27):
        for x in range(19):
            b=(slice(Y+y*K,Y+y*K+K),slice(X+x*K,X+x*K+K))
            if n[y,x,3]:im[b]=[int(np.clip(round(np.polyval(fit[c],n[y,x,c])),0,255)) for c in range(3)]
            elif m[y,x]:                                      # ground the old jumper covered: carry the plank across
                g=x
                while g<19 and(m[y,g] or n[y,g,3]):g+=1
                im[b]=im[Y+y*K:Y+y*K+K,X+g*K:X+g*K+K]
    Image.fromarray(im).save(I+f+'.png')
c=Image.open(I+'crew-boy.png').convert('RGB');a=np.array(c).astype(int);bg=a[2,2]
ys,xs=np.where(abs(a-bg).sum(2)>40);print('crew',bg,xs.min(),xs.max(),ys.min(),ys.max(),[tuple(a[p]) for p in((2,2),(290,350),(150,10))])
K=(ys.max()+1-ys.min())//27;o=Image.new('RGBA',c.size,tuple(int(v) for v in bg));o.alpha_composite(up(W[15],K),(int(xs.min()),int(ys.min())));o.convert('RGB').save(I+'crew-boy.png')
for f,g in(('boy',15),('boy-15',15),('boy-17',17),('boy-20',20)):up(W[g],12).save(I+f+'.png')
