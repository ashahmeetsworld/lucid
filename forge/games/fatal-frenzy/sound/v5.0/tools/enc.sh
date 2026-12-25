set -e
cd /tmp/v5/out
[ -f silent105.mp4 ] || ffmpeg -v error -y -framerate 60 -i /tmp/v5/a/f/%04d.jpg -vf "trim=end_frame=604,tpad=stop_mode=clone:stop=26,fade=t=out:s=606:n=22" -frames:v 630 -c:v libx264 -preset medium -crf 16 -pix_fmt yuv420p -movflags +faststart silent105.mp4
ffmpeg -v error -y -i silent105.mp4 -i /tmp/v5/mix.wav -map 0:v -map 1:a -c:v copy -c:a aac -b:a 256k -t 10.5 -movflags +faststart sound105.mp4
