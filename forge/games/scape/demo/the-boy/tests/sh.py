import sys,glob
from PIL import Image
pat,out,cols,sc=sys.argv[1],sys.argv[2],int(sys.argv[3]),float(sys.argv[4])
fs=sorted(glob.glob('/tmp/pb1/shots/'+pat));ims=[Image.open(f).convert('RGB') for f in fs];ims=[i.resize((int(i.width*sc),int(i.height*sc))) for i in ims];w=max(i.width for i in ims);h=max(i.height for i in ims);S=Image.new('RGB',(cols*(w+4),-(-len(fs)//cols)*(h+4)))
for i,m in enumerate(ims):S.paste(m,((i%cols)*(w+4),i//cols*(h+4)))
S.save('/tmp/pb1/shots/'+out);print(S.size,' '.join(f.split('/')[-1][:-4] for f in fs))
