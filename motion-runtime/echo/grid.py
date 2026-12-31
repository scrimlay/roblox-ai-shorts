from PIL import Image
import glob
out=Image.new('RGB',(1300,1617))
for i,f in enumerate(sorted(glob.glob('test/*.jpg'))[:65]):out.paste(Image.open(f).resize((130,231)),(i%10*130,i//10*231))
out.save('grid.jpg',quality=91)

