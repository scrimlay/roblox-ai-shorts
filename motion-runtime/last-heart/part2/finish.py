import json, numpy as np,wave,subprocess
from pathlib import Path
w=json.load(open("words.json"));q=Path("script.txt").read_text().split()
print(w[-3:]);assert len(q)==len(w)
cut=[0,3,4,7,10,12,15,17,21,24,26,28,31,34,38,41,44,47,50,52,55,58,61,65,69,73,76,80,83,85,88,92,94,97,100,103,105,108,110,113,116,119,121,124,126,129,132,135,138,140,143,146,149,152,155,156,159]
ass="""[Script Info]
PlayResX: 1080
PlayResY: 1920
ScriptType: v4.00+
[V4+ Styles]
Format: Name, Fontname, Fontsize, PrimaryColour, SecondaryColour, OutlineColour, BackColour, Bold, Italic, Underline, StrikeOut, ScaleX, ScaleY, Spacing, Angle, BorderStyle, Outline, Shadow, Alignment, MarginL, MarginR, MarginV, Encoding
Style: A,Impact,108,&H00FFFFFF,&H000000FF,&H00190512,&H77000000,0,0,0,0,100,100,1,0,1,9,6,5,0,0,0,1
[Events]
Format: Layer, Start, End, Style, Name, MarginL, MarginR, MarginV, Effect, Text
"""
def tm(x):return '0:00:%05.2f'%x
def stamp(x):return ('00:00:%06.3f'%x).replace('.',',')
def line(a,b,txt):return f'Dialogue: 0,{tm(a)},{tm(b)},A,,0,0,0,,{txt}\n'
sub=''
for k,(i,j) in enumerate(zip(cut,cut[1:])):
 a=w[i][1];b=min(w[j][1] if j<len(w) else 59.62,w[j-1][2]+.39)
 txt=" ".join(q[i:j])
 sub+=f'{k+1}\n{stamp(a)} --> {stamp(b)}\n{txt}\n\n'
 col='FF65FF' if i in [92,121,155] else '44E8FF' if i in [4,15,31,44,55,69,80,97,113,129,138,152,156] else 'FFFFFF'
 size=min(119,int(1560/len(txt)))
 ass+=line(a,b,r'{\pos(512,1440)\fs%d\c&H%s&\fscx86\fscy86\t(0,95,\fscx100\fscy100)}'%(size,col)+txt.upper())
for a,b,t in [(0,2.8,'TWO MOMS   /   PART 2'),(4.8,6.6,'0 LIVES'),(57.32,59.55,'PART 3   /   DAD?')]:
 ass+=line(a,b,r'{\pos(530,185)\fs66\c&H36DEFF&}'+t)
ass='\n'.join(l.replace('512,1440','512,940') if 'SO DAD COULD' in l or 'FIND HIS WAY HOME' in l else l for l in ass.split('\n'))
Path('story.ass').write_text(ass);Path('story.srt').write_text(sub)
R=48000
rng=np.random.default_rng(2)
x=np.zeros(60*R)
def fx(t,d,f,v,end=0,noise=False):
 u=np.arange(round(R*d))/R
 sig=rng.normal(0,1,len(u)) if noise else np.sin(2*np.pi*(f*u+(end-f)*u*u/(2*d)))
 x[round(t*R):round(t*R)+len(u)]+=v*sig*np.minimum(u*160,1)*np.exp(-4*u/d)
for t in [.08,4.75,26.12,27.5,33.92,35.1,36.2,37.4,40.84,43,45.8,46.54,48.32,55.46,57.31]:
 fx(t,.84,112,.17,19);fx(t+.18,.37,71,.105,32)
for t in [3,6.82,10.4,17,24,31,38.53,41,49,54.75]:fx(t,.34,380,.016,35)
for i in range(18):fx(46.55+i*.016,.39,rng.uniform(1600,5800),.008,3100)
for t in [38.82,40.42,46.53]:fx(t,.22,0,.049,noise=True)
for t in [32.94,34,43.12]:fx(t,.64,930,.018,1670)
with wave.open('fx.wav','wb') as h:
 h.setparams((1,2,R,0,'NONE',''));h.writeframes((x*32767).astype('<i2').tobytes())


