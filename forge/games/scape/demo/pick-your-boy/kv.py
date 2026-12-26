from fight import *
for d in (1,6,7,0):print(d,[ (MM['meta'][d][f]) for f in (2,3,4)],[PM['meta'][d][f][0] for f in range(6)],[MM['meta'][d][f][0] for f in(0,1,5)])
k=7;B=Image.new('RGBA',(9*40*k//1,3*42*k),(110,130,110,255))
for r,d in enumerate((1,6,7)):
    for i,f in enumerate((2,3,4)):
        c=Image.open('img/heroMoves-day.png').crop((f*40,d*40,f*40+40,d*40+40)).resize((40*k,40*k),0);B.alpha_composite(c,(i*40*k,r*42*k))
        for q,no in enumerate((3,5)):
            c=image(fight(no,H[1][1],'m',f,d)[0],*CW['m']).crop((2,0,42,42)).resize((40*k,42*k),0);B.alpha_composite(c,((3+q*3+i)*40*k,r*42*k))
B.save('g5.png')
