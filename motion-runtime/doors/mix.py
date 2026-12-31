from pathlib import Path
s=Path('../lost/sound.py').read_text('utf-8-sig')
s=s[:s.index('# rain')]+"""
def knock(at,g=.18,pan=0):
 put(at,thud(115,.24)+.44*thud(230,.24)+.52*noise(.24,450,3100)*np.exp(-T(.24)*49),g,pan)
for i in (1,4,14,24,27,36,39,45,47,55):
 put(B(i,.02),thud(54,.75),.21);put(B(i)-.32,whoosh(.46,130,1420),.092)
for i in (2,3,22,45,46,59):
 for k in range(5):knock(B(i,k*.187),.18 if i==45 else .06,.65*(-1)**k)
for i in (5,28,30,32,33,39,51,57):
 a,b=map(lambda t:int(t*S),C[i:i+2]);x=v[a:b].copy()
 for k in range(1,5):put(C[i]+.087*k,x,.34/k,(-1)**k*.63)
 if i!=57:put(C[i],np.interp(np.arange(0,len(x),.943),np.arange(len(x)),x),.21)
for i,j in [(0,6),(14,16),(23,39),(42,55)]:
 d=C[j]-C[i];put(C[i],pad([73,74.2,110],d),.06,0,bed);put(C[i],noise(d,180,1320)*env(d,.4,.8),.026,0,bed)
for k,f in enumerate([329,392,329,307]):
 q=T(.86);put(C[26]+k*.64,np.sin(6.283*f*q+.3*np.sin(q*30))*env(.86,.15,.29),.044,-.3)
for i in (16,21,54):
 for k in range(4):put(B(i,.16+.136*k),whoosh(.22,850,6400),.097,.32)
for i in (14,26,34,44):
 q=T(.84);put(B(i,.16),np.sin(6.28*(320*q-98*q*q)+2*np.sin(38*q))*env(.84,.12,.4),.031)
for k in range(8):put(B(36,k*.109),thud(380,.13),.08,k/5-.75)
for i in (9,10,19,41,58,61):put(B(i,.42),pluck(740),.069)
spark(B(55,.36));put(C[55],whoosh(1.32),.14)
for start,end in [(20,24),(27,35),(37,40),(50,54)]:
 for at in np.arange(C[start],C[end],.75):put(at,thud(900,.088)*np.exp(-T(.088)*56),.032,.58)
knock(C[-1]-1.05,.21,.42)
""" +s[s.index('# music follows'):]
s=s[:s.index('K=[')]+"""K=[(C[i],a) for i,a in [(0,.024),(4,.01),(5,.002),(7,.023),(9,.032),(13,.012),(17,.024),(22,.014),(24,.003),(26,0),(28,.008),(34,.004),(37,.009),(38,0),(40,0),(41,.024),(43,.013),(46,.024),(50,.006),(54,0),(55,0),(57,.017),(58,.036),(61,.03)]]+[(C[-1]-1.4,0)]
"""+s[s.index('lvl='):]
Path('sound.py').write_text(s,encoding='utf8')
