import json,time,urllib.request,os,sys
ids='854190 504626 505967 183453 453168 348248 846044 607909 884068 403521 466095 466094 452109 109359 183450 613591 785057 521956 520912 483315 677716 179341 437566 645349 757120 319222 626405 847272 406343 150452 150457 149765 35792 616335 260554 386385 392883 862077 574751 719637 524956 734550 473805 384424 685654 134025'.split()
P='lic.json';D=json.load(open(P)) if os.path.exists(P) else {}
for rnd in range(8):
  todo=[i for i in ids if i not in D]
  if not todo:break
  for i in todo:
    time.sleep(2+rnd*6)
    try:
      import subprocess
      t=subprocess.run(['curl','-sL','--max-time','40','-w','\n@@%{url_effective} %{http_code}',f'https://freesound.org/s/{i}/'],capture_output=True,text=True).stdout;u=t.rsplit('@@',1)[1]
      if u.endswith('200'):D[i]=[u.split()[0],'CC0' if 'publicdomain/zero' in t and 'licenses/by' not in t else 'NOT CC0'];json.dump(D,open(P,'w'),indent=0)
    except Exception as e:pass
print('done',len(D),[i for i in ids if i not in D])
