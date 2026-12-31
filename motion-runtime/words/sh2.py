import sys,json
from PIL import Image,ImageDraw
C=json.load(open('cuts.json'));d,o,*b=sys.argv[1:]
import glob,os
fs=sorted(int(os.path.basename(f)[:4]) for f in glob.glob(d+'/????.jpg'))
W,H=150,267;S=Image.new('RGB',(W*8,H*len(b)));D=ImageDraw.Draw(S)
for r,k in enumerate(map(int,b)):
 a,e=round(C[k]*30),round(C[k+1]*30);q=[f for f in fs if a<f<e][:8]
 for i,f in enumerate(q):S.paste(Image.open(f'{d}/{f:04d}.jpg').resize((W,H)),(i*W,r*H));D.text((i*W+3,r*H+2),f'{k}:{(f-a)/(e-a):.2f}',fill='yellow',stroke_width=2,stroke_fill='black')
S.save(o,quality=85)
