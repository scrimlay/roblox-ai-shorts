import json, numpy as np,wave,subprocess
from pathlib import Path
w=json.load(open("words.json"));q=Path("script.txt").read_text().replace("goodnight","good night").split()
print(w[-3:]);assert len(q)==len(w)
cut=[0,3,7,10,14,18,21,23,26,30,33,37,41,44,47,51,54,57,60,61,63,66,69,71,73,76,79,83,86,89,92,96,99,102]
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
 a=w[i][1];b=min(w[j][1] if j<len(w) else 39.69,w[j-1][2]+.39)
 txt=" ".join(q[i:j])
 sub+=f'{k+1}\n{stamp(a)} --> {stamp(b)}\n{txt}\n\n'
 col='FF65FF' if i in [92,121,155] else '44E8FF' if i in [4,15,31,44,55,69,80,97,113,129,138,152,156] else 'FFFFFF'
 size=min(119,int(1560/len(txt)))
 ass+=line(a,b,r'{\pos(512,1440)\fs%d\c&H%s&\fscx86\fscy86\t(0,95,\fscx100\fscy100)}'%(size,col)+txt.upper())
ass+=line(0,2.6,r'{\pos(530,185)\fs66\c&H36DEFF&}IN MY TOWN   /   PART 3')
ass+=line(34.03,36.18,r'{\pos(540,1065)\fs88\bord0\shad0\c&H25111F&}I NEVER LEFT')
ass+=line(37.5,39.69,r"{\pos(540,1065)\fs76\bord0\shad0\c&H25111F&}YOU'RE THE ONES\NIN THE PHONE")
Path('story.ass').write_text(ass);Path('story.srt').write_text(sub)
R=48000
rng=np.random.default_rng(2)
x=np.zeros(40*R)
def fx(t,d,f,v,end=0,noise=False):
 u=np.arange(round(R*d))/R
 sig=rng.normal(0,1,len(u)) if noise else np.sin(2*np.pi*(f*u+(end-f)*u*u/(2*d)))
 x[round(t*R):round(t*R)+len(u)]+=v*sig*np.minimum(u*160,1)*np.exp(-4*u/d)
for t in [.1,2.6,8.75,12,22,29,34.4,38.2]:
 fx(t,.79,101,.13,21);fx(t+.19,.47,81,.08,40)
for t in [19,20.3,25.75,26.28,30.85,31.48]:fx(t,.28,720,.04,610)
with wave.open('fx.wav','wb') as h:
 h.setparams((1,2,R,0,'NONE',''));h.writeframes((x*32767).astype('<i2').tobytes())


