from pathlib import Path
p=Path('captions.py')
s=p.read_text('utf-8-sig').replace('min(C[k+1],q[-1][2]+.25)','min(C[k+1],next((r[1] for r in W if r[3]>k),C[-1]),q[-1][2]+.25)')
p.write_text(s,encoding='utf8')
exec(s)
import json
exec('srt='+open('audit.py').read().split('srt=')[1].split('thumb=')[0])
