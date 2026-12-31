import json,re,difflib
from pathlib import Path
w=json.load(open('words.json'))
q=' '.join(x['narration'] for x in json.load(open('plan.json'))['beats']).split()
src=Path('../part3/finish.py').read_text()
exec(src[src.index('ass="""'):src.index("sub=''")])
norm=lambda x:re.sub('[^a-z]','',x.lower())
starts=[]
for op,i,j,k,l in difflib.SequenceMatcher(None,list(map(norm,q)),[norm(a[0]) for a in w]).get_opcodes():
 if op!='equal':print(op,q[i:j],k,l)
 for h in range(j-i):starts.append(w[k+h][1] if op=='equal' else w[k][1]+(w[min(l,len(w)-1)][1]-w[k][1])*h/(j-i))
starts.append(58.05)
for k in range(len(starts)-2,-1,-1): starts[k]=min(starts[k],starts[k+1]-.124)
for i,x in enumerate(q):
 a,b=starts[i:i+2];b=max(b,a+.10)
 col='65E6FF' if norm(x) in ('moon','twice','home','light','flashes') else 'BD70FF' if norm(x) in ('heart','pink','reflection') else 'FFFFFF'
 ass+=line(a,min(b,a+.86),r'{\pos(510,1450)\fnArial Black\fs102\bord10\shad4\c&H%s&\fscx86\fscy86\t(0,85,\fscx100\fscy100)}'%col+x)
ass+=line(.04,2.1,r'{\pos(518,224)\fs62\bord6}IN MY TOWN   /   FINALE')
ass+=line(58.06,58.87,r'{\pos(514,1410)\fad(210,280)\fs82\c&H85E4FF&}THE END')
Path('story.ass').write_text(ass)
