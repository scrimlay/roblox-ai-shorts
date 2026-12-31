import * as T from 'three'
import {RoundedBoxGeometry} from './RoundedBoxGeometry.js'
const rigs=await (await fetch('/rigs.json')).json(),r=new T.WebGLRenderer({antialias:true,preserveDrawingBuffer:true}),s=new T.Scene(),cam=new T.PerspectiveCamera(39,9/16,.02,90)
r.setSize(900,1600)
const gl=r.getContext();console.log(gl.getParameter(gl.getExtension('WEBGL_debug_renderer_info').UNMASKED_RENDERER_WEBGL))
const {sin,cos,PI}=Math,cl=x=>Math.min(1,Math.max(0,x)),smooth=x=>cl(x)**2*(3-2*cl(x))
function add(p,o,x=0,y=0,z=0){p.add(o);o.position.set(x,y,z);return o}
function group(p,x,y,z){return add(p,new T.Group(),x,y,z)}
const geo={},mats={}
function shape(p,x,y,z,w,h,d,c,a=.06,lit=false){
let id=[w,h,d,a],key=[c,lit]
let g=geo[id]??=a<0?new T.SphereGeometry(.5,24,18):a?new RoundedBoxGeometry(w,h,d,2,a):new T.BoxGeometry(w,h,d)
let m=mats[key]??=lit?new T.MeshBasicMaterial({color:c}):new T.MeshStandardMaterial({color:c,roughness:.43})
let o=add(p,new T.Mesh(g,m),x,y,z);if(a<0)o.scale.set(w,h,d);return o}
const ball=(p,x,y,z,w,h,d,c,l)=>shape(p,x,y,z,w,h,d,c,-1,l)
function light(p,x,y,z,c,i){return add(p,new T.PointLight(c,i,30),x,y,z)}
const dark=0x190e24,pink=0xff207d,white=0xfffaff
const palette=['#ae0a26','#234180','#139860','#8542a2','#eda129','#126066','#bd335b','#46429c']
const faces=new Map(),fabric=new Map()
function expression(mode,mouth=0,blink=false,gaze=0){
 let id=[mode,mouth,blink,gaze].join()
 if(faces.has(id))return faces.get(id)
 let tex=paint(384,256,c=>{
 c.scale(2,2);c.lineCap='round';c.lineJoin='round'
 function line(x,y,X,Y,u,v,w=6){c.beginPath();c.moveTo(x,y);c.quadraticCurveTo(X,Y,u,v);c.strokeStyle='#211626';c.lineWidth=w;c.stroke()}
 function dot(x,y,w,h,col='#211626'){c.fillStyle=col;c.beginPath();c.ellipse(x,y,w,h,0,0,7);c.fill()}
 let anxious=['sad','scared'].includes(mode),laugh=mode=='laughing'
 for(let j of [-1,1]){

 c.save();c.translate(96+j*37,56);c.scale(j,1)
 let angry=mode=='angry',shock=['scared','surprised'].includes(mode),smirk=mode=='smug'
 let blush=c.createRadialGradient(4,20,0,4,20,21);blush.addColorStop(0,'#fa4e4466');blush.addColorStop(1,'#ff654500');dot(4,20,21,10,blush)
 let tilt=anxious?.28:angry?-.39:smirk?j*.2:mode=='happy'?.11:-.04
 c.save();c.translate(0,shock?-32:-25);c.rotate(tilt)
 c.fillStyle='#2a1521';c.fill(new Path2D('M-21 4 Q-25 -5 -12 -5 Q10 -7 24 1 Q12 -1 -21 4'));c.restore()
 if(blink||laugh)line(-19,1,0,laugh?-19:10,20,0,4)
 else{
 c.save();c.rotate(tilt*.58);c.scale(1,shock?1.23:smirk&&j==1?.57:angry?.76:1)
 let lid=new Path2D('M-21 3 Q-6 -25 20 -10 Q21 12 4 14 Q-12 16 -21 3')
 c.fillStyle='#fff9ee';c.fill(lid);c.save();c.clip(lid)
 let iris=c.createLinearGradient(0,-12,0,13);iris.addColorStop(0,'#160f20');iris.addColorStop(.54,'#693020');iris.addColorStop(1,'#ffb03b')
 c.translate(gaze*4*j,0);let r=shock?8:13;dot(-1,0,r+2,17);dot(-1,0,r,15,iris);dot(-1,-1,r*.51,10)
 dot(-1-j*6,-6,3.8,4,'white');dot(-1+j*4,7,1.9,1.9,'#ffe79b');c.restore()
 c.fillStyle='#211627';c.fill(new Path2D('M-22 4 Q-8 -22 17 -15 L25 -18 L20 -8 Q-2 -20 -22 4'))
 line(19,1,17,12,5,14,1.3);c.restore()
 }
 if(mode=='scared'){dot(13,20,4,8,'#89caff');dot(12,18,1,3,'white')}
 c.restore()
 }
 if(mouth||laugh||mode=='surprised'||mode=='scared'){
 let w=laugh?30:mouth==2?10:mode=='surprised'?13:21,h=laugh?20:mouth==1?9:16
 dot(96,91,w,h);dot(96,91+h*.55,w*.59,h*.33,'#fb6675')
 if(laugh||mouth==1)dot(96,91-h*.46,w*.68,h*.28,'white')
 }else if(mode=='happy'||mode=='smug')line(68,mode=='happy'?84:98,96,119,124,82)
 else line(76,96,96,anxious?72:mode=='angry'?81:96,116,96)
 })
 faces.set(id,tex);return tex
}
function wardrobe(id,part,front){
 let color=palette[id%8],skin=['#ffc094','#ffd0a4','#a95a37','#efad79','#c77d55'][id%5],leg=part=='leg',arm=part=='arm'
 let key=[id,part,front].join()
 if(fabric.has(key))return fabric.get(key)
 let map=paint(256,512,c=>{
 let rect=(x,y,w,h,col)=>{c.fillStyle=col;c.fillRect(x,y,w,h)}
 let path=(pts,col,w=4)=>{c.beginPath();for(let [x,y]of pts)c.lineTo(x,y);c.strokeStyle=col;c.lineWidth=w;c.stroke()}
 let trim=['#ffda62','#64dbff','#abed69','#ffe0e0'][id%4],base=leg?['#23304d','#2b4971','#31274b'][id%3]:color
 rect(0,0,256,512,base)
 for(let y=1;y<512;y+=4)rect(0,y,256,1,'#ffffff0c')
 if(leg){
 rect(0,0,256,33,'#191929');rect(0,404,256,108,base);rect(0,414,256,78,color);rect(0,486,256,26,'#fff9e9')
 if(front){path([[16,34],[16,110],[120,85],[139,35]],'#afafbc',3)
 for(let y of [430,448,466])rect(72,y,112,7,'#fff')}
 path([[0,350],[204,327],[0,370]],'#0002',9)
 }else{
 rect(0,0,256,84,'#110d24aa');rect(0,84,256,6,trim)
 if(arm){rect(0,223,256,137,'#16132c');rect(0,237,256,7,trim);rect(0,247,256,12,color)}
 for(let j of [-1,1])for(let y of [111,260,386])path([[128+j*128,y],[128+j*55,y+26],[128+j*128,y+9]],'#130f2733',6)
 if(arm){rect(0,290,256,32,trim);rect(0,330,256,30,'#17183166');rect(0,360,256,152,skin);rect(0,318,256,42,'#161430')}
 else{
 rect(0,456,256,56,'#18163144');rect(0,481,256,8,trim)
 if(front){path([[61,0],[128,110],[195,0]],trim,13)
 rect(125,95,6,400,'#25314b');rect(123,106,10,36,'#fff')
 for(let j of [-1,1]){let x=128+j*42;path([[x,310],[x+j*40,361],[x+j*40,423],[x,423]],'#24182b77',5);rect(x,58,5,120,trim);rect(x-2,157,9,27,'white')}
 path([[199,166],[224,207],[199,246],[174,207],[199,166]],trim,7);rect(196,190,6,34,trim)
 }}
 }

 if(!leg&&id<4){
 let ink='#14172b',accent=id%2?'#9ae9ff':'#ffd797'
 if(arm){
 rect(0,0,256,219,color);rect(0,184,256,150,ink)
 for(let y of [44,60,189,318])rect(0,y,256,6,accent)
 for(let j=0;j<3;j++)path([[0,85+j*23],[128,120+j*23],[256,85+j*23]],accent,7)
 rect(0,340,256,172,skin)
 }else{
 rect(0,0,256,512,ink)
 for(let j of [-1,1]){
 c.save();c.translate(128,0);c.scale(j,1)
 c.fillStyle=color;c.fill(new Path2D('M128 0L26 0L33 114L12 442L128 493Z'))
 path([[84,0],[41,146],[12,225],[30,96],[8,28]],'#0b0c1e88',27)
 path([[78,0],[38,146],[14,214],[22,420],[128,468]],accent,5)
 for(let y of [244,292,340]){path([[16,y],[95,y-19],[128,y-44]],'#090b2044',16);path([[16,y],[95,y-19],[128,y-44]],'#fffeee55',3)}
 rect(47,420,60,53,'#422531');rect(47,424,60,12,accent)
 c.restore()
 }
 rect(0,457,256,33,'#29182b')
 if(front){rect(99,451,58,46,accent);rect(107,460,42,28,ink)
 c.fillStyle=accent;c.fill(new Path2D('M128 52L156 117L128 182L100 117Z'))
 c.fillStyle=id%2?'#289ce9':'#f81e46';c.fill(new Path2D('M128 66L147 117L128 163L109 117Z'))
 for(let y of [255,303,351])rect(122,y,12,19,accent)}
 }
 }
 let shade=c.createLinearGradient(0,0,0,512);shade.addColorStop(0,'#110d2940');shade.addColorStop(.28,'#ffffff09');shade.addColorStop(.89,'#09122d12');shade.addColorStop(1,'#16112735');rect(0,0,256,512,shade)
 })
 let mat=new T.MeshStandardMaterial({map,roughness:.81});fabric.set(key,mat);return mat
}
function actor(id){
 let g=group(s),arms=[],legs=[],h=group(g,0,1.72,0),skin=['#ffc094','#ffd0a4','#a95a37','#efad79','#c77d55'][id%5]
 function dress(p,y,w,part){
 let o=shape(p,0,y,0,w,2,1,white,.055),side=wardrobe(id,part,false)
 let cap=new T.MeshStandardMaterial({color:part=='leg'?0x212439:palette[id%8],roughness:.78})
 o.material=[side,side,cap,part=='arm'?new T.MeshStandardMaterial({color:skin}):cap,wardrobe(id,part,true),side]
 }
 dress(g,0,2,'torso')
 for(let j of [-1,1]){
 let a=group(g,1.5*j,.78,0),l=group(g,.5*j,-1,0);arms.push(a);legs.push(l);dress(a,-.78,1,'arm');dress(l,-1,1,'leg')
 }
 shape(h,0,0,0,1.76,1.48,1.48,skin,.29)
 let mask=decal(h,0,-.094,.743,1.66,1.1,expression('neutral'));mask.material.depthWrite=false
 let hair=group(h,0,.45,0),shade=[0x44202a,0x191827,0x80401e,0x33162e,0xc67725,0x151725][id%6]

 let long=id%4==0, flip=id%2?-1:1
 ball(hair,0,.095,-.125,2.01,1.11,1.76,shade)
 for(let k=-2;k<=2;k++)tuft([k*.28,.35,-.34],[k*.41,.03,-1.17],[k*.42,long?-1.64+.11*cos(k):-.92+.12*sin(k),-.76],.36,k)
 function tuft(a,b,d,w,k=0){
 let curve=new T.QuadraticBezierCurve3(...[a,b,d].map(v=>new T.Vector3(...v))),pos=[],idx=[]
 for(let n=0;n<=9;n++){
 let u=n/9,v=curve.getPoint(u),t=curve.getTangent(u),x=new T.Vector3(-t.y,t.x,0).normalize(),z=new T.Vector3().crossVectors(t,x),r=w*(.005+Math.pow(sin(.38+u*2.76),.8))*(1-u*.4)
 for(let m=0;m<9;m++){
 let a=m*2*PI/9,b=v.clone().addScaledVector(x,r*cos(a)).addScaledVector(z,.69*r*sin(a))
 pos.push(flip*b.x,b.y,b.z)
 let l=n*9+m,h=n*9+(m+1)%9
 if(n)idx.push(l-9,h-9,l,l,h-9,h)
 }}
 let geo=new T.BufferGeometry();geo.setAttribute('position',new T.Float32BufferAttribute(pos,3));geo.setIndex(idx);geo.computeVertexNormals()
 add(hair,new T.Mesh(geo,new T.MeshStandardMaterial({color:new T.Color(shade).multiplyScalar(1+k*.09),side:T.DoubleSide,roughness:.48})),0,0,0)
 }
 for(let j of [-1,1]){
 for(let m=0;m<4;m++)tuft([.39*j,.47,-.48+m*.27],[1.16*j,.24,-.55+m*.38],[(.91+.07*sin(m))*j,long?-1.5+.17*m:-.78+.08*m,-.67+m*.41],.38,m)
 if(long)tuft([.63*j,.31,-.24],[1.36*j,-.68,-.6],[1.31*j,-1.72,-.21],.49)
 }
 for(let m=-3;m<=3;m++){
 let x=m*.245,y=[-.54,-.23,-.09,-.35,-.16,-.26,-.59][m+3]
 tuft([-.25+x*.5,.48,.16],[x-.24+.12*sin(m*3.4),.54+.16*sin(m*1.7),.87],[x+.07+.11*cos(m*2),y+.052*sin(m),.84-.018*m*m],.243+.072*cos(m*3.4),m+2)
 }
 for(let j of [-1,1]){
 tuft([.15*j,.41,.31],[.69*j,.82,.39],[j*1.22,.22,.25],.24,4)
 tuft([.43*j,.24,.34],[.94*j,.52,.42],[j*1.12,-.28,.55],.19,1)
 tuft([.42*j,.19,.18],[1.01*j,.25,.37],[j*1.14,-.63,.32],.18,2)
 }
 if(long){for(let k=-2;k<=2;k++)tuft([0,.45,-.45],[k*.47,1.57,-1.26],[k*.38,-1.38,-1.32],.45,k+2)}
 if(id%4==1)for(let m=-2;m<=2;m++)tuft([m*.3-.18,.14,.15],[m*.33,.76,.42],[m*.35+.48,.85+.29*sin(m*2.5),-.16],.35,m)
 if(id%4==3)ball(hair,0,.52,-.61,1.24,1.23,1.24,shade)
 if(id%4==2)for(let m=-2;m<=2;m++)ball(hair,m*.35,.45,.13,.67,.73,.84,shade)
 g.traverse(o=>{if(o.isMesh&&o!=mask){o.castShadow=true;o.receiveShadow=true}})
 return {id,g,h,hair,mask,arms,legs,eyes:[new T.Object3D(),new T.Object3D()],brows:[new T.Object3D(),new T.Object3D()],tears:[new T.Object3D(),new T.Object3D()],jaw:new T.Object3D(),smile:{},pow:{},spark:{},locks:[]}
}

