from PIL import Image,ImageDraw
import sys,json
from pathlib import Path
cuts=json.load(open('cuts.json'))
def grid(dir,a,b,w,n,out):
 h=round(w*16/9);tiles=list(sorted(Path(dir).glob('*.jpg')))[a:b]
 im=Image.new('RGB',(w*n,h*((len(tiles)+n-1)//n)))
 for k,f in enumerate(tiles):
  g=Image.open(f).resize((w,h),Image.Resampling.LANCZOS)
  pos=(k%n*w,k//n*h);im.paste(g,pos)
  x=int(f.stem)/30;j=sum(t<=x for t in cuts)-1
  ImageDraw.Draw(im).text(pos,str(j)+' / %.1f'%x,fill='white',stroke_width=2,stroke_fill='black')
 im.save(out+'.jpg',quality=92)
if __name__=='__main__':grid(sys.argv[1],int(sys.argv[2]),int(sys.argv[3]),int(sys.argv[4]),int(sys.argv[5]),sys.argv[6])
