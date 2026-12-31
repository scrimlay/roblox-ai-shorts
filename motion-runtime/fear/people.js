// One classic block rig. Everything soft (hair, beards) is shaped outside the body, and hangs from its own pivot.
const hues={skin:['#ffc593','#f2ad82','#ffc593','#8d5136','#dca078','#ffcf9f','#c07a4b','#f1b789','#a4673f','#ffbf88','#9c6340','#ffce9c','#9c6340','#ffd9bd','#c98a5e','#ffd2ad','#f6bd95','#ffc9a8'],
 top:['#fff0d2','#3f6b3f','#fff0d8','#f7f1e4','#2b5f9e','#6b4297','#c43c35','#27466e','#ef7fa4','#232230','#8f7fd0','#c9252f','#2f7a5c','#1f8a86','#8fd6c4','#3f8f6a','#b79ad6','#fbf7ee'],
 leg:['#2f64a8','#4b3426','#f0b52c','#4a4f63','#e9e2d0','#4a2f73','#3a2c2a','#1f3658','#7b4a86','#191922','#2c3350','#22345f','#7a3f5e','#c9803a','#8fd6c4','#36507e','#5a3f7a','#fbf7ee'],
 boot:['#d63a36','#241914','#a4553a','#2b2430','#54331f','#2a1f45','#6e4424','#191722','#f2efe6','#0f0f16','#f0ece2','#f7f7f7','#5a3424','#7a2f3c','#ffffff','#e0382f','#f08aa8','#1a1620']}
