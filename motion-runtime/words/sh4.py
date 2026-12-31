import sys,json,glob,os
from PIL import Image,ImageDraw
C=json.load(open('cuts.json'));d,o,*b=sys.argv[1:];W,H=230,409
fs=sorted(int(os.path.basename(f)[:4]) for f in glob.glob(d+'/????.jpg'));b=list(map(int,b));n=2
S=Image.new('RGB',(W*4*n,H*((len(b)+n-1)//n)));D=ImageDraw.Draw(S)
for r,k in enumerate(b):
 for i,f in enumerate([f for f in fs if C[k]*30<f<C[k+1]*30][:4]):
  x=(r%n*4+i)*W;y=r//n*H;S.paste(Image.open(f'{d}/{f:04d}.jpg').resize((W,H)),(x,y));D.text((x+4,y+4),str(k),fill='yellow',stroke_width=2,stroke_fill='black')
S.save(o,quality=82)
