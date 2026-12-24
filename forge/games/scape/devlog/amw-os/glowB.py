import sys,subprocess
exec(open(sys.argv[1]+'/mapB.py').read())
for f in sys.argv[2:]:
  h=open(f).read()
  for k,v in M.items(): h=h.replace(k,v)
  open(f,'w').write(h)
