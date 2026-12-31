from pathlib import Path
import hashlib,shutil
out=Path('D:/Shorts/009 - Count The Doors/009 - Count The Doors.mp4')
if not out.exists():shutil.copyfile('final.mp4',out)
digest=lambda p:hashlib.sha256(Path(p).read_bytes()).hexdigest()
sha=digest(out);assert sha==digest('final.mp4')
score=float(Path('score.log').read_text(encoding='utf-8-sig').splitlines()[0].split()[-1])
p=Path('../../Production Handoff.md')
s=p.read_bytes().decode('utf8')
a=s.index('METHOD: read');b=s.index('2026-12-31. 008 Blackout',a)
s=s[:a]+f"""2026-12-31 • 009 Count The Doors • local review only. Read “How to make an In My Town video.md” first.
Root D:/ContentStudio/ShortFormStudio-v1, source motion-runtime/doors, delivery D:/Shorts/009 - Count The Doors/009 - Count The Doors.mp4 SHA256 {sha}. SRT, TXT and thumbnail alongside. Nothing uploaded.
New Pip 15, Gran 16, Mum 17, neighbour 18. Fridge joke exposes the false voice. 134.1 s, 4023 frames. Local Three.js / headless Chrome GPU. Use current cuts, words, voice.npy, speech, mum JPGs and JS directly. Do not rerun migration scripts. Full rebuild in doors with W=1080 node run.cjs finalframes 0 4023, then finish.ps1. sound.py is the final mix.
Checks in doors: three proofs/beat, repairs (detail.jpg, hug.jpg), rig scan clips.json (body volumes only), full decode and levels audit.log, delivery.jpg, script captions, Whisper {score:.2%} normalized word similarity, names supplied, six-line chunks. Gran recognition and hand contacts imperfect. Sampled frames/audio, no real-time watch. Music rights unchecked. Next owner review, ask before posting.

### Earlier versions

"""+s[b:]
p.write_bytes(s.encode('utf8'))
idx=Path('D:/HermesBrain/Memory/PROJECT_INDEX.md')
s=idx.read_bytes().decode('utf8');old=next(l for l in s.splitlines() if l.startswith('| Short Form Studio |'))
s=s.replace(old,f'| Short Form Studio | D:/ContentStudio/ShortFormStudio-v1 | {out.as_posix()} | 009 {sha[:12]} local only, owner review next. 008 public, do not reupload. Pin pending verification. | Production Handoff.md in root |')
idx.write_bytes(s.encode('utf8'))
with Path('D:/HermesBrain/Projects/AI Development Studio/Development Lessons.md').open('a',encoding='utf8') as f:f.write('\n- 2026-12-31 Shorts: cap every SRT and ASS cue at the next rounded start. Update the Three.js camera world matrix before unprojecting doorway props, or random-access proofs differ from sequential renders. Check body intersections again after pose edits.\n')
print(sha,out.stat().st_size)
