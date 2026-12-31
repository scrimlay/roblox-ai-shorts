from PIL import Image
from pathlib import Path as P
import json,sys
t=json.load(open('cuts.json'))
L=list(map(int,sys.argv[1:]))
im=Image.new('RGB',(8*132,len(L)*235))
for j,i in enumerate(L):
 for n in range(8):
  k=int((t[i]+(t[i+1]-t[i])*(n+.5)/8)*24)
  im.paste(Image.open('frames/%04d.jpg'%k).resize((132,235)),(n*132,j*235))
im.save('motion%s.jpg'%L[0],quality=94)
