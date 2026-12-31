from PIL import Image
import glob
a=Image.new('RGB',(1008,768))
for i,f in enumerate(sorted(glob.glob('test/*.jpg'))):a.paste(Image.open(f).resize((144,256)),(i%7*144,i//7*256))
a.save('test.jpg',quality=92)
