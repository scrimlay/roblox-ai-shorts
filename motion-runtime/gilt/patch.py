from pathlib import Path
p=Path('props.js')
p.write_text(p.read_text(encoding='cp1252').replace(chr(162),r'\u25cf'),encoding='utf-8')
a=Path('revise.py').read_text(encoding='utf-8-sig')
exec(a[:a.index('mod("run.cjs')] +a[a.index('mod("props.js'):])
