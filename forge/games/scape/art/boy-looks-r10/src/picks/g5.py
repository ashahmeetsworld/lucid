import sys,os;sys.path[:0]=['/tmp/pb'];os.chdir('/tmp/pb')
from rend import *
for no in five:image(walk(no,H[NOW[no]][1],0,0),44,44,20,40).save('/tmp/picks/n/five%s.png'%no)
