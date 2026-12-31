import pathlib,json,subprocess,math,wave,os,re
import numpy as np
from PIL import Image,ImageDraw,ImageFont,ImageEnhance
P=pathlib.Path(__file__).resolve().parent;os.chdir(P)
T=json.loads((P/'timeline.json').read_text()); fps,w,h=T['fps'],T['width'],T['height']; dur=T['duration']; tl=T['timeline']
def cmd(*a):subprocess.run([str(x) for x in a],check=True)
def out(*a):return subprocess.check_output([str(x) for x in a],text=True)
work=P/'out';work.mkdir(exist_ok=True)
for i,b in enumerate(tl):
 cmd('ffmpeg','-v','error','-y','-i',P/'narration'/b['source'],'-af','apad,atrim=duration='+str(b['seconds']),'-ar','48000','-ac','1',work/f'v{i:02}.wav')
(work/'concat.txt').write_text('\n'.join("file 'v%02d.wav'"%i for i in range(len(tl))),encoding='utf8')
cmd('ffmpeg','-v','error','-y','-f','concat','-safe','0','-i',work/'concat.txt','-c:a','pcm_s16le',work/'voice.wav')
print('Voice track',dur,flush=True)
plan=json.loads((P/'narration'/'narrated-plan.json').read_text(encoding='utf-8-sig'))
# Actual word-level ASR, aligned to the original script by ordered word sequence.
words=[]; method='Whisper timed, script spelling corrected'
try:
 from faster_whisper import WhisperModel
 model=WhisperModel('base',device='cpu',compute_type='int8',local_files_only=True)
 segs,_=model.transcribe(str(work/'voice.wav'),language='en',word_timestamps=True)
 for seg in segs:
  for a in seg.words or []:
   if a.end>a.start and a.word.strip():words.append(dict(start=a.start,end=a.end,text=a.word.strip()))
 if not words:raise ValueError('No ASR words')
 (work/'asr.json').write_text(json.dumps(words,indent=2))
 # Script correction using SequenceMatcher for names and brief recognition substitutions.
 from difflib import SequenceMatcher
 expected=' '.join(b['narration'] for b in plan['beats']).split()
 normalize=lambda a: re.sub(r'[^a-z0-9]','',a.lower())
 matcher=SequenceMatcher(None,[normalize(a['text']) for a in words],[normalize(x) for x in expected],autojunk=False)
 fixed=[]
 for op,ai,aj,bi,bj in matcher.get_opcodes():
  if op=='equal':
   fixed += [dict(start=words[i]['start'],end=words[i]['end'],text=expected[j]) for i,j in zip(range(ai,aj),range(bi,bj))]
  elif op=='replace' and aj>ai and bj>bi:
   lo=words[ai]['start'];hi=words[aj-1]['end'];nn=bj-bi
   fixed += [dict(start=lo+(hi-lo)*k/nn,end=lo+(hi-lo)*(k+1)/nn,text=expected[bi+k]) for k in range(nn)]
  elif op=='insert':
   lo=words[ai-1]['end'] if ai else 0;hi=words[ai]['start'] if ai<len(words) else dur
   hi=max(hi,lo+.06*(bj-bi))
   fixed += [dict(start=lo+(hi-lo)*k/max(1,bj-bi),end=lo+(hi-lo)*(k+1)/max(1,bj-bi),text=expected[bi+k]) for k in range(bj-bi)]
 words=fixed
except Exception as e:
 print('ASR unavailable:',e,flush=True);method='Script timing estimated from measured narration segments'
 for b,beat in zip(tl,plan['beats']):
  tokens=beat['narration'].split();start=b['startFrame']/fps+.10;end=b['startFrame']/fps+b['duration']-.08
  weights=[max(2,len(t.strip('.,?!'))) for t in tokens];total=sum(weights);pos=start
  for token,weight in zip(tokens,weights):
   d=(end-start)*weight/total;words.append(dict(start=pos,end=pos+d,text=token));pos+=d
