import sys; sys.path.insert(0,'/tmp/snd'); exec(open('/tmp/snd/amb3.py').read().split('R={}')[0])
import json
def walk(takes,name,shape,gap=.5,target=-30):
    T=np.zeros((int(5*SR),2)); t=.2; k=0
    while t<4.5:
        s=shape(takes[k%len(takes)]); place(T,s,t,g=.8+.2*rng.random(),pan=.04*(1 if k%2 else -1)); t+=gap+rng.uniform(-.03,.03); k+=1
    return save(norm_pk(T,target),name)
def take(key): return [ld(f'FEETHmn_Shoe{key}Walk_OS_0{i}.ogg',True) for i in range(1,6)]
def tr(y,ms): return fade(y[:int(ms/1000*SR)],.002,min(.06,ms/3000))
out={}
# grass: a light brush, not a stomp: drop the heel thump, keep the first 170 ms of swish, dark top
out['grass']=walk(take('Grass'),'steps-grass-v0.3',lambda y:lp(hp(tr(y,170),350),5000),target=-31)
# dirt: soft earth, not gravel: snow walk takes (soft packed crunch), very dark and short
out['dirt']=walk(take('Snow'),'steps-dirt-v0.3',lambda y:lp(hp(tr(y,160),120),2400),target=-31)
# stone: a light, clean tap: concrete take, body removed, very short, a little hard room
def stone(y):
    y=hp(tr(y,90),700); y=lp(y,7000); a,_=room_ir(sec=.35,predelay=.004,damp=5000,seed=9); return y+fftconvolve(y,a)[:len(y)]*.25
out['stone']=walk(take('Concrete'),'steps-stone-v0.3',stone,target=-31)
# wood: hollow and round: wood take with low body lifted, a little boxy room
def wood(y):
    y=tr(y,200); y=shelf_low(hp(y,80),260,5); y=lp(y,3500); a,_=room_ir(sec=.5,predelay=.006,damp=1800,seed=4); return y+fftconvolve(y,a)[:len(y)]*.35
out['wood']=walk(take('Wood'),'steps-wood-v0.3',wood,target=-31)
print(json.dumps(out))
