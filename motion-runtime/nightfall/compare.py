from PIL import Image,ImageDraw,ImageFont
import subprocess
def frame(f,t):
 import io
 return Image.open(io.BytesIO(subprocess.check_output(['ffmpeg','-v','error','-ss',str(t),'-i',f,'-frames:v','1','-vf','scale=243:432','-f','image2pipe','-vcodec','png','-'])))
im=Image.new('RGB',(753,952),'#101422')
d=ImageDraw.Draw(im)
for row,(f,label) in enumerate([('../off-town/video.mp4','01    ORIGINAL'),('video.mp4','02    NIGHTFALL    /    NEW CUT')]):
 d.text((9,476*row+7),label,font=ImageFont.truetype('C:/Windows/Fonts/arialbd.ttf',20),fill='#70ece6' if row else 'white')
 for col,t in enumerate([4.8,63.92,106.97]):
  im.paste(frame(f,t),(6+249*col,476*row+37))
im.save('compare.jpg',quality=93)
