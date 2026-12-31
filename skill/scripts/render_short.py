"""Render a narrated portrait beat plan; no music, no paid calls."""
import argparse, json, os, pathlib, re, shutil, subprocess, sys
from PIL import Image, ImageDraw, ImageFont, ImageOps

def run(args, cwd=None):
    p = subprocess.run([str(a) for a in args], cwd=cwd, capture_output=True, text=True)
    if p.returncode:
        raise RuntimeError(f"{args[0]} failed: {p.stderr[-3000:]}")
    return p.stdout

def probe(path):
    return json.loads(run(["ffprobe","-v","error","-show_streams","-show_format","-of","json",path]))

def duration(path):
    return float(probe(path)["format"]["duration"])

def clock(t):
    ms=round(t*1000); h,ms=divmod(ms,3600000); m,ms=divmod(ms,60000); s,ms=divmod(ms,1000)
    return f"{h:02}:{m:02}:{s:02},{ms:03}"

def font_path(user=None):
    for x in [user, os.path.join(os.getenv("WINDIR","C:/Windows"),"Fonts","arialbd.ttf"),
              "/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf", "/usr/share/fonts/truetype/liberation2/LiberationSans-Bold.ttf"]:
        if x and pathlib.Path(x).is_file(): return x
    raise RuntimeError("No usable font found; pass --font with a bold TrueType font")

def wrap(d, text, f, max_w):
    lines=[]
    for paragraph in text.splitlines():
        line=""
        for word in paragraph.split():
            candidate=(line+" "+word).strip()
            if d.textlength(candidate,font=f)>max_w and line:
                lines.append(line); line=word
            else: line=candidate
        lines.append(line)
    return lines

def fitting(d, text, face, max_w, max_h, size, floor=24):
    floor=min(floor,size)
    for s in range(size,floor-1,-2):
        f=ImageFont.truetype(face,s); lines=wrap(d,text,f,max_w)
        line_h=round(s*1.18)
        if len(lines)*line_h<=max_h and all(d.textlength(x,font=f)<=max_w for x in lines):
            return f, lines, line_h
    raise ValueError("Text doesn't fit: "+text[:90])

def draw_text(d, text, face, box, size, color, center=False):
    x,y,w,h=box
    f,lines,lh=fitting(d,text,face,w,h,size)
    for i,line in enumerate(lines):
        left=x+(w-d.textlength(line,font=f))/2 if center else x
        d.text((int(left),y+i*lh),line,font=f,fill=color,anchor="lt")
    return len(lines)*lh

def base(width):
    height=width*16//9
    image=Image.new("RGB",(width,height), "#10151d")
    d=ImageDraw.Draw(image)
    for y in range(height):
        f=y/height
        d.line((0,y,width,y),fill=(int(16+9*f),int(21+12*f),int(29+12*f)))
    return image

def scene_image(beat, plan, index, count, width, face, source, target):
    img=base(width); d=ImageDraw.Draw(img); h=img.height; k=width/720
    def n(x):return round(x*k)
    margin=n(58); maxw=width-margin*2
    accent={"red":"#ff897c","green":"#acfa76","blue":"#79d9fb","amber":"#ffd089"}.get(beat.get("accent"),"#acfa76")
    d.rounded_rectangle((margin,n(105),margin+n(35),n(112)),radius=n(4),fill=accent)
    draw_text(d,plan.get("series","SHORT FORM").upper(),face,(margin+n(52),n(93),maxw-n(52),n(42)),n(25),"#c6d0da")
    draw_text(d,beat["headline"],face,(margin,n(180),maxw,n(245)),n(76),"#f4f5f3")
    panel=(margin,n(455),width-margin,n(860))
    d.rounded_rectangle(panel,radius=n(24),fill="#0c1118",outline="#465463",width=n(2))
    if beat.get("image"):
        src=source/beat["image"]
        im=ImageOps.fit(Image.open(src).convert("RGB"),(panel[2]-panel[0]-n(10),panel[3]-panel[1]-n(10)),method=Image.Resampling.LANCZOS)
        img.paste(im,(panel[0]+n(5),panel[1]+n(5)))
    else:
        draw_text(d,beat.get("panel_label","ILLUSTRATION").upper(),face,(margin+n(24),n(485),maxw-n(48),n(36)),n(20),"#8999a9")
        rows=beat.get("rows",[])
        if not rows: raise ValueError("Every beat needs an image or meaningful rows")
        if len(rows)>4: raise ValueError("Limit illustrative cards to four rows")
        for i,row in enumerate(rows):
            y=n(543+i*74); d.rounded_rectangle((margin+n(24),y,width-margin-n(24),y+n(55)),radius=n(8),fill="#1f2b36")
            draw_text(d,row,face,(margin+n(40),y+n(9),maxw-n(80),n(41)),n(29),accent if i==len(rows)-1 else "#e6ebef")
    # Captions within a deliberately conservative mobile-safe area.
    d.rounded_rectangle((margin,n(910),width-margin,n(1077)),radius=n(16),fill="#090e15")
    draw_text(d,beat["narration"],face,(margin+n(23),n(935),maxw-n(46),n(126)),n(41),"#f4f5f3",center=True)
    y=n(1120); d.rounded_rectangle((margin,y,width-margin,y+n(7)),radius=n(4),fill="#3c4651")
    d.rounded_rectangle((margin,y,margin+int(maxw*(index+1)/count),y+n(7)),radius=n(4),fill=accent)
    img.save(target)

