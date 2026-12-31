from pathlib import Path as P
import json,hashlib,subprocess,sys
d=json.load(open('../off-town/off.json'));d.update(objective='Solstice 150s character and lighting revision',modified_files=['film.js','rig.txt','move.txt','town.txt','build.py','upgrade.py','render.ps1','verify.ps1','video.mp4'],next_action='Private viewing');json.dump(d,open('solstice.json','w'))
subprocess.run([sys.executable,'D:/RobloxDevelopment/AutonomyGate/verify.py','solstice.json'],check=True)
f=P('D:/Shorts/_Old versions/005 - Solstice.mp4')
with f.open('xb') as out:out.write(P('video.mp4').read_bytes())
h=hashlib.sha256(f.read_bytes()).hexdigest();assert h==hashlib.sha256(P('video.mp4').read_bytes()).hexdigest()
print(h)
p=P('../../Production Handoff.md');s=p.read_text(encoding='utf-8-sig');p.write_text(s.replace('## Current state','## Current state\n\n'+f'2026-12-30 Short Form Studio. Rejected daybreak grid. Private {f.as_posix()} {h[:12]} under motion-runtime/solstice. See review.md for checks and limitations. Rebuild via build.py (upgrade.py already applied). No publishing. Next private viewing.\n\n### Earlier versions',1),encoding='utf8')
p=P('D:/HermesBrain/Memory/PROJECT_INDEX.md');s=p.read_text(encoding='utf-8-sig');assert '| Short Form Studio |' in s;p.write_text('\n'.join(f'| Short Form Studio | D:/ContentStudio/ShortFormStudio-v1 | {f.as_posix()} | {h[:12]} Solstice | Production Handoff.md in root |' if l.startswith('| Short Form Studio |') else l for l in s.splitlines())+'\n',encoding='utf8')
with open('D:/HermesBrain/Projects/AI Development Studio/Development Lessons.md','a',encoding='utf8') as out:out.write('\nShorts 2026-12-30. Check close-up eyes, profile bangs and rear hair coverage before rendering. A pose grid hid rear scalp gaps. Check audio tail before trimming to exact runtime.\n')
