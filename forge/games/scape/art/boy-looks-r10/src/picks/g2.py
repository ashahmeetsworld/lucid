import sys,os;sys.path[:0]=['/tmp/boy/r5','/tmp/boy/r3','/tmp/boy'];os.chdir('/tmp/boy')
import g5
K={o['n']:o['fn'] for o in g5.K}
for n,a in(('4',10),('4',15),('7',10),('8',10)):K[n](a).img().save('/tmp/picks/n/r5_%s_%d.png'%(n,a))