def stamp(t):
 cs=int(max(0,t)*100+.5);return f'{cs//360000}:{cs//6000%60:02}:{cs//100%60:02}.{cs%100:02}'
def srt(t):
 ms=int(max(0,t)*1000+.5);return f'{ms//3600000:02}:{ms//60000%60:02}:{ms//1000%60:02},{ms%1000:03}'
groups=[];group=[]
for x in words:
 if group and (len(group)>=4 or x['end']-group[0]['start']>1.6 or x['start']-group[-1]['end']>.4 or group[-1]['text'].endswith(('.', '?','!'))):
  groups.append(group);group=[]
 group.append(x)
if group:groups.append(group)
head=f'''[Script Info]
ScriptType: v4.00+
PlayResX: {w}
PlayResY: {h}
WrapStyle: 0
ScaledBorderAndShadow: yes

[V4+ Styles]
Format: Name, Fontname, Fontsize, PrimaryColour, SecondaryColour, OutlineColour, BackColour, Bold, Italic, Underline, StrikeOut, ScaleX, ScaleY, Spacing, Angle, BorderStyle, Outline, Shadow, Alignment, MarginL, MarginR, MarginV, Encoding
Style: Main,Arial,{round(w*.076)},&H0000E5FF,&H00FFFFFF,&H00211210,&H70000000,-1,0,0,0,100,100,0,0,1,{round(w*.008)},2,2,{round(w*.08)},{round(w*.13)},{round(h*.17)},1
Style: Tag,Arial,{round(w*.029)},&H00FFFFFF,&H00FFFFFF,&H00131421,&H70000000,-1,0,0,0,100,100,2,0,1,2,0,8,20,20,32,1
[Events]
Format: Layer, Start, End, Style, Name, MarginL, MarginR, MarginV, Effect, Text
'''
ass=head; subtitles=[]
for i,g in enumerate(groups):
 start=g[0]['start'];end=min(dur,g[-1]['end']+.08)
 if i+1<len(groups):end=min(end,groups[i+1][0]['start'])
 if end<=start:continue
 text=' '.join(x['text'] for x in g);line=[]
 for j,x in enumerate(g):
  nxt=g[j+1]['start'] if j+1<len(g) else end
  line.append(r'{\k'+str(max(1,round((nxt-x['start'])*100)))+'}'+x['text'].upper())
 ass+=f'Dialogue: 0,{stamp(start)},{stamp(end)},Main,,0,0,0,,{" ".join(line)}\n'
 subtitles.append(f'{len(subtitles)+1}\n{srt(start)} --> {srt(end)}\n{text}\n')
ass+=f'Dialogue: 1,0:00:00.00,{stamp(dur)},Tag,,0,0,0,,12: THE AWAKENING  |  EP. 01\n'
(work/'captions.ass').write_text(ass,encoding='utf8');(work/'captions.srt').write_text('\n'.join(subtitles),encoding='utf8')
# Original score and sound accents. Voice remains front and centre.
sr=48000; N=int(math.ceil(dur*sr));ts=np.arange(N,dtype=np.float64)/sr;score=np.zeros(N);rng=np.random.default_rng(421)
for p in range(0,math.ceil(dur/3.5)):
 st=int(p*3.5*sr);en=min(N,st+int(4.4*sr));t=np.arange(en-st)/sr
 root=[130.81,110,146.83,98][p%4];env=np.sin(np.pi*np.minimum(t/4.4,1))**1.2
 score[st:en]+=env*(.015*np.sin(2*np.pi*root*t)+.010*np.sin(2*np.pi*root*1.5*t)+.006*np.sin(2*np.pi*root*2*t))
for i,b in enumerate(tl):
 st=int(b['startFrame']/fps*sr);n=min(int(.5*sr),N-st);t=np.arange(n)/sr
 if n<=0:continue
 score[st:st+n]+=.026*np.sin(2*np.pi*(430*t-180*t*t))*np.exp(-8*t)
