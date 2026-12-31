from pathlib import Path as P
import json,hashlib,subprocess,sys
d=json.load(open('../off-town/off.json'));d.update(objective='Meridian 150s character and lighting revision',modified_files=['film.js','world.js','acting.js','direct.js','build.py','strips.py','export.ps1','check.ps1','meridian.mp4'],next_action='Private viewing');json.dump(d,open('meridian.json','w'))
subprocess.run([sys.executable,'D:/RobloxDevelopment/AutonomyGate/verify.py','meridian.json'],check=True)
f=P('D:/Shorts/_Old versions/005 - Meridian.mp4')
with f.open('xb') as out:out.write(P('meridian.mp4').read_bytes())
h=hashlib.sha256(f.read_bytes()).hexdigest();assert h==hashlib.sha256(P('meridian.mp4').read_bytes()).hexdigest()
print(h)
p=P('../../Production Handoff.md');s=p.read_text(encoding='utf-8-sig');p.write_text(s.replace('## Current state','## Current state\n\n'+f'2026-12-30 Short Form Studio. Solstice rated 48. Goal 90 against supplied castle screenshots, preserve narrative and exact audio. Private {f.as_posix()} {h[:12]} under motion-runtime/meridian. See review.md for checks and limitations. Rebuild via build.py using ../solstice/film.js as base. No publishing. Next review contact continuity per review.md.\n\n### Earlier versions',1),encoding='utf8')
p=P('D:/HermesBrain/Memory/PROJECT_INDEX.md');s=p.read_text(encoding='utf-8-sig');assert '| Short Form Studio |' in s;p.write_text('\n'.join(f'| Short Form Studio | D:/ContentStudio/ShortFormStudio-v1 | {f.as_posix()} | {h[:12]} Meridian | Production Handoff.md in root |' if l.startswith('| Short Form Studio |') else l for l in s.splitlines())+'\n',encoding='utf8')
with open('D:/HermesBrain/Projects/AI Development Studio/Development Lessons.md','a',encoding='utf8') as out:out.write('\nShorts 2026-12-30. Drive a shared cape from both arm endpoints after posing. Use 8 samples across each action to catch missed contact. Adjust focus for crowd close-ups separately.\n')


