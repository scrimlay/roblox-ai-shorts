from pathlib import Path
import json,shutil,numpy as np
exec(open('rev.py',encoding='utf-8-sig').read().split("edit('sets.js'")[0])
for j in (1196,1242):shutil.copy(f'frames/{j}.jpg',f'mum{j}.jpg')
edit('sets.js',("note9=label9(hall9,0,3,-.18","note9=label9(hall9,0,3,-.106"))
with open('sets.js','a') as p:p.write("""
const panel9=box(hall9,0,3,-.18,5,2.42,.118,walnut,.052)
const albums9=[]
for(let j of [1196,1242]){
 let tex=await new T.TextureLoader().loadAsync('/mum'+j+'.jpg');tex.colorSpace=T.SRGBColorSpace
 let pic=unit9();albums9.push(pic)
 box(pic,0,0,0,3.18,5.41,.16,walnut,.07)
 box(pic,0,0,.1,2.98,5.2,.06,brass)
 box(pic,0,0,.16,2.88,5.1,.06,ivory)
 plane(pic,0,.08,.21,2.66,4.73,tex)
}
""")
edit('shots.js',("note9.visible=","panel9.visible=note9.visible="),("flash9,\n()=>{A(17,-.65,2,.43,'laugh',{arm:[.22,1.22],out:[0,.92]});C(3,3.56,9-u,1.12,3,2,9-u)},","""()=>{put(albums9[0],-1.68,3.77,.63,0,0,-.065);C(-3+u,4,7,-1.68,3.82,.88,6.17-.55*u)},
()=>{put(albums9[1],-1.68,3.77,.63,0,0,.048);C(-.63-u,3.71,8,-1.68,3.82,.88,5.92+.56*u)},"""),('2.5-1.52*u','2.5-1.16*u'),('stepFor(1.52*u','stepFor(1.16*u'),("frontShot9(-1.4,3,9.7","frontShot9(-.74,3,10.2"),("A(15,.12,4-2*u","A(15,.12,4-2*u"),("frame9[j].rotation.y=ang","frame9[j].rotation.y=ang"))
edit('mix.py',('knock(C[-1]',"""for start,end in [(20,24),(27,35),(37,40),(50,54)]:
 for at in np.arange(C[start],C[end],.75):put(at,thud(900,.088)*np.exp(-T(.088)*56),.032,.58)
knock(C[-1]"""))
extra={1:11,4:8,7:10,13:10,15:10,18:9,23:8,24:9,26:14,27:8,29:10,31:7,34:10,35:8,36:12,38:14,39:10,43:12,44:9,51:10,52:9,53:7,54:10,55:7,56:12,57:7,58:12}
for f in ['cuts.json','words.json','speech.json','voice.npy']:shutil.copy(f,'first-'+f)
c=json.load(open('cuts.json'));w=json.load(open('words.json'));v=np.load('voice.npy');l=json.load(open('speech.json'))
n=0
for k in range(62):
 for a in w:
  if a[3]==k:
   for j in (1,2):a[j]=round(a[j]+n/30,3)
 m=extra.get(k,0);at=round(c[k+1]*30)+n;l[at:at]=[0]*m;v=np.insert(v,at*800,np.zeros(m*800));n+=m;c[k+1]+=n/30
for f,a in [('cuts',c),('words',w),('speech',l)]:json.dump(a,open(f+'.json','w'))
np.save('voice.npy',v);print(len(l),c[-1])
edit('finish.ps1',('frames/','finalframes/'),('Get-ChildItem frames','Get-ChildItem finalframes'),('3759.jpg',str(len(l)-1)+'.jpg'),('3760',str(len(l))),('review.mp4','final.mp4'))
