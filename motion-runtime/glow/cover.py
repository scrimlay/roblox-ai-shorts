from PIL import Image,ImageDraw,ImageFont,ImageFilter,ImageEnhance
im=ImageEnhance.Color(Image.open('cov/00001.jpg').convert('RGB')).enhance(1.15).convert('RGBA');W,H=im.size
sh=Image.new('L',(1,H));[sh.putpixel((0,y),int(max(0,(y-1150)/770)*170)) for y in range(H)]
im.paste((6,8,30,255),(0,0),sh.resize((W,H)))
def line(txt,y,size,top,bot):
 f=ImageFont.truetype('/usr/share/fonts/truetype/google-fonts/ofl/archivoblack/ArchivoBlack-Regular.ttf',size);L=Image.new('L',(W*2,size*2));d=ImageDraw.Draw(L);d.text((W,size),txt,font=f,fill=255,anchor='mm')
 O=Image.new('L',L.size);ImageDraw.Draw(O).text((W,size),txt,font=f,fill=255,anchor='mm',stroke_width=22,stroke_fill=255)
 t=lambda a:a.transform(a.size,Image.AFFINE,(1,.2,-.2*size,0,1,0),Image.BICUBIC).rotate(4,Image.BICUBIC,center=(W,size))
 L,O=t(L),t(O);g=Image.new('RGBA',(1,L.height));[g.putpixel((0,k),tuple(int(a+(b-a)*min(1,max(0,(k-size*.6)/(size*.8)))) for a,b in zip(top,bot))+(255,)) for k in range(L.height)]
 x=W//2-W;
 for k in range(14,0,-2):im.paste((0,0,0,255),(x+k,y-size+k),O)
 im.paste((0,0,0,255),(x,y-size),O);im.paste(g.resize(L.size),(x,y-size),L)
line('BORN WITH',1490,158,(255,255,255),(235,235,245));line('NO LIGHT!',1700,178,(170,250,255),(30,190,240))
im.convert('RGB').save('Cover.png');im.convert('RGB').resize((540,960)).save('cov/small.jpg')
