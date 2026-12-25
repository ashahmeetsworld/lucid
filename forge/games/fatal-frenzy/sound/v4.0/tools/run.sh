cd ~/snd; V=${@:-$(python3 -c "print(*[f+k for f in 'rush grap ass anch boun ward hex echo'.split() for k in 'ABC'])")}
echo $V | xargs -n 3 -P 4 python3 voices.py 2>&1 | grep -E "FAIL|Error"
ls out/*.wav | split -n r/4 - /tmp/g_; for x in a b c d; do python3 gate.py g$x.json $(cat /tmp/g_a$x) >/dev/null 2>&1 & done; wait
