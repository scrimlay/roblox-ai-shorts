import sys,json
from PIL import Image,ImageDraw
d,out,*b=sys.argv[1:];c=json.load(open('cuts.json'));c=[round(x*30) for x in c]
b=list(map(int,b));n=9;W=165;H=293;S=Image.new('RGB',(n*W,len(b)*H))
D=ImageDraw.Draw(S)
for r,k in enumerate(b):
  a,e=c[k],c[k+1]
  for i in range(n):
    f=int(a+(e-1-a)*i/(n-1));S.paste(Image.open(f'{d}/{f:04d}.jpg').resize((W,H)),(i*W,r*H));D.text((i*W+3,r*H+2),f'{k}:{(f-a)/(e-a):.2f}',fill='yellow',stroke_width=2,stroke_fill='black')
S.save(out,quality=85)
