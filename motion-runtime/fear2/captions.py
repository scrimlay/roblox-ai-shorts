import json,re
W=json.load(open('words.json'));C=json.load(open('cuts.json'));P=json.load(open('plan.json'));P=P.get('beats',P) if isinstance(P,dict) else P
assert len(P)==45 and len(C)==46 and {w[3] for w in W}==set(range(45))
head="""[Script Info]
ScriptType: v4.00+
PlayResX: 1080
PlayResY: 1920
WrapStyle: 2
ScaledBorderAndShadow: yes
[V4+ Styles]
Format: Name, Fontname, Fontsize, PrimaryColour, SecondaryColour, OutlineColour, BackColour, Bold, Italic, Underline, StrikeOut, ScaleX, ScaleY, Spacing, Angle, BorderStyle, Outline, Shadow, Alignment, MarginL, MarginR, MarginV, Encoding
Style: A,Arial Black,96,&H00FFFFFF,&H00FFFFFF,&H00140910,&H70000000,-1,0,0,0,100,100,0,0,1,10,4,5,0,0,0,1
[Events]
Format: Layer, Start, End, Style, Name, MarginL, MarginR, MarginV, Effect, Text
"""
st=lambda t:f"{int(t//3600)}:{int(t%3600//60):02}:{t%60:05.2f}"
hot=set('town scared follows chickens dogs spiders heels hide dark eleven eyes night light nothing storms behind me bravest brave twice alone fog sea out breathing faster caught chasing lamps screaming bigger lighthouse sleeves hood coat yellow hundred nobody inside dad fearless thing every day wearing shrink fit close gus bag size'.split())
# Two words share an onset at 63.746 s. Give the article a short lead
# within the preceding caption without moving the stressed word or editing W.
starts=[w[1] for w in W]
for j in range(len(W)-2,-1,-1):
 starts[j]=min(starts[j],starts[j+1]-.08)
ev=''
for n,(w,a,b,k) in enumerate(W):
 a=starts[n];nx=starts[n+1] if n+1<len(W) else C[-1];z=min(nx,max(a+.08,b+.35));key=re.sub(r"[^a-z]",'',w.lower());dad=P[k]['who']=='d';boy=P[k]['who']=='b'
 col='&H429AFF&' if dad else '&H9AFF83&' if boy else '&H3FD2FF&' if key in hot else '&HFFFFFF&'
 ev+=f"Dialogue: 0,{st(a)},{st(z)},A,,0,0,0,,{{\\an5\\pos(540,1390)\\fnArial Black\\fs96\\bord10\\shad4\\c{col}\\fscx86\\fscy86\\t(0,70,\\fscx106\\fscy106)\\t(70,120,\\fscx100\\fscy100)}}{w.upper().strip()}\n"
open('story.ass','w',encoding='utf8').write(head.rstrip()+'\n'+ev)
f=lambda t:f"{int(t//3600):02}:{int(t%3600//60):02}:{int(t%60):02},{int(round(t%1*1000))%1000:03}"
srt='';n=0
for k in range(len(P)):
 q=[w for w in W if w[3]==k]
 if q:n+=1;srt+=f"{n}\n{f(q[0][1])} --> {f(min(C[k+1],q[-1][2]+.25))}\n{' '.join(w[0].strip() for w in q)}\n\n"
open('story.srt','w',encoding='utf8').write(srt);print(head[-700:]);print(ev[:300]);print(srt[:200])