for idx,fr in [(0,.65),(3,.23),(4,.45),(6,.5),(8,.35)]:
 b=tl[idx];st=int((b['startFrame']/fps+fr*b['seconds'])*sr);n=min(int(.75*sr),N-st);t=np.arange(n)/sr
 if n>0:score[st:st+n]+=(.06*np.sin(2*np.pi*(75*t+40*t*t))+.013*rng.normal(0,1,n))*np.exp(-5*t)
with wave.open(str(work/'score.wav'),'wb') as f:f.setnchannels(1);f.setsampwidth(2);f.setframerate(sr);f.writeframes((np.clip(score,-1,1)*32767).astype('<i2').tobytes())
cmd('ffmpeg','-v','error','-y','-i','raw.mp4','-i',work/'voice.wav','-i',work/'score.wav','-vf','ass=out/captions.ass','-filter_complex','[1:a]highpass=f=75,acompressor=threshold=-20dB:ratio=2:attack=12:release=110[voice];[voice][2:a]amix=inputs=2:duration=first:normalize=0,loudnorm=I=-16:TP=-1.5:LRA=7[a]','-map','0:v','-map','[a]','-c:v','libx264','-preset','veryfast','-crf','20','-pix_fmt','yuv420p','-c:a','aac','-b:a','128k','-movflags','+faststart','-shortest',work/'The_Boy_With_Power_Zero_EP01.mp4')
# Chat-sized version beside master.
cmd('ffmpeg','-v','error','-y','-i',work/'The_Boy_With_Power_Zero_EP01.mp4','-vf','scale=540:960','-c:v','libx264','-preset','fast','-b:v','300k','-maxrate','400k','-bufsize','800k','-c:a','aac','-b:a','64k','-movflags','+faststart',work/'The_Boy_With_Power_Zero_Preview.mp4')
im=Image.open(P/'qa/shot-00.jpg').convert('RGB');im=im.resize((720,1280));d=ImageDraw.Draw(im)
fontpath='C:/Windows/Fonts/arialbd.ttf' if os.name=='nt' else '/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf'
font=ImageFont.truetype(fontpath,82);sm=ImageFont.truetype(fontpath,32)
# Lower cover headline over dark fade, hero remains visible.
fade=Image.new('RGBA',im.size);fd=ImageDraw.Draw(fade)
for y in range(780,1280):fd.line((0,y,720,y),fill=(12,12,30,int(225*(y-780)/500)))
im=Image.alpha_composite(im.convert('RGBA'),fade);d=ImageDraw.Draw(im)
for y,txt,c in [(930,'HIS POWER', '#ffffff'),(1022,'WAS ZERO','#ffdd54')]:
 d.text((360,y),txt,font=font,anchor='mt',fill=c,stroke_width=5,stroke_fill='#101226')
d.text((360,1200),'12: THE AWAKENING  /  EP. 01',font=sm,anchor='mt',fill='#ffffff',stroke_width=2,stroke_fill='#101226')
im.convert('RGB').save(work/'The_Boy_With_Power_Zero_Cover.jpg',quality=91)
meta=json.loads(out('ffprobe','-v','error','-show_streams','-show_format','-of','json',work/'The_Boy_With_Power_Zero_EP01.mp4'))
report={'duration':float(meta['format']['duration']),'video':[(s.get('width'),s.get('height'),s.get('r_frame_rate')) for s in meta['streams'] if s['codec_type']=='video'],'audio':any(s['codec_type']=='audio' for s in meta['streams']),'caption_method':method,'words':len(words),'caption_cues':len(subtitles),'preview_bytes':(work/'The_Boy_With_Power_Zero_Preview.mp4').stat().st_size}
(work/'qa.json').write_text(json.dumps(report,indent=2));print('FINAL QA',json.dumps(report),flush=True)
