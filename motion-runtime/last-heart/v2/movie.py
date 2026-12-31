from PIL import Image,ImageDraw,ImageFont,ImageColor,ImageFilter
from math import *
import numpy as np,json,subprocess,bisect,sys,functools
W,H=720,1280
T=json.load(open('times.json'));L=open('script.txt').read().splitlines()
ink='#191935';white='#fffdf3';gold='#ffdb37'
@functools.lru_cache(None)
def font(n):return ImageFont.truetype('C:/Windows/Fonts/impact.ttf',n)
def txt(x,y,s,n,c=white):
 while font(n).getlength(s)>600:n-=1
 d.text((x,y+5),s,font=font(n),anchor='mm',stroke_width=7,stroke_fill=ink,fill=ink)
 d.text((x,y),s,font=font(n),anchor='mm',stroke_width=5,stroke_fill=ink,fill=c)
def rect(x,y,w,h,c,r=0):
 d.rounded_rectangle((x,y,x+w,y+h),r,c)
def oval(x,y,a,b,c):d.ellipse((x-a,y-b,x+a,y+b),fill=c)
def poly(p,c):d.polygon(p,fill=c)
@functools.lru_cache(None)
def bg(night,roof):
 global d
 a,b=('#172357','#af79c6') if night else ('#359df6','#d5f8ff')
 im=Image.fromarray(np.linspace(ImageColor.getrgb(a),ImageColor.getrgb(b),850).astype('uint8')[:,None,:]).resize((1000,1500))
 d=ImageDraw.Draw(im)
 rng=np.random.default_rng(10)
 for i in range(55):
  x,y=rng.integers(0,1000),rng.integers(0,580)
  if night:oval(x,y,2,2,white)
  elif i%6==0:rect(x,y,136,26,white,9);rect(x+38,y-22,65,30,white,8)
 oval(750,252,74,74,'#fff8cd')
 off=245 if roof else 0
 for x in range(-30,1100,88):
  y=int(rng.integers(410,640))+off
  rect(x,y,84,430,'#414471' if night else '#72b9d6')
  for j in range(4):rect(x+15,y+20+42*j,23,20,'#ffcc80' if night else '#acf2fc')
 for x in [-52,308,668]:
  y=560+off
  rect(x,y,340,335,'#625a9b' if night else '#ffb860')
  rect(x-12,y-26,364,49,'#2a2754' if night else '#d74850')
  for xx in (x+28,x+212):
   rect(xx,y+66,104,117,white);rect(xx+7,y+73,90,103,'#ffbb54' if night else '#5bc4fb')
   rect(xx+48,y+68,8,106,white);rect(xx,y+118,104,8,white)
  rect(x+124,y+211,89,134,'#3c3873')
 for x in [175,793]:
  rect(x,656+off,40,239,'#61415a');rect(x-82,545+off,204,191,'#21516a' if night else '#2fba77',19);rect(x-59,501+off,157,114,'#307174' if night else '#62da64',17)
 rect(0,870+off,1000,630,'#444471' if night else '#b1bdcb')
 if not roof:
  rect(0,955,1000,545,'#272742' if night else '#536077')
  for x in range(0,1000,185):rect(x,1150,120,14,'#ffda79')
 else:rect(0,986,1000,410,'#454572');rect(0,993,1000,32,'#908ad7')
 return im.filter(ImageFilter.GaussianBlur(3))
