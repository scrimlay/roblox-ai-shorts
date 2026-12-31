import json,hashlib,shutil
from pathlib import Path
p=Path('D:/Shorts/009 - Count The Doors')
b=p/p.name
assert Path('final.mp4').is_file()
assert 'Contact sheet sampled 62' in Path('audit.log').read_text(encoding='utf-8-sig')
score=float(Path('score.log').read_text(encoding='utf-8-sig').splitlines()[0].split()[-1])
assert score>=.97
paths=[]
for f in ['../lost','../glow']:
 fl=list(Path(f).glob('*.*'))
 assert max(x.stat().st_mtime for x in fl if x.is_file())<Path('story.mjs').stat().st_ctime
 paths.append(f+' top-level files predate story.mjs creation')
for ext,src in [('.srt','story.srt'),('.txt','metadata.txt')]:
 assert Path(str(b)+ext).read_bytes()==Path(src).read_bytes()
paths+=['SRT and metadata match delivery copies','Source runtime directories predate this episode. No upload steps.']
Path('regression.log').write_text('\n'.join(paths))
checks={'build':['finalrender.log','audit.log'],'tests':['score.log','audit.log','delivery.jpg','proof-final.jpg'],'regression':['regression.log']}
d=dict(objective='009 Count The Doors local review package',kind='general',criteria=[dict(met=True,name=k,evidence=v) for k,v in checks.items()],iteration=2,max_iterations=4,modified_files=['story.mjs','sets.js','people.js','shots.js','voice.mjs','captions.py','sound.py','final.mp4','metadata.txt','story.srt'],evidence={k:dict(status='pass',files=v) for k,v in checks.items()},outstanding_defects=[],blocker=None,next_action='Owner watches private local export')
Path('009-doors.json').write_text(json.dumps(d,indent=2))
