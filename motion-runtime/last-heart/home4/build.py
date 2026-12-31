from pathlib import Path
s=Path('../cinema3/film.js').read_text()
s=s[:s.index('function breakfast')].replace('864,1536','720,1280').replace('[mia,leo,dad,twin]','[mia,leo,dad,twin,mom]').replace('window.frame',Path('set.js').read_text()+'\nwindow.frame')
s=s[:s.index('const cuts=')]+'const cuts=times\n'+s[s.index('let i=cuts.'):]
Path('film.js').write_text(s+Path('action.js').read_text())
