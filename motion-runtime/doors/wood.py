from pathlib import Path
p=Path('sound.py')
s=p.read_text('utf8')
s=s.replace('put(at,thud(115,.24)+.44*thud(230,.24)+.52*noise(.24,450,3100)*np.exp(-T(.24)*49),g,pan)','''q=T(.45);r=rng.uniform(.94,1.05)
 x=sum(a*np.sin(6.283*f*q*r)*np.exp(-q*decay) for a,f,decay in [(1,124,16),(.58,210,25),(.51,385,43),(.24,880,68)])
 x+=noise(.45,440,4200)*np.exp(-q*98)*1.75+noise(.45,65,510)*np.exp(-q*18)*.74
 x*=np.clip(q/.001,0,1)
 put(at,x,g,pan);put(at+.081,x,.16*g,-pan);put(at+.158,x,.08*g,-pan)''').replace('.18 if i==45','.245 if i==45').replace('.34/k','.235/k').replace('if i!=57:put','if i not in (57,39):put').replace('1.05,.21','1.05,.31')
p.write_text(s,encoding='utf8')
