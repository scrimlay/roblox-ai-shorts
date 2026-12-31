import re
n=open('_nye.js',encoding='utf8').read();s=open('_s.js',encoding='utf8').read()
def N(a,b):
 global n
 assert n.count(a)==1,(n.count(a),a);n=n.replace(a,b)
L=s.split('\n')
def R(k,*prs):
 global L
 i=next(i for i,l in enumerate(L) if l.startswith(f'// {k} '));j=i+1
 while j<len(L) and not L[j].startswith('// ') and L[j].strip()!=']':j+=1
 t='\n'.join(L[i:j])
 for a,b in prs:
  assert t.count(a)==1,(k,t.count(a),a);t=t.replace(a,b)
 L[i:j]=t.split('\n')

R(21,("m.x-1.0,j)","m.x-2.35,j)"),("m.z+.75,j),lerp(2.2,1.75,j)","m.z+.5,j),lerp(2.2,1.0,j)"),("V(n?-.15:.3,n?.35:-.2,n?1.05:-.7)","V(n?-1.5:-.55,n?.5:0,n?-.3:1.6)"),("track(-.2,m.z","track(-.6,m.z"))
R(22,("wren(m.x-1.15,m.z+.85","wren(m.x-2.35,m.z+.7"),("V(n?-.1:.4,.3*n,n?1.05:-.6)","V(n?-1.5:-.6,.3*n,n?-.2:1.6)"),("a:-.55","a:-.7"))
R(24,("wren(1.7,2.4,PI-.35","wren(2.9,2.2,-.5"),("A(6,-4.8,1.4,2.4,'shock',{y:bn*.7});A(3,5.2,.8,-2.4,'shock',{y:bn*.6});",""),("17.5-2*v","18.5-1.5*v"))
R(25,("20+40*o","20+12*o"),("wren(-1.6,1.2,PI-.5","wren(-2.5,1.6,.85"),("12.5-2.6*v","14.5-2*v"))
R(33,("17-2.2*v","18.5-1.6*v"))
R(38,("put(crate,.1,0,-.3,0,0,0,1.35)","put(crate,.35,0,-.3,0,0,0,1.6)"),("baby(1.6,","baby(2.1,"),("wren(-1.45,","wren(-1.35,"),("A1:[1.2,.4,0,.8]}}".replace("}}","}"),"A1:[.8,.1,.4,1.5]}"),("A1:[2.4,.5,0,.4]","A1:[.9,.1,.4,1.6]"),("A1:[1.4,.4,0,.5]","A1:[.9,.1,.4,1.4]"),("A1:[1.5,.8,0,.3]","A1:[1,.1,.4,1.6]"),(",.1,3,0,8.8-.8*v",",.3,3,0,10-.8*v"))
open('_nye.js','w',encoding='utf8',newline='\n').write(n);open('_s.js','w',encoding='utf8',newline='\n').write('\n'.join(L))