hues.skin.push('#ffd0a1','#f6b380','#a56442')
hues.top.push('#ffca06','#142e51','#aa2757')
hues.leg.push('#24365a','#38465a','#3a243a')
hues.boot.push('#ed1935','#23182a','#15162a')
const faceCache=new Map()
function face(id,emotion,lip,blink,gaze,tear){
 let key=[id,emotion,lip,!!blink,gaze,tear].join();if(faceCache.has(key))return faceCache.get(key)
 let m=paint(576,384,c=>{
 c.scale(3,3);const ink='#130d18',pale='#fff8e4',sad=['sad','cry','worry','panic'].includes(emotion),rage=emotion=='rage',wide=emotion=='wide',mad=emotion=='mad'||rage,laugh=emotion=='laugh',shock=emotion=='shock'||emotion=='panic'||wide,old=id==1
 for(let j of [-1,1]){dot(c,96+j*51,80,12,7,'#ff5a4a2c')
 c.save();c.translate(96+j*29,56);c.scale(j,1)
 let tilt=sad?.36:mad?-.44:-.05
 c.save();c.translate(0,shock?-31:old?-27:-25);c.rotate(tilt);if(old)stroke(c,'M-15 1Q-3 -6 15 1','#f4f0e6',9);else if(emotion!='smile'||id==2)stroke(c,'M-11 0Q0 -5 12 1',ink,4.6);c.restore()
 if(blink||laugh)stroke(c,laugh?'M-11 3Q0 -11 11 3':'M-11 0Q0 6 11 0',ink,5)
 else if(rage||wide){dot(c,0,2,rage?18:21,rage?17:25,ink);dot(c,0,2,rage?15.4:18.4,rage?14.4:22.4,'#fff');let jx=1.6*sin(gaze*9);dot(c,gaze*j*5+jx,3,rage?6:6.5,rage?7:7.5,ink);dot(c,gaze*j*5+jx-1.6,1,2,2.2,'#fff');if(rage)fill(c,'M-24 -20L16 -4L18 -22Z',hues.skin[id])}
 else{let e=shock?1.16:1,h=mad||emotion=='smug'?.7:1;c.save();c.translate(gaze*j*5,0);dot(c,0,0,10.5*e,15.5*e*h,ink);dot(c,-j*3.2,-6*h,3.3,4*h,'#fff');dot(c,j*3,6*h,1.8,2,'#ffffffaa');c.restore()
 if(id==2||id==12||id==14||id==16)for(let q of [0,1])stroke(c,'M'+(9+q*2)+' '+(-9+q*7)+'l7 '+(-4+q*2),ink,3)}
 if(old){c.lineWidth=3.6;c.strokeStyle='#d99a2b';c.beginPath();c.ellipse(0,0,20,20,0,0,TAU);c.stroke();stroke(c,'M20 -3L45 -7','#d99a2b',3.4);stroke(c,'M-20 0L-29 -2','#d99a2b',3.4);fill(c,'M-9 -13L-2 -15L-13 6L-15 0Z','#ffffff55')}
 if(id==15||id==18)for(let[a,b]of[[8,25],[16,29],[23,24],[14,21]])dot(c,a,b,2,2,'#d9763a');if(id==17&&j==1){c.lineWidth=4.5;c.strokeStyle='#d99a2b';c.beginPath();c.ellipse(0,0,21,22,0,0,TAU);c.stroke();stroke(c,'M14 17Q26 40 40 44','#d99a2b',2.4)}
 if(id==13){c.lineWidth=4;c.strokeStyle='#2e9a4e';c.beginPath();c.ellipse(0,0,19,20,0,0,TAU);c.stroke();stroke(c,'M-19 -2L-29 -3','#2e9a4e',4);for(let[a,b]of[[8,27],[16,31],[23,25]])dot(c,a,b,1.8,1.8,'#c9703a')}
 if((wide)&&j==1){fill(c,'M44 -34Q54 -16 50 -8Q44 0 38 -8Q36 -16 44 -34','#8fdcff');dot(c,42,-12,2,4,'#fff')}if(rage&&j==1){stroke(c,'M34 -38l6 8l8 -3M36 -22l5 -8',  '#c3222b',4)}
 if(tear){let fall=(tear%4)*8;dot(c,3,16,8,3.6,'#7fd8ff');dot(c,4,24+fall,4,6.5,'#9be5ff');dot(c,3,22+fall,1.4,2,'#fff')}
 c.restore()}
 const open=(w,h,y=80)=>{if(sad)h=max(h,17);let d=`M${96-w} ${y}Q96 ${y+(sad?-9:5)} ${96+w} ${y}Q${96+w*.86} ${y+h} 96 ${y+h}Q${96-w*.86} ${y+h} ${96-w} ${y}`;if(sad)d=`M${96-w} ${y+h*.85}Q96 ${y-h*.75} ${96+w} ${y+h*.85}Q96 ${y+h*.75} ${96-w} ${y+h*.85}Z`;fill(c,d,ink);c.save();c.clip(new Path2D(d));dot(c,96,y+h,w*.7,h*.45,'#ee4550');if(h>14&&!sad)dot(c,96,y-3,w*.8,6,pale);c.restore()}
 if(lip==5){dot(c,96,98,23,23,ink);dot(c,96,111,15,8,"#f85a54")}else if(lip==1)open(15,14);else if(lip==2)dot(c,96,87,8,8,ink);else if(lip==3)open(17,9);else if(lip==4)open(19,25,78)
 else if(rage){const m='M62 114Q58 78 96 72Q134 78 130 114Q96 100 62 114Z';fill(c,m,ink);stroke(c,m,ink,5);c.save();c.clip(new Path2D(m));dot(c,96,108,24,12,'#ee4550');fill(c,'M56 70H136V84Q96 78 56 84Z',pale);for(let x of [76,88,104,116])stroke(c,`M${x} 72v11`,'#130d1866',1.6);fill(c,'M60 118L66 104L76 108L80 118ZM132 118L126 104L116 108L112 118Z',pale);c.restore()}else if(wide){fill(c,'M80 92Q88 84 96 90Q104 84 112 92Q104 104 96 100Q88 104 80 92',ink)}else if(laugh)open(29,31,76);else if(emotion=='joy')open(23,23,78);else if(emotion=='panic'){let d='M73 101Q96 62 119 101Q96 92 73 101Z';fill(c,d,ink);c.save();c.clip(new Path2D(d));dot(c,96,100,14,8,'#ee4550');c.restore()}else if(shock)dot(c,96,92,8.5,12,ink)
 else if(emotion=='grit'){fill(c,'M72 80Q96 74 120 80Q121 97 96 97Q71 97 72 80',ink);fill(c,'M76 83Q96 78 116 83L115 92Q96 94 77 92Z',pale);for(let x of [86,96,106])stroke(c,'M'+x+' 81v12',ink,1.6)}
 else stroke(c,emotion=='smile'?'M70 80Q96 108 122 80':emotion=='smug'?'M78 91Q104 97 122 79':sad?(emotion=='cry'?'M72 97Q80 84 88 92Q96 84 104 92Q112 84 120 97':'M76 96Q96 80 116 96'):mad?'M76 95Q96 82 116 95':'M81 88Q96 91 111 88',ink,5.6)
 });faceCache.set(key,m);return m
}
function cloth(id,part,front){
 const arm=part==1,leg=part==2,w=part?256:512,top=hues.top[id],low=hues.leg[id],boot=hues.boot[id],skin=hues.skin[id],gold='#ffc84f'
 return mat(0xffffff,.86,0,paint(w,512,c=>{
 const R=(x,y,a,b,v)=>{c.fillStyle=v;c.fillRect(x,y,a,b)},L=(p,v,q)=>stroke(c,p,v,q)
 const buttons=(x,ys,v)=>{for(let y of ys){dot(c,x,y+3,13,13,'#0006');dot(c,x,y,12,12,v);dot(c,x-3,y-4,4,3,'#fff9');dot(c,x-3,y+2,2,2,'#0008');dot(c,x+4,y+2,2,2,'#0008')}}
 const pocket=(x,y,a,b,v)=>{R(x,y,a,b,v);c.setLineDash([9,7]);L(`M${x+5} ${y+8}h${a-10}v${b-16}h${10-a}Z`,'#ffe9b588',3);c.setLineDash([])}
 R(0,0,w,512,leg?low:top)
 if(id===18&&!leg){
  R(0,0,w,512,'#fff8df')
  for(let y=0;y<512;y+=104)R(0,y,w,48,'#c32038')
  if(arm){R(0,369,w,40,'#901932');R(0,409,w,103,skin)}
  else R(0,470,w,42,'#901932')
  return
 }
 if(leg){
 if(id==4)for(let y=0;y<360;y+=9999)R(0,0,w,380,low)
 R(w/2-2,0,4,370,'#0002');R(0,366,w,146,boot);R(0,360,w,20,id==0?'#ff8a72':'#0005');R(0,478,w,34,'#14101a')
 if(front){for(let y of [398,420,442])L(`M84 ${y}L172 ${y+10}`,id==0?'#fff':'#ffffff66',6);if(id==0||id==6){R(58,140,96,88,id==0?'#e8b53a':'#8a3a2c');c.setLineDash([8,7]);L('M58 140h96v88h-96Z','#fff8',4);c.setLineDash([])}}
 if(id==1)R(0,0,w,214,top),R(0,206,w,8,'#24401f')
 if(id==2||id==5||id==8)R(0,0,w,236,id==2?'#f0b52c':low),R(0,224,w,12,'#fff7'),R(0,236,w,130,id==8?'#fbeee6':skin)
 }else if(arm){
 if(id==0||id==4)for(let y=18;y<390;y+=58)R(0,y,w,27,id==0?'#d8413c':'#fff')
 if(id==6)for(let q=0;q<400;q+=64){R(0,q,w,18,'#2a191b99');R(q,0,18,400,'#2a191b66')}
 if(id==11)R(0,0,w,512,'#f7f3ea'),R(0,320,w,14,'#c9252f');if(id==10)for(let y=0;y<390;y+=22)L(`M0 ${y}q16 9 32 0t32 0t32 0t32 0t32 0t32 0t32 0t32 0`,'#7565b8',5);if(id==13)R(0,0,w,400,'#fff');if(id==19)for(let y=0;y<390;y+=26)L(`M0 ${y}q16 11 32 0`+'t32 0'.repeat(7),'#263e62',6);let cuff=id==3||id==8||id==14||id==15?230:380;R(0,cuff-34,w,34,id==1?'#2c4d2c':'#0002');for(let x=8;x<w;x+=17)R(x,cuff-31,4,28,'#fff2');R(0,cuff,w,512-cuff,skin);R(0,cuff,w,9,'#3a101033')
 if(id==1&&front){R(86,150,84,84,'#92703c');L('M86 150h84v84h-84Z','#e6c98a',4)}
 }else{
 if(id==19){for(let y=4;y<512;y+=24)L('M0 '+y+'q16 11 32 0'+'t32 0'.repeat(16),'#30527a',5);for(let y of [60,95,410])R(0,y,512,12,'#a3c4cf')}
 if(id==20&&front){fill(c,'M127 0H385L256 180Z','#fff');fill(c,'M215 0H297L270 35L305 242L256 290L207 242L242 35Z','#efb431');pocket(340,195,120,120,'#91244e')}
 if(id==0){for(let y=14;y<240;y+=58)R(0,y,512,27,'#d8413c');R(0,248,512,264,low);R(0,248,512,8,'#17396e')
 for(let x of [92,372]){R(x,0,48,262,low);R(x+4,0,3,250,'#ffd98a88');R(x+41,0,3,250,'#ffd98a88')}
 if(front){R(118,150,276,240,low);pocket(170,212,172,112,'#26568f');buttons(116,[176],gold);buttons(396,[176],gold);fill(c,'M256 236l11 22 25 3-18 17 5 25-23-12-23 12 5-25-18-17 25-3Z',gold)}}
 if(id==1&&front){fill(c,'M150 0H362L300 512H212Z','#7a5230');fill(c,'M190 0H322L256 118Z','#f5ead2');fill(c,'M238 22h36l-8 30 16 74-26 34-26-34 16-74Z','#b13230')
 for(let j of [-1,1]){c.save();c.translate(256,0);c.scale(j,1);fill(c,'M66 0H148L128 70L156 92L52 290L36 512H20L60 160Z','#2c4d2c');L('M148 0L128 70L156 92L52 290','#8fb36a',4);c.restore()}
 buttons(256,[196,262,328,394],gold);pocket(44,330,118,120,'#315732');pocket(350,330,118,120,'#315732')
 for(let [x,y,a] of [[96,170,.2],[410,206,-.25],[398,120,.1]]){c.save();c.translate(x,y);c.rotate(a);R(-20,-13,44,27,'#f7e5bb');dot(c,-13,0,3,3,'#8a5a30');L('M-4 -4h20M-4 4h14','#7b5a48',2.4);c.restore()}}
 if(id==2){R(0,0,512,512,'#f7efe0');for(let x=6;x<512;x+=16)R(x,0,3,512,'#c9b59755');if(front){fill(c,'M150 0H362L340 512H172Z','#f0b52c');fill(c,'M196 0H316L256 74Z',skin);for(let y=100;y<500;y+=52)for(let x=196+(y%104?0:24);x<330;x+=48){for(let k=0;k<5;k++)dot(c,x+8*cos(k*1.257),y+8*sin(k*1.257),5,5,'#fff');dot(c,x,y,4,4,'#d6483c')}L('M150 0L172 512','#d9c6a4',8);L('M362 0L340 512','#d9c6a4',8)}}
 if(id==3&&front){fill(c,'M90 90H422V512H90Z','#e8574a');L('M110 0L120 96M402 0L392 96','#e8574a',26);pocket(160,300,192,120,'#cf4238');L('M200 0Q256 60 312 0','#d9d2c0',10)}
 if(id==4){for(let y=30;y<512;y+=66)R(0,y,512,30,'#fff');if(front){fill(c,'M140 0L256 150L372 0Z','#f4d9b0');L('M136 0L256 160L376 0','#c93434',34)}}
 if(id==5&&front){for(let [x,y,q] of [[100,120,12],[400,180,15],[180,360,13],[360,410,10],[256,250,20]])fill(c,`M${x} ${y-q}l${q*.3} ${q*.7}l${q*.7} ${q*.3}l${-q*.7} ${q*.3}l${-q*.3} ${q*.7}l${-q*.3} ${-q*.7}l${-q*.7} ${-q*.3}l${q*.7} ${-q*.3}Z`,gold);L('M180 0Q256 110 332 0','#d9b5ff',18)}
 if(id==6){for(let q=0;q<512;q+=64){R(0,q,512,20,'#2a191b99');R(q,0,20,512,'#2a191b66')}if(front){L('M256 40V512','#0006',8);buttons(256,[120,220,320,420],'#f3e4c0')}}
 if(id==7&&front){fill(c,'M180 0H332L256 110Z','#fff');L('M256 110V512','#142a47',8);buttons(214,[170,270,370],gold);buttons(298,[170,270,370],gold);pocket(60,150,96,80,'#22406a');L('M60 0L420 512','#8b5a2e',34)}
 if(id==8){for(let y=0;y<512;y+=64)for(let x=0;x<512;x+=64)dot(c,x+(y%128?32:0),y+20,9,9,'#fff');if(front)fill(c,'M256 60l-46 -34v60ZM256 60l46 -34v60Z','#fff')}
 if(id==9&&front){fill(c,'M150 0H362L256 330Z','#fff');fill(c,'M256 46l-52 -26v52ZM256 46l52 -26v52Z','#c22d3e');buttons(256,[370,440],'#ccc')}
 if(id==10){for(let y=0;y<512;y+=22)L(`M0 ${y}q16 9 32 0`.concat(...Array.from({length:18},()=>'t32 0')),'#7565b8',5);if(front){L('M150 0Q256 74 362 0','#6d5db0',30)}R(0,452,512,60,'#7565b8');for(let x=6;x<512;x+=18)R(x,452,6,60,'#6353a4')}
 if(id==11&&front){fill(c,'M196 0H316L300 512H212Z','#f7f3ea');L('M196 0L212 512M316 0L300 512','#fff',12);L('M206 0L256 60L306 0','#ffc84f',9);R(0,470,512,42,'#f7f3ea');R(0,484,512,10,'#c9252f');c.fillStyle='#fff';c.font='900 120px "Archivo Black"';c.textAlign='center';c.fillText('R',108,190)}
 if(id==12&&front){fill(c,'M150 0H362L330 512H182Z','#f7ead0');L('M150 0L182 512M362 0L330 512','#215a43',14);buttons(150,[300,370,440],gold)}
 if(id==13&&front){fill(c,'M170 0H342L256 150Z','#fff');for(let y=200;y<500;y+=80)L(`M0 ${y}l64 40 64-40 64 40 64-40 64 40 64-40 64 40 64-40`,'#ffd36b',12)}
 if(id==14&&front){R(80,60,352,452,'#ffffff');L('M256 0L200 60M256 0L312 60','#fff',20)}
 if(id==15){for(let y=0;y<390;y+=64)R(0,y,512,30,'#f3e6c4');R(0,470,512,42,'#2f6d50')}
 if(id==16){for(let y=0;y<512;y+=22)L(`M0 ${y}h512`,'#a486c6',4);if(front){R(96,150,320,362,'#17a398');R(110,164,292,340,'#1fb8ab');R(150,60,26,100,'#17a398');R(336,60,26,100,'#17a398');R(176,300,160,120,'#17a398');L('M176 300h160','#ffd45c',7);dot(c,256,226,26,26,'#ffd45c');dot(c,256,226,11,11,'#ff7a5a');R(420,60,70,64,'#e58a5a');L('M424 64h62v56h-62Z','#fff2c8',4)}else{R(120,90,110,96,'#7fb8d8');L('M126 96h98v84h-98Z','#fff2c8',5);R(0,330,512,30,'#17a398')}}
 if(id==17){if(front){fill(c,'M150 0L256 250L362 0Z','#c9252f');fill(c,'M205 0L256 190L307 0Z','#fff');fill(c,'M232 10L256 40L280 10L276 150L256 185L236 150Z','#e0a52c');L('M150 0L256 250L362 0','#d8d0c0',8);buttons(256,[300,380,450],gold);fill(c,'M0 40L90 0L512 420L512 512L440 512Z','#c9252fdd');dot(c,392,350,40,40,'#ffc84f');dot(c,392,350,24,24,'#fff1b0')}else R(0,470,512,42,'#e9e2d2')}
 if(!leg)R(0,488,512,24,'#0002')
 }
 for(let x=0;x<w;x+=4)for(let y=0;y<(leg?360:arm?340:512);y+=12)R(x,y,1,9,rand()>.5?'#ffffff1c':'#0905161f')
 for(let n=0;n<4;n++){let y=80+n*110,q=n%2?1:-1;L(`M${q>0?0:w} ${y}q${q*w*.2} 16 ${q*w*.34} ${50}`,'#140c2430',9);L(`M${q>0?0:w} ${y+9}q${q*w*.2} 16 ${q*w*.33} ${50}`,'#ffffff18',5)}
 let g=c.createLinearGradient(0,0,0,512);g.addColorStop(0,'#fff1');g.addColorStop(.5,'#0000');g.addColorStop(1,'#12082a4d');c.fillStyle=g;c.fillRect(0,0,w,512);grain(c,w,512,18)
 }))
}
const hairCol=[0xc4501f,0xf3efe6,0xc4501f,0x1d1518,0xe0a33a,0x2b1c55,0x4a2814,0x7a3d1c,0xe85a92,0x15131c,0x2a1712,0xffc53d,0x2a1712,0xd9541e,0x6b5a55,0xf0661c,0x7b3fc0,0xf4f1ea]
function strand(p,pts,w,col,thick=.55){
 // tapered, faceted lock; vertices are kept outside the head
 let cur=new T.CatmullRomCurve3(pts.map(a=>V(...a))),n=12,m=7,pos=[],cs=[],ix=[],fr=cur.computeFrenetFrames(n,false),base=rgb(col).multiplyScalar(.78+.42*rand())
 for(let a=0;a<=n;a++){let f=a/n,q=cur.getPointAt(f),rad=w*pow(sin(.35+2.75*f),.8)*(1-.25*f)+.004
 for(let k=0;k<m;k++){let g=k*TAU/m,v=q.clone().addScaledVector(fr.normals[a],rad*cos(g)).addScaledVector(fr.binormals[a],rad*thick*sin(g))
 pos.push(v.x,v.y,v.z);let l=(.6+.5*sin(f*2.6+.3))*(k%2?1.1:.86);cs.push(base.r*l,base.g*l,base.b*l)
 if(a){let A=(a-1)*m+k,B=(a-1)*m+(k+1)%m;ix.push(A,B,A+m,B,B+m,A+m)}}}
 let geo=new T.BufferGeometry();geo.setAttribute('position',new T.Float32BufferAttribute(pos,3));geo.setAttribute('color',new T.Float32BufferAttribute(cs,3));geo.setIndex(ix);geo.computeVertexNormals()
 let o=mesh(p,0,0,0,geo,mats.hair??=new T.MeshStandardMaterial({vertexColors:true,roughness:.62,side:T.DoubleSide}));o.userData.soft=true;return o
}
function shell(p,col,y0=.02,back=-.1){let g=new T.LatheGeometry([[.725,.3],[.725,.5],[.69,.6],[.6,.68],[.42,.73],[.001,.75]].map(a=>new T.Vector2(...a)),40);let o=mesh(p,0,0,0,g,mat(rgb(col).multiplyScalar(.75),.7));o.material.side=T.DoubleSide;let b=mesh(p,0,-.1,0,new T.CylinderGeometry(.735,.76,.74,28,1,true,PI*.5,PI),mat(rgb(col).multiplyScalar(.62),.75));b.material.side=T.DoubleSide;return o}
function makeHat(p){let g=G(p),y=mat(0xffc91c,.95),dk=mat(0xe09a0c,.95);y.side=dk.side=T.DoubleSide
 mesh(g,0,0,0,new T.LatheGeometry([[.93,0],[.94,.18],[.88,.42],[.72,.63],[.45,.76],[.001,.8]].map(a=>new T.Vector2(...a)),36),y)
 let b=new T.LatheGeometry([[.9,.03],[1.12,-.02],[1.36,-.12],[1.52,-.24],[1.54,-.22],[1.37,-.08],[1.13,.03],[.92,.09]].map(a=>new T.Vector2(...a)),48),q=b.attributes.position
 for(let k=0;k<q.count;k++){let x=q.getX(k),z=q.getZ(k),r=Math.hypot(x,z);if(z>0)q.setY(k,q.getY(k)+(r-.9)*.42*z/r);q.setZ(k,z*(z<0?1.12:.96))}b.computeVertexNormals();mesh(g,0,0,0,b,y)
 mesh(g,0,.1,0,new T.CylinderGeometry(.955,.965,.16,36,1,true),dk)
 for(let k=0;k<6;k++){let a=k*TAU/6;for(let h=0;h<4;h++)ball(g,sin(a)*(.945-h*h*.022),.24+h*.12,cos(a)*(.945-h*h*.022),.035,.06,.035,0xfff0a8)}
 let pt=box(g,.42,.36,.83,.36,.32,.05,0xd8413c,.02);pt.rotation.set(-.2,.47,.12);ball(g,0,.82,0,.2,.12,.2,dk);return g}
