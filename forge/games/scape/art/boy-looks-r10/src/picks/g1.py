import sys,os;sys.path[:0]=['/tmp/boy'];os.chdir('/tmp/boy')
import looks
for a in(10,15,20):looks.B(a,'front').img().save('/tmp/picks/n/hair%d.png'%a)
no=lambda *a,**k:None
looks.basket=looks.pin=looks.roll=looks.straps=looks.back=no
for a in(10,15,20):looks.Cc(a,'front').img().save('/tmp/picks/n/pack%d.png'%a)
