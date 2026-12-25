import json,time,urllib.request,os,sys
ids='630594 440759 716932 382258 180091 367826 757120 382043 701452 852107'.split()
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
