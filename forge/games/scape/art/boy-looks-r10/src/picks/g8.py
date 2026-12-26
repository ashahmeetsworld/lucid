import sys,os;sys.path[:0]=['/tmp/boy/r3','/tmp/boy'];os.chdir('/tmp/boy')
import b3
L=[x for x in vars(b3).values() if isinstance(x,(list,tuple)) and x and isinstance(x[0],dict)];o=L[0][0];print({k:(v if isinstance(v,str) else '') for k,v in o.items()})
f=o.get('fn') or b3.look(o)
for a in(10,15,20):f(a,'front').img().save('/tmp/picks/n/cocoa%d.png'%a)
