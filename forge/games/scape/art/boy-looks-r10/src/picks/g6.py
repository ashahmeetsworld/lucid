import sys,os;sys.path[:0]=['/tmp/og'];os.chdir('/tmp/og')
from og4 import two
for a in(10,15,20):two(a,'front').img().save('/tmp/picks/n/og%d.png'%a)
