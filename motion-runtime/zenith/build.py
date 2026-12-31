from pathlib import Path as P
s=P('../meridian/film.js').read_text()
s=s.replace('dome.position.copy(cam.position)',P('performance.js').read_text()+'\ndome.position.copy(cam.position)').replace('window.frame=t=>',P('extras.js').read_text()+'\nwindow.frame=t=>')
s=s.replace('let z=dist*','let z=dist*').replace('7.7-3.7','7.7-3.7')
P('film.js').write_text(s)
