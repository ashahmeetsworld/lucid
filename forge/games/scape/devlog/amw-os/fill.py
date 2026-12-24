import sys
def sub(p,pairs):
  s=open(p).read()
  for a,b in pairs:
    assert s.count(a)>=1,(p,a); s=s.replace(a,b)
  open(p,'w').write(s)
sub('dl1.0/source/gen_c1.py',[
 ("win(290,412,still(f'h4c{i}.png')","win(290,700,still(f'h4c{i}.png')"),
 ("left:80px;top:500px;display:flex;gap:25px\">{g}","left:80px;top:400px;display:flex;gap:25px\">{g}"),
 ("win(920,310,clip('s_dry'","win(920,370,clip('s_dry'"),("win(920,310,clip('s_green'","win(920,370,clip('s_green'"),
 ("left:80px;top:360px;height:460px","left:80px;top:440px;height:460px"),("left:130px;top:350px;right:80px","left:130px;top:430px;right:80px"),
])
sub('dl2.0/source/gen_d2.py',[
 ("top:620px;display:flex;gap:25px\">'+''.join(win(290,412,","top:400px;display:flex;gap:25px\">'+''.join(win(290,700,"),
 ("left:80px;top:360px;height:460px","left:80px;top:400px;height:520px"),("left:130px;top:350px;right:80px","left:130px;top:390px;right:80px"),
])
