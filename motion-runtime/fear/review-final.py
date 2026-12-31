"""Decode the delivery copy, sampling frame numbers relative to the locked cuts."""
import json, math, subprocess
from pathlib import Path
from PIL import Image, ImageDraw, ImageFont

cuts=json.loads(Path("cuts.json").read_text())
assert len(cuts)==56
overview=[(i,round(30*(a*.4+b*.6))) for i,(a,b) in enumerate(zip(cuts,cuts[1:]))]
motion=[]
for i in [0,7,30,38,44,46,54]:
    start=math.ceil(cuts[i]*30)
    end=math.ceil(cuts[i+1]*30)-1
    motion.extend((i,round(start+(end-start)*n/7)) for n in range(8))
frames={}
indices=sorted({n for i,n in overview+motion})
groups=["("+"+".join(f"eq(n,{n})" for n in indices[i:i+12])+")" for i in range(0,len(indices),12)]
filter_expr="select='"+"+".join(groups)+"',scale=360:640:flags=lanczos"
cmd=["ffmpeg","-v","error","-xerror","-i","final.mp4","-an","-vf",filter_expr,"-fps_mode","passthrough","-pix_fmt","rgb24","-f","rawvideo","-"]
with subprocess.Popen(cmd,stdout=subprocess.PIPE) as proc:
    for n in indices:
        frames[n]=Image.frombytes('RGB',(360,640),proc.stdout.read(360*640*3))
    assert not proc.stdout.read(1) and proc.wait()==0
def sheet(name,seq,cols,w):
    h=round(w*16/9)
    board=Image.new('RGB',(cols*w,len(seq)//cols*h))
    font=ImageFont.truetype('arialbd.ttf',round(w/10))
    for j,(beat,n) in enumerate(seq):
        f=frames[n].resize((w,h),Image.Resampling.LANCZOS)
        ImageDraw.Draw(f).text((5,3),str(beat),font=font,fill='white',stroke_width=2,stroke_fill='black')
        board.paste(f,(j%cols*w,j//cols*h))
    board.save(name+'.jpg',quality=95,subsampling=0)
    print(name,board.size,len(seq))
sheet('review-final',overview,11,160)
sheet('review-motion',motion,8,200)
Path('review-samples.json').write_text(json.dumps(dict(overview=overview,motion=motion)))
