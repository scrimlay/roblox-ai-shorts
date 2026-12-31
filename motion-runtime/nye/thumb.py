from PIL import Image, ImageDraw, ImageFont, ImageEnhance
im=Image.open('cov014/0879.jpg').convert('RGB')
up=230;full=im.crop((0,up,1080,1920));im=Image.new('RGB',(1080,1920));im.paste(full,(0,0));im.paste(full.crop((0,1670,1080,1690)).resize((1080,up)),(0,1920-up))
assert im.size==(1080,1920)
im=ImageEnhance.Contrast(ImageEnhance.Color(im).enhance(1.12)).enhance(1.08)
layer=Image.new('RGBA',(1230,650))
d=ImageDraw.Draw(layer)
for y,line,width,height,fill in [(49,"I STOLE",845,189,'white'),(261,'HIS BOOT!',945,164,'#ffdf18')]:
    font=ImageFont.truetype('C:/Windows/Fonts/ariblk.ttf',224)
    x0,y0,x1,y1=d.textbbox((0,0),line,font=font)
    stamp=Image.new('RGBA',(x1-x0+120,y1-y0+120))
    ink=ImageDraw.Draw(stamp)
    for dx,dy,sw,fg in [(9,16,30,'black'),(0,0,23,fill)]:
        ink.text((60-x0+dx,60-y0+dy),line,fill=fg,font=font,stroke_width=sw,stroke_fill='black')
    stamp=stamp.resize((round(width*stamp.width/(x1-x0)),round(height*stamp.height/(y1-y0))),Image.Resampling.LANCZOS)
    layer.alpha_composite(stamp,((layer.width-stamp.width)//2,y))
layer=layer.rotate(6,resample=Image.Resampling.BICUBIC,expand=True)
layer=layer.crop(layer.getbbox())
assert layer.width<1040 and layer.height<590
im.paste(layer,((1080-layer.width)//2,1856-layer.height),layer)
im.save('thumb.jpg',quality=95,subsampling=0)
im.resize((405,720),Image.Resampling.LANCZOS).save('cov014/preview.jpg',quality=95)
