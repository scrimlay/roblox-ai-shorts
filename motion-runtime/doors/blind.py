import json,re,difflib,sys
from faster_whisper import WhisperModel
model=WhisperModel('base',device='cpu',compute_type='int8',local_files_only=True)
segs,_=model.transcribe(sys.argv[1],language='en',beam_size=5,condition_on_previous_text=False)
a=' '.join(b['narration'] for b in json.load(open('plan.json'))['beats'])
b=' '.join(x.text for x in segs)
open('blind.txt','w',encoding='utf8').write(b)
def norm(s):
 return [dict(zip('1 2 3 4 5 6 7 8 9 10 11 12'.split(),'one two three four five six seven eight nine ten eleven twelve'.split())).get(x,x) for x in re.findall('[a-z0-9]+',s.lower().replace("'",""))]
a,b=map(norm,[a,b]);m=difflib.SequenceMatcher(None,a,b,autojunk=False)
print(len(a),len(b),m.ratio())
for op,l,r,x,y in m.get_opcodes():
 if op!='equal':print(l,a[l:r],b[x:y])


