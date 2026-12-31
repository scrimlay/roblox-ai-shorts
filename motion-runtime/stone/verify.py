import json,re,difflib,sys
from faster_whisper import WhisperModel
model=WhisperModel('base',device='cpu',compute_type='int8',local_files_only=True)
import numpy as np,wave
with wave.open(sys.argv[1]) as f:
 x=np.frombuffer(f.readframes(f.getnframes()),'<i2').astype('f4')/32768
cuts=json.load(open('cuts.json'));segs=[]
for k in range(0,45,4):
 y=x[round(cuts[k]*16000):round(cuts[min(45,k+4)]*16000)]
 q,_=model.transcribe(y,language='en',beam_size=5,no_speech_threshold=None,condition_on_previous_text=False,initial_prompt='The characters are Nell, Mum, Grandad and Mr Bell.')
 segs.extend(q)
a=' '.join(b['narration'] for b in json.load(open('plan.json'))['beats'])
b=' '.join(x.text for x in segs)
open('transcript.txt','w',encoding='utf8').write(b)
def norm(s):
 return [dict(zip('1 2 3 4 5 6 7 8 9 10 11 12'.split(),'one two three four five six seven eight nine ten eleven twelve'.split())).get(x,x) for x in re.findall('[a-z0-9]+',s.lower().replace("'",""))]
print('character similarity',difflib.SequenceMatcher(None,' '.join(norm(a)),' '.join(norm(b)),autojunk=False).ratio(),file=sys.stderr)
print('raw word similarity',difflib.SequenceMatcher(None,norm(a),norm(b),autojunk=False).ratio(),file=sys.stderr)
standard=lambda v: norm(v.lower().replace('favourite','favorite').replace('would have','wouldve'))
a,b=map(standard,[a,b]);m=difflib.SequenceMatcher(None,a,b,autojunk=False)
print(len(a),len(b),m.ratio())
for op,l,r,x,y in m.get_opcodes():
 if op!='equal':print(l,a[l:r],b[x:y])



