from PIL import Image
S={}
for n in ['folk1','folk2','folk40','folk41']:
    im=Image.open(f'shots/{n}.png').convert('RGBA'); im=im.resize((im.width//3,im.height//3),0,(0,0,im.width,im.height)); im=im.crop((0,0,48,im.height))
    px=im.load()
    for y in range(im.height):
        for x in range(48):
            if px[x,y][:3]==(0x6a,0x7a,0x6a): px[x,y]=(0,0,0,0)
    S[n]=im