def rgb(c,v):return tuple(min(255,int(a*v)) for a in ImageColor.getrgb(c))
def avatar(who,x,y,s,hp,ang=0,run=0,lift=0,mood=0,roll=0):
 global d
 shirt,hair,skin=[('#9954fa','#542947','#ffbc86'),('#00cace','#763928','#ffc18b'),('#ed79a9','#4a2843','#dfa578')][who]
 co,si=cos(ang),sin(ang);cr,sr=cos(roll),sin(roll)
 faces=[]
 def box(a,b,c,w,h,l,col,tilt=0):
  pts=[];ct,st=cos(tilt),sin(tilt)
  for i in range(8):
   u,v,z=(i%2-.5)*w,((i//2)%2-.5)*h,c+(i//4-.5)*l
   X=a+u*ct-v*st;Y=b+v*ct+u*st
   xx=X*co+z*si;zz=z*co-X*si;yy=Y+.115*zz
   pts.append((x+s*(xx*cr-yy*sr),y+s*(yy*cr+xx*sr),zz-.115*Y))
  for q,val in [([4,5,7,6],1),([0,2,3,1],.66),([0,1,5,4],1.17),([1,3,7,5],.76),([0,4,6,2],.84)]:
   p=[pts[i] for i in q]
   if (p[1][0]-p[0][0])*(p[2][1]-p[0][1])<(p[1][1]-p[0][1])*(p[2][0]-p[0][0]):continue
   faces.append((sum(v[2] for v in p)/4+(2 if c>=.78 and h<.36 else 0),[(v[0],v[1]) for v in p],rgb(col,val)))
 for j in [-1,1]:
  a=j*(.39+run*.19)
  box(a,2.65,j*run*.43,.72,1.45,.84,'#29325d',-j*abs(run)*.28)
  box(a+j*abs(run)*.18,3.36,j*run*.43+.09,.76,.36,1.04,white)
  q=-j*(lift+.11)
  box(j*(1.14+.43*sin(lift)),.55+.47*cos(lift),0,.64,1.08,.95,shirt,q)
  box(j*(1.14+1.23*sin(lift)),.55+1.23*cos(lift),.02,.62,.64,.84,skin,q)
 box(0,1.17,0,1.62,1.65,1.02,shirt)
 box(0,1.2,.54,.58,.58,.03,white,.785)
 box(0,1.2,.58,.29,.29,.03,gold,.785)
 box(0,-.51,0,1.83,1.59,1.51,skin)
 box(0,-1.31,-.04,2.01,.48,1.72,hair)
 for j in [-1,1]:
  box(j*.91,-.76,-.18,.28,.91 if who==1 else 1.57,1.4,hair)
  if who!=1:box(j*1.02,-1.24,-.31,.68,.74,.87,hair)
 box(-.46,-1.09,.79,1.01,.38,.25,hair,-.22)
 if who==1:box(0,-1.54,0,2.08,.34,1.87,'#ff8e1f');box(0,-1.36,.83,2.1,.19,.85,'#ffc121')
 else:box(0,-1.54,0,1.87,.19,1.51,shirt)
 for j in [-1,1]:
  box(j*.39,-.52,.78,.2,.32,.04,'#ff003b' if mood==2 else ink)
  box(j*.39,-.61,.82,.07,.08,.03,white)
  box(j*.39,-.83,.79,.32,.075,.04,hair,j*(.33 if mood else -.13))
  box(j*.62,-.26,.78,.25,.09,.03,'#f48470')
 if mood==2:box(0,-.16,.79,.8,.18,.04,white)
 elif mood:box(0,-.16,.79,.23,.19,.04,ink)
 else:
  for j in [-1,0,1]:box(j*.17,-.1-.065*abs(j),.8,.19,.065,.04,ink,-j*.55)
 for _,p,col in sorted(faces):poly(p,col)
 if hp==None:return
 hy=max(126,y-2.39*s);u=min(32,s*.31)
 rect(x-3.5*u,hy-1.2*u,7*u,2.42*u,ink,16)
 for i in range(3):
  xx=x+(i-1)*2.12*u
  poly([(xx+u*a,hy+u*b) for a,b in [(-.9,-.49),(-.59,-.81),(-.23,-.81),(0,-.52),(.23,-.81),(.59,-.81),(.9,-.49),(.9,0),(0,.91),(-.9,0)]],'#ff3659' if i<hp else '#575676')
  if i<hp:oval(xx-.43*u,hy-.4*u,.16*u,.12*u,white)
 if hp==0:txt(x,max(65,hy-86),'0 LIVES',60,'#ff627c')
groups=[]
def stamp(t):
 ms=round(t*1000);return '00:00:%02d,%03d'%(ms//1000,ms%1000)
with open('story.srt','w') as f:
 for i,line in enumerate(L):
  words=line.upper().split();parts=[]
  while words:
   n=min(4,len(words))
   while len(' '.join(words[:n]))>17:n-=1
   if len(words)==n+1 and n>=3:n-=1
   parts.append(' '.join(words[:n]));words=words[n:]
  for j,q in enumerate(parts):
   a=T[i]+(T[i+1]-T[i])*sum(len(k)+2 for k in parts[:j])/sum(len(k)+2 for k in parts)
   groups.append((a,q))
 for j,(a,q) in enumerate(groups):f.write(f'{j+1}\n{stamp(a)} --> {stamp(groups[j+1][0] if j+1<len(groups) else 59.98)}\n{q}\n\n')
def scene(t):
 global d
 i=bisect.bisect_right(T,t)-1;p=(t-T[i])/(T[i+1]-T[i]);night=i>=8 or i==0
 im=bg(night,i in [8,9,10]).crop((int(140+85*sin(t*.84)),90,int(140+85*sin(t*.84))+720,1370))
 d=ImageDraw.Draw(im)
 def guy(k,x,s,h,m=0,l=0,r=0,y=None,roll=0):
  s*=1+.055*p
  if y==None:y=852-s*3.28+sin(t*5)*4-abs(r)*15
  oval(x,858,s*1.43,s*.21,'#272340' if night else '#47536a')
  avatar(k,x,y,s,h,(360-x)*.00095+.105*sin(t*3),r,l,m,roll)
 run=sin(13*t)
 if i in (0,16,19):
  im=Image.blend(im,Image.new('RGB',im.size,'#460521'),.46);d=ImageDraw.Draw(im)
  if i==19 and p<.55:
   guy(2,490,104,0,0,1);guy(1,180,80,3,1)
  else:
   z=(p if i!=19 else (p-.55)/.45)
   guy(2,351,114+86*z,0,2 if i==19 or i==0 and p>.83 else 0,.25,y=505,roll=.15*z)
   if i==19 or p>.82:
    for j in range(8):
     y=int(210+((j*143+t*430)%580));dx=int(38*sin(79*t+j))
     im.paste(im.crop((0,y,720,y+9)),(dx,y))
    if i==19:txt(350,808,'PART 2   /   WHO IS SHE?',55,'#ff5470')
 elif i in (17,18):
  guy(2,532,93,0);guy(1,176,79,3,1)
  x=350+int(10*sin(54*t));y=510+int(470*(1-p)**5) if i==17 else 510
  rect(x-172,y-115,344,514,white,45);rect(x-165,y-108,330,510,ink,40)
  txt(x,y-45,'INCOMING CALL',34,'#75ffe0');txt(x,y+66,'MOM' if i==18 else '...',96)
  for j,c in [(-1,'#f34457'),(1,'#25db90')]:
   oval(x+82*j,y+205,45,45,c);txt(x+82*j,y+205,'X' if j<0 else 'YES',32)
 elif i==1:
  guy(0,185,102,3);guy(1,515,81,1)
  txt(352,163,'YESTERDAY',64,gold)
 elif i==15:
  guy(2,525,110,None,0,1);guy(1,174,83,3,1)
  for j in range(min(3,1+int(3*p))):oval(120+j*55,307,8,8,gold)
 elif i==2:guy(1,351,120,1,int(p>.51),.2);oval(360,740,82,82,'#ff561c');oval(337,713,27,18,gold)
 elif i==3:
  guy(1,90+230*p,72,1,1,.23,run)
  x=760-max(0,p-.47)*1110
  rect(x,348,640,415,'#ec3c42',32);rect(x+27,377,450,190,'#183768',13);rect(x+30,638,117,68,gold,10);rect(x-14,745,480,50,ink,8);oval(x+120,795,55,70,ink)
  oval(250+470*p,845-110*abs(sin(8*p)),48,48,'#ff6712')
 elif i==4:
  guy(1,413+450*p,87,1,1,1.2,run);guy(0,30+411*min(1,p*2),120,3,1,1.12,run)
  if p>.69:im=Image.blend(im,Image.new('RGB',im.size,ink),min(1,(p-.69)*4))
 elif i in [5,6,7,12,13,16,17]:
  k={5:0,6:1,7:0,12:1,13:0,16:2,17:2}[i]
  guy(k,350,130 if i!=16 else 116,{5:2,6:2,7:2,12:3,13:1,16:0,17:0}[i],i in [5,7,13],.4 if i==17 else .1)
 elif i in [8,9]:
  if i==9:guy(2,610,64,None,2,y=442)
  guy(1,356,79+42*(i==9),2,1,1 if i==9 else .26)
 elif i==10:
  if p<.48:guy(0,332,105,2,1,.4,run)
  else:guy(1,340,86,2,1,1.5,run,415-135*sin((p-.48)*7)+580*(p-.48)**2,.35*p)
 elif i==11:
  guy(0,160+90*p,99,2,1,1.3,run,482+204*p*p,-p*.63);guy(1,448,81,2,1,1,0,283+426*p,.82*p)
  if p>.8:im=Image.blend(im,Image.new('RGB',im.size,white),sin((p-.8)*pi*5)*.92)
 elif i==14:guy(2,560-218*p,57+54*p,None,1,.5,run)
 else:guy(2,352,124,None,1,0)
 d=ImageDraw.Draw(im)
 if i in (6,12):
  for j in range(12):
   a=j*pi/6+t;v=105+85*((t*1.8+j*.23)%1);x=360+v*cos(a);y=170+v*sin(a)*.58
   rect(x-3,y-11,6,22,gold);rect(x-9,y-3,18,6,white)
 if i in [3,4,6,10,11,12,13]:
  for j in range(46):
   a=j*2.399;v=1.19-.47*((j*.37+3*t)%1)
   def ray(b,u):return 360+510*u*cos(b),505+680*u*sin(b)
   poly([ray(a,v),ray(a+.011,1.6),ray(a-.012,1.6)],gold if i in (6,12) else white)
 if i in [5,6,7,12,13]:
  txt(350,730,{5:'-1 LIFE',6:'+1 LIFE',7:'TRANSFERRED',12:'+1 LIFE',13:'LAST LIFE'}[i],int(68+24*exp(-7*p)),'#66ffc2' if i in [6,12] else '#ff456e')
 if i in (4,10,11,16,19):
  z=int(13+10*sin(29*t));x=z+int(.6*z*sin(67*t))
  im=im.crop((x,z,720-2*z+x,1280-z)).resize((720,1280));d=ImageDraw.Draw(im)
 a,q=groups[bisect.bisect_right(groups,(t,'~'))-1]
 txt(342,995,q,int(81+8*max(0,1-(t-a)*7)),gold if any(u in q for u in ['ONE','THREE','TWO','ZERO','TOWN','BLACK','ROOF','HEART']) else white)
 return im
if 'render' in sys.argv:
 cover=scene(2);d=ImageDraw.Draw(cover);rect(0,907,720,373,ink);txt(360,995,'MOM HAS',106);txt(360,1110,'ZERO LIVES',112,'#ff5470');cover.save('cover.png')
 out=subprocess.Popen('ffmpeg -loglevel error -y -f rawvideo -pix_fmt rgb24 -s 720x1280 -r 24 -i - -i mix.wav -vf scale=1080:1920:flags=lanczos -af loudnorm=I=-15:TP=-1.6:LRA=8 -ar 48000 -c:v libx264 -threads 5 -preset veryfast -crf 17 -pix_fmt yuv420p -c:a aac -b:a 160k -movflags +faststart LastHeart.mp4'.split(),stdin=subprocess.PIPE)
 for j in range(1440):out.stdin.write(scene(j/24).tobytes())
 out.stdin.close();assert out.wait()==0
else:
 sheet=Image.new('RGB',(900,640))
 for j,t in enumerate([0,4,7,15,22,31,37,40,54,58]):sheet.paste(scene(t).resize((180,320)),(180*(j%5),320*(j//5)))
 sheet.save('sample.jpg',quality=90)
