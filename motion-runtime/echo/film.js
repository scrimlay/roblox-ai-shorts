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
const palette=['#006b70','#b13f21','#311942','#8542a2','#eda129','#126066','#bd335b','#46429c']
const faces=new Map(),fabric=new Map()
function expression(mode,mouth=0,blink=false,gaze=0,tint=0){
 let id=[mode,mouth,blink,gaze,tint].join()
 if(faces.has(id))return faces.get(id)
 let tex=paint(384,256,c=>{
 c.scale(2,2);c.lineCap='round';c.lineJoin='round'
 function line(x,y,X,Y,u,v,w=6){c.beginPath();c.moveTo(x,y);c.quadraticCurveTo(X,Y,u,v);c.strokeStyle='#211626';c.lineWidth=w;c.stroke()}
 function dot(x,y,w,h,col='#211626'){c.fillStyle=col;c.beginPath();c.ellipse(x,y,w,h,0,0,7);c.fill()}
 let anxious=['sad','scared'].includes(mode),laugh=mode=='laughing'
 for(let j of [-1,1]){

 c.save();c.translate(96+j*40,56);c.scale(j,1)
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
 let iris=c.createLinearGradient(0,-12,0,13);iris.addColorStop(0,'#160f20');iris.addColorStop(.54,['#bb6005','#727c92','#24767b','#377444','#395cca'][tint]);iris.addColorStop(1,['#fff335','#dae4ef','#75fff7','#85ff61','#80bfff'][tint])
 c.translate(gaze*4*j,0);let r=shock?10:13;dot(-1,0,r+2,17);dot(-1,0,r,15,iris);dot(-1,-1,r*.51,10)
 dot(-1-j*6,-6,3.8,4,'white');dot(-1+j*4,7,1.9,1.9,'#ffe79b');c.restore()
 c.fillStyle='#211627';c.fill(new Path2D('M-22 4 Q-8 -22 17 -15 L25 -18 L20 -8 Q-2 -20 -22 4'))
 line(19,1,17,12,5,14,1.3);c.restore()
 }
 if(tint<2)for(let [x,y] of [[12,20],[21,17],[18,24],[-17,21]])dot(x,y,1.35,1.3,'#98493399');if(mode=='scared'){dot(13,20,4,8,'#89caff');dot(12,18,1,3,'white')}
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
 let map=paint(512,1024,c=>{c.scale(2,2);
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
if(id<3&&!leg){
const brass='#ffd686',deep='#170f24',silk=['#087377','#ba381d','#2b1739'][id]
let bottom=arm?342:512
rect(0,0,256,bottom,silk)
for(let k=0;k<bottom;k+=4)rect(0,k,256,1,'#ffffff10')
for(let x=0;x<256;x+=24)for(let y=0;y<bottom-24;y+=43)path([[x,y],[x+11,y+20],[x,y+40],[x-11,y+20],[x,y]],'#ffe6b817',1.6)
function disk(x,y,r,col){c.fillStyle=col;c.beginPath();c.ellipse(x,y,r,arm?r:r*1.86,0,0,7);c.fill()}
if(arm){
rect(0,236,256,106,deep)
for(let y of [38,51,236,321])rect(0,y,256,6,brass)
for(let x=0;x<256;x+=64)path([[x,282],[x+32,254],[x+64,282],[x+32,310],[x,282]],brass,3)
}else{
rect(0,436,256,57,deep);rect(0,442,256,3,brass)
if(front){
for(let j of [-1,1]){
let x=128+j*115
for(let k=0;k<4;k++)path([[x,202+62*k],[x-j*63,290+k*46],[x,220+k*62]],'#150d2244',6)
path([[128+j*87,0],[128+j*52,120],[128,204]],deep,36)
path([[128+j*87,0],[128+j*52,120],[128,204]],brass,4)
for(let k=0;k<3;k++)disk(128+j*27,255+62*k,5,brass)
}
rect(125,182,5,252,deep)
disk(128,465,17,brass);disk(128,465,11,deep)
if(id==1){rect(0,0,256,90,'#ffc451');path([[0,61],[128,126],[256,63]],'#ffab28',55)}
else{disk(128,171,21,brass);disk(128,171,16,id?'#cf1137':'#17bfab');disk(122,160,5,'#fff')}
if(!id)for(let k=0;k<6;k++)disk(196+13*cos(k*1.047),297+24*sin(k*1.047),7,'#ff7156')
}}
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
 let mask=decal(h,0,-.094,.743,1.73,1.14,expression('neutral'));mask.material.depthWrite=false
 let hair=group(h,0,.45,0),shade=[0x371a20,0xa44217,0xccc1bb,0x33162e,0xc67725,0x151725][id%6]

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
 if(id==0){
 for(let j of [-1,1]){
 for(let k=0;k<5;k++)tuft([j*.71,.36,-.35],[j*(1.38+k*.08),.56-k*.12,-.64],[j*(1.27+.21*sin(k)),-1.56-.1*k,-.49+.16*k],.29,k)
 for(let k=0;k<5;k++)ball(hair,j*(.92+.115*cos(k*1.257)),.05+.115*sin(k*1.257),.62,.19,.19,.12,0xff5941)
 ball(hair,j*.92,.05,.71,.14,.14,.1,0xffd26b)
 }}
 if(id==2){for(let j of [-1,1])tuft([0,.3,.1],[j*.92,1.2,.38],[j*1.28,.81,-.4],.47)
 add(h,new T.Mesh(new T.TorusGeometry(.267,.024,8,36),new T.MeshStandardMaterial({color:0xfdd073,metalness:.46})),.36,-.02,.777)
 for(let k=0;k<11;k++)ball(h,.62+.03*sin(k),-.02-.064*k,.78,.04,.063,.04,0xe9b138)}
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
for(let o of [tower,scanner,high,cape,donut,flare,cracks,badge,bridge,icing,sign,wind,ribbon,...frosting,...badgeFX,...crumbs])o.visible=false
const wood=0x572733,iron=0x173042
let market=group(s)
for(let j of [-1,1]){
for(let k=0;k<5;k++){
let x=j*8,z=4-k*4
shape(market,x,1,z,.34,13,.34,iron)
shape(market,x*.5,7.6,z,8.5,.22,.22,iron).rotation.z=-j*.31
let glass=shape(market,x*.5,7.71,z,8.5,.06,4,cyan);glass.rotation.z=-j*.31;glass.material=new T.MeshStandardMaterial({transparent:true,opacity:.19,color:cyan})
ball(market,x*.72,4.1,z,.59,.94,.59,0xffce58,true);cyl(market,x*.72,5.38,z,.04,2.14,gold)
glow(market,x*.72,4.1,z,3,gold)
}}
let rack=group(s,0,-3,-3.6)
function vial(root,x,y,z,color){
 let g=group(root,x,y,z)
 ball(g,0,0,0,.64,.76,.64,color,true);cyl(g,0,.41,0,.13,.2,gold);cyl(g,0,.55,0,.102,.13,wood)
 cyl(g,0,-.32,0,.19,.08,gold);ball(g,-.12,.12,.27,.096,.19,.055,white,true)
 glow(g,0,0,.31,.98,color,.52);return g
}
let jars=[]
for(let k=0;k<4;k++){
shape(rack,0,.58+k*1.34,0,10,.16,1,wood);shape(rack,0,.58+k*1.34,.52,10,.05,.06,gold)
for(let n=-5;n<=5;n++)jars.push(vial(rack,.85*n,1.04+k*1.34,0,[gold,mint,rose,cyan,0xbd8aff][(n+6+k*3)%5]))
}
for(let j of [-1,1])shape(rack,j*4.9,2.6,0,.26,5.35,1,wood)
let bottle=vial(s,0,0,0,0xffbe00),board=group(s)
let labels=['GREEN   3','BLUE   6','50 COINS','NO REFUNDS','50 COINS'].map(v=>words(board,v,0,0,.11,3.55,.92,'#36152a','#ffe57c'))
shape(board,0,0,0,3.7,1.07,.2,gold)
let door=group(s,-2,-3,1.47)
for(let n=0;n<9;n++)shape(door,.23+n*.46,3.35,0,.45,6.7,.17,wood)
for(let y of [.5,5.93])shape(door,2.05,y,.12,4.14,.19,.14,iron)
ball(door,3.65,3,.23,.31,.31,.31,gold)
let home=group(s)
for(let j of [-1,1]){shape(home,j*5.1,0,1.26,6,16,.5,0xdca373);shape(home,j*2.2,0,1.56,.38,15,.44,cream)}
let table=group(s)
shape(table,0,-1.13,1.78,8,.24,2.35,wood);shape(table,0,-1,1.77,2.4,.06,2.43,0xb5252d)
for(let j of [-1,1])cyl(table,j*1.8,-.94,1.72,.66,.06,cream)
cake.scale.setScalar(.235)
let candles=group(cake)
for(let k=-2;k<=2;k++){cyl(candles,k*1.44,.62,0,.16,1.56,rose);ball(candles,k*1.44,1.74,0,.28,.6,.28,gold,true)}
let jam=group(kit.h)
for(let k=0;k<5;k++)ball(jam,.34+k*.052,-.43+.041*sin(4*k),.75,.09,.088,.014,0xb81529)
let coins=group(s)
for(let k=0;k<5;k++)cyl(coins,0,k*.078,0,.29,.076,gold)
let flash=glow(s,0,1.65,1,14,gold)
const kid=actor(6)
window.frame=t=>{
let i=times.findLastIndex(x=>x<=t),p=(t-times[i])/(times[i+1]-times[i]),q=smooth(p),u=t-times[i],S=(a,b)=>smooth((p-a)/(b-a)),B=(a,w=.1)=>Math.exp(-(((p-a)/w)**2)),w=sin(t*4),is=(...v)=>v.includes(i)
let twin=is(7,8,9,29,59,60),mem=is(7,8,9,33,34),shop=i>=10&&i<=14||i==1,house=i>=23&&i<=30,final=i>=61,smash=i==53?S(.05,.86):0
let who='gkgmgkg ggkk kk kkg bgbgg ggkkk gkggk gbggg ggbgk kbbgb bmk kgb bgmgk gk gkg kk gk'.replaceAll(' ','')
let lead=is(1,2,5,9,10,11,12,13,14,23,24,25,27,30,39,40,41,47,48,55,56,59,61,62,64)?kit:is(15,16,18,32,38,42,43,50,51)?boy:is(3,4,46)?ma:girl
if(is(47,48))lead=kid
let duo=is(6,7,33,34,43,44,51,52,54,58,63,64)
let pair=is(43)?[boy,kit]:is(44,51,52)?[girl,boy]:i==54?[ma,kid]:[girl,kit]
let run=is(22,31,54),close=is(0,2,8,9,13,14,17,18,19,20,21,24,25,26,27,28,29,34,35,36,39,40,46,48,49,50,56,57,59,60,62),low=is(3,15,32,42,51,53,55)
let sale=i>=15&&i<=21||i>=32&&i<=53
rack.visible=sale&&!mem&&!is(46,47,48,49);rack.rotation.z=-1.4*smash-.08*(i==52?B(.8):0)
for(let [k,o] of jars.entries()){
o.position.set((k%11-5)*.85,1.04+Math.floor(k/11)*1.34,0);o.rotation.z=0
if(smash){o.position.y+=smash*(5+6*sin(k*7));o.position.z+=smash*(3+2*cos(k));o.rotation.z=k*smash}
}
table.visible=mem||shop||final;home.visible=door.visible=house
door.rotation.y=-1.63*(i==23?S(.01,.64):i==30?1-S(.14,.7):1)
market.visible=!house&&!table.visible;crowd.visible=market.visible&&!sale&&!is(0,2,22,31,58,59,60)
for(let {rig:a,g,k,x,z,seed:r} of ensemble){
let h=t*(1.6+r)+k,j=k%2?1:-1
g.position.set(x+.34*sin(h)+(i==54?-x*.38*q:0),0,z+.39*cos(h));g.rotation.y=.51*j+.22*sin(h)
a.h.rotation.set(.1*sin(h),.42*cos(h),.1*cos(h));a.mask.material.map=expression(i>=54?'happy':'neutral',0,cos(h)>.993,0,2+k%3)
a.arms[0].rotation.x=.72+.86*sin(h);a.arms[1].rotation.x=.44+.66*cos(h)
}
jam.visible=is(14,64)
let showCake=is(1,10,11,12,22,63,64)
cake.visible=showCake;cake.position.set(0,-.32,1.9);candles.visible=i<64
let idx=[4,5,12,38,16].indexOf(i);board.visible=idx>=0;labels.forEach((o,k)=>o.visible=k==idx);board.position.set(0,i==12?-.18:.14,2.18)
for(let a of [...cast,kid]){
let {g,h,arms,legs}=a,j=pair.indexOf(a),d=j==0?1:-1,v=t*3.7+a.id,beat=sin(v)
g.visible=duo?j>=0:a==lead
if(!g.visible)continue
g.position.set(duo?-d*1.88:.09*beat,0,0);g.rotation.set(0,duo?d*.53:.16*sin(i*7),0)
h.rotation.set(.05*beat+.08,.18*sin(v*.59)+.23*(duo?d:0),.054*beat)
a.hair.rotation.z=.024*sin(v-.39)
let sad=is(2,12,17,21,28,29,31,35,36,37,55,57,58),happy=is(1,6,7,8,9,10,11,13,14,18,22,26,34,54,60,61,63,64)
let mode=sad?'sad':happy?'happy':is(38,42,43,50,51,52)?'angry':is(19,20,24,25,27,39,44,46,47,48,53,62)?'surprised':is(15,16,32)?'smug':'neutral'
let blink=twin?(B(.34,.065)+B(.64,.065)>.42):cos(v*.66)>.995
let talking=is(13,17,18,25,26,27,37,40,42,46,48,61,62,63)&&a==lead&&p<.84
a.mask.material.map=expression(mode,talking&&sin(29*t)>.04?(beat>0?1:2):0,blink,duo?d:0,a==girl?(i>=21&&!mem?1:0):a==kit?0:i==4?3:i==5?4:2)
for(let n=0;n<2;n++){
let sign=n?1:-1
arms[n].rotation.set(.13+.11*sin(v+n),0,sign*.11);legs[n].rotation.set(0,0,0);legs[n].position.y=-1
if(talking&&n==i%2)arms[n].rotation.x=.55+1.19*B(.39,.22)+.22*beat
if(is(1,11,22,64)||mem)arms[n].rotation.x=1.27+.08*beat
if(is(28,35,37,46,53))arms[n].rotation.x=.45+1.22*S(.1,.56)+.09*beat
}
if(run){stride(a,u*1.25,3.45,-3,true);if(duo)g.position.x=-d*(3.35-1.39*q);if(i==22){arms.forEach(o=>o.rotation.set(1.24,0,0));cake.position.set(g.position.x,-.06,g.position.z+1.32)}}
if(is(11,12,14,41,55))h.rotation.x=.32+.17*sin(p*4)
if(is(27,39,47,49))h.rotation.y=-.76+1.46*S(.17,.55)
if(i==43&&j==0||i==51&&j==1){arms[j?0:1].rotation.x=1.7;g.rotation.y=d*1.22;g.position.x+=d*.8*q}
if(i==52){if(!j){g.rotation.x=.61*B(.23);legs[1].rotation.x=1.45*B(.73);g.rotation.y=1.29}else g.rotation.z=-.42*q}
if(is(16,38,41,19,20,44))arms[0].rotation.x=1.52+.15*w
}
coins.visible=is(16,41);coins.position.copy(lead.arms[0].localToWorld(new V(0,-1.42,0))).y+=.54
bottle.visible=is(0,19,20,32,33,44,45)
bottle.position.set(-.66+.31*q,1.15+.45*q,1.24)
if(i==32)bottle.position.set(-1,.3,1.47)
if(i==33)bottle.position.set(0,.61,3+6*q)
if(i==44)bottle.position.set(-1.3+2.43*p,1.02+1.05*sin(p*PI),1.39)
if(i==45){bottle.position.set(.52-p,-.32-2.29*S(0,.55),1.4);bottle.visible=p<.57}
bottle.rotation.z=is(44,45)?p*6:0
flash.material.opacity=i==20?B(.51,.24):i==53?B(.72,.28):i==45?B(.56):0
flash.position.set(0,i==45?-2.6:1.5,2.2)
for(let [k,o] of flakes.entries()){
o.visible=is(45,53,54,55)
let f=i==45?S(.55,1):i==53?p:1
o.position.set(7*f*sin(45*k),i==45?-2.8+1.68*sin(PI*f):6*cos(k*4+t)+2,1.5+2*sin(k));o.rotation.z=k+t*5;o.material=mats[[gold,true]]??o.orig
}
let z=run?lead.g.position.z:0,y=duo?.52:close?1.58:low?-.21:.72
let dist=duo?18:close?6.23:low?15:12
if(is(0,8,21,29,56,57,59,60))dist=5.54
if(is(1,11,12,64))y=.43
if(i==45){z=1.4;y=-2.11;dist=6}
if(i==41){y=1;dist=9}
if(i==53)dist=18
let pan=sin(i*2.7)*dist*.16*(1-2*q)
cam.position.set(pan,low?-2.31:close?1.65:1.28,z+dist*(1-.123*q))
cam.lookAt(0,y,z);cam.rotateZ(.044*sin(i*7+q)+.12*(i==52?B(.69):0))
dome.position.copy(cam.position);lens.value=dist*(1-.123*q)
r.setRenderTarget(target);r.render(s,cam);r.setRenderTarget(null);r.render(screen,ortho)
return r.domElement.toDataURL('image/jpeg',.94)}
