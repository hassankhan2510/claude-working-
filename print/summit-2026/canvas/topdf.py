import sys
from PIL import Image
Image.MAX_IMAGE_PIXELS=None
src,out,inches_w=sys.argv[1],sys.argv[2],float(sys.argv[3])
im=Image.open(src).convert('RGB'); dpi=im.size[0]/inches_w
im.save(out,'PDF',resolution=dpi,quality=92); print(out, im.size, round(dpi))
