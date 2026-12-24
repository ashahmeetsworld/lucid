# loopfix.py dir N L : seamless loop. Rendered N+L frames; output o0000..o(N-1): first L frames cross-fade from the tail (N..N+L) into the head.
import sys
from PIL import Image
d,N,L=sys.argv[1],int(sys.argv[2]),int(sys.argv[3])
for i in range(N):
    a=Image.open(f'{d}/f{i:04d}.jpg')
    if i<L:
        b=Image.open(f'{d}/f{N+i:04d}.jpg');a=Image.blend(b,a,i/L)
    a.save(f'{d}/o{i:04d}.jpg',quality=92)
