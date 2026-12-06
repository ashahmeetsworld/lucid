# cover.py <slide> : first frame = the finished hook card (hold .6s, .3s crossfade into the sequence), re-encode out/<slide>.mp4
import sys,os,glob,shutil,subprocess
from PIL import Image
k=sys.argv[1];d=f'fr/{k}';o=f'fr/{k}_cv';shutil.rmtree(o,ignore_errors=True);os.makedirs(o)
fs=sorted(glob.glob(f'{d}/f*.jpg'));last=Image.open(sys.argv[2]).convert('RGB').resize(Image.open(fs[-1]).size);first=Image.open(fs[0]);n=0
def put(im):
    global n; im.save(f'{o}/c{n:04d}.jpg',quality=92); n+=1
for i in range(18): put(last)
for i in range(1,10): put(Image.blend(last,first,i/10))
for f in fs: shutil.copy(f,f'{o}/c{n:04d}.jpg'); n+=1
subprocess.run(f'ffmpeg -y -loglevel error -framerate 30 -i {o}/c%04d.jpg -c:v libx264 -pix_fmt yuv420p -crf 18 -preset slow -movflags +faststart out/{k}.mp4',shell=True,check=True)
print(k,n)
