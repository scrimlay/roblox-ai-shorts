"""Export actual Whisper word timestamps and grouped caption cues."""
import argparse,json,pathlib,sys
from render_short import clock

def group_words(words, limit=6, max_seconds=2.3):
    batch=[]
    for word in words:
        if batch and (len(batch)>=limit or word["end"]-batch[0]["start"]>max_seconds or word["start"]-batch[-1]["end"]>.55):
            yield batch; batch=[]
        batch.append(word)
    if batch: yield batch

def main():
    p=argparse.ArgumentParser()
    p.add_argument("input");p.add_argument("srt",type=pathlib.Path);p.add_argument("--model",default="small")
    p.add_argument("--language",default=None);p.add_argument("--device",default="cpu");p.add_argument("--compute-type",default="int8")
    a=p.parse_args()
    if a.srt.exists() or a.srt.with_suffix(".words.json").exists():p.error("Output exists; use a new filename")
    try:from faster_whisper import WhisperModel
    except ImportError:sys.exit("Install faster-whisper in the project environment before transcribing.")
    m=WhisperModel(a.model,device=a.device,compute_type=a.compute_type)
    segments,info=m.transcribe(a.input,language=a.language,word_timestamps=True)
    words=[]
    for segment in segments:
        for w in segment.words or []:
            if w.end>w.start and w.word.strip():words.append({"start":w.start,"end":w.end,"text":w.word})
    if not words:sys.exit("No spoken words detected; inspect input")
    cues=[]
    for i,group in enumerate(group_words(words),start=1):
        cues.append(f"{i}\n{clock(group[0]['start'])} --> {clock(group[-1]['end'])}\n{''.join(w['text'] for w in group).strip()}\n")
    a.srt.parent.mkdir(parents=True,exist_ok=True)
    a.srt.write_text("\n".join(cues),encoding="utf-8")
    a.srt.with_suffix(".words.json").write_text(json.dumps({"review_required":True,"language":info.language,"words":words},indent=2),encoding="utf-8")
    print(f"Wrote {len(cues)} cues; review against audio before publication.")
if __name__=="__main__":main()
