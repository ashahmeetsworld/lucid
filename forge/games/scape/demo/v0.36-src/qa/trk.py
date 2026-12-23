# trk.py "status|text" ... : set R1's steps in the shared tracker.json (re-read fresh each time), then render
import json,sys,subprocess,datetime,zoneinfo
P='/mnt/project-files/scape/build/tracker.json'; d=json.load(open(P))
t=datetime.datetime.now(zoneinfo.ZoneInfo('Australia/Melbourne')); d['updated']=t.strftime('%-d %b %-I:%M')+t.strftime('%p').lower()+' Melbourne time'
if d['now'].startswith('R1'): d['now_steps']=[a.split('|',1) for a in sys.argv[1:]]
json.dump(d,open(P,'w'),indent=1,ensure_ascii=False); subprocess.run(['python3','/mnt/project-files/scape/build/tracker.py'],check=True); print(d['updated'],d['now'])
