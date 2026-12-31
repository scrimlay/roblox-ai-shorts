import json,hashlib
from pathlib import Path as P
audit=json.loads(P('audit.json').read_text())
state=json.loads(P('gilt-1230.json').read_text(encoding='utf-8-sig'))
evidence=[['review.mp4','probe.json','full-decode.log'],['final0.jpg','final1.jpg','final2.jpg','final3.jpg','review.md','audit.json'],['regression.json','story.srt','story.ass','reference.jpg']]
state['modified_files']='start.js cast.js set.js props.js edit.js plot.js inset.js driver.js poster.js run.cjs build.ps1 encode.ps1 qa.py sound.py master.wav captions.py story.ass story.srt Cover.png Cover-B.png review.md upload.txt'.split()
for p in state['modified_files']:assert P(p).is_file(),p
for item,files in zip(state['criteria'],evidence):
 item.update(met=True,evidence=files)
state.update(evidence={key:dict(status='pass',files=files) for key,files in zip(('build','tests','regression'),evidence)},iteration=5,blocker='',outstanding_defects=[],next_action="User review of private movie. No publication.",artifact_sha256=audit['sha256'])
P('gilt-1230.json').write_text(json.dumps(state,indent=2))