function paint(w,h,draw){
let c=document.createElement('canvas');c.width=w;c.height=h;draw(c.getContext('2d'))
let tex=new T.CanvasTexture(c);tex.colorSpace=T.SRGBColorSpace;return tex}
function decal(p,x,y,z,w,h,map){
return add(p,new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({map,transparent:true})),x,y,z)}
let halo=paint(128,128,c=>{let g=c.createRadialGradient(64,64,0,64,64,64);for(let [a,b] of [[0,1],[.16,.54],[.5,.12],[1,0]])g.addColorStop(a,'rgba(255,255,255,'+b+')');c.fillStyle=g;c.fillRect(0,0,128,128)})
function glow(p,x,y,z,d,color,a=.65){
let o=add(p,new T.Sprite(new T.SpriteMaterial({map:halo,color,transparent:true,opacity:a,depthWrite:false,blending:T.AdditiveBlending})),x,y,z);o.scale.setScalar(d);return o}
const gold=0xffbd43,cyan=0x62faff,rose=0xff5698
let times=await(await fetch('/cuts.json')).json(),seed=81,R=()=>((seed=seed*16807%2147483647)/2147483647)
let sky=0x97cfea
s.background=new T.Color(sky);s.fog=new T.Fog(0xffd6af,17,65)
add(s,new T.HemisphereLight(0xdbedff,0xf2ced1,1.06))
let sun=add(s,new T.DirectionalLight(0xffefd4,2.23),6,11,6)
r.shadowMap.enabled=true;r.shadowMap.type=T.PCFShadowMap;sun.castShadow=true
Object.assign(sun.shadow.camera,{left:-10,right:10,top:10,bottom:-10});sun.shadow.mapSize.set(2048,2048);sun.shadow.normalBias=.027
light(s,-4,3,-4,0xffb976,31);light(s,-3,4,5,0xcbeaff,8)
function words(g,str,x,y,z,w,h,bg,fg='#fff'){
 return decal(g,x,y,z,w,h,paint(768,256,c=>{c.fillStyle=bg;c.fillRect(0,0,768,256);c.textAlign='center';c.textBaseline='middle';c.font='900 172px Arial Black';c.fillStyle=fg;c.fillText(str,384,134,708)}))
}
let square=group(s),tower=group(s),fair=group(square),scanner=group(square),high=group(s),crowd=group(square)
let cream=0xffe4b1,navy=0x15294b,red=0xf63838,mint=0x16bcaf
function cyl(g,x,y,z,rad,h,c){return add(g,new T.Mesh(new T.CylinderGeometry(rad,rad,h,48),new T.MeshStandardMaterial({color:c})),x,y,z)}
let floor=shape(square,0,-3.21,0,68,.35,66,0xe8c497);floor.receiveShadow=true
for(let j=-10;j<11;j++)for(let k of [0,1])shape(square,k?j*2:0,-3.025,k?0:j*2,k?.026:42,.012,k?42:.026,0xc8896c,0)
for(let j=0;j<15;j++){
 let x=(j%5-2)*6.8,z=-14-Math.floor(j/5)*8,h=7+R()*11
 let block=group(fair,x,-3,z)
 shape(block,0,h/2,0,6.55,h,6,[0xbb8571,0xe8c8a5,0x628c99,0xc28f84][j%4])
 shape(block,0,h,0,6.86,.48,6.44,cream)
 for(let y=1.74;y<h-.6;y+=3.4)for(let d of [-1,1]){
 shape(block,d*1.52,y,3,1.96,2.46,.26,cream)
 shape(block,d*1.52,y,3.16,1.63,2.14,.14,0x23517c)
 shape(block,d*1.52,y,3.24,.09,2.18,.05,cream)
 shape(block,d*1.52,y-.94,3.3,2.14,.25,.55,cream)}
 for(let l=-3;l<4;l++)shape(block,l*.9,3.54,3.75,.9,.18,1.88,l%2?cream:red).rotation.x=.39
 if(j<5)for(let k=0;k<4;k++)ball(block,k-2,1,4,2.3,2.6,2.3,k%2?0x338055:0x73ae55)
}
for(let d of [-1,1])for(let k=0;k<4;k++){
 let post=group(fair,d*(6.6+k*.5),-3,-4*k)
 cyl(post,0,3,0,.11,6,navy);ball(post,0,6,0,.68,.96,.68,cream,true)
 for(let j=0;j<5;j++){let a=j*1.3;ball(post,cos(a)*.79,4+sin(a),sin(a)*.76,1,1.32,1,[gold,red,mint][j%3])}
}
for(let j=-18;j<=18;j++){
 let flag=shape(fair,j*.76,4.7+.023*j*j,-6,.69,.84,.08,[red,gold,mint,cream][Math.abs(j)%4])
 flag.rotation.z=.045*j
}
let disc=cyl(scanner,0,-2.94,0,3,.22,navy)
for(let d of [-1,1]){
 shape(scanner,d*2.59,.51,-.84,.51,7.41,.74,navy)
 shape(scanner,d*2.59,.51,-.41,.23,6.7,.16,cyan,0,true)}
shape(scanner,0,4,-.8,6.1,2.22,.84,navy)
let readout=['TEN','FLIGHT','NONE','???','OFF',' '].map((v,k)=>words(scanner,v,0,4,-.34,5.67,1.87,['#13689c','#008874','#c6193c','#7547a8','#087663','#171828'][k]))
let laser=shape(scanner,0,2,1.31,4.68,.061,.04,cyan,.02,true)
let glowScan=light(scanner,0,3,1,cyan,14)
shape(tower,0,-13,-6,12,46,6,0xb68665)
for(let j=-9;j<4;j++)shape(tower,0,j*3,-3,12.7,.36,.43,cream)
for(let d of [-1,1])shape(tower,d*5.5,-12,-3,.69,44,.75,cream)
let face=group(tower,0,1,-2.54)
for(let [k,c] of [navy,gold,cream].entries())cyl(face,0,0,.14*k,5.34-k*.28,.24,c).rotation.x=PI/2
for(let j=0;j<12;j++)shape(face,4.17*sin(j*PI/6),4.17*cos(j*PI/6),.5,.21,.69,.15,navy).rotation.z=-j*PI/6
let hand=group(face);shape(hand,1.97,0,.8,4.47,.31,.44,navy);ball(face,0,0,.99,.8,.8,.36,gold)
let bell=group(tower,0,8,-1.8);add(bell,new T.Mesh(new T.CylinderGeometry(.67,1.59,2.13,40),new T.MeshStandardMaterial({color:gold})));ball(bell,0,-1.1,0,.81,.81,.81,navy)
for(let j=0;j<65;j++){
 let x=(R()>.5?-1:1)*(7+R()*19),y=-15-R()*13,z=-8-R()*21
 shape(high,x,y,z,4,23,5,[0x769acf,0xb36142,0x439b98][j%3])
 R()}
let rails=group(high,0,0,-1.83)
for(let d of [-1,1])shape(rails,1.4*d,0,0,.19,42,.22,navy)
for(let j=-12;j<13;j++)shape(rails,0,j*1.48,0,3,.13,.23,gold)

const girl=actor(0),kit=actor(1),boy=actor(2),ma=actor(3),cast=[girl,kit,boy,ma]
let crowdList=[]
for(let k=0;k<22;k++){
 let rig=actor(4+k),a=rig.g;crowd.add(a);a.position.set((k%11-5)*3.78,0,-7.7-3.7*Math.floor(k/11));a.limbs=rig.arms;a.rig=rig;crowdList.push(a)
}
let cape=group(s),cloth=[]
for(let k=0;k<13;k++)cloth.push(shape(cape,0,-k*.23,0,1.94,.31,.091,k==11?gold:red,.04))
let donut=group(s),crumb=[]
for(let k=0;k<24;k++){
 let j=k*PI/12,g=group(donut,.72*cos(j),.72*sin(j),0);crumb.push(g)
 ball(g,0,0,0,.65,.65,.66,0xbd561f);ball(g,0,0,.14,.64,.64,.53,0xff5a95)
 shape(g,0,0,.41,.17,.054,.04,[cyan,gold,white][k%3]).rotation.z=j*4.4}
let cake=group(square)
cyl(cake,0,-1.83,0,5.4,2.36,0xe9679d);cyl(cake,0,-.44,0,5.53,.65,0xffedd1)
for(let j=0;j<36;j++){let a=j*PI/18;ball(cake,5.2*cos(a),-.31,5.2*sin(a),.96,1.3,.96,cream);ball(cake,5.25*cos(a),.31,5.25*sin(a),.49,.57,.49,red)}
let frosting=[]
for(let a of [girl,kit])for(let j=0;j<13;j++)frosting.push(ball(a.h,(R()-.5)*1.89,.7+R()*.36,.64,.47,.44+R()*.57,.43,0xfff4db))
let flakes=Array.from({length:80},(_,k)=>shape(s,0,0,0,.14,.29,.082,[red,mint,cream,gold][k%4]))
let flare=glow(s,0,0,2,14,white),cracks=group(square,0,-2.988,0)
for(let j=0;j<9;j++)shape(cracks,1.2*cos(j*2.1),0,1.2*sin(j*2.1),2.45,.024,.044,dark).rotation.y=-j*2.1
let badge=group(s)
shape(badge,0,0,0,1.26,1.26,.2,navy);shape(badge,0,0,.13,.76,.76,.06,cyan).rotation.z=PI/4
const V=T.Vector3
let bridge=group(s)
for(let j=0;j<15;j++)shape(bridge,0,0,-j*.11,.37,.4,.21,navy)
let streaks=Array.from({length:42},(_,k)=>shape(high,9*sin(k*23),0,-1-7*R(),.025,1+3*R(),.03,0xe9faff,0,true))
let badgeFX=cast.map(a=>{let g=group(s);shape(g,0,0,0,.69,.52,.1,navy);let b=shape(g,0,0,.085,.47,.32,.09,cyan,.03,true);let l=glow(g,0,0,.14,1.6,cyan);return {a,g,b,l}})
let beamLight=light(s,0,3,3,0xff3c16,0)
let icing=group(kit.h)
for(let k=0;k<6;k++)ball(icing,-.72+k*.28,.48+.1*sin(k),.87,.34,.28+.24*(k%3),.28,0xfff5df)
let sign=words(s,'8 MIN',0,0,0,2.68,.91,'#07376c')
let wind=group(s)
for(let j=0;j<12;j++)ball(wind,6*sin(12*j),0,-11-j%3*3,3.8,1.23,2,white,true)
for(let j=0;j<14;j++){
 let x=(j-6.5)*3.7,y=-19+R()*6,z=-17-R()*5
 let b=group(high,x,y,z);shape(b,0,0,0,3.6,24,3,[0x995662,0x25608b,0xd28764][j%3])
 for(let k=0;k<6;k++)for(let d of [-1,1])shape(b,d*.8,10-2*k,1.6,.78,1.27,.1,k%2?gold:navy)
}
for(let [j,o] of wind.children.entries()){
 o.visible=j%3==0
 if(!o.visible)continue
 o.material=new T.MeshBasicMaterial({color:white,transparent:true,opacity:.43})
 for(let d of [-1,1]){let puff=ball(o,.36*d,-.08,0,.63,.69,.91,white,true);puff.material=o.material}
}

