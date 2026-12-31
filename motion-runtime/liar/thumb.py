from PIL import Image,ImageDraw,ImageFont,ImageEnhance
import glob
im=Image.open(sorted(glob.glob('cov/*.jpg'))[0]).convert('RGB').resize((1080,1920));im=ImageEnhance.Contrast(ImageEnhance.Color(im).enhance(1.2)).enhance(1.08)
L=Image.new('RGBA',(1300,620),(0,0,0,0));d=ImageDraw.Draw(L)
for y,s,z,c in((30,'SHE LIED',215,'#ffffff'),(270,'9 TIMES',290,'#ffd21f')):
 f=ImageFont.truetype('C:/Windows/Fonts/ariblk.ttf',z)
 while d.textlength(s,font=f)>900:z-=4;f=ImageFont.truetype('C:/Windows/Fonts/ariblk.ttf',z)
 x=(1300-d.textlength(s,font=f))/2;d.text((x+8,y+12),s,font=f,fill='#000',stroke_width=26,stroke_fill='#000');d.text((x,y),s,font=f,fill=c,stroke_width=20,stroke_fill='#000')
L=L.rotate(5,expand=True,resample=Image.BICUBIC);im.paste(L,((1080-L.width)//2,1235),L)
im.save('thumb.jpg',quality=92)
