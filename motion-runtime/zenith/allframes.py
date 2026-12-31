from pathlib import Path as P
from PIL import Image,ImageDraw
import subprocess
p=subprocess.Popen(['ffmpeg','-loglevel','error','-i','zenith2.mp4','-vf','scale=48:86:flags=area','-pix_fmt','rgb24','-f','rawvideo','-'],stdout=subprocess.PIPE)
for k in range(15):
 out=Image.new('RGB',(1184,880));d=ImageDraw.Draw(out)
 for j in range(10):
  d.text((3,88*j+36),str(10*k+j),fill='white')
  for n in range(24):
   f=Image.frombytes('RGB',(48,86),p.stdout.read(48*86*3))
   out.paste(f,(32+48*n,j*88))
 out.save('sec%d.jpg'%(10*k),quality=91)
assert p.stdout.read()==b'' and p.wait()==0

