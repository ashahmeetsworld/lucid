A=$1; shift
P='const X=[-620,-210,250,560];S.F.forEach((f,i)=>{if(!f.out&&!f.respawn&&S.tick>0){f.x=X[i];f.vx*=.2}});cam.x=0;cam.y=-190;cam.w=2000'
node shoot.js $A ${O:-/tmp/s} "w1::420::::$P" "w2::560::S.tw&&(S.tw.fl[1].c=60,S.tw.fl[2].c=70,S.tw.fl[0].c=100,S.tw.fl[0].st=1,S.tw.fl[0].t=250)::$P" "w3::760::S.tw&&(S.tw.fl[0].st=1,S.tw.fl[0].t=80);::cam.x=0;cam.y=-150;cam.w=1900" "$@"
