# the headland the boat came out past, at night, cut from the cove's own ground for the look back
import sys
from PIL import Image
I = Image.open(sys.argv[1]).convert('RGBA'); I.crop((120, 556, 405, 740)).save('coast51.png')
