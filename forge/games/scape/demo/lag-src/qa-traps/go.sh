cd /tmp/k; setsid nohup node drv.js /tmp/k/full.html $1 </dev/null >drv$1.txt 2>&1 & 
for i in $(seq 40); do sleep 1; curl -s -m 1500 --retry 0 --data-binary @/tmp/k/$2 http://127.0.0.1:$1/ > /tmp/k/r$1 && break; done
