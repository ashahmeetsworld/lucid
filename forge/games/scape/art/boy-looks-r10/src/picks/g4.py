import sys,os;sys.path[:0]=['/tmp/boy/r7','/tmp/boy','/tmp/boy/r5','/tmp/boy/r4'];os.chdir('/tmp/boy')
import coat
coat.draw(15,'front',('mint','blue','cream')).img().save('/tmp/picks/n/plum15.png')
coat.draw(15,'front',('madder','indigo','saffron')).img().save('/tmp/picks/n/rust15.png')
import g4
g4.mk({'a20':dict(pants='blue',shoe='brick',lb=0,bare=0,face='grin',ex=('flat',0,0),hair=[(0,-10,12.4,9.2,1,9,1.3)],q=(6,5,4))})(20,'front').img().save('/tmp/picks/n/mint20.png')