const curlGeo=new T.IcosahedronGeometry(.5,1)
hairCol.push(0x161324,0xc34711,0x301a24)
function groom(head,id){
 const root=G(head),tail=G(root,0,-.3,-.72),col=hairCol[id],S=(p,w,h=root,t)=>strand(h,p,w,col,t);let hat=null,beard=null
 const cap=()=>shell(root,col)
 if(id==0){cap()
 for(let k=0;k<17;k++){let a=1.05+k*(TAU-2.1)/16,x=sin(a),z=cos(a),f=.1*sin(k*2.3);S([[x*.6,.52,z*.6],[x*.8,.3,z*.8],[x*.85,-.05,z*.85],[x*(.98+f),-.34-f*.5,z*(.98+f)]],.17)}
 for(let k=0;k<6;k++){let a=-.75+k*.3;S([[sin(a)*.5,.66,cos(a)*.45],[sin(a)*.77,.46,cos(a)*.79],[sin(a+.12)*.79,.24+.05*(k%2),cos(a+.12)*.79]],.14)}
 hat=makeHat(head);hat.position.set(0,.26,-.05);hat.rotation.x=-.09;hat.scale.setScalar(.98)}
 if(id==1){ // bald dome, wild side hair, big beard on its own hinge
 for(let j of [-1,1])for(let k=0;k<6;k++){let a=j*(1.55+k*.24);S([[sin(a)*.68,.12,cos(a)*.68],[sin(a)*.8,.14+.06*(k%2),cos(a)*.8],[sin(a)*(.86+.04*(k%3)),-.06,cos(a)*.86],[sin(a)*.8,-.36,cos(a)*.8]],.17)}
 ball(root,0,.4,0,1.41,1.0,1.41,hues.skin[1])
 beard=G(head,0,-.4,.5)
 for(let k=0;k<11;k++){let a=(k-5)*.2,l=.86-.05*abs(k-5)**1.2;S([[sin(a)*.66,.12*abs(a),cos(a)*.7-.5],[sin(a)*.78,-.2,cos(a)*.62-.1],[sin(a)*.62,-l*.7,.28],[sin(a)*.36,-l,.34]],.17,beard,.7)}
 for(let j of [-1,1])S([[0,-.13,.72],[j*.2,-.1,.78],[j*.42,-.16,.72],[j*.6,-.03,.62]],.1)}
 if(id==2){cap()
 for(let j of [-1,1])for(let k=0;k<4;k++)S([[j*.08,.72,.2-k*.1],[j*.45,.62,.55-k*.2],[j*.76,.2,.46-k*.24],[j*.83,-.34,.24-k*.2]],.17)
 for(let k=0;k<9;k++){let x=(k-4)*.17;S([[x,.3,.02],[x*1.15,-.1,-.12],[x*1.3+.05*sin(k),-.9,-.14-.05*(k%2)],[x*1.1,-1.5-.18*(k%3),-.1]],.2,tail,.6)}
 let f=ball(root,.72,.42,.36,.3,.3,.14,0xf5574c);f.rotation.y=1}
 if(id==3){let w=mat(0xffffff,.8);cyl(root,0,.72,0,.72,.42,w,.78);for(let k=0;k<7;k++)ball(root,.52*sin(k*.9),1.08,.52*cos(k*.9),.75,.6,.75,w);ball(root,0,1.22,0,1,.6,1,w);for(let j of [-1,1])S([[0,-.12,.72],[j*.2,-.08,.78],[j*.44,-.18,.7],[j*.56,-.02,.66]],.1)}
 if(id==4){cap();for(let k=0;k<13;k++){let a=k*TAU/13;S([[0,.8,0],[sin(a)*.6,.66,cos(a)*.6],[sin(a)*.84,.3,cos(a)*.84],[sin(a)*.8,cos(a)>.3?.18:-.22,cos(a)*.8]],.2)}}
 if(id==5){for(let k=0;k<12;k++){let a=1+k*(TAU-2)/11;S([[sin(a)*.6,.4,cos(a)*.6],[sin(a)*.8,.1,cos(a)*.8],[sin(a)*.86,-.36,cos(a)*.86]],.17)};let h=mat(0x3a2673,.8);cyl(root,0,.42,0,1.22,.09,h);let c=cyl(root,.08,1.06,-.05,.76,1.25,h,.09);c.rotation.z=-.12;cyl(root,0,.55,0,.79,.18,0xffc84f,.77)}
 if(id==6){cap();for(let k=0;k<12;k++){let a=1.1+k*(TAU-2.2)/11;S([[sin(a)*.6,.45,cos(a)*.6],[sin(a)*.82,.1,cos(a)*.82],[sin(a)*.82,-.2,cos(a)*.82]],.16)};let h=mat(0x2f8f83,.9);mesh(root,0,.3,0,new T.SphereGeometry(.82,28,12,0,TAU,0,PI/2),h);cyl(root,0,.33,0,.87,.24,0xf2e7cf,.87);ball(root,0,1.2,0,.42,.42,.42,0xf2e7cf);beard=G(head,0,-.42,.5);for(let k=0;k<7;k++){let a=(k-3)*.26;S([[sin(a)*.66,.1,cos(a)*.68-.5],[sin(a)*.7,-.16,.16],[sin(a)*.5,-.4,.2]],.17,beard)}}
 if(id==7){for(let k=0;k<12;k++){let a=1.1+k*(TAU-2.2)/11;S([[sin(a)*.6,.4,cos(a)*.6],[sin(a)*.8,.1,cos(a)*.8],[sin(a)*.8,-.24,cos(a)*.8]],.15)};let h=mat(0x24487a,.7);cyl(root,0,.58,-.02,.78,.42,h,.9);cyl(root,0,.42,0,.8,.13,0xffc84f);let v=box(root,0,.38,.72,1.05,.07,.52,0x14141e,.03);v.rotation.x=.2}
 if(id==8){cap();for(let k=0;k<14;k++){let a=.9+k*(TAU-1.8)/13;S([[sin(a)*.55,.55,cos(a)*.55],[sin(a)*.8,.25,cos(a)*.8],[sin(a)*.84,-.3,cos(a)*.84]],.17)};for(let k=0;k<5;k++){let a=-.6+k*.3;S([[sin(a)*.4,.7,cos(a)*.4],[sin(a)*.78,.42,cos(a)*.78],[sin(a)*.78,.2,cos(a)*.78]],.14)}for(let j of [-1,1]){ball(root,j*.62,.92,-.1,.62,.62,.62,col)}}
 if(id==9){for(let k=0;k<9;k++){let z=.5-k*.13;S([[0,.55,z],[.03*sin(k*3),1.0+.12*sin(k*.4),z-.03],[.05*sin(k*2),1.42-.05*abs(k-3),z-.22]],.2,root,.5)}for(let j of [-1,1]){let o=cyl(root,j*.69,-.1,.05,.11,.05,brass);o.rotation.z=PI/2}}
 if(id==10){const cb=(x,y,z,w)=>{let o=mesh(root,x,y,z,curlGeo,mat(rgb(col).multiplyScalar(.8+.5*rand()),.85));o.scale.setScalar(w);o.rotation.set(rand()*6,rand()*6,0)};cap();for(let k=0;k<62;k++){let y=1-2*(k+.5)/62,a=k*2.39996,q=sqrt(1-y*y),x=q*sin(a),z=q*cos(a);if(z>.12&&y<.42)continue;if(y<-.62)continue;cb(x*.98,.22+y*.86,z*.9-.12,.52+.16*rand())}for(let k=0;k<7;k++){let a=(k-3)*.27;cb(sin(a)*.72,.56+.05*(k%2),cos(a)*.66,.32)}
 let mn=mesh(root,.66,.62,.62,new T.TorusGeometry(.17,.055,8,20,PI*1.35),mat(0xd8f6ff,.25,.4));mn.rotation.set(-.2,.5,.6)}
 if(id==11){cap();for(let k=0;k<15;k++){let a=1.0+k*(TAU-2)/14;S([[sin(a)*.6,.5,cos(a)*.6],[sin(a)*.82,.15,cos(a)*.82],[sin(a)*.8,-.24,cos(a)*.8]],.17)}for(let k=0;k<15;k++){let x=(k%5-2)*.24,z=.52-floor(k/5)*.42;S([[x,.55,z],[x*1.15,.95,z+.05],[x*1.35+.12,1.3-.08*abs(k%5-2),z+.02],[x*1.5+.34,1.42-.1*abs(k%5-2),z-.12]],.21,root,.6)}}
 if(id==12){const cb=(x,y,z,w)=>{let o=mesh(root,x,y,z,curlGeo,mat(rgb(col).multiplyScalar(.8+.5*rand()),.85));o.scale.setScalar(w)};let w=mat(0xf0a02c,.85),w2=mat(0xd87f1c,.85);mesh(root,0,.2,-.04,new T.SphereGeometry(.8,28,14,0,TAU,0,PI/2),w).scale.y=.82;cyl(root,0,.24,-.02,.8,.24,w2,.8);for(let k=0;k<9;k++){let a=k*TAU/9;cb(.4*sin(a),1.04+.05*(k%2),.32*cos(a)-.1,.5)}cb(0,1.25,-.1,.6);let kn=ball(root,.1,.42,.8,.36,.26,.2,w2);for(let j of [-1,1])for(let k=0;k<3;k++)cb(j*.75,-.02-k*.24,-.12-.05*k,.36)}
 if(id==13){cap();for(let k=0;k<15;k++){let a=1.0+k*(TAU-2)/14;S([[sin(a)*.6,.5,cos(a)*.6],[sin(a)*.8,.2,cos(a)*.8],[sin(a)*.8,-.25,cos(a)*.8]],.17)}for(let k=0;k<7;k++){let x=(k-3)*.2;S([[x*.7,.68,.35],[x,.5,.74],[x*1.05,.22,.78]],.14)}for(let j of [-1,1]){for(let k=0;k<5;k++)ball(root,j*(.92+.05*k),-.12-k*.24,.05,.32-.02*k,.32,.32-.02*k,col);ball(root,j*1.13,-1.18,.05,.2,.16,.2,0xffd36b)}}
 if(id==14){cap();for(let k=0;k<14;k++){let a=.95+k*(TAU-1.9)/13;S([[sin(a)*.55,.55,cos(a)*.55],[sin(a)*.8,.25,cos(a)*.8],[sin(a)*.8,-.2,cos(a)*.8]],.17)}ball(root,0,.6,-.75,.62,.62,.62,col);let h=mat(0xffffff,.8);box(root,0,.72,.3,1.05,.4,.34,h,.08);box(root,0,.74,.49,.24,.08,.03,0xe04848);box(root,0,.74,.49,.08,.24,.03,0xe04848)}
 const curl=(p,x,y,z,w,k)=>{let o=mesh(p,x,y,z,curlGeo,mat(rgb(col).multiplyScalar(.72+.5*abs(sin(k*7.3))),.85));o.scale.setScalar(w);o.rotation.set(k,k*2,0);return o}
 if(id==15){cap();for(let k=0;k<130;k++){let y=1-2*(k+.5)/130,a=k*2.39996,q=sqrt(1-y*y),x=q*sin(a),z=q*cos(a);if(y<-.8||(z>.05&&y<.4)||(z>-.1&&abs(x)<.5&&y<.2))continue;curl(root,x*1.42,.38+y*1.18,z*1.05-.32,.62+.22*abs(sin(k*3.1)),k)}for(let k=0;k<9;k++){let a=(k-4)*.24;curl(root,sin(a)*.78,.62+.08*(k%2),cos(a)*.74,.4,k)}
 for(let j of [-1,1]){let b=ball(root,j*.95,.95,.55,.5,.36,.2,0x25b8c9);b.rotation.z=j*.5;ball(root,j*.95,.95,.66,.15,.15,.12,0xffe25c)}}
 if(id==16){cap();for(let k=0;k<13;k++){let a=1.0+k*(TAU-2)/12;S([[sin(a)*.6,.5,cos(a)*.6],[sin(a)*.82,.2,cos(a)*.82],[sin(a)*.8,-.3,cos(a)*.8]],.18)}
 for(let k=0;k<7;k++){let R0=[.86,.92,.88,.78,.64,.46,.26][k],o=mesh(root,.03*sin(k),.55+k*.3,-.1-.02*k,new T.TorusGeometry(R0*.62,R0*.42,10,26),mat(rgb(col).multiplyScalar(k%2?1.25:.9),.6));o.rotation.x=PI/2;o.rotation.y=.08*sin(k*2)}
 for(let k=0;k<7;k++){let a=(k-3)*.26;S([[sin(a)*.5,.62,cos(a)*.6],[sin(a)*.75,.5,cos(a)*.78],[sin(a)*.8,.34,cos(a)*.76]],.17)}
 let pn=beam(root,[-1.0,1.5,.1],[.95,1.1,.35],.07,0xffd45c);ball(root,-1.0,1.5,.1,.24,.24,.24,0xff5a7a)}
 if(id==17){for(let j of [-1,1])for(let k=0;k<5;k++){let a=j*(1.4+k*.32);S([[sin(a)*.66,.35,cos(a)*.66],[sin(a)*.8,.1,cos(a)*.8],[sin(a)*.84,-.18,cos(a)*.84]],.18)}
 for(let j of [-1,1])S([[0,-.12,.72],[j*.25,-.17,.82],[j*.55,-.1,.74],[j*.86,.12,.6],[j*.78,.3,.58]],.13)
 hat=G(head,0,.26,-.05);let h=mat(0xfffaf0,.55),tall=cyl(hat,0,1.75,0,.76,3.2,h,.88);cyl(hat,0,.16,0,1.2,.1,h);cyl(hat,0,.42,0,.8,.36,0xc9252f,.81);cyl(hat,0,3.36,0,.9,.1,0xe8b13a,.9);let b=ball(hat,0,.44,.79,.34,.34,.12,brass)}
 if(id==18){
 cap()
 for(let n=0;n<19;n++){let a=.92+n*(TAU-1.84)/18;S([[.53*sin(a),.55,.53*cos(a)],[.77*sin(a),.25,.77*cos(a)],[.74*sin(a),-.64,.74*cos(a)]],.17)}
 for(let j=-3;j<=3;j++)S([[j*.12,.68,.25],[j*.18,.57,.69],[j*.18+.045,.36+.03*cos(j*3),.73-.024*j*j]],.15)
 }
 if(id==19){
 let wool=0xf65b15
 ball(root,0,.67,-.08,1.64,1.21,1.62,wool);cyl(root,0,.52,0,.86,.35,wool)
 for(let a=0;a<TAU;a+=TAU/38)ball(root,.85*sin(a),.52,.85*cos(a),.107,.37,.108,0xff771d)
 ball(root,-.14,1.32,-.09,.43,.4,.43,wool)
 for(let j of [-1,1]){S([[0,-.14,.7],[j*.22,-.145,.78],[j*.5,-.23,.69],[j*.72,-.12,.52],[j*.77,.02,.5]],.113);ball(root,j*.41,-.19,.705,.54,.197,.17,col).rotation.z=-j*.18}
 }
 if(id==20){cap();for(let j=-4;j<=4;j++)curl(root,j*.18,.78+.19*cos(j*.8),.25,.56,j);for(let j of [-1,1])ball(root,j*.72,.22,0,.2,.6,.4,col)}
 return{root,tail,hat,beard}
}
const headShape=new T.LatheGeometry([[.001,-.625],[.4,-.625],[.52,-.614],[.603,-.581],[.649,-.532],[.672,-.46],[.676,-.39],[.676,.39],[.672,.46],[.65,.532],[.6,.58],[.51,.613],[.38,.626],[.001,.627]].map(x=>new T.Vector2(...x)),56)
const decalShape=new T.CylinderGeometry(.6785,.6785,1.05,32,1,true,-1.04,2.08)
const sizes=[.78,1.07,1,1.02,.92,1.04,1.08,.98,.86,1,.78,.85,1,.78,.97,.76,1.04,1.1,.79,1.15,.83]
function actor(id){
 const g=G(s),body=G(g,0,2,0),neck=G(body,0,1.995,0),head=G(neck,0,.61,0),arms=[],legs=[],hand=[],skin=mat(hues.skin[id],.72)
 mesh(head,0,0,0,headShape,skin)
 let mask=mesh(head,0,-.035,0,decalShape,new T.MeshBasicMaterial({transparent:true,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-1}),false)
 mask.material=new T.MeshStandardMaterial({transparent:true,depthWrite:false,roughness:.8,polygonOffset:true,polygonOffsetFactor:-1})
 let hair=groom(head,id),solids=[]
 function suit(p,y,w,k){let side=cloth(id,k,false),front=cloth(id,k,true),cap=mat(k==2?hues.boot[id]:k?hues.skin[id]:hues.top[id]),up=mat(hues.top[id]);let o=box(p,0,y,0,w,2,1,[side,side,up,cap,front,side],.05);solids.push(o);return o}
 suit(body,1,2,0)
 for(let j of [-1,1]){let a=G(body,1.51*j,1.78,0),l=G(g,.505*j,2,0);arms.push(a);legs.push(l);suit(a,-.78,.99,1);suit(l,-1,.99,2);hand.push(G(a,0,-1.62,0))}
 g.scale.setScalar(sizes[id]);let contact=shadow(s,0,.03,0,4.2,2.6,.6)
 return{skin,id,g,body,neck,head,mask,hair,arms,legs,hand,size:sizes[id],contact,solids}
}
const cast=Array.from({length:21},(_,j)=>actor(j)),world=o=>o.getWorldPosition(V()),headPos=a=>world(a.head)
// foot:[l,r] leg swing. Hips always drop so the lowest foot rests on y (unless air).
function A(id,x,z,yaw=0,emotion='still',q={}){
 let p=cast[id],{g,body,neck,head,arms,legs,hair,size}=p,osc=sin(t*2.6+id*1.77),ph=q.step||0,st=q.stride||0,S=sin(ph)*st
 g.visible=true;p.K=size*(q.k||1);{let e=q.sq||0;g.scale.set(p.K*(1-.45*e),p.K*(1+e),p.K*(1-.45*e))}p.skin.color.set(hues.skin[id]).lerp(rgb(0xff2a18),.62*(q.red||0));let L=[0,1].map(k=>q.foot?.[k]??(2*k-1)*S),sp=[0,1].map(k=>q.spread?.[k]||0)
 let hip=q.air||q.sit?2:max(...L.map((a,k)=>2*cos(a)*cos(sp[k])+.49*abs(sin(a))+.49*abs(sin(sp[k]))))
 g.position.set(x,(q.y||0),z);g.rotation.set(q.gx||0,yaw,q.gz||0,'YXZ')
 body.position.y=hip+.0*osc;body.rotation.set((q.lean||0)+.012*osc+st*.16,(q.twist||0)+S*.14,(q.roll||0)+.012*cos(t*2.1+id),'YXZ')
 let pitch=.02*cos(t*3+id)+(q.pitch||0)-st*.1
 neck.rotation.set(pitch,(q.turn||0)+.025*sin(t*1.7+id),.02*sin(t*2.3+id)+(q.tilt||0),'YXZ')
 hair.root.rotation.z=.012*sin(t*4)
 let tilt=body.rotation.x+pitch
 hair.tail.rotation.set(max(-.02,-min(0,pitch))*-0+max(0,.07+.05*sin(t*3)+st*.3*(1+.4*cos(ph*2-.5))+(q.swish||0))-pitch*.95,0,.05*sin(t*2.7)+S*.12)
 if(hair.beard)hair.beard.rotation.set(-max(0,pitch)*1.05-(q.talk&&speech[floor(t*30)]?.13:.03)-.05*abs(sin(t*3))-.3*abs(q.turn||0),0,.03*sin(t*2.9))
 if(hair.hat)hair.hat.visible=q.hat!==false;if(hair.hat){let f=q.hatOff||[0,0,0];hair.hat.position.set(f[0],.26+f[1],-.05);hair.hat.rotation.z=f[2]}
 for(let k of [0,1]){let j=2*k-1,arm=q.arm?.[k]??(.05+.05*sin(t*2.3+id+k)-j*S*1.3)
 arms[k].scale.setScalar(1);arms[k].rotation.set(-arm,q.side?.[k]||0,j*max(-1,min(1,(PI/2-arm)/.3))*(q.out?.[k]??(.035+.015*cos(t*3+k)+st*.08)),'YZX')
 legs[k].position.y=hip;legs[k].rotation.set(-L[k],0,(2*k-1)*sp[k])}
 p.contact.visible=q.y===undefined||q.y>-1.9;p.contact.position.set(x,(q.floor||0)+.03,z);p.contact.scale.setScalar(q.k||1);p.contact.material.opacity=.62*max(0,1-(q.y||0)/5)*(q.sit?.6:1)
 let lip=q.lip??(q.talk?speech[floor(t*30)]||0:0)
 p.mask.material.map=face(id,emotion,lip,q.blink??((t+.7*id+.3)%3.7<.12),q.gaze||0,q.tear?1+floor(t*5)%4:0)
 g.updateMatrixWorld(true);return p
}
function reach(a,k,P){let v=a.body.worldToLocal(P.clone()).sub(a.arms[k].position);a.arms[k].quaternion.setFromUnitVectors(V(0,-1,0),v.normalize());a.g.updateMatrixWorld(true);return world(a.hand[k])}
const stepFor=(dist,st,id)=>dist/(2*st*sizes[id])
