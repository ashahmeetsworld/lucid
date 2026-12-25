set -e; O=/tmp/v61/out; mkdir -p $O
vid(){ # name dir first last contact
 n=$(($4-$3+1)); [ -f $O/$1.v.mp4 ] || ffmpeg -v error -y -framerate 60 -start_number $3 -i $2/f/%04d.jpg -frames:v $((n+60)) -vf "trim=end_frame=$n,tpad=stop_mode=clone:stop=60,eq=brightness='-0.35*clip((n-$n-6)/20,0,1)*clip(($n+60-n)/2,0,1)':eval=frame" -c:v libx264 -preset medium -crf 19 -g 30 -pix_fmt yuv420p $O/$1.v.mp4
 for k in raw glow;do ffmpeg -v error -y -stream_loop 2 -i $O/$1.v.mp4 -i /tmp/v61/hits/$1-$k.wav -map 0:v -map 1:a -c:v copy -c:a aac -b:a 256k -movflags +faststart -t $(python3 -c "print(3*($n+60)/60)") $O/$1-$k.mp4;done; }
vid light /tmp/v5/a 283 318; vid heavy /tmp/v5/a 308 362; vid finisher /tmp/v6/fin 80 168
[ -f $O/fight.v.mp4 ] || ffmpeg -v error -y -i /tmp/v5/out/silent105.mp4 -c:v libx264 -preset medium -crf 20 -g 30 -pix_fmt yuv420p $O/fight.v.mp4
for k in raw glow;do ffmpeg -v error -y -i $O/fight.v.mp4 -i /tmp/v61/fight-$k.wav -map 0:v -map 1:a -c:v copy -c:a aac -b:a 256k -t 10.5 -movflags +faststart $O/fight-$k.mp4;done
for f in $O/*-raw.mp4 $O/*-glow.mp4;do echo $(basename $f) $(stat -c %s $f) $(ffprobe -v error -show_entries stream=nb_frames,start_time,duration -of csv=p=0 $f|tr '\n' ' ');done
