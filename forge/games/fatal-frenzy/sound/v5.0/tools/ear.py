import sys,os,csv,json,subprocess,numpy as np
E=os.path.expanduser('~/ear');sys.path.insert(0,E);import params as yp,yamnet as ym
M=ym.yamnet_frames_model(yp.Params());M.load_weights(E+'/yamnet.h5');C=[r["display_name"] for r in csv.DictReader(open(E+'/yamnet_class_map.csv'))]
x=np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i',sys.argv[1],'-vn','-ac','1','-ar','16000','-f','f32le','-'],capture_output=True).stdout,'f4')
for f,w in json.load(open('/tmp/v5/marks.json'))['marks']:
  if w=='step':continue
  a=max(0,int((f/60-.1)*16000));s=np.zeros(15600,'f4');y=x[a:a+5600];s[:len(y)]=y/np.abs(y).max()*.7
  p=np.array(M(s)[0]).mean(0);o=p.argsort()[::-1][:5];print(f,w,[f'{C[i][:16]} {p[i]:.2f}' for i in o])
