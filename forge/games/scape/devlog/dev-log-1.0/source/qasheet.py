# A·M·W-style motion QA sheet: 16 frames labelled by second + loop seam check (last vs first frame), per slide.
import sys,os,json,glob
from PIL import Image,ImageDraw,ImageChops,ImageStat
out=sys.argv[1];pages=sys.argv[2:];os.makedirs(out,exist_ok=True);rep={}
for k in pages:
    fs=sorted(glob.glob(f'fr/{k}/o*.jpg')) or sorted(glob.glob(f'fr/{k}/f*.jpg'))
    n=len(fs);W,H=270,338;sh=Image.new('RGB',(8*W,2*H+40),'black');d=ImageDraw.Draw(sh)
    for i in range(16):
        f=min(n-1,round(i*(n-1)/15));im=Image.open(fs[f]).resize((W,H));sh.paste(im,((i%8)*W,(i//8)*(H+20)+20))
        d.text(((i%8)*W+6,(i//8)*(H+20)+4),f'{f/30:.1f}s',fill='white')
    sh.save(f'{out}/{k}-sheet.jpg',quality=85)
    a,b=Image.open(fs[0]).convert('L'),Image.open(fs[-1]).convert('L')
    rep[k]={'frames':n,'sec':round(n/30,2),'loop_seam_diff':round(ImageStat.Stat(ImageChops.difference(a,b)).mean[0],2)}
json.dump(rep,open(f'{out}/report.json','w'),indent=1);print(json.dumps(rep))
