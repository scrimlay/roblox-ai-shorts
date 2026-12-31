from PIL import Image,ImageDraw,ImageFont
from pathlib import Path
import json
folder=Path("proof")
def tile(path,frames,w,cols):
 h=round(w*16/9)
 result=Image.new('RGB',(cols*w,((len(frames)+cols-1)//cols)*h))
 font=ImageFont.truetype('arialbd.ttf',16)
 for n,(i,p) in enumerate(frames):
  im=Image.open(folder/f'b{i}-{p}.jpg')
  assert im.size==(360,640),im.size
  frame=im.resize((w,h),Image.Resampling.LANCZOS)
  ImageDraw.Draw(frame).text((5,3),str(i),font=font,fill='white',stroke_width=2,stroke_fill='black')
  result.paste(frame,(n%cols*w,n//cols*h))
 result.save(folder/path,quality=94,subsampling=0)
L=[(int(i),round(u*100)) for i,u,t in json.load(open('_L.json'))]
for n in range(0,len(L),36):tile(f'check{n//36}.jpg',L[n:n+36],174,9)
if all((folder/f'b{i}-60.jpg').exists() for i in range(45)):tile('ALL.jpg',[(i,60) for i in range(45)],160,9)
