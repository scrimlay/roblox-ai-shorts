from PIL import Image,ImageDraw
import json,sys
c=json.load(open('cuts.json'))
a,b=map(int,sys.argv[1:3]);w=int(sys.argv[3]);h=round(w*16/9)
im=Image.new('RGB',(12*w,h*((b-a+3)//4)))
for i in range(a,b):
 for j,u in enumerate([.15,.6,.9]):
  f=int(30*(c[i]+u*(c[i+1]-c[i]))+.5)
  p=Image.open('proof/%04d.jpg'%f).resize((w,h))
  ImageDraw.Draw(p).text((1,1),str(i),stroke_width=1,stroke_fill='black')
  im.paste(p,(((i-a)%4*3+j)*w,(i-a)//4*h))
im.save('sheet.jpg',quality=91)
