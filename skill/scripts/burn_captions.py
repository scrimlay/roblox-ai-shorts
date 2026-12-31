"""Burn reviewed SRT captions on footage with an optional centred portrait crop."""
import argparse, pathlib, shutil, tempfile, sys, re, json, os
from render_short import run,probe

def seconds(s):
    h,m,tail=s.split(":"); sec,ms=tail.split(",")
    return int(h)*3600+int(m)*60+int(sec)+int(ms)/1000

def main():
    p=argparse.ArgumentParser()
    p.add_argument("input",type=pathlib.Path);p.add_argument("srt",type=pathlib.Path);p.add_argument("output",type=pathlib.Path)
    p.add_argument("--vertical",action="store_true",help="Centre crop to portrait; review subject framing")
    p.add_argument("--size",type=int,choices=[720,1080],default=1080)
    a=p.parse_args();src=a.input.resolve();srt=a.srt.resolve();out=pathlib.Path(os.path.abspath(a.output))
    if out.exists():p.error("Choose a new output path")
    if not src.is_file() or not srt.is_file():p.error("Missing source or caption file")
    meta=probe(src);dur=float(meta["format"]["duration"])
    text=srt.read_text(encoding="utf-8-sig")
    times=re.findall(r"(\d{2}:\d{2}:\d{2},\d{3})\s*-->\s*(\d{2}:\d{2}:\d{2},\d{3})",text)
    if not times:p.error("No valid SRT cues")
    last=0
    for x,y in times:
        start,end=seconds(x),seconds(y)
        if start<last-.001 or end<=start or end>dur+.2:p.error("Cue overlap, invalid duration or beyond video end")
        last=end
    out.parent.mkdir(parents=True,exist_ok=True)
    with tempfile.TemporaryDirectory(prefix="caption-render-") as temp:
        shutil.copy2(srt,pathlib.Path(temp)/"captions.srt")
        prefix=f"scale={a.size}:{a.size*16//9}:force_original_aspect_ratio=increase,crop={a.size}:{a.size*16//9}," if a.vertical else ""
        vf=prefix+"subtitles=captions.srt:force_style='FontName=Arial,FontSize=18,Bold=1,Alignment=2,MarginV=43,MarginL=20,MarginR=20,Outline=2,Shadow=0,PrimaryColour=&H00FFFFFF,OutlineColour=&H00000000'"
        run(["ffmpeg","-v","error","-i",src,"-vf",vf,"-map","0:v:0","-map","0:a:0?","-c:v","libx264","-crf","18","-preset","fast","-threads","2","-pix_fmt","yuv420p","-c:a","aac","-b:a","160k","-movflags","+faststart","-n",out],cwd=temp)
    v=next(x for x in probe(out)["streams"] if x["codec_type"]=="video")
    run(["ffmpeg","-v","error","-xerror","-i",out,"-f","null","-"])
    print(json.dumps({"status":"technical PASS","cues":len(times),"width":v["width"],"height":v["height"],"visual_review_required":True}))
if __name__=="__main__":
    try:main()
    except Exception as e:print("FAILED:",e,file=sys.stderr);sys.exit(1)