let brick=paint(512,512,c=>{
 c.fillStyle='#d3c6b9';c.fillRect(0,0,512,512)
 for(let y=0;y<16;y++)for(let x=-1;x<8;x++){let n=202+Math.floor(44*R());c.fillStyle='rgb('+n+','+n+','+n+')';c.fillRect(x*64+y%2*32,32*y,62,30)}
 for(let j=0;j<24000;j++){c.fillStyle=R()<.5?'#ffffff23':'#432c2c17';c.fillRect(R()*512,R()*512,2,2)}
})
function tile(o,x,y){
 let tex=brick.clone();tex.wrapS=tex.wrapT=T.RepeatWrapping;tex.repeat.set(x,y);tex.needsUpdate=true
 o.material=o.material.clone();o.material.map=tex;o.receiveShadow=true
}
tile(floor,5,5)
for(let block of fair.children.slice(0,15)){
 let wall=block.children[0];tile(wall,1,wall.geometry.parameters.height/6||2)
 for(let o of block.children){o.castShadow=true;o.receiveShadow=true}
 for(let j of [-1,1]){
 let tree=group(block,j*2.9,0,4.9)
 cyl(tree,0,2,0,.17,4,0x694036)
 for(let k=0;k<9;k++)ball(tree,cos(k*2.4),3.65+R()*2,sin(k*2.4),1.9,2.1,1.84,[0x43834a,0x87b546,0x356749][k%3])
 tree.traverse(o=>{if(o.isMesh)o.castShadow=true})
 }
}
tile(tower.children[0],2,8)
for(let o of tower.children)o.receiveShadow=true
for(let o of scanner.children)if(o.isMesh)o.receiveShadow=true
const energy=await(await fetch('/energy.json')).json()
function stride(a,v,dist,start,run){
 let ph=v*2*PI,step=dist/2
 a.g.position.set(.055*sin(ph),-.03,start+v*dist)
 a.g.rotation.set(0,0,0)
 a.legs.forEach((o,k)=>{
 let f=(v+k*.5)%1,stance=run?.35:.5
 let z=dist*(stance/2-(f<stance?f:stance*(1-smooth((f-stance)/(1-stance)))))
 o.rotation.x=-Math.asin(z/2)
 o.position.y=-3+2*Math.cos(o.rotation.x)+.5*Math.abs(Math.sin(o.rotation.x))+(f<stance?0:(run?.51:.23)*sin(PI*(f-stance)/(1-stance))**2)
 a.arms[k].rotation.set((k?1:-1)*(run?.93:.55)*sin(ph+.38),0,(k?1:-1)*.12)
 })
}
let dome=add(s,new T.Mesh(new T.SphereGeometry(78,32,24),new T.ShaderMaterial({side:T.BackSide,vertexShader:'varying float h; void main(){ h=position.y/78.;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:'varying float h;void main(){gl_FragColor=vec4(mix(vec3(1.,.63,.36),vec3(.07,.31,.73),smoothstep(-.22,.46,h)),1.);\n#include <colorspace_fragment>\n}'})))
for(let o of fair.children)if(o.isMesh)o.visible=false
for(let block of fair.children.slice(0,15)){
 let y=block.children[1].position.y
 add(block,new T.Mesh(new T.ConeGeometry(5,5,4),new T.MeshStandardMaterial({color:0x384360})),0,y+2.6,0).rotation.y=.785
 for(let d of [-1,1])shape(block,d*3, y*.5,3.13,.41,y,.48,0xcfa789)
}
let rim=add(s,new T.DirectionalLight(0xffd694,3.75),4,5,-6)
for(let d of [-1,1]){
 let spire=group(high,7*d,-22,-13)
 tile(cyl(spire,0,10,0,2,20,0xc49983),2,4)
 for(let y of [6,10,14,18,20]){
 cyl(spire,0,y,0,2.18,.34,0xffdfaf)
 for(let k=0;k<10;k++){let a=k*PI/5
 shape(spire,2*sin(a),y-1.6,2*cos(a),.56,1.71,.09,k%3?navy:gold).rotation.y=a}
 }
 add(spire,new T.Mesh(new T.ConeGeometry(2.5,6,14),new T.MeshStandardMaterial({color:0x27305b})),0,23,0)
 cyl(spire,0,26,0,.06,2.8,gold)
 shape(spire,.86,26.9,0,1.69,.79,.07,0xdc2547)
}

const target=new T.WebGLRenderTarget(900,1600,{samples:4,type:T.HalfFloatType})
target.depthTexture=new T.DepthTexture(900,1600)
const screen=new T.Scene(),ortho=new T.OrthographicCamera(-1,1,1,-1,0,1)
let lens={value:10}
screen.add(new T.Mesh(new T.PlaneGeometry(2,2),new T.ShaderMaterial({uniforms:{tex:{value:target.texture},depth:{value:target.depthTexture},lens},vertexShader:'varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}',fragmentShader:`
varying vec2 v;
uniform sampler2D tex,depth;
uniform float lens;
float z(vec2 p){return 1.8/(90.-texture2D(depth,p).r*89.98);}
void main(){
 float d=z(v),coc=clamp((d-lens-1.)*.94,0.,8.),occ=0.,edge=0.;
 vec2 px=vec2(1./900.,1./1600.);
 vec3 rgb=texture2D(tex,v).rgb,sum=rgb,glare=vec3(0.);
 for(int k=0;k<16;k++){
 float a=float(k)*2.4;
 vec2 dir=vec2(cos(a),sin(a))*px;
 float rad=sqrt((float(k)+.5)/16.);
 sum+=texture2D(tex,v+dir*coc*rad).rgb;
 float dz=d-z(v+dir*rad*180./max(d,3.));
 occ+=smoothstep(.025,.14,dz)*(1.-smoothstep(.25,1.2,dz));
 edge+=step(.29,z(v+dir*1.65)-d);
 glare+=max(texture2D(tex,v+dir*rad*28.).rgb-1.,vec3(0.));
 }
 rgb=sum/17.*(1.-occ*.052-edge*.052)+glare*.011;
 rgb*=1.08-.66*dot(v-.5,v-.5);
 rgb=rgb*(1.+rgb*.18)/(1.+rgb*.48);
 rgb=pow(rgb,vec3(1.055,1.07,1.055))+vec3(.004,.003,.007);
 gl_FragColor=vec4(rgb,1.);
 #include <colorspace_fragment>
}` })))
for(let block of fair.children.slice(0,15))block.visible=false
function castle(root,x,y,z,w,h){
 let b=group(root,x,y,z),stone=0xdcb698,slate=0x273254
 tile(cyl(b,0,h/2,0,w,h,stone),4,4)
 for(let Y of [h-1,h-1.5,h-6,h-11]){
 cyl(b,0,Y,0,w+.19,.24,0xc39b79)
 for(let k=0;k<12;k++){
 let a=k*PI/6,f=group(b,w*sin(a),Y,w*cos(a));f.rotation.y=a
 if(Y==h-1){shape(f,0,.53,0,1.2,1.5,.89,stone);continue}
 shape(f,0,-1.93,0,1.19,2.54,.31,0xf6dbb5)
 shape(f,0,-1.94,.18,.97,2.26,.14,slate)
 for(let j of [-1,1])shape(f,j*.25,-.61,.13,.74,.15,.28,cream).rotation.z=-j*.81
 shape(f,0,-1.94,.26,.07,2.26,.05,cream)
 shape(f,0,-1.75,.27,.99,.08,.07,cream)
 shape(f,0,-3.21,.18,1.39,.2,.56,stone)
 }}
 add(b,new T.Mesh(new T.ConeGeometry(w+.25,w*2.1,24),new T.MeshStandardMaterial({color:slate})),0,h+w,0)
 cyl(b,0,h+w*2,0,.06,3,gold);shape(b,1,h+w*2+1,0,2,.74,.06,0xb91939)
 b.traverse(o=>{if(o.isMesh){o.receiveShadow=true;o.castShadow=true}})
}
for(let j=-2;j<=2;j++)castle(fair,j*8,-3,-16-Math.abs(j%2)*2,4.1,j%2?21:16)
for(let j of [-1,1]){
 castle(fair,j*13,-3,-4,3.7,17)
 for(let k=-2;k<=2;k++){
 let post=group(fair,j*7,-3,k*4)
 cyl(post,0,3,0,.136,6,navy);cyl(post,0,.5,0,.37,1,gold)
 shape(post,0,6,0,.61,1,.61,0xffefc1,.04,true)
 glow(post,0,6,.31,2.8,0xffac42)
 for(let y of [5.45,6.55])shape(post,0,y,0,.92,.18,.92,navy)
 }
}
for(let k=0;k<60;k++)shape(face,4.72*sin(k*PI/30),4.72*cos(k*PI/30),.48,.07,.26,.06,navy).rotation.z=-k*PI/30
for(let r of [3.48,3.6,4.91])add(face,new T.Mesh(new T.TorusGeometry(r,.051,6,96),new T.MeshStandardMaterial({color:gold})),0,0,.52)
const sparkles=Array.from({length:70},()=>glow(s,R()*20-10,R()*12-5,-9+R()*11,.05+R()*.19,0xffdd95))
const shadePads=cast.map(()=>{let pad=decal(square,0,-3.007,0,5.6,3.6,halo);pad.rotation.x=-PI/2;pad.material.color.set(0x301525);pad.material.depthWrite=false;return pad})
for(let j of [-1,1]){
 for(let y of [-2.42,2.83,4.93])shape(scanner,2.6*j,y,-.56,.98,.29,1,gold)
 shape(scanner,2.6*j,5.42,-.57,.58,.58,.58,gold).rotation.z=.785
 for(let k=0;k<7;k++)shape(scanner,j*2.93,k*.71-1.95,-.65,.23,.23,.33,cream).rotation.z=.785
}
for(let k=0;k<13;k++){let o=cloth[k];o.castShadow=true;o.receiveShadow=true}
let ribbon=add(s,new T.Mesh(new T.PlaneGeometry(1,1,40,10),new T.MeshStandardMaterial({side:T.DoubleSide,map:paint(512,128,c=>{
c.fillStyle='#bd0927';c.fillRect(0,0,512,128)
for(let j of [5,11,116,122]){c.fillStyle='#ffca64';c.fillRect(0,j,512,2)}
c.translate(256,64);c.rotate(.7854);c.strokeStyle='#ffca64';c.lineWidth=6;c.strokeRect(-26,-26,52,52)
}),roughness:.64})))
ribbon.frustumCulled=false;ribbon.castShadow=true
for(let k=0;k<17;k++){
 let a=2.4*k,x=cos(a),z=sin(a),l=1.57+.44*sin(17*k)
 let g=group(cracks);g.rotation.y=-a
 shape(g,l/2,.01,0,l,.02,.084,0x271620)
 shape(g,l+.39,.01,.12,.87,.02,.063,0x271620).rotation.y=-.33
}
const debris=[0x996d53,0xd5a571,0xf3ca9c].map(color=>new T.MeshStandardMaterial({color}))
for(let o of flakes)o.orig=o.material
for(let j of [-1,1])for(let k of [0,1]){
 let x=j*(4.86+6.24*k),flag=group(fair,x,5.5,-11.6)
 let mat=new T.MeshStandardMaterial({map:paint(128,384,c=>{
 c.fillStyle=k?'#233d6b':'#7f122b';c.fillRect(0,0,128,384)
 c.strokeStyle='#ffd877';c.lineWidth=4;c.strokeRect(7,6,114,370)
 c.translate(64,163);c.rotate(.7854);c.strokeRect(-33,-33,66,66);c.fillStyle='#ffdf8a';c.fillRect(-12,-12,24,24)
 }),side:T.DoubleSide})
 let plane=add(flag,new T.Mesh(new T.PlaneGeometry(1.76,6.4,12,24),mat))
 let pos=plane.geometry.attributes.position
 for(let n=0;n<pos.count;n++)pos.setXYZ(n,pos.getX(n),pos.getY(n)+Math.abs(pos.getX(n))*.78*cl(-pos.getY(n)-2),.12*sin(pos.getX(n)*8+pos.getY(n)*.67))
 plane.geometry.computeVertexNormals();plane.castShadow=true;plane.receiveShadow=true
 shape(flag,0,3.25,0,2.3,.14,.24,gold)
}
for(let j=0;j<42;j++){
 let a=j*PI/21
 ball(cake,5.37*cos(a),-2.67,5.37*sin(a),.92,.79,.86,0xfff0db)
 ball(cake,5.39*cos(a),-1.04-.18*sin(j*3),5.39*sin(a),.89,1.27+.47*cos(5*j),.4,0xfff2df)
}
for(let o of cake.children){o.receiveShadow=true;o.castShadow=true}
for(let [k,o] of frosting.entries()){o.scale.x*=1.52;o.scale.y*=.55;o.position.y+=.14*sin(5*k);o.scale.z*=1.44}
let crumbs=Array.from({length:70},(_,k)=>ball(cake,0,0,0,.24,.31,.24,k%4?0xffeed9:0xff88a3))

const ensemble=crowdList.map((g,k)=>{
 let rig=g.rig,row=k>10?1:0,slot=k%11-5,dir=slot<0?1:-1
 let x=slot*4.27+row*1.93,z=-6.46-row*4.07-.75*cos(k*5)
 let seed=(.3349+k*.61803)%1
 let prop=group(g)
 if([1,4,7,10,14,18].includes(k)){
  let stem=cyl(prop,0,1.31,0,.018,2.62,0x45405b)
  let balloon=ball(prop,0,3.36,0,1.31,1.64,1.31,[0xff474a,0xffb529,0x37c5cd][k%3]);balloon.castShadow=true
 }
 return {rig,g,k,dir,x,z,seed,prop}
})
let maxGap={},samples={}
function checkGrip(name,got,goal){
 let e=got.distanceTo(goal)
 maxGap[name]=Math.max(maxGap[name]||0,e);samples[name]=(samples[name]||0)+1
}

window.frame=t=>{const cuts=times;let i=cuts.findLastIndex(x=>x<=t),p=(t-cuts[i])/(cuts[i+1]-cuts[i]),q=smooth(p),wave=sin(t*4),burst=x=>Math.exp(-((t-x)**2)/.013),pulse=[19,20.35,25.7,26.24,30.98,31.66].reduce((a,x)=>a+burst(x),0)
function shot(c,x,y,z,X,Y,Z=0,tilt=0){
c.position.set(x,y,z);c.lookAt(X,Y,Z);c.rotateZ(tilt)}
function play(a,x,y,z,yaw,look,pitch,roll,worry,mouth,cry=0){
let {g,h,jaw,eyes,arms,tears,brows}=a,b=sin(3.3*t+x),blink=Math.pow(Math.max(0,cos(2.52*t+(a==kit?1.4:.4))),210)
a.worry=worry;g.visible=true;g.position.set(x,y+.017*b,z);g.rotation.set(.029*b,yaw,.033*b)
h.rotation.set(pitch+.025*b,look,.033*b+roll)
jaw.scale.set(.67+mouth*.59,mouth+.036+.02*b,1)
eyes.forEach((o,k)=>{
let j=k?1:-1
o.position.x=.327*j+.081*sin(look*4+.19*b)
o.scale.y=(1-.94*blink)*(.91+.19*worry)
brows[k].position.y=.276+.075*worry+.019*b*j
brows[k].rotation.z=-j*(.07+worry*.41)
tears[k].visible=cry>.01;tears[k].position.y=-.156-.431*cry*(k?.69:1);tears[k].scale.set(.102*cl(cry*6),.11+.13*cry,.069)
arms[k].quaternion.setFromUnitVectors(new V(0,-1,0),new V(j*.11,-1,.16+.09*b).normalize())
if(a.locks[k])a.locks[k].rotation.z=roll*-.74+.083*sin(t*5-k)})
}
function reach(a,k,x,y,z){
a.arms[k].quaternion.setFromUnitVectors(new V(0,-1,0),new V(x,y,z).normalize())}
let S=(a,b)=>smooth((p-a)/(b-a)),B=(a,w=.095)=>Math.exp(-(((p-a)/w)**2)),u=t-cuts[i]
let air=i>=24&&i<=52&&i!=37||i==21,clock=[21,24,25,38,39,40,41,42,43].includes(i)
square.visible=!air;high.visible=air;tower.visible=clock;rails.visible=air&&!clock&&i<45
scanner.visible=[0,1,4,9,10,11,12,13,14,15,37,58,59,60,61].includes(i)
crowd.visible=!air&&i<58;cape.visible=donut.visible=badge.visible=false
cake.visible=i>=53&&i<=56;cracks.visible=i==19||i==20;cracks.scale.setScalar(i==19?S(.31,.39):1)
s.background.set(air?0x74c1f4:0x79cafa);s.fog.color.set(air?0xb0d4fb:0xbfe6ff)
sun.position.set(6,11,6);sun.intensity=air?1.52:2.25
for(let a of cast){a.g.visible=false;a.smile.visible=false;a.jaw.visible=true;a.pow.visible=a.spark.visible=true;a.legs.forEach(o=>o.rotation.set(0,0,0))}
frosting.forEach(o=>o.visible=i>=53&&i<=56)
let A=(a,x=0,y=0,z=0,r=0,l=0,n=0,w=.1,m=.21,c=0)=>{
 play(a,x,y,z,r,l,n,.067*sin(t*4+x),w,m,c)
 a.g.rotation.x+=.05*sin(t*3);a.g.rotation.z+=.04*wave
}
let smile=a=>{a.jaw.visible=false;a.smile.visible=true}
let arms=(a,y,x=.2,z=.65)=>{for(let k of [0,1])reach(a,k,k?x:-x,y,z)}
let C=(x,y,z,X=0,Y=.7,Z=0,h=0)=>shot(cam,x,y,z,X,Y,Z,h)
let close=(a,z=6)=>C(a.g.position.x+1.34-2.5*q,a.g.position.y+1.25,a.g.position.z+z-.62*q,a.g.position.x,a.g.position.y+1.43,a.g.position.z)
let clothAt=(x,y,z,rot,len=1,w=1)=>{
 cape.visible=true;cape.position.set(x,y,z);cape.rotation.set(0,0,rot);cape.scale.set(w,len,1)
 cloth.forEach((o,k)=>{o.position.z=.28*sin(t*7-k*.63)*k/12;o.rotation.x=.39*cos(t*7-k*.63)*k/12})}
let D=(x,y,z,e=0,rot=0)=>{donut.visible=true;donut.position.set(x,y,z);donut.rotation.set(rot,0,.19*wave);crumb.forEach((o,k)=>o.visible=k>=e)}
let panel=i==1?(p<.51?1:2):i==4?1:i==12?3:i>=13&&i<16?2:i==37||i==60?5:i==61?4:0
readout.forEach((o,k)=>o.visible=k==panel)
laser.visible=i==10||i==12||i==37||i==60;laser.position.y=2.95-5.54*(i==12?(t*3)%1:q)
glowScan.intensity=i==12?Math.max(0,62*wave):11;glowScan.color.set(i==12||i==13?red:cyan)
bell.rotation.z=.68*sin(t*11);hand.rotation.z=i<38?-.08:i==38?-.08-.74*q:-.82
let rising=i==2?S(.04,.68):i==22?q:i==23?1:i==57?1-q:0
crowdList.forEach((a,k)=>{
 let j=k%11;a.position.y=-.03+.02*sin(t*5+k)+rising*(4+k%6*1.2)
 a.rotation.z=.012*sin(t*3+k)+rising*.56*sin(t*2+k)
 a.limbs.forEach((o,n)=>o.rotation.z=(n?1:-1)*(.21+rising*1.96+.17*sin(t*6+k)+(i==14&&k==5?1.4:0)))})
flakes.forEach((o,k)=>{
 let v=i==53?Math.max(0,(p-.26)*2.5):i==19?Math.max(0,p-.3):p
 o.visible=[0,1,19,53,61].includes(i)&&v>0
 if(i==19||i==53){o.position.set(sin(k*13)*v*6,(i==19?-3:0)+v*(4+k%8)-6*v*v,cos(k)*v*5);o.scale.setScalar(i==53?1.29:.66)}
 else{o.position.set(7*sin(k*53),7-((k*3.22+t*3)%11),-3+5*cos(k));o.scale.setScalar(.76)}
 o.rotation.set(t*5,k,k+t*3)})
flare.material.opacity=i==53?B(.25,.048):i==12?.6*B(.77):i==52?B(.66,.06):0
if(i==0||i==9||i==10||i==11||i==15||i==35||i==36||i==58){
 A(girl,0,.1,0,.16,-.38+.73*q,.17-.41*q,i==15?.91:.28,.24+.36*B(.6))
 if(i==0){smile(girl);arms(girl,-.94+1.55*S(.25,.63),.63);C(5-8*q,4-3*p,19-7*q,0,1.63)}
 else if(i==10){girl.g.position.z=2-2*q;girl.legs.forEach((o,k)=>o.rotation.x=(k?1:-1)*.48*sin(t*9));C(-1+2*q,1,14-4*q)}
 else if(i==11){arms(girl,.25,-.79);girl.eyes.forEach(o=>o.scale.y=.085);girl.jaw.scale.y=.2+.56*Math.abs(sin(t*16));girl.g.rotation.x=.23*wave;close(girl)}
 else if(i==15){let v=B(.36)+B(.72);girl.g.position.y=v*.63;arms(girl,-.9+1.77*v,.48);C(2-3*q,1,13-4*q)}
 else{if(i==36){smile(girl);reach(girl,1,-.4,.13,1);girl.g.rotation.z=-.17}if(i==58)C(4-7*q,3,18-5*p,0,1.48);else close(girl,7)}
}else if(i==1||i==4||i==5){
 let a=i==1&&p>.51?girl:kit,h=a==kit?1+1.03*sin(PI*p):0
 A(a,0,h,1,-.23,.41,.18,a==kit?.08:.95,.3)
 if(a==kit){smile(a);arms(a,.37,.91);a.legs[0].rotation.x=-.92;clothAt(0,h+.75,.34,-.44)}
 if(i==5){a.g.rotation.z=.84*sin(t*3);a.g.position.x=1.35*wave;C(-2+4*q,-1,12-4*q,0,2)}
 else C(1.6-3*p,1.71,15-2*p,0,2.12)
}else if(i==2||i==3||i==22||i==23||i==57){
 A(girl,0,0,0,.23,-.46,-.63,.94,.69)
 arms(girl,-.46,.76)
 if(i==23||i==57){A(ma,2.64,3+wave-rising*-1-3*(i==57?q:0),0,-.54,-.31,.42,.94,.72);arms(ma,.72,1);ma.g.rotation.z=.72*wave;reach(girl,1,.62,1,.11);C(3,1,17,1.31,2.35)}
 else if(i==3){C(4-6*q,2,7,0,1.31,0,PI*2*q)}
 else{C(4-7*q,1+10*q,17+6*q,0,2.56,0,.14-.28*q);if(i==2&&p>.65)C(1+wave,12-4*q,3,0,.21,0,-.21+.21*p)}
}else if(i>=6&&i<=8){
 let f=i==6?q:i==7?1:1-q
 A(girl,-1.53,0,0,.45,.31,-.32,.87,.56)
 A(kit,1.63,1.5,-.28,-.5,-.21,.26,.12,.44);smile(kit)
 reach(kit,0,-.27,-.71+.81*f,1);reach(girl,1,.35,.13,1)
 D(i==8?1.01-2.53*S(.03,.55):-.66+1.69*f,i==8?2.84+.8*sin(S(.05,.58)*PI):.77+1.98*f,1.39-(i==8?1.13*q:0),i==6?0:i==7&&p<.44?0:6,i==8?1.51*S(.1,.57):0)
 if(i==7)C(2.34,3.27,7.62-.84*B(.51),1.21,2.89,1)
 else if(i==8)C(.5-2*q,3.52,11-2*q,-1.22,2)
 else C(-1+q,1,12-.75*q,0,1.5)
}else if(i==12||i==13||i==37||i==60||i==61){
 A(girl,0,0,0,0,.17,-.38,.84,.35);if(i==61)smile(girl)
 if(i==37){reach(girl,1,.41,1,.21);readout[5].visible=p>.43;readout[0].visible=p<=.43}
 C(.4*wave,3.89,16-4*S(.13,.42),0,i==37?2.34:3.32,-.72,i==12?.046*sin(45*t):0)
}else if(i==14){
 let a=crowdList[5];scanner.visible=false;a.limbs.forEach((o,k)=>o.rotation.set(-1.44,0,(k?1:-1)*(-.72-.21*sin(18*t))))
 C(.4*wave,.75,3.21-2*q,0,.4,-5.5)
}else if(i>=16&&i<=20||i==59||i==62||i==64){
 let v=i==16?1.63*(1-q):i==18?.71+.28*wave:i==19?1.36*(1-S(0,.33)):0
 A(girl,-1.85,0,0,.76,.21,-.19,.72,.23)
 A(kit,1.89,v,0,-.74,-.25,.14,.32,.3+.24*wave)
 if(i<18||i==62)smile(kit)
 reach(kit,0,-.27,-.44,1);reach(girl,1,.35,-.28,1)
 if(i==16||i==17)clothAt(.28-q*.46,.81+v,1.14,-.06)
 if(i==18){girl.g.rotation.x=.46*q;arms(girl,-.71+q*1.15,-.15);kit.g.rotation.z=-.62*q}
 if(i==19){cracks.position.x=1.85;C(1.91,-1.83,7.3-2.36*q,1.9,-2.24,0,.08*B(.37))}
 else if(i==59){badge.visible=true;badge.position.set(.55,.82,1.48);C(.83,1.28,13-3*q,0,1.54)}
 else if(i==64){kit.h.rotation.y=.71*q;girl.h.rotation.y=-.79*q;for(let a of [kit,girl]){a.jaw.scale.y=1;a.g.position.y=.47*B(.32);arms(a,-.23,.64)}C(0,1.4,16-3*q,0,1.1)}
 else if(i==17||i==62)close(kit,7)
 else if(i==20)close(girl)
 else C(1-2*p,1.5,15-3*q)
}else if(i==21){
 C(2-4*q,6.33,10-4*q,0,7.84,-1.8,.08*wave)
}
else if([24,25,38,40,43].includes(i)){
 let d=i==43?S(.31,.95)*7:0
 let x=3.61*cos(hand.rotation.z),y=1+3.61*sin(hand.rotation.z)
 A(kit,x,y-1.98-d,-.57,-.14,-.33,.43,.92,.44+.43*Math.abs(sin(13*t)),.38)
 arms(kit,1,-.68,-.61);kit.g.rotation.z=.19*wave;kit.legs[1].rotation.x=.7*wave
 if(i==25||i==38)C(4-5*q,y+1.3,17-5*q,x-.94,y-1,0,-.15+.22*q)
 else if(i==43)C(x+1,1,11,x,y-1-d*.83)
 else close(kit,7.1)
}else if(i==26||i==27||i==39||i==41||i==42||i==32){
 A(girl,0,0,0,i==27?2.91:.21,-.26,i==26?.41:-.45,.81,.38+.31*wave,i==42?q:.04)
 if(i==26){clothAt(.41,.44,1.28,.28);arms(girl,-.31,-.61);C(-.81+q,1.35,8.73-p)}
 else if(i==27){
 rails.position.y=-4*p
 for(let k of [0,1]){let j=k?1:-1;reach(girl,k,.13,.43+j*sin(t*9),1);girl.legs[k].rotation.x=.51+j*.51*sin(t*9)}
 clothAt(0,-.38,.68,-.29,.85);C(3-5*p,-1.34,11-2*q)}
 else{if(i==42)reach(girl,1,-.21,.78,1);if(i==32)girl.h.rotation.x=.5-.84*q;close(girl,i==41?8.47:6.42)}
}else if(i>=28&&i<=34){
 let y=i==28?-2+4*q:i==30?2-4*q:i==31?-2+4*q:2
 A(girl,-1.64,0,0,.67,.31,-.25,.74,.49)
 A(boy,1.52,y,0,-.38,-.26,.32,.96,.68)
 boy.g.rotation.z=-.39+.26*wave;arms(boy,.47,.75)
 reach(girl,1,.11,y*.39-.54,1)
 if(i==33||i==34){boy.pow.visible=boy.spark.visible=girl.pow.visible=girl.spark.visible=i==33&&p<.43;reach(boy,1,-.81,-.44,1);reach(girl,1,-.21,.34,1)}
 if(i==33||i==34){boy.g.rotation.y=-.15;boy.g.position.set(.66,1.26,0);girl.g.position.set(-2.15,0,0);girl.g.rotation.y=.26;reach(boy,1,-.23,-.86,.35);reach(girl,1,0,-.33,.72);C(1.11-1.43*q,1.1,i==34?6.51:11.24-1.21*q,i==34?-.31:.87,.78)}
 else C(1-2*p,1,14-2*q,0,y*.56)
}else if(i>=44&&i<=52){
 let a=i==44?4-7*q:i==45?-3+4*q:i==50?1.3+3*q:i>50?.25:1.27
 let lift=i==50?3*q:0,d=i>=51?1.66:i>=45?3.14:2.23
 A(girl,-d,lift,0,.79,.28,-.26,.89,.47)
 A(kit,d,a,0,-.91,-.21,.34,.92,.52)
 reach(girl,1,.07,.13+a*.24,1);reach(kit,0,-.04,-.44,1)
 girl.g.rotation.z=.22+.11*wave;kit.g.rotation.z=-.25+.18*wave
 girl.legs[0].rotation.x=-.76;kit.legs[1].rotation.x=-.63
 if(i>=45&&i<=50)clothAt(-.88,.83+lift,1.33,1.69+.14*wave,i==45?q*.74:.72,.42)
 if(i==47||i==48)C(-.33,1.76,7.89-1.34*q,0,1,1)
 else if(i==49)close(kit)
 else if(i==52){kit.g.position.x=1.51;kit.h.rotation.x=.07;reach(girl,1,.06,.48,1);girl.g.position.x=-1.92+.86*q;kit.pow.visible=kit.spark.visible=p<.66;C(1.48-2.49*p,1.75,9-1.95*q,0,1.34,0,.13*B(.65))}
 else C(3.2-5*q,2+lift,20-2*q,0,(a+lift)/2,0,.26-.52*q)
}else if(i>=53&&i<=56){
 let y=i==53?7-7*S(0,.28)+1.41*B(.39):.16
 A(girl,-1.61,y,0,.58,.27,.11,.45,.32,i==56?.73:0)
 A(kit,1.61,y,0,-.42,-.24,.14,.26,.15)
 if(i>=54)smile(kit)
 if(i==53){arms(girl,.71,.76);arms(kit,.67,.54);C(-3+6*q,6,18-4*q,0,1.76)}
 else if(i==54)close(kit,7)
 else{reach(kit,0,-.22,-.11,1);D(.29-.78*q,.61+.24*q,1.78,12);if(i==56)smile(girl)
 C(.89-1.34*q,1.53,i==55?6.3:13.6,0,i==55?.6:1.28,1)}
}else if(i==63){
 A(ma,0,0,0,.26,-.32,-.19,.11,.39+.34*sin(t*13));reach(ma,1,-.29,.5,1);C(-2+3*q,1,17-11*q,0,1.37)}
icing.visible=i>=53&&i<=56
bridge.visible=false;sign.visible=false;sign.position.set(0,.04,2.32)
if(i==4){scanner.visible=false;C(3-6*q,.22,13,0,1.83)}
if(i==9||i==11||i==15)scanner.visible=false
if(i==11)arms(girl,-.33,-.72)
if(i==1&&p<.51){kit.g.position.y=.12+.51*p;kit.g.position.z=0;C(1,1.1,15,0,2.21)}
if(i==19)C(1.28,1.6,6.1-2*p,1.8,-2.79)
if(i==24||i==40){kit.h.rotation.y=.22;C(kit.g.position.x-.5,kit.g.position.y+1.42,6.21,kit.g.position.x,kit.g.position.y+1.31)}
if(i==27){rails.position.y=-p*5;girl.g.position.z=-.58}else rails.position.y=0
if(i==49||i==54||i==62){kit.h.rotation.y=.42;close(kit,7)}
if(i==55)C(0,1.54,8.6-p,0,.96,1.11)
if(i==63)C(3-4*q,2,19-12*q,0,.97)
if(i==56)reach(kit,0,-.56,-.35,1)
if(i>=45&&i<=50){
 let pos=(a,k)=>a.arms[k].localToWorld(new V(0,-1.73,0))
 let a=pos(girl,1),b=pos(kit,0),v=b.sub(a)
 cape.position.copy(a);cape.quaternion.setFromUnitVectors(new V(0,-1,0),v.clone().normalize())
 cape.scale.set(.49,v.length()/2.76*(i==45?S(0,.75):1),.45)
 if(i==47||i==48)C(.87-q,2.74,10.8-1.04*p,0,1.05,1.21)
}
if(i==52){girl.g.position.x=-2.01+.97*S(.18,.65);kit.g.rotation.y=-.97;kit.h.rotation.y=-.28;reach(girl,1,-.32,.37,1);C(.8-1.81*q,1.51,8.29-2*q,.34,1.42)}
if(i==57){ma.g.position.y=3.31-3.31*q;ma.g.rotation.z=.44*(1-q);reach(ma,0,-.36,-.31,1)}
if(i==59){scanner.visible=false;kit.g.rotation.y=-.44;badge.position.set(.38,.8,1.6)}
if(i==61)C(.47*wave,4,15-4*q,0,3.66)
wind.visible=false;wind.children.forEach((o,k)=>o.position.y=((k*11+t*(i>=43?3:.43))%20)-9)
streaks.forEach((o,k)=>{o.visible=[27,30,31,43,44,50,51,52].includes(i);o.position.y=((t*(i==27?-12:16)+k*7.34)%24+24)%24-12})
if(i==29||i==30||i==33){
 let d=i==30?S(.12,.68):0
 reach(girl,1,.14,.34-d*1.43,1)
 let spot=girl.arms[1].localToWorld(new V(0,-1.69,0))
 let ankle=boy.legs[0].localToWorld(new V(0,-1.69,0))
 boy.g.position.add(spot.sub(ankle))
 if(i==33){boy.g.rotation.z=-.1;reach(boy,1,-.71,-.94,.25)}
 C(2-3*p,2,14-3*q,0,1.44-d)
}
if(i==31){boy.g.position.y=-.48+4*q;C(-1+q,2,14,0,1.17)}
if(i==34){girl.g.position.x=-1.62;C(.86-q,.77,6.61,-.28,.49)}
for(let {a,g,b,l} of badgeFX){
 g.visible=a.g.visible&&[19,28,29,30,31,32,33,34,35,36,52].includes(i)
 a.pow.visible=a.spark.visible=false
 if(g.visible){
 let pt=a.arms[1].localToWorld(new V(0,-1.21,0));g.position.copy(pt).add(cam.position.clone().sub(pt).normalize().multiplyScalar(.68));g.quaternion.copy(cam.quaternion)
 b.visible=l.visible=!(i==19&&p>.3||i==30||i==33&&a==boy&&p>.45||i==34&&(a==boy||p>.35)||i==36||i==52&&p>.61)
 }
}
beamLight.intensity=i==12||i==13?48+22*wave:i==21?84:0
if(air){s.background.set(0x4898da);s.fog.color.set(0xb4c9ef)}
if(i>=38&&i<=52){sun.intensity=1.11;beamLight.position.set(-4,3,-2);beamLight.intensity=112}else beamLight.position.set(0,3,3)
if(i==44||i==50||i==53)cam.rotateZ(.062*B(.34)*sin(57*t))
if(i==52){for(let j of badgeFX)j.g.visible=false;kit.g.rotation.z=0;girl.g.rotation.z=0;kit.h.rotation.x=0;reach(girl,1,-.36,.33,1)}
if(i==2&&p>.64)C(-2+3*q,10,6,0,.51,0,.26)
if(i==16||i==18)C(2-4*q,1.98,15-1.94*q,0,.72)
if(i==17||i==62){kit.g.rotation.y=-.37;kit.h.rotation.y=.12}
if(i==8)reach(kit,0,.02,-.75,1)
if(i==28||i==31||i==44||i==51){cam.position.y+=4.7;cam.lookAt(0,.1,0);cam.rotateZ(.24-.51*q)}
if(i==41){girl.h.rotation.y=.28-.6*q;reach(girl,0,-.18,.19,1)}
if(i==45||i==46||i==50){let lift=i==50?3*q:0;C(3-5*q,3.4+lift,20,0,1+lift,0,.22-.44*q)}
if(i==57){C(3-5*q,4.5,19,0,1.64)}
if(i==63){ma.h.rotation.y=-.37;ma.g.rotation.x=.23*S(.49,.8)}
for(let a of cast)for(let o of a.legs)o.position.y=-1
if(i==3)C(3-5*q,2,8,0,1.36,0,.22-.44*q)
if(i==28||i==31)C(3-4*q,3.5,16,0,.66,0,.15-.32*q)
if(i==34)C(.3-q,.82,8,-.07,.52)
if(i==0){reach(girl,1,.65*sin(13*t)*sin(PI*p),-.8+1.8*S(.07,.27)-1.7*S(.73,.95),.4)}
if(i==9||i==10){
 let run=i==9
 stride(girl,p*(run?2:1),run?3.1:2,run?-8.2:-2,run)
 if(run){crowd.visible=false;C(-5+q*2,.18,3+6*p,0,.39,girl.g.position.z)}
 else C(2.4-3*p,1.34,13,0,1.17,girl.g.position.z)
 girl.h.rotation.z+=.06*sin(PI*4*p)
}
if(i==15||i==64){
 for(let a of i==15?[girl]:[girl,kit]){
 let v=p-(a==kit?.07:0),flight=cl((v-.25)/.42)
 a.g.position.y=4*flight*(1-flight)*1.15-.015
 a.g.rotation.x=.33*Math.exp(-((v-.19)**2)/.005)+.4*Math.exp(-((v-.7)**2)/.004)
 a.legs[0].rotation.x=-.57*sin(PI*flight);a.legs[1].rotation.x=.34*sin(PI*flight)
 }}
for(let a of cast){
 if(!a.g.visible)continue
 let f=a==girl,k=a==kit
 let mode=a.smile.visible?'happy':a.tears[0].visible?'scared':a.worry>.68?'sad':'neutral'
 if(k&&[4,5,6,7].includes(i))mode=i==5?'laughing':'smug'
 if([2,22,23,28,44,45,53].includes(i))mode='surprised'
 if(i==14||i==63||i==15||i==39)mode='angry'
 if(i==64)mode='laughing'
 if(i==1&&f||i==13||i==16)mode='sad'
 let speaking=f&&[3,11,15,32,35,36,39,41,42].includes(i)||k&&[40,62].includes(i)||a==ma
 let e=energy[Math.floor(t*24)]||0
 let mouth=speaking?(e>.12?3:e>.06?2:e>.017?1:0):0
 a.mask.material.map=expression(mode,mouth,a.eyes[0].scale.y<.3,([6,7,8,16,17,18,28,30,31,44,45,49,50,51,52,55,56,59,62].includes(i)?(f?1:-1):0))
 a.hair.rotation.z=.045*sin(t*5+a.id)+.045*sin(p*PI*2)
 a.hair.rotation.x=.036*cos(t*6+a.id)
 if(speaking){a.h.rotation.x+=.086*sin(8*t);if(i==3||i==62||i==63)reach(a,0,-.47,.16+.48*sin(8*t),1)}
 if(air&&i!=52&&a==kit)a.legs[0].rotation.x-=.33+.2*sin(t*4)
}
if(crowd.visible)for(let [j,o] of crowdList.entries()){
 let a=o.rig;a.mask.material.map=expression(rising>.2?'scared':i==14?'laughing':j%3?'happy':'neutral',0,cos(2.1*t+j)>.995)
 a.h.rotation.y=.22*sin(2*t+j);a.hair.rotation.z=.04*sin(4*t+j)
 o.limbs.forEach((l,k)=>{if(i!=14||j!=5)l.rotation.x=.14*sin(3*t+k+j)})
}

sun.position.set(-8,6.2,5);sun.intensity=air?2.3:3.15
beamLight.intensity*=.18;glowScan.intensity=2
s.fog.near=14;s.fog.far=air?59:63;s.fog.color.set(0xffe4cf)
if(![0,1,10,12,13,37,60,61].includes(i)){
 let point=cam.getWorldDirection(new T.Vector3()).multiplyScalar(cam.position.length()*.91).add(cam.position)
 let turn=(i%2?1:-1)*(.36-.48*q)
 cam.position.sub(point).applyAxisAngle(new T.Vector3(0,1,0),turn).add(point);cam.lookAt(point);cam.rotateZ(.071*sin(i+3*q))
}
for(let [k,o] of sparkles.entries()){o.position.y=((k*3.62+t*.53)%12)-5;o.material.opacity=.45+.42*sin(t*2+k)}
for(let o of cloth){o.scale.set(1,1,1);o.rotation.y=0;o.rotation.z=0}
function tip(a,k,l=1.64){return a.arms[k].localToWorld(new V(0,-l,0))}
function aim(a,k,d){
 let o=a.arms[k];reach(a,k,...a.g.worldToLocal(d.clone()).sub(o.position).toArray())
}
function emotion(a,m,talk=0){a.mask.material.map=expression(m,talk,a.eyes[0].scale.y<.24)}
function sweep(a,start,end){
 let v=0;for(let k=0;k<start.length;k++)v+=start[k]*end[k];return v
}
let hit=(x,w=.08)=>B(x,w),ease=(a,b)=>S(a,b),speech=(energy[Math.floor(t*24)]||0)
for(let a of cast)if(a.g.visible){
 let j=a.id,turn=S(.11,.24)-.65*S(.65,.87)
 a.h.rotation.y+=.125*turn*(j%2?1:-1)
 a.h.rotation.z+=.084*B(.26)-.07*B(.77)
 a.hair.rotation.x+=.075*B(.32)-.065*B(.83)
 if(!air&&i!=9&&i!=10&&i!=15&&i!=64&&a.g.position.y<.16){
 let rot=a.g.rotation.clone();a.g.rotation.x*=.4;a.g.rotation.z*=.53
 a.g.position.y=-.036+Math.abs(a.g.rotation.z)*.55
 for(let l of a.legs){l.rotation.z-=a.g.rotation.z;l.rotation.x-=a.g.rotation.x}
 }
}
if(i==0){C(-3.8+4*q,-1.9+3*q,17.5-4*q,0,1.17,0,.045-.09*q)}
if(i==2||i==22||i==23){
 for(let [k,o] of crowdList.entries()){
 let a=o.rig,j=k%2?1:-1,ht=i==23?1:S(.05+k%5*.07,.69+k%5*.061)
 o.position.y=(4.7+k%6)*ht+.29*sin(t*3+k)*ht
 o.rotation.x=ht*(.45*sin(k*7+t)+.36)
 o.rotation.z=ht*j*(.85+.32*sin(t+k))
 a.legs[0].rotation.x=.91*ht*sin(t*4+k);a.legs[1].rotation.x=-.66*ht*cos(t*5+k)
 }
 if(i==22)C(-3+7*q,-2.6+.95*q,14+5*q,0,1+4*q,-2,-.16+.34*q)
 if(i==2&&p<.65)C(3.4-7*q,-2.2+2*q,14+4*q,0,1.25+4*q,-1,.14-.3*q)
}
if(i==4||i==5){
 let v=S(.16,.68),spin=i==5?S(.19,.66):0
 kit.g.rotation.y=-.34+.74*q+PI*2*spin
 kit.g.rotation.z=-.34*B(.21)+.48*B(.52)-.19*B(.81)
 kit.g.position.y+=.55*sin(PI*p)
 kit.legs[1].rotation.x=.68*B(.51);kit.legs[0].rotation.x=-.9+.69*q
 reach(kit,1,.47,.12+1.4*v,.16);reach(kit,0,-1,.46-.97*v,.23)
 clothAt(...kit.g.localToWorld(new V(0,.76,-.56)).toArray(),-.33+.25*wave)
 cape.rotation.y=kit.g.rotation.y;cape.rotation.x=.36+.21*sin(t*5)
}
if(i>=6&&i<=8){
 aim(kit,0,donut.position)
 if(i==6){girl.h.rotation.y+=.36*q;reach(girl,1,.18,1.2*q-.36,1);emotion(girl,p<.39?'happy':'surprised')}
 if(i==7){kit.h.rotation.x+=.38*B(.43);emotion(kit,p<.48?'happy':'smug',p>.21&&p<.46?3:0)}
 if(i==8){girl.h.rotation.x+=.53*B(.58);emotion(girl,p>.57?'angry':'surprised');girl.hair.rotation.x-=.09*B(.65)}
}
if(i==11){let v=B(.32)+B(.76);girl.h.rotation.x=.23-.38*v;girl.g.rotation.x=.12-.18*v;for(let k of [0,1])reach(girl,k,k?-1:1,.32*v,.98);C(-2+3*q,.83,8.9-2.2*q,0,1.39)}
if(i==13){if(p>.37){C(-.67+.67*q,1.62,6.5-q,0,1.58);scanner.visible=false;girl.h.rotation.x=-.4+.69*S(.4,.81);emotion(girl,'sad');girl.arms[0].rotation.z=-.11}}
if(i==16||i==17){
 let v=i==16?S(.32,.81):1
 kit.g.rotation.y=-.91;girl.g.rotation.y=.78
 cape.position.set(.73-.88*v,.17+.39*v+kit.g.position.y,1.31)
 aim(kit,0,cape.position);aim(girl,1,cape.position)
 if(i==17){emotion(kit,'happy',speech>.09?3:speech>.025?1:0);kit.h.rotation.z=-.11+.19*B(.42);C(-.96+1.53*q,1.38,7.4,1.62,1.35,0)}
}
if(i==18){
 let push=S(.25,.43),fling=S(.41,.88),load=B(.23,.14),jolt=B(.46,.07)
 girl.g.position.x=-1.98-.23*load+.47*push-.24*fling
 girl.g.rotation.set(0,1.26,.16*load-.21*push+.18*fling,'YXZ')
 kit.g.position.set(1.34+1.47*fling,.05+1.3*fling,0)
 kit.g.rotation.set(.25*fling,-1.29,-.63*fling,'YXZ')
 kit.legs[0].rotation.x=-.82*fling;kit.legs[1].rotation.x=.43*fling
 for(let k of [0,1]){
 reach(girl,k,k?-.51:.51,-.74-.5*load+1.02*push-.59*fling,1)
 reach(kit,k,k?.84:-.84,-.66+fling,.48-.8*fling)
 }
 emotion(girl,'angry');emotion(kit,p<.41?'happy':'surprised')
 C(1.32-3*q,-.36+jolt*.24,14-2*push+3*fling,0,.69+fling,0,-.07+.19*fling)
}
if(i==19){
 let v=cl(p/.33);kit.g.position.y=1.38*(1-v*v)-.03
 kit.g.rotation.set(.09*B(.39),-.42,.13*(1-v))
 for(let k of [0,1])kit.legs[k].rotation.x=(k?1:-1)*.38*(1-v)
 C(4.9-2*q,-1.91+5*S(.32,.71),7.7-1.1*q,1.86,-2.34,0,-.094*B(.37))
}
if([24,25,38,40,43].includes(i)){
 let d=i==43?S(.25,1)*7:0,x=3.61*cos(hand.rotation.z),y=1+3.61*sin(hand.rotation.z)
 let swing=.35*sin(t*3.7)+.18*sin(t*6.1)
 kit.g.rotation.set(.08,-.13,swing)
 kit.g.position.set(x+1.98*sin(swing),y-1.95*cos(swing)-d,-.98)
 for(let k of [0,1]){
 aim(kit,k,new V(x+(k?.7:-.7),y,-1.72))
 kit.legs[k].rotation.x=(k?1:-1)*.71*sin(t*6+k)
 if(d>.01)reach(kit,k,k?.92:-.92,.94,.2)
 }
 if(i==24||i==40){emotion(kit,'scared',speech>.08?3:1);C(x-2+q,kit.g.position.y+.45,6.2-1.2*q,x+.3*sin(t*3.7),kit.g.position.y+1.4,-.98)}
}
if(i==27){
 let ph=p*4,step=Math.floor(ph),w=ph-step
 rails.position.y=-1.48*(step+smooth(w));girl.g.rotation.y=PI;girl.g.position.z=-.58
 for(let k of [0,1]){
 let j=k?1:-1,active=(step+k)%2
 reach(girl,k,.06*j,.5+(active?1:-1)*(smooth(w)*2-1),1)
 girl.legs[k].rotation.x=-.35-(active?.65*sin(PI*w):0)
 }
 girl.g.rotation.z=.13*sin(PI*ph);girl.h.rotation.y=.43*cos(PI*ph)
 C(5-3*q,-3,11,0,.52,0,-.14)
}
if(i>=28&&i<=33&&i!=32){
 let drop=i==30?S(0,.88):i==31?1-S(.02,.66):0
 let catchUp=i==28?S(.05,.94):i==31?S(.12,.84):1
 girl.g.position.set(-2,0,0);girl.g.rotation.set(0,.38,0)
 reach(girl,1,.61,.31-1.65*drop,1)
 let pin=tip(girl,1),root=boy.g
 root.rotation.set(.04,-.29,-.42+.21*sin(t*4)+.46*drop)
 boy.legs[0].rotation.x=.09;boy.legs[1].rotation.x=-1.06+.44*wave
 root.position.set(0,0,0)
 let ankle=boy.legs[0].localToWorld(new V(0,-1.66,0))
 root.position.copy(pin).sub(ankle);root.position.x+=.58+(1-catchUp)*1.62;root.position.y-=4*(1-catchUp)
 if(i==31)root.position.y+=2*q
 girl.h.rotation.x=-.48+.86*drop;boy.h.rotation.x=.59
 if(i==29||i==33)C(pin.x-1.51+2*q,pin.y+1.1,7.8-q,pin.x,pin.y,pin.z,.12-.26*q)
 else C(-3+6*q,2.4,18,0,1.37-drop*2,0,.16-.3*q)
}
if(i>=44&&i<=52){
 let fly=i==50?S(.17,.89):i>50?1:0
 let rift=i==44?S(.12,.92):1,throwing=i==45?S(.21,.81):i<45?0:1
 let a=i==44?4-7*rift:i==45?-3+4*q:i>=51?.04:1+.23*wave
 let sep=i==44?3.41+.86*rift:i>50?1.84:4.27-.87*fly
 girl.g.position.set(-sep,0,0);kit.g.position.set(sep,a-.91*fly*(i==50?1:0),0)
 girl.g.rotation.set(.05,.53,.22+.17*wave-.37*fly)
 kit.g.rotation.set(-.1,-.55,-.27+.15*sin(4*t)-.13*fly)
 for(let k of [0,1]){
 let b=k?kit:girl,j=k?1:-1
 reach(b,k,j,.5*sin(t*5+k)-.22,-.37)
 b.legs[k].rotation.x=.65*cos(4*t+k)
 b.legs[1-k].rotation.x=-.82+.46*sin(5*t+k)
 b.h.rotation.x=j*a*.26+.09*sin(4*t);b.h.rotation.y=-j*.52
 }
 reach(girl,1,.8,.25*a,1);reach(kit,0,-.8,-.25*a,1)
 let l=tip(girl,1),h=tip(kit,0)
 if(i>=45&&i<=50){
 cape.position.set(0,0,0);cape.rotation.set(0,0,0);cape.scale.setScalar(1)
 let pt=f=>new V().lerpVectors(l,h,f*throwing).add(new V(-.25*sin(PI*f),-2.7*f*(1-throwing)+sin(PI*f)*(.63*sin(t*6)*(1-fly)-.41),.31*sin(PI*f)))

 cape.visible=false
 let geo=ribbon.geometry,pos=geo.attributes.position
 for(let k=0;k<pos.count;k++){
 let f=(k%41)/40,y=Math.floor(k/41)/10-.5,b=pt(f)
 pos.setXYZ(k,b.x+y*(1-throwing),b.y+y*throwing*(.62+.87*sin(PI*f))-.38*sin(PI*f),b.z+.14*sin(PI*f)*sin(y*13+t*6)+y*.29)
 }
 pos.needsUpdate=true;geo.computeVertexNormals()
 }
 C(2.6-4*q,1.6+a,28-2*q,0,a*.51,0,.2-.45*q)
 if(i==45)C(-2+3*q,1.7,29-1*q,0,a*.44,0,.22-.32*q)
 if(i==46||i==47)C(-1.7+3*q,1+a,14-1.6*q,0,(l.y+h.y)/2,1,.1-.21*q)
 if(i==48)C(-1.8,.86,7,-4.42,1.56)
 if(i==49){emotion(kit,p>.43?'smug':'scared');kit.h.rotation.x+=.27*B(.4);C(1.36,2+a,7-q,4.47,1.5+a)}
 if(i==50){C(-5+10*q,-4+7*q,29-8*q,0,1,0,-.36+.64*q)}
 if(i>=51){emotion(girl,'happy');emotion(kit,'happy');C(-3+5*q,-1+2*q,15-3*q,0,.6,0,.14-.25*q)}
 if(i==52){
 girl.g.rotation.set(0,.63,.04);kit.g.rotation.set(0,-.64,0)
 kit.h.rotation.set(.08,-.25,0)
 let nose=kit.h.localToWorld(new V(0,-.18,.74)),v=S(.17,.67)
 girl.g.position.x=-1.92+.68*v
 aim(girl,1,nose.clone().add(new V(0,-2*(1-v),.61*(1-v))))
 kit.h.rotation.x-=.31*B(.73)
 emotion(kit,p>.64?'surprised':'happy')
 C(.32+1.2*q,1.52,10-2.6*q,.52,1.35,0,.086*B(.71))
 }
}
if(i==53||i==54){
 for(let a of [girl,kit]){
 let j=a==kit?1:-1
 a.g.rotation.z+=j*(i==53?.44*B(.25):.18*(1-q))
 a.h.rotation.x+=i==53?.58*B(.34):.52-.68*S(.12,.54)
 }
 if(i==53)C(-3+5*q,2.41+.54*B(.31),19-4*q,0,2.4-1.82*q,0,.12*B(.3))
}
if(i==55||i==56){aim(kit,0,donut.position);if(i==56){aim(girl,1,donut.position);girl.h.rotation.x=.56-.63*q;emotion(girl,p<.51?'sad':'happy')}}
if(i==62){kit.h.rotation.y=-.41+.71*q;emotion(kit,'smug',speech>.08?3:speech>.02?1:0)}
if(i==63){C(2-4*q,-2.2,16-8*S(.25,.79),0,.76,0,.16-.23*q);ma.g.rotation.x=.32*B(.68)}
for(let [j,a] of cast.entries()){
 let o=shadePads[j];o.visible=a.g.visible&&!air;o.position.x=a.g.position.x;o.position.z=a.g.position.z;o.material.opacity=.81/(1+Math.abs(a.g.position.y))
}
ribbon.visible=i>=45&&i<=50
if(i==5)C(-2+3*q,-.43,15-1.66*q,kit.g.position.x*.65,2.4,0,-.16+.33*q)
if(i==18)C(-2+2*q,1.42,16,0,.63,0,-.14*B(.46))
if(i==33){
 boy.g.position.set(1.35,1.41,0)
 boy.g.rotation.set(0,-.29,.23);reach(boy,1,-.37,-.66,1)
 aim(girl,1,boy.g.position);C(2.36,1.46,10,2.35,1.64,1)
}
if(i==34)C(.85,.63,7,-.34,.32,1)
for(let {a,g,b,l} of badgeFX)if(g.visible){
 let pt=tip(a,1,1.02);g.position.copy(pt).add(cam.position.clone().sub(pt).normalize().multiplyScalar(.7));g.quaternion.copy(cam.quaternion)
}
if(i==35||i==36){
 girl.h.rotation.x=.41-.53*S(.09,.62)
 reach(girl,1,-.82,.26+.32*q,1)
 if(i==35){emotion(girl,p<.49?'sad':'surprised',speech>.08?2:0);C(1.42-2*q,2.81-q,9-2*q,.14,1.16)}
 else {emotion(girl,'smug',speech>.08?1:0);C(-1+.7*q,-.82,9-2*q,0,1.12,0,.08)}
}
if(i==51)C(-4+8*q,-3+5*q,16-3*q,0,.46,0,-.46+.86*q)
if(i==52){reach(kit,0,-.67,-1,-.47);C(.46,1.82,11-2.21*q,.23,1.44)}
if(i==60||i==61){girl.g.visible=false;C(1.42-2*q,2.44,15-3*q,0,3.92,-.72,.041*wave)}
if(i==64){C(-1.4+2*q,-.65,17-2*q,0,.34,0,.14-.24*q)}
for(let {a,g} of badgeFX)if(g.visible){
 let pt=tip(a,1,.99)
 let normal=cam.position.clone().sub(pt).normalize()
 let arm=a.arms[1],local=arm.worldToLocal(cam.position.clone()).sub(new V(0,-.99,0)).normalize()
 g.position.copy(pt).addScaledVector(normal,.55/Math.max(Math.abs(local.x),Math.abs(local.z),Math.abs(local.y)*.48)+.14)
}
if(i==33||i==34){
 let a=i==33?boy:girl
 let d=i==33?1:-1
 if(i==34){girl.g.position.x=-2;boy.g.position.x=2;reach(girl,1,.3,-.7,.22)}
 else reach(boy,1,.12,-.95,.27)
 let g=badgeFX[a.id].g,pt=tip(a,1,1.04)
 C(pt.x+.33*d,pt.y+.38,pt.z+6.8-q,pt.x,pt.y,pt.z, .12*d)
 g.position.copy(pt).add(new V(0,0,.76));g.quaternion.copy(cam.quaternion)
}

if(i==3||i==20||i==39||i==41||i==42){
 let v=S(.09,.42)-S(.74,.97),voice=speech>.11?3:speech>.055?2:speech>.021?1:0
 if(i==3){girl.h.rotation.x=.2-.3*q;girl.h.rotation.y=-.31+.16*q;reach(girl,0,-.35,.37*v-.22,1);emotion(girl,'smug',voice);C(-1.41+2*q,1.5,9-2*q,0,1.28)}
 if(i==20){girl.h.rotation.x=.57-.82*S(.26,.68);girl.h.rotation.y=.74-.84*q;emotion(girl,p<.47?'surprised':'angry');C(3.6-2*q,.63,6.82,-1.86,1.33)}
 if(i==39){reach(girl,0,.7,.36,1);emotion(girl,'angry',voice);C(-2+3*q,4.6,11-4*q,0,1.28,0,.13-.28*q)}
 if(i==41){reach(girl,1,-.6,-.31+.65*v,1);girl.h.rotation.z-=.19*B(.54);C(-3.4+3*q,2.94,10-2*q,0,1.32,0,-.1)}
 if(i==42){reach(girl,1,-.21,.7*v,1);girl.h.rotation.x=-.38+.19*B(.25);C(1.22-q,3.9,8.5-2*q,0,1.7)}
}
if(i==49)kit.g.rotation.z-=.22*S(.54,.88)
if(i==57){ma.g.position.y=3*(1-q);ma.g.rotation.z=.46*(1-q);aim(girl,1,tip(ma,0));aim(ma,0,tip(girl,1))}
if(i==59){aim(kit,0,badge.position);aim(girl,1,badge.position);badge.rotation.z=.27-.54*q}
if(i==64){girl.h.rotation.y=.59-.88*q;kit.h.rotation.y=-.61+.99*q}
if(i==8){
 let a=S(.24,.6)
 donut.position.y+=.57*a
 donut.position.z-=.28*a
 donut.rotation.z*=1-a
 aim(kit,0,donut.position)
}
if(i==18)C(-1.2+2*q,1.11,17,1.22*S(.42,.84),.72,0,-.14*B(.46))
for(let [k,o] of flakes.entries()){
 o.material=i==19?debris[k%3]:o.orig
 if(i==19){
 let v=Math.max(0,(p-.321)*1.94)
 o.position.set(1.85+cos(5*k)*v*3.2,-3+v*(1.97+k%7*.54)-7*v*v,sin(5*k)*v*3.2)
 o.scale.setScalar(.5+.48*cos(k));o.visible=v>0&&o.position.y>-3
 }
}
if(i==30||i==31){
 let y=i==30?S(.05,.89):1-S(.06,.86)
 boy.g.position.y-=.14*y
 girl.g.rotation.z-=.14*y
 girl.h.rotation.x+=.28*y
 C(-1+1.5*q,1.1,21,.6,1.13-2.5*y,0,.09-.18*q)
}
if(i==31){reach(girl,1,.07,-.94,.39);girl.h.rotation.x=.61-1.19*q}
if(i==32){girl.h.rotation.y=.61-.52*q;emotion(girl,p<.38?'surprised':'neutral',speech>.06?2:0)}

if(i==44)C(2.6-4*q,1.6+kit.g.position.y,27-1.45*q,0,kit.g.position.y*.51,0,.16-.37*q)
if(i==45){girl.h.rotation.x=.48-.7*q;kit.h.rotation.x=-.55+.67*q}
if(i==50){girl.h.rotation.x=-.47*S(.02,.62);kit.h.rotation.x=.42-.54*q}
if(i==51){
 let v=S(0,.83)
 girl.g.position.x=-3.29+1.46*v;kit.g.position.x=3.29-1.46*v
 C(-3+6*q,-3+4*q,23-6*q,0,.47,0,-.24+.48*q)
}
for(let [k,o] of crumbs.entries()){
 let v=Math.max(0,(p-.23)*1.8)
 o.visible=i==53&&v>0
 if(o.visible){
 o.position.set((k%2?1:-1)*1.6+v*cos(3.7*k)*5,v*(6+k%11)-v*v*15,1+v*5*sin(k))
 o.scale.y=.21+.45*Math.abs(cos(k));o.rotation.z=v*8+k
 }
}
if(i==53){
 for(let o of frosting)o.visible=p>.25
 icing.visible=p>.25
}
if(i==54){kit.g.position.y=-.56+.83*S(.06,.46)-.17*S(.46,.74);kit.h.rotation.y=-.36*S(.56,.85);emotion(kit,p<.53?'surprised':'happy')}
if(i==56)C(-1.88+2*q,1.6,14-4*q,-.61*q,1.21,.3,.056*sin(PI*p))
if(i==14)C(-1+q,1.3,3-2*q,0,1.22,-7.7)
s.fog.near=Math.max(14,cam.position.length()+1)
s.fog.far=s.fog.near+(air?37:48)
if(i==14){
 let a=crowdList[5].rig
 let v=Math.abs(sin(t*7))
 for(let k of [0,1])reach(a,k,(k?1:-1)*(-.74+.75*v),.21,.88)
 a.h.rotation.x=.11*sin(t*14)
}
rails.position.x=0
if(i>=28&&i<=34){
 rails.position.x=-2.19
 let wrist=girl.arms[0].localToWorld(new V())
 let grip=new V(-3.59,1.48,-1.83)
 aim(girl,0,grip)
 girl.legs[0].rotation.x=.48;girl.legs[1].rotation.x=.21
}
if(i==44||i==45)C(1.2-2*q,kit.g.position.y*.58,32-1.4*q,0,kit.g.position.y*.56,0,.083-.16*q)
if(i==50)C(-5+9*q,-4+7*q,32-10*q,0,1,0,-.26+.49*q)
if(i==51){
 let v=S(.13,.74)
 let l=tip(girl,1),h=tip(kit,0)
 girl.g.position.x+=(h.x-l.x)*.5-.41
 kit.g.position.x-=(h.x-l.x)*.5-.41
 girl.g.position.y+=(h.y-l.y)*.5;kit.g.position.y-=(h.y-l.y)*.5
 C(-3+6*q,-3+4*q,18-2*q,0,.47,0,-.24+.48*q)
}
if(i==57){
 let v=S(.21,.83)
 girl.h.rotation.x=-.54+.62*v;girl.h.rotation.y=.57
 ma.h.rotation.x=.52-.32*v
 emotion(girl,'happy');emotion(ma,v>.5?'happy':'surprised')
 ma.g.position.x=3.61
 reach(girl,1,.31,1-1.42*q,.6);reach(ma,0,-.31,-1+.55*q,.6)
 let delta=tip(girl,1).sub(tip(ma,0))
 ma.g.position.addScaledVector(delta,.9)
 ma.g.position.y=Math.max(-.03,ma.g.position.y)
 C(-1.7+3*q,1,22-2*q,1.61,2-q)
}
if(i==51){
 let l=tip(girl,1),h=tip(kit,0)
 girl.g.position.x-=(1.99-h.x+l.x)*.5;kit.g.position.x+=(1.99-h.x+l.x)*.5
 l=tip(girl,1);h=tip(kit,0)
 ribbon.visible=true
 let geo=ribbon.geometry,pos=geo.attributes.position
 for(let k=0;k<pos.count;k++){
 let f=(k%41)/40,y=Math.floor(k/41)/10-.5,b=new V().lerpVectors(l,h,f)
 pos.setXYZ(k,b.x,b.y+y*(.47+.77*sin(PI*f))-.54*sin(PI*f),b.z+.14*sin(PI*f)*sin(y*13+t*6))
 }
 pos.needsUpdate=true;geo.computeVertexNormals()
 C(-2+4*q,-2+3*q,24-2*q,0,.5,0,-.21+.39*q)
}
if(i==52){
 let v=S(0,.43)
 clothAt(-.42+1.6*v,.81-5*v*v,1.49,.57+v,.78,.57)
}
if(i==30||i==31||i==32){
 let g=badgeFX[0].g,pt=tip(girl,1,1.02)
 g.position.copy(pt).addScaledVector(cam.position.clone().sub(pt).normalize(),.68)
 g.quaternion.copy(cam.quaternion)
}
function beat(a,m,look,blink=false,voice=true){
 let f=Math.floor(t*24),amp=.26*energy[f-1]+.58*speech+.16*(energy[f+1]||0)
 let mouth=voice?(amp>.139?3:amp>.089?2:amp>.038?1:0):0
 a.mask.material.map=expression(m,mouth,blink,look)
 if(voice)a.h.rotation.x+=.56*amp
}
if(i==3){
 beat(girl,p<.29?'surprised':p<.62?'neutral':'smug',p<.26?-1:0,B(.31,.04)>.4)
 girl.h.rotation.x+=.24*B(.24)-.13*B(.42)
}
if(i==11){
 let v=B(.19,.14)+B(.71,.15)
 beat(girl,'sad',0,p<.84)
 girl.h.rotation.x=.45-.51*v;girl.hair.rotation.x+=.11*(B(.29)+B(.81))
}
if(i==13&&p>.37)beat(girl,p<.7?'surprised':'sad',0,B(.67,.054)>.45,false)
if(i==17){
 beat(kit,p<.41?'neutral':p<.84?'happy':'smug',-1,B(.31,.054)>.56,p>.23)
 kit.h.rotation.x=.21-.38*S(.24,.45)+.28*B(.82)
}
if(i==20)beat(girl,p<.47?'surprised':'angry',p>.45?1:0,B(.43,.045)>.44,false)
if(i==32){beat(girl,p<.38?'surprised':'neutral',p<.37?1:-1,B(.43,.06)>.58);girl.h.rotation.z-=.22*S(.4,.67)}
if(i==35||i==36){
 beat(girl,i==35?(p<.37?'sad':'surprised'):(p<.42?'neutral':'smug'),i==35&&p<.59?1:0,B(.56,.046)>.54)
 girl.h.rotation.x+=.21*B(.32)-.16*B(.63)
}
if(i==39||i==40||i==41||i==42){
 let a=i==40?kit:girl
 let m=i==39?'angry':i==40?(p<.38?'surprised':'scared'):i==41?(p<.49?'angry':'sad'):(p<.39?'sad':'happy')
 beat(a,m,a==kit?-1:1,B(i==42?.31:.44,.042)>.49,i!=42||p<.66)
 if(i==40){a.h.rotation.z+=.18*B(.52);a.h.rotation.y-=.29*B(.63)}
 if(i==41){girl.h.rotation.x+=.44*B(.57,.13);girl.hair.rotation.x+=.13*B(.64)}
 if(i==42){
 girl.h.rotation.x=.21-.69*S(.07,.39)+.13*B(.72)
 girl.h.rotation.z+=.17*S(.48,.76)
 reach(girl,1,-.47,.26+.63*S(.18,.57),1)
 C(-.51+1.66*q,3.89,9.44-2.86*q,0,1.46)
 }
}
if(i==49){beat(kit,p<.39?'scared':p<.73?'neutral':'smug',-1,B(.44,.049)>.49,false);kit.h.rotation.y+=.23*B(.53)}
if(i==56){beat(girl,p<.33?'sad':'happy',1,B(.53,.13)>.48,false);girl.h.rotation.z+=.19*B(.72)}
if(i==62){beat(kit,p<.53?'smug':'happy',-1,B(.29,.035)>.5,p>.26);kit.h.rotation.y=-.41+.64*S(.39,.75);kit.h.rotation.z+=.18*B(.76)}
if(i==63){beat(ma,p<.48?'neutral':'angry',p<.4?-1:0,B(.46,.05)>.58,false);ma.h.rotation.y=.42-.79*S(.19,.47)}
if(i==64){
 if(t<148.46){
 A(ma,0,0,0,.12,-.19,-.07);girl.g.visible=kit.g.visible=false
 reach(ma,0,-.18,.17+.34*B(.23),1);reach(ma,1,.66,-.91,.12)
 ma.g.rotation.x=.11+.17*B(.22)
 beat(ma,'angry',0,false)
 C(1.4-2*q,-.4,8.73-2.4*S(.07,.27),0,1.21,0,-.074)
 }else{
 for(let a of [girl,kit]){
 let j=a==girl?1:-1
 beat(a,p<.65?'surprised':'laughing',j,p>.65,false)
 a.h.rotation.y=j*(-.82+.72*S(.43,.64))
 a.g.position.y=-.025+.33*B(.52)+.19*B(.8)
 a.g.rotation.x=.24*B(.76)
 }
 }
}
function pinHand(a,k,target,key){
 aim(a,k,target)
 a.g.position.add(target.clone().sub(tip(a,k)))
 checkGrip(key,tip(a,k),target)
}
if(crowd.visible)for(let {rig:a,g,k,dir:d,x,z,seed:r,prop} of ensemble){
 let phase=t*(1.67+1.44*r)+k*2.3,role=k%6,chat=role==1||role==2,evt=[2,22,23,57].includes(i)
 let h=i==2||i==22?S(.027+.31*r,.58+.35*r):i==23?1:i==57?1-S(.03+.23*r,.52+.43*r):0
 let start=.05+.26*r,anticipate=evt&&i!=57&&i!=23?B(start,.074):0,land=i==57?B(.52+.43*r,.079):0
 let react=evt?h:i==14?S(.09+.3*r,.46+.34*r):i==19?S(.3+.18*r,.54+.17*r):i==53?S(.23+.17*r,.42+.17*r):0
 let beat=sin(phase),jump=(i==53||i==0||i==61)&&role%2?B(.46+r*.33,.108):0
 g.position.set(x+.085*beat+h*.62*sin(phase*.66),-.027+h*(3.47+5.8*r+.42*beat)+.76*jump,z)
 g.rotation.set(.05*beat+.31*anticipate+.34*land+h*(.32*sin(phase)+.18),d*Math.min(.86,Math.abs(x)*.083)+h*.42*beat,.038*cos(phase)+h*(k%2?1:-1)*(.29+r*.46+.19*beat))
 if(!evt&&chat&&i<12)g.rotation.y+=role==1?.45:-.53
 a.h.rotation.set(-.16+.1*beat+h*.71+.23*react,.19*sin(phase*.74)+d*.18,.12*cos(phase*.9))
 let cheering=role==0||role==3,clap=(i==14&&k==5)||(i==53&&role==2&&react>.2)
 for(let n of [0,1]){
 let j=n?1:-1,f=sin(phase*1.91+n)
 let y=-1,z1=.12+.12*f,w=.12
 if(cheering&&n==k%2){y=.57+.28*beat;w=.49+.21*f;z1=.38}
 if(role==4&&n==1){w=.46;y=-.13;z1=.63}
 if(chat&&n==1&&i<12){y=-.71+.51*f;z1=.8}
 if(react>.1&&!evt){y+=react*(role==5?1.64:.74);z1+=.54*react}
 reach(a,n,j*(w+h*.58),y*(1-h)+h*(.48+.73*f),z1+.24*h)
 if(clap)reach(a,n,j*(-.94+.77*Math.abs(sin(t*(8+r)+k))),.13,1)
 a.legs[n].rotation.set(h*(j*.57+.4*f)+jump*j*.42-g.rotation.x*(1-h),0,-g.rotation.z*(1-h)+h*j*.23)
 }
 if(clap)a.h.rotation.x=.11*sin(14*t)
 let state=h>.18?(r<.29?'laughing':r<.7?'surprised':'scared'):clap?'laughing':i==13||i==19?'surprised':k%3?'happy':'neutral'
 a.mask.material.map=expression(state,chat&&cos(phase*3)>.55?1:0,cos(phase*1.24)>.993,d)
 prop.position.copy(a.arms[1].localToWorld(new V(0,-1.48,0)));g.worldToLocal(prop.position)
 prop.rotation.z=.19*sin(phase*.64)-g.rotation.z;prop.visible=!evt&&i!=14
 if(i==14&&k==5)g.position.set(0,0,-7.7)
}
if(i==2||i==22){
 let alt=i==2&&p>.67
 if(!alt)C(1.91-3*q,-2.41+2*q,15+6*q,0,1.12+3*q,-1,.081-.16*q)
 if(i==22&&p>.62){
 let a=ensemble[5].g.position
 C(-2.7+2*q,a.y-.2,6.3,a.x,a.y+.26,a.z,.2-.39*q)
 }
}
if(i==9||i==10){
 let run=i==9,v=p*(run?2:1),ph=2*PI*v,stance=run?.35:.5
 let fly=run?Math.max(0,sin(PI*cl(((v%.5)-stance)/(.5-stance)))):0
 let rise=.065*(1+cos(ph*2))+.26*fly
 girl.g.position.y+=rise
 girl.g.rotation.y=.14*sin(ph);girl.g.rotation.z=.052*cos(ph)
 girl.h.rotation.y=-girl.g.rotation.y*.88;girl.h.rotation.z=-girl.g.rotation.z
 girl.hair.rotation.x=.081*cos(ph*2-.62)
 for(let l of girl.legs)l.position.y-=rise-.26*fly
}
if(i==27){
 let v=4*p,n=Math.floor(v),u=v-n,travel=n+smooth(u)
 girl.g.rotation.set(.08,PI,.08*sin(PI*v))
 girl.g.position.set(.14*cos(PI*v),.08*sin(2*PI*v),-.47)
 rails.position.y=-1.48*travel
 for(let k of [0,1]){
 let j=k?1:-1,moving=(n+k)%2==0
 let target=new V(-1.4*j,1.48*(moving?2*smooth(u)-smooth(u):1-smooth(u)), -1.83+(moving?.49*sin(PI*u):0))
 aim(girl,k,target)
 if(!moving)pinHand(girl,k,target,'ladder')
 girl.legs[k].rotation.x=-.28-(moving?.82*sin(PI*u):0)
 }
 clothAt(girl.g.position.x,-.48,.93,.18*sin(v*PI),.87)
 C(5.7-4*q,-2.1+2*q,11.7,0,.34,0,-.11+.13*q)
}
if(i>=28&&i<=34){
 let shoulder=girl.arms[0].localToWorld(new V())
 rails.position.x=shoulder.x+1.4
 rails.position.z=shoulder.z-1.48
 let grip=new V(shoulder.x,shoulder.y+.7,rails.position.z)
 rails.position.y=grip.y-1.48
 aim(girl,0,grip)
 if(i==29||i==30){
 let catchPt=tip(girl,1),ankle=boy.legs[0].localToWorld(new V(0,-1.64,0))
 catchPt.x+=.64;boy.g.position.add(catchPt.clone().sub(ankle))
 checkGrip('ankle',boy.legs[0].localToWorld(new V(0,-1.64,0)),catchPt)
 }
}else rails.position.z=-1.83
if([24,25,38,40,43].includes(i)){
 kit.h.rotation.x=.08+.075*sin(t*5);kit.h.rotation.z*=.46;kit.h.rotation.y*=.56;let h=hand.localToWorld(new V(2.48,0,.8)),j=hand.localToWorld(new V(4.04,0,.8))
 if(i!=43||p<.25){
 pinHand(kit,1,j,'clock')
 aim(kit,0,h)
 }else{
 let u=cl((p-.25)/.75)
 kit.g.position.y+=7*S(.31,.95)-7*u*u
 kit.g.rotation.z+=.42*u
 }
}
if(i==16||i==17){
 let r=cape.position.clone()
 aim(girl,1,r.clone().add(new V(-.55,0,0)));aim(kit,0,r.clone().add(new V(.55,0,0)))
 let a=tip(girl,1),b=tip(kit,0)
 cape.position.lerpVectors(a,b,.5);cape.rotation.z=Math.atan2(b.y-a.y,b.x-a.x)
 cape.scale.x=Math.max(.66,a.distanceTo(b)/1.94+.26)
}
if(i==18){
 let v=B(.407,.084)
 kit.g.position.x-=.26*v
 kit.h.rotation.x-=.42*B(.49,.082);kit.hair.rotation.x+=.13*B(.54)
 girl.g.rotation.y+=.14*B(.38)-.15*B(.56)
}
if(i==52&&p>.42){
 let nose=kit.h.localToWorld(new V(0,-.18,.756))
 let dest=nose.clone().add(new V(-.31,0,.12))
 let a=tip(girl,1)
 girl.g.position.addScaledVector(dest.clone().sub(a),S(.42,.67))
 if(p>.68)checkGrip('tap',tip(girl,1),dest)
}
if(i==57){
 let target=tip(girl,1);target.x+=.76
 pinHand(ma,0,target,'return')
}
if(i==64&&t>148.46){
 kit.g.rotation.z+=.17*B(.73);kit.h.rotation.x-=.19*B(.83)
 girl.h.rotation.z+=.16*S(.67,.86)
}
if(t>149.94)console.log(JSON.stringify({maxGap,samples}))



dome.position.copy(cam.position)
lens.value=i==14?9.8:cam.position.length()
r.setRenderTarget(target);r.render(s,cam);r.setRenderTarget(null);r.render(screen,ortho)


return r.domElement.toDataURL('image/jpeg',.934)}
