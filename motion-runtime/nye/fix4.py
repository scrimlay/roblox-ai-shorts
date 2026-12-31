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

R(3,("z=3-k*2.4","z=1.8-k*2.2"))
R(8,(" crowdN([[8,-3.2,5.2,.3],[12,3.2,5.2,-.3]],['joy','laugh'],wave1)",""))
R(24,("wren(2.9,2.2","wren(2.3,1.8"))
R(25,("wren(-2.5,1.6","wren(-1.9,1.4"))
open('_nye.js','w',encoding='utf8',newline='\n').write(n);open('_s.js','w',encoding='utf8',newline='\n').write('\n'.join(L))
