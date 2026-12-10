# downsample raster layers inside a Chrome vector PDF; text/shapes stay vector
import sys, io, zlib, pikepdf
from PIL import Image
Image.MAX_IMAGE_PIXELS=None
src,out,ppi=sys.argv[1],sys.argv[2],float(sys.argv[3]); f=ppi/300.0
pdf=pikepdf.open(src); done=set()
def shrink(obj, size=None, jpeg=True):
    pi=pikepdf.PdfImage(obj); im=pi.as_pil_image()
    W,H=im.size; nw,nh=size or (max(1,round(W*f)),max(1,round(H*f)))
    im=im.resize((nw,nh),Image.LANCZOS)
    if jpeg:
        im=im.convert('RGB')
        b=io.BytesIO(); im.save(b,'JPEG',quality=90,subsampling=0); obj.write(b.getvalue(),filter=pikepdf.Name.DCTDecode)
    else:
        if im.mode not in ('L','RGB'): im=im.convert('L')
        obj.write(zlib.compress(im.tobytes(),9),filter=pikepdf.Name.FlateDecode)
        obj.ColorSpace=pikepdf.Name.DeviceGray if im.mode=='L' else pikepdf.Name.DeviceRGB
    obj.Width=nw; obj.Height=nh; obj.BitsPerComponent=8
    for k in ('/DecodeParms','/Decode'):
        if k in obj: del obj[k]
    return (nw,nh)
imgs=[o for o in pdf.objects if isinstance(o,pikepdf.Stream) and o.get('/Subtype')=='/Image']
masks={o.SMask.objgen for o in imgs if '/SMask' in o}
for o in imgs:
    if o.objgen in masks or o.objgen in done or o.Width*f<64: continue
    sz=shrink(o, jpeg=(o.ColorSpace=='/DeviceRGB')); done.add(o.objgen)
    if '/SMask' in o and o.SMask.objgen not in done: shrink(o.SMask,size=sz,jpeg=False); done.add(o.SMask.objgen)
pdf.save(out,compress_streams=True,object_stream_mode=pikepdf.ObjectStreamMode.generate)
print(out,len(done))
