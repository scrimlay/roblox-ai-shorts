from pathlib import Path as P
import hashlib, json, shutil
src=P('review.mp4')
out=P('D:/Shorts/006 - Two Blinks/006 - Two Blinks.mp4')
sha=json.loads(P('audit.json').read_text())['sha256']
assert json.loads(P('gilt-1230.json').read_text())['artifact_sha256']==sha
def digest(p): return hashlib.sha256(p.read_bytes()).hexdigest()
assert digest(src)==sha
if not out.exists():
    with src.open('rb') as r, out.open('xb') as w: shutil.copyfileobj(r,w)
assert digest(out)==sha
print(out,sha,out.stat().st_size)
