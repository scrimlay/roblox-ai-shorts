from pathlib import Path as P
import numpy as np,wave,json
w=wave.open('mix.wav','rb')
d=np.frombuffer(w.readframes(w.getnframes()),np.int16).astype(float)/32768
rms=np.sqrt(np.mean(d.reshape(4500,-1)**2,axis=1))
g=np.convolve(rms,[.22,.56,.22],'same')
json.dump([0 if x<.084 else 2 if x<.121 else 3 if x<.142 and k%12<6 else 1 if x<.21 else 4 for k,x in enumerate(g)],open('speech.json','w'))
from PIL import Image, ImageOps, ImageDraw
files=sorted(P('Penny Machine frames').glob('*.jpg'))
assert len(files)==24
out=Image.new('RGB',(4*222,3*363),'#12151e')
for j,k in enumerate([3,21,1,8,6,19,23,15,16,11,13,24]):
 im=Image.open(files[k-1]);im.verify();im=Image.open(files[k-1]); im=im.crop((0,0,im.width,int(im.height*.846))); im.thumbnail((214,348),Image.Resampling.LANCZOS)
 out.paste(im,(j%4*222+4,j//4*363+6));ImageDraw.Draw(out).text((j%4*222+8,j//4*363+337),'FRAME %02d'%k,fill='#f2ddb3')
out.save('reference.jpg',quality=95)
