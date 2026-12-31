from pathlib import Path as P
import json,hashlib
sha=json.loads(P('audit.json').read_text())['sha256']
out='D:/Shorts/006 - Two Blinks/006 - Two Blinks.mp4'
assert hashlib.sha256(P(out).read_bytes()).hexdigest()==sha
note=P('../../Production Handoff.md')
idx=P('D:/HermesBrain/Memory/PROJECT_INDEX.md')
lessons=P('D:/HermesBrain/Projects/AI Development Studio/Development Lessons.md')
read=lambda p:p.read_bytes().decode('utf-8')
nl=lambda x:'\r\n' if '\r\n' in x else '\n'
a,b,c=[read(p) for p in (note,idx,lessons)]
old='| Short Form Studio | D:/ContentStudio/ShortFormStudio-v1 | D:/Shorts/005 - Zenith/005 - Zenith.mp4 | 411240a8cc4c Zenith | Production Handoff.md in root |'
new=f'| Short Form Studio | D:/ContentStudio/ShortFormStudio-v1 | {out} | {sha[:12]} Two Blinks | Production Handoff.md in root |'
assert b.count(old)==1
assert a.count('## Current state')==1 and a.count('### Earlier versions')>=1
prev=a.split('## Current state',1)[1].split('### Earlier versions',1)[0].strip()
assert prev.startswith('2026-12-30 Short Form Studio. Meridian')
state=f"""2026-12-30. Two Blinks. Private verified export {out} (SHA-256 {sha}). Use motion-runtime/gilt for the current source, review.md, build.ps1, qa.py, story.srt, covers and upload.txt. Preserve Zenith separately. Do not resume the rejected echo grid.
Rebuilt the visuals for the existing narrated story using 24 screenshots of https://www.youtube.com/shorts/cC5uQ2a7f24 in gilt/Penny Machine frames and reference.jpg. Use the reference for lighting, simple face decals, staging and camera angles. Original 3D scenes, user-supplied music, two revised glass effects.
Headless GPU render, full FFmpeg decode, 150 s at 1080 × 1920 and 30 fps. Inspected samples from all 65 beats, verified 445 caption words and heard the whole first soundtrack plus revised sections. Gate passed. No real-time watch, phone check or similarity score. Crowd timing can repeat. Next step is user review. No posting. Check publishing rights before release."""
lesson="Shorts 2026-12-30. Check the line of sight from the final camera during contact. A foreground arm hid the duck even when the poses lined up. Listen through the encoded effects too. Loudness checks missed two noisy glass hits."
assert lesson not in c
a2=a.replace('## Current state'+a.split('## Current state',1)[1].split('### Earlier versions',1)[0]+'### Earlier versions',('## Current state\n\n'+state+'\n\n### Earlier versions\n\n').replace('\n',nl(a))+prev)
b2=b.replace(old,new)
c2=c+('' if c.endswith('\n') else nl(c))+nl(c)+lesson+nl(c)
for p,base,updated,marker in [(note,a,a2,sha),(idx,b,b2,new),(lessons,c,c2,lesson)]:
 assert read(p)==base and updated.count(marker)==1
 p.write_bytes(updated.encode('utf-8'))
 assert read(p)==updated
 print(p.resolve().name,'verified',marker[:28])

