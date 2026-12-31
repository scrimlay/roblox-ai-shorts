# Trims each line, places it with hand-set pauses, aligns words per line. Writes cuts/words/speech/voice.npy
import json,subprocess,numpy as np
from pathlib import Path
from faster_whisper import WhisperModel
import difflib,re
S=24000;beats=json.load(open('plan.json'))['beats']
pause={0:.3,1:.55,2:.45,3:.5,4:.5,5:.9,6:.35,7:.4,8:.35,9:.3,10:.7,11:.6,12:.35,13:.3,14:.6,15:.6,16:.3,17:.3,18:.1,19:.9,20:.5,21:.7,22:.9,23:.8,24:.6,25:.5,26:.5,27:.6,28:1.0,29:.4,30:.4,31:.6,32:.6,33:.6,34:.7,35:.8,36:.9,37:.7,38:.6,39:.4,40:.9,41:.6,42:.6,43:.8,44:.8,45:.6,46:.4,47:.7,48:1.5,49:1.3,50:.7,51:.9,52:.3,53:.9,54:3.0}
def read(f):return np.frombuffer(subprocess.check_output(['ffmpeg','-v','error','-i',str(f),'-ar',str(S),'-ac','1','-f','f32le','-']),'<f4')
m=WhisperModel('base',device='cpu',compute_type='int8',)
norm=lambda x:re.sub('[^a-z0-9]','',x.lower())
out=[np.zeros(int(.06*S))];cuts=[0];words=[]
for i,b in enumerate(beats):
 x=read(f'voice/{i:02d}.wav')
 if b['who']=='y':x=np.interp(np.arange(0,len(x),.93),np.arange(len(x)),x)
 hot=np.flatnonzero(np.abs(x)>.012);x=x[max(0,hot[0]-500):hot[-1]+1600].copy()
 x*=.1/np.sqrt(np.mean(x[np.abs(x)>.02]**2))
 at=sum(map(len,out))/S;d=len(x)/S
 q=b['narration'].split()
 segs,_=m.transcribe(np.interp(np.arange(0,len(x),1.5),np.arange(len(x)),x).astype('f4'),language='en',word_timestamps=True,initial_prompt=b['narration'])
 w=[(a.word.strip(),a.start,a.end) for s in segs for a in s.words]
 st=[None]*len(q)
 for op,a,c,k,l in difflib.SequenceMatcher(None,[norm(z) for z in q],[norm(z[0]) for z in w]).get_opcodes():
  if op=='equal':
   for h in range(c-a):st[a+h]=w[k+h][1]
 st[0]=0
 for k in range(len(q)):
  if st[k] is None:
   n=next((h for h in range(k,len(q)) if st[h] is not None),None);e=d if n is None else st[n];n=len(q) if n is None else n
   st[k]=st[k-1]+(e-st[k-1])/(n-k+1)
 bad=[q[k] for k in range(1,len(q)) if st[k]<=st[k-1]]
 if bad:print(i,'timing clash',bad)
 for k,z in enumerate(q):words.append([z,round(at+st[k],3),round(at+(st[k+1] if k+1<len(q) else d),3),i])
 out+=[x,np.zeros(int(S*pause.get(i,.12)))];cuts.append(sum(map(len,out))/S)
y=np.concatenate(out);n=round(len(y)/S*30)/30;cuts[-1]=n
y=np.pad(y,(0,S))[:int(n*S)]
np.save('voice.npy',y.astype('f4'));json.dump(cuts,open('cuts.json','w'));json.dump(words,open('words.json','w'))
N=round(n*30);r=np.sqrt(np.mean(y[:N*800].reshape(N,-1)**2,1));g=np.convolve(r,[.22,.56,.22],'same')
json.dump([0 if v<.02 else 2 if v<.05 else 3 if v<.07 and k%12<6 else 1 if v<.12 else 4 for k,v in enumerate(g)],open('speech.json','w'))
print('seconds',n,'frames',N);print([f'{i}:{c:.1f}' for i,c in enumerate(cuts)])
