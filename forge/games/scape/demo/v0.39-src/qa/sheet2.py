import sys; from PIL import Image
o_,c,*L=sys.argv[1:]; c=int(c); h=(len(L)+c-1)//c; o=Image.new('RGB',(720*c,405*h))
for i,n in enumerate(L):
    try: o.paste(Image.open(f'/tmp/r4/shots/{n}.png').convert('RGB').resize((720,405)),((i%c)*720,(i//c)*405))
    except Exception as e: print(e)
o.save(f'/tmp/r4/shots/{o_}.jpg',quality=88)
