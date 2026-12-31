from pathlib import Path as P
s=P('../off-town/film.js').read_text()
s=s[:s.index('function actor')]+P('rig.txt').read_text()+s[s.index('function paint'):]
s=s[:s.index('const girl=')]+"""
const girl=actor(0),kit=actor(1),boy=actor(2),ma=actor(3),cast=[girl,kit,boy,ma]
let crowdList=[]
for(let k=0;k<22;k++){
 let rig=actor(4+k),a=rig.g;crowd.add(a);a.position.set((k%11-5)*3.78,0,-7.7-3.7*Math.floor(k/11));a.limbs=rig.arms;a.rig=rig;crowdList.push(a)
}
"""+s[s.index('let cape='):]
s=s.replace('-.71+.12*sin(t*5+k)','-.03+.02*sin(t*5+k)').replace('.08*sin(t*3+k)','.012*sin(t*3+k)').replace('o=>o.rotation.x=0','o=>o.rotation.set(0,0,0)').replace('g.visible=true;g.position.set(x,y+.037*b,z)','a.worry=worry;g.visible=true;g.position.set(x,y+.017*b,z)').replace('1024,1024','2048,2048').replace('0xff9551,117','0xffb976,36').replace('0xfff1dd,0xceadff,1.44','0xfffaff,0xfabda5,1.61').replace('0xffdfa4','0x79cafa').replace('0xffe4bf','0xbfe6ff').replace('0xf9b98a','0xe8c497').replace('0xffd6a5','0xffefd4')
s=s.replace('1024,1024','2048,2048').replace('810,1440','900,1600').replace('0xffdfa4','0x80c6ff').replace('1.5,-.28','1.5,-.28')
s=s.replace('window.frame=t=>',P('town.txt').read_text()+'\nwindow.frame=t=>').replace('r.render(s,cam);',P('move.txt').read_text()+'\nr.render(s,cam);')
P('film.js').write_text(s)