def cover(plan,width,face,source,target):
    img=base(width); d=ImageDraw.Draw(img); k=width/720; n=lambda x:round(x*k)
    m=n(58); w=width-2*m
    draw_text(d,plan.get("series","SHORT FORM"),face,(m,n(145),w,n(80)),n(34),"#aafa7a")
    draw_text(d,plan["cover"],face,(m,n(265),w,n(460)),n(104),"#f6f8f4")
    d.rounded_rectangle((m,n(810),width-m,n(930)),radius=n(20),fill="#aafa7a")
    draw_text(d,plan.get("cover_tag","WATCH THE CHECK"),face,(m+n(22),n(840),w-n(44),n(70)),n(38),"#10191a",center=True)
    img.save(target)

def main():
    parser=argparse.ArgumentParser()
    parser.add_argument("plan",type=pathlib.Path); parser.add_argument("output",type=pathlib.Path)
    parser.add_argument("--size",type=int,choices=[720,1080],default=1080)
    parser.add_argument("--font");parser.add_argument("--demo-voice",action="store_true")
    opt=parser.parse_args(); plan_path=opt.plan.resolve(); source=plan_path.parent
    plan=json.loads(plan_path.read_text(encoding="utf-8-sig")); out=pathlib.Path(os.path.abspath(opt.output))
    for key in ("title","cover","beats"): 
        if not plan.get(key): raise ValueError("Missing "+key)
    if not 1<=len(plan["beats"])<=20: raise ValueError("One to twenty beats")
    if out.exists() and any(out.iterdir()): raise ValueError("Output directory must be empty")
    out.mkdir(parents=True,exist_ok=True); work=out/"work"; work.mkdir()
    face=font_path(opt.font); cursor=0.; srt=[]; clips=[]; used_demo=False
    for i,b in enumerate(plan["beats"]):
        if not b.get("headline") or not b.get("narration"): raise ValueError("Beat needs headline and narration")
        if "\n" in b["narration"]: raise ValueError("Narration must be a single short caption")
        name=f"beat_{i:02d}"; audio=work/(name+".wav"); still=work/(name+".png"); clip=work/(name+".mp4")
        if b.get("audio"):
            run(["ffmpeg","-v","error","-i",source/b["audio"],"-ac","1","-ar","48000","-c:a","pcm_s16le",audio])
        elif opt.demo_voice:
            used_demo=True; (work/"voice.txt").write_text(b["narration"],encoding="utf-8")
            run(["ffmpeg","-v","error","-f","lavfi","-i","flite=textfile=voice.txt:voice=slt","-ar","48000","-ac","1",audio.name],cwd=work)
        else: raise ValueError("Narration audio required; use --demo-voice only for test.")
        dur=duration(audio)
        if not 0.15<dur<15: raise ValueError(f"Beat {i} duration {dur:.2f}s: split or check recording")
        # Align output to video frames, leaving a short natural beat transition.
        seconds=round((dur+.12)*30)/30
        scene_image(b,plan,i,len(plan["beats"]),opt.size,face,source,still)
        run(["ffmpeg","-v","error","-loop","1","-framerate","30","-i",still,"-i",audio,
             "-af","apad,afade=t=in:d=0.025","-t",f"{seconds:.6f}","-c:v","libx264","-preset","fast",
             "-crf","19","-pix_fmt","yuv420p","-threads","2","-c:a","aac","-b:a","128k","-ar","48000",
             "-movflags","+faststart",clip])
        if probe(clip)["streams"][0]["codec_type"]!="video": raise RuntimeError("Missing scene video")
        srt.append(f"{i+1}\n{clock(cursor)} --> {clock(cursor+dur)}\n{b['narration']}\n")
        cursor+=seconds; clips.append(clip)
    concat=work/"concat.txt"; concat.write_text("".join(f"file '{c.name}'\n" for c in clips),encoding="utf-8")
    final=out/"video.mp4"
    run(["ffmpeg","-v","error","-f","concat","-safe","1","-i",concat,"-c","copy","-movflags","+faststart",final])
    (out/"captions.srt").write_text("\n".join(srt),encoding="utf-8")
    cover(plan,opt.size,face,source,out/"cover.png")
    meta=probe(final); streams=meta["streams"]; v=next(x for x in streams if x["codec_type"]=="video"); a=next(x for x in streams if x["codec_type"]=="audio")
    assert (v["width"],v["height"])==(opt.size,opt.size*16//9)
    assert v["codec_name"]=="h264" and a["codec_name"]=="aac"
    assert abs(float(meta["format"]["duration"])-cursor)<0.6, "Duration differs from caption plan"
    run(["ffmpeg","-v","error","-xerror","-i",final,"-f","null","-"])
    qa={"technical_status":"PASS","width":v["width"],"height":v["height"],"duration":float(meta["format"]["duration"]),"video_codec":v["codec_name"],"audio_codec":a["codec_name"],"caption_count":len(srt),"caption_basis":"one caption per measured spoken beat; not word-level ASR","demo_voice":used_demo,"visual_and_editorial_review":"required; technical pass alone is not publish clearance"}
    (out/"qa.json").write_text(json.dumps(qa,indent=2),encoding="utf-8");print(json.dumps(qa,indent=2))
if __name__=="__main__":
    try: main()
    except Exception as e: print("FAILED:",e,file=sys.stderr);sys.exit(1)
