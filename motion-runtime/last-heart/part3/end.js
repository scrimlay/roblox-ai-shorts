dad.g.visible=board.visible=ring.visible=false
moon.visible=false
let flash=[19,20.3,25.75,26.28,30.85,31.48].some(x=>t>x&&t<x+.29)
lamp.intensity=flash?95:0;orb.material=flash?mats[[white,true]]:mats[[0xfff4c7,true]]
orb.scale.setScalar(flash?2.18:1.42)
if(i==0||i==1||i==11){cell(i==0?-.96:0,.67,1,i==0?.64:1);camera(0,.79,i==0?9.8-p:9.7-p)
if(i==0)pose(mia,.76,-.05,0,.86,-.28,1,1,0)
if(i==11){show(ring,0,1.35,1.59,flash?1.3:.72);ring.rotation.z=t}}
else if(i==2||i==3){pose(dad,-1.14,0,0,1,.45,0,.32,1.65+.36*b);pose(mia,1.13,0,0,.94,-.55,0,1,0);camera(i==2?0:1.03,1,i==2?12-p:7.3-p)}
else if(i==4||i==6||i==12||i>=14){pose(dad,0,0,0,1,.3*(1-p),1,.9,1.1);camera(0,1.32,7.1-p)
if(i>=14){let turn=i==15?smooth(p*2.2):0;show(board,0,.26-(i==14?2.2*(1-smooth(p*1.64)):0),1.19);board.rotation.y=PI*turn;camera(0,.62,10.9-.52*p);U=0}
}
else if(i==5||i==10){pose(mia,0,0,0,1,.25-.57*p,1,1,.47);camera(0,1.3,7-p);mia.jaw.scale.y*=1.28}
else if(i==7){pose(leo,0,0,0,1,-.32,1,2.6,0);camera(0,1,8.3-p)}
else {camera(0,2.41,4.48-p,-3.2);if(flash){show(ring,0,2.41,-2.17,1+p*.34)}}
cam.position.set(X+U+.16*sin(t),Y+.17,Z+D)
cam.lookAt(X,Y,D);cam.rotation.z=i>=14?0:.028*sin(t*3)
r.render(s,cam);return r.domElement.toDataURL('image/jpeg',.94)
}
