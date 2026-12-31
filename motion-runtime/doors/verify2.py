from pathlib import Path
p=Path('verify.py')
s=p.read_text('utf-8-sig')
s=s[:s.index('segs,_')]+"""import numpy as np,wave
with wave.open(sys.argv[1]) as f:
 x=np.frombuffer(f.readframes(f.getnframes()),'<i2').astype('f4')/32768
cuts=json.load(open('cuts.json'));segs=[]
for k in range(0,62,6):
 y=x[round(cuts[k]*16000):round(cuts[min(62,k+6)]*16000)]
 q,_=model.transcribe(y,language='en',beam_size=5,condition_on_previous_text=False,initial_prompt='The characters are Pip, Gran and Mum.')
 segs.extend(q)
"""+s[s.index("a=' '.join"):]
s=s.replace("a,b=map(norm,[a,b]);","""print('character similarity',difflib.SequenceMatcher(None,' '.join(norm(a)),' '.join(norm(b)),autojunk=False).ratio(),file=sys.stderr)
a,b=map(norm,[a,b]);""")
p.write_text(s,encoding='utf8')
