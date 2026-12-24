import re,json,subprocess,urllib.parse,html,sys
qs=['analog synth stab','juno chord stab','lofi synth stab','house chord stab','deep house stab','warm pad hit','808 sub','sub kick','deep kick','reverb kick','reverse pad','ambient swell','synth swell','tape synth','detuned synth','dreamy pad','sub bass hit','filtered chord','pad riser','shimmer swell','reverse reverb','synth pluck reverb','minor chord stab','warm synth hit','analog sub drop']
out={};
for q in qs:
  for page in (1,2):
    u='https://freesound.org/search/?q='+urllib.parse.quote(q)+'&f=license%3A%22Creative+Commons+0%22&s=Rating+highest+first&page='+str(page)
    h=subprocess.run(['curl','-s','--max-time','30',u],capture_output=True,text=True).stdout
    for m in re.finditer(r'data-mp3="([^"]+)"[^>]*?data-title="([^"]*)"',h):
      mp3=m.group(1).replace('-lq.mp3','-hq.mp3')
      if mp3 not in out: out[mp3]={'q':q,'title':html.unescape(m.group(2)),'mp3':mp3}
    # also catch other attribute orders
    for m in re.finditer(r'data-mp3="([^"]+)"',h):
      mp3=m.group(1).replace('-lq.mp3','-hq.mp3')
      if mp3 not in out: out[mp3]={'q':q,'title':'','mp3':mp3}
json.dump(list(out.values()),open('/home/user/fs/cands2.json','w'),indent=0);print(len(out))
