# the old kit opens background pictures at import that we don't need: hand it a blank instead
from PIL import Image
_o=Image.open
def op(f,*a,**k):
    try:return _o(f,*a,**k)
    except FileNotFoundError:return _o('/tmp/tn/blank.png')
Image.new('RGBA',(1300,900)).save('/tmp/tn/blank.png');Image.open=op
