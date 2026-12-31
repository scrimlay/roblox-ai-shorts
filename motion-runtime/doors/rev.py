from pathlib import Path
def edit(name,*pairs):
 p=Path(name);s=p.read_text('utf-8-sig')
 for a,b in pairs:
  if a not in s:print('missing',a)
  s=s.replace(a,b)
 p.write_text(s,encoding='utf8')
edit('sets.js',('gold9=surface(0xffba10)','gold9=new T.MeshStandardMaterial({color:0xffdf22,emissive:0xffbd06,emissiveIntensity:.42})'),('const front9=',"""const lights9=lane9.children.filter(o=>o.material===windowMat[0])
const front9="""))
edit('people.js',('lineWidth=3.6','lineWidth=5.8'),('#d99a2b','#552145'),('20,20,0,0,TAU','24,24,0,0,TAU'))
edit('shots.js',('if(p==hall9','''lights9.forEach((o,k)=>o.material=i==3&&u>(k%9)*.095?windowMat[3]:windowMat[0])
 if(p==lane9||p==home9){
 if(i<=5||[16,17,20,21].includes(i)){key.position.set(-1.9,4.9,6);key.intensity=34}
 else {sun.intensity*=.65;hemi.intensity*=.8}}
 if(p==hall9'''),('let a=A(15,0,2.45','let a=A(15,0,6.8'),('face9(a,h,PI','key.position.set(-1.41,4.44,4.22);key.intensity=19;face9(a,h,PI'),('gran9();pip9','pip9'),('4.18,','4.18,'),('2.65+.22','2.15+.22'),('out:[.45,.1]','out:[.92,.1]'),('C(-2.1+u,2,10-u','C(2.65+u,3.3,10-u'),("A(15,-1,4.5","A(15,-1.81,4.5"),('grab9();C(-1,4-3*u','C(-1,4-3*u'),('face9(a,7,PI,.07)','face9(a,7,PI,.07);cam.position.z=max(.84,cam.position.z);cam.lookAt(0,3.2,11-d);cam.updateProjectionMatrix()'),('let d=u*7','let d=u*5.3'),('11-d','12-d'),('gran9();C(2.1,2,5,.36,3,.53,3.62-.57*u,-.11)','C(1.5,1.4,4,.09,.34,1.2,4.96-.65*u,-.11)'),('gran9();let a=A(15,.73,2.35','let a=A(15,1.33,1.98'),('C(-2,4.56,3.5,.11,3.06,.55,4.5-u,.08)','C(-1.32,4,3.5,.11,3.06,.55,5.15-u,.08)'),('C(2,2,8,-.38','C(1,2,10,-.68'),('a.g.position.z+=2.6','a.g.position.z+=1.7'),('C(0,3,6,0,3,-.18,8.64-.48*u)','C(0,3,6,0,3,-.18,9.04-.48*u)'),('let a=A(16,-1.56,1.33,.66','let a=A(16,-1.56,2.33,.66'),('stub9(a,1);C(2,3.4,9-u,-.66,3.15,1.4,7.4-u)','reach(a,1,V(1.51,4.24,1.86));stub9(a,1);C(2,3.4,9-u,-.26,3.15,1.4,8.4-u)'),('i==41||','i==41||'),('0,0,.4,1.3','0,0,.4,1.94'),('v.y+.15','v.y+.37'),('A(15,-2.3,4','A(15,-1.72,4'),('C(-4,3,11','C(-4,3,12'))
import json
w=json.load(open('words.json'))
for j,a in enumerate(w):
 if j and a[1]<=w[j-1][1]:
  a[1]=w[j-1][2]=round((w[j-1][1]+a[2])/2,3);print(a)
json.dump(w,open('words.json','w'))
