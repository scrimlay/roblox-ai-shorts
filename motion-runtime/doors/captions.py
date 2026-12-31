import json,re
W=json.load(open('words.json'));C=json.load(open('cuts.json'));P=json.load(open('plan.json'));P=P.get('beats',P) if isinstance(P,dict) else P
src=open('../last-heart/part3/finish.py',encoding='utf8').read();src=src[src.index('ass="""')+7:];head=src[:src.index('"""')]
st=lambda t:f"{int(t//3600)}:{int(t%3600//60):02}:{t%60:05.2f}"
hot={'twelve','eleven','penguins','fingers','door','doors','pea','chalk','gran','light','born','happy','lie','nothing','blackout','rio','brightest','dark','fireflies','glowed','fake','flickered','wake','out','hand','lit','mum','gave','own','ten','keep','tighter','spark','share','space','seat','baby','town'}
ev=''
for n,(w,a,b,k) in enumerate(W):
 nx=W[n+1][1] if n+1<len(W) else C[-1];z=min(nx,max(a+.08,min(nx,b+.35)));key=re.sub(r"[^a-z']",'',w.lower());moss=P[k]['who']=='m';rio=P[k]['who']=='g'
 col='&H8CD8A8&' if moss else '&HFFE646&' if rio else '&H3FD2FF&' if key in hot else '&HFFFFFF&'
 ev+=f"Dialogue: 0,{st(a)},{st(z)},A,,0,0,0,,{{\\an5\\pos(540,1390)\\fnArial Black\\fs96\\bord10\\shad4\\c{col}\\fscx86\\fscy86\\t(0,70,\\fscx106\\fscy106)\\t(70,120,\\fscx100\\fscy100)}}{w.upper().strip()}\n"
open('story.ass','w',encoding='utf8').write(head.rstrip()+'\n'+ev)
f=lambda t:f"{int(t//3600):02}:{int(t%3600//60):02}:{int(t%60):02},{int(round(t%1*1000))%1000:03}"
srt='';n=0
for k in range(len(P)):
 q=[w for w in W if w[3]==k]
 if q:n+=1;srt+=f"{n}\n{f(q[0][1])} --> {f(min(C[k+1],next((r[1] for r in W if r[3]>k),C[-1]),q[-1][2]+.25))}\n{' '.join(w[0].strip() for w in q)}\n\n"
open('story.srt','w',encoding='utf8').write(srt);print(head[-700:]);print(ev[:300]);print(srt[:200])

