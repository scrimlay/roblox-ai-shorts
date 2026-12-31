import * as T from 'three'
import {RoundedBoxGeometry} from './RoundedBoxGeometry.js'
const rigs=await (await fetch('/rigs.json')).json(),r=new T.WebGLRenderer({antialias:true,preserveDrawingBuffer:true}),s=new T.Scene(),cam=new T.PerspectiveCamera(39,9/16,.02,90)
r.setSize(864,1536)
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
s.background=new T.Color(0x071636);s.fog=new T.FogExp2(0x152454,.024)
add(s,new T.HemisphereLight(0xffe5ff,0x8863db,1.55));add(s,new T.DirectionalLight(0xffebcc,1.55),3,6,5)
light(s,-4,3,-2,0x00afff,140);light(s,3,2,-1,0xff0066,130);light(s,0,2,5,0xffceaf,16)
function actor(name){
let g=group(s),head,arms=[],legs=[],leo=name=='Leo',mom=name=='Mom',hair=mom?0x582021:leo?0x522519:0x331538,shirt='#'+rigs[name].Torso[6]
for(let [key,[x,y,z,w,h,d,c]] of Object.entries(rigs[name])){
let j=Math.sign(x)
if(key=='Head'){head=group(g,x,y,z);shape(head,0,0,0,w*.83,h*1.49,d*1.48,'#'+c,.36)}
else if(key.includes('Arm')){let a=group(g,x,.78,0);arms.push(a);shape(a,0,-.78,0,w,h,d,'#'+c,.15);shape(a,0,-.27,0,1.035,1.05,1.05,shirt,.12)}
else if(key.includes('Leg')){let l=group(g,x,-1,0);legs.push(l);shape(l,0,-1,0,w,h,d,'#'+c,.09);shape(l,0,-1.8,.09,1.03,.44,1.24,white,.09)}
else shape(g,x,y,z,w,h,d,'#'+c,.16)
}
let h=head
ball(h,0,.42,-.2,2.04,1.54,1.88,hair)
if(!leo)shape(h,0,-.38,-.64,2.16,2.55,1.14,hair,.47)
for(let j of [-1,1]){
ball(h,j*.87,-.03,.08,.48,leo?1:2.13,1.23,hair).rotation.z=j*.1
if(!leo)ball(h,j*.98,-.69,.24,.43,1.57,.83,hair).rotation.z=j*.21
}
for(let k=0;k<5;k++){let j=k-2;ball(h,.32*j,.71-.035*j*j,.58-.05*j*j,.83,.48,.64,hair).rotation.z=j<0?.43:-.32}
if(leo){ball(h,0,.97,-.14,2.12,1.14,1.95,0xff5400);shape(h,0,.78,-.98,2.14,.15,1.35,0xff7000);shape(h,0,.88,.81,1.28,.16,.13,0xff9600)}
else {let band=add(h,new T.Mesh(new T.TorusGeometry(.99,.102,12,60),new T.MeshStandardMaterial({color:shirt})),0,.18,.14);band.rotation.x=.43
for(let j of [-1,1])shape(g,j*.29,.41,.54,.055,.85,.06,white)}
let eyes=[],brows=[]
for(let j of [-1,1]){
let eye=group(h,j*.34,.025,.738);eyes.push(eye)
ball(eye,0,0,0,.205,.34,.081,0x180e20,true);ball(eye,-.03,.075,.043,.072,.102,.027,white,true)
brows.push(shape(h,j*.36,.286,.745,.39,.069,.071,dark,.03))
ball(h,j*.506,-.18,.726,.24,.077,.041,0xff7378)
}
let jaw=group(h,0,-.336,.747);ball(jaw,0,0,0,.44,.27,.065,0x370d24,true);ball(jaw,0,-.062,.03,.28,.096,.023,0xff6482,true)
let f={g,h,eyes,brows,arms,legs,jaw};return f}
let mia=actor('Mia'),leo=actor('Leo'),mom=actor('Mom'),fake=actor('Mom')
let phone=group(s);shape(phone,0,0,0,2.55,4.55,.25,0x111023,.12);shape(phone,0,0,.13,2.35,4.32,.07,0x1175b9,.03,true)
fake.g.removeFromParent();phone.add(fake.g);fake.g.position.set(0,-.68,.21);fake.g.scale.set(.82,.82,.13)
ball(phone,0,-1.66,.43,.59,.59,.08,0xf81741,true);shape(phone,0,-1.65,.5,.31,.083,.04,white)
shape(phone,0,2,.19,.69,.14,.05,dark)
let street=group(s),kitchen=group(s)
shape(street,0,-3.13,0,80,.2,80,0x162446,0)
for(let i=-3;i<=3;i++){
let x=i*5.6
shape(street,x,.2,-10,5,7,4,i%2?0x184370:0x41375b,0);shape(street,x,3.8,-10,5.6,.38,5,dark)
for(let y of [-1,1.9])for(let j of [-1,1]){shape(street,x+j*1.38,y,-7.96,1.06,1.58,.1,0xffbb65,0,true);shape(street,x+j*1.38,y,-7.87,.08,1.58,.1,dark,0)}
for(let j=0;j<4;j++)ball(street,x+j*.78-1.1,-2,-6,1.65,2.3,1.67,0x054366)
}
let moon=ball(street,0,5.3,-8,2.56,2.56,2.56,0xfff4c7,true)
for(let k=0;k<95;k++)ball(street,16*sin(76*k),4+6*cos(37*k),-11,.047,.047,.047,white,true)
for(let j of [-1,1]){
shape(street,3*j,1,-4,.13,8,.13,dark);ball(street,3*j,4.6,-4,.79,.32,.79,0x84ffff,true);light(street,3*j,4.45,-4,0x00bbff,42)}
shape(kitchen,0,0,-6,22,18,.4,0x6d3049)
for(let i=-3;i<=3;i++){shape(kitchen,2*i,2,-5,1.94,2.4,1.4,0x854139);shape(kitchen,2*i+.69,1.6,-4.25,.07,.55,.11,0xffbb66);shape(kitchen,2*i,-2,-5,1.94,3,1.4,dark)}
shape(kitchen,0,-.45,-5,16,.18,2,white);shape(kitchen,0,-.54,1.8,8,.22,1.6,0x863632)
shape(kitchen,0,-.6,-1.2,2.66,2.3,.25,0x492338)
light(kitchen,-2,1,-3,0xff6300,80)
shape(kitchen,2.38,.26,-2.2,2.04,5.72,2,0xbdd7ec,.14)
shape(kitchen,2.38,1.2,-1.18,2,.065,.09,dark)
shape(kitchen,1.59,.37,-1.1,.11,1.18,.11,dark)
shape(kitchen,2.19,1.91,-1.14,.62,.82,.061,0xffdf6f).rotation.z=.24
shape(kitchen,-2.36,.28,-3,2.34,1.34,1.6,0x778899)
shape(kitchen,-2.55,.29,-2.16,1.56,1,.1,dark)
for(let y of [.11,.55])ball(kitchen,-1.52,y,-2.14,.19,.19,.12,white)
shape(kitchen,-2.2,-.44,-3,2.9,.18,2,white)
shape(kitchen,-1.15,-.06,1.81,.48,.72,.49,0x00aabb)
ball(kitchen,1.11,-.25,1.8,.9,.14,.63,white)
ball(kitchen,1.11,-.065,1.8,.38,.36,.38,0xf02824)
let heart=group(s),hud=group(s)
function pixel(g,c){for(let [i,line] of ['0110110','1111111','1111111','0111110','0011100','0001000'].entries())for(let j=0;j<7;j++)if(line[j]=='1')shape(g,(j-3)*.18,(2.5-i)*.18,0,.182,.182,.29,i==1&&j==1?white:c,.022,true)}
pixel(heart,0xff2693);light(heart,0,0,.26,0xff0088,13)
for(let i=-1;i<=1;i++){let a=group(hud,i*.78,0,0);pixel(a,0x3c2646);a.scale.setScalar(.51)}
let claw=group(s);shape(claw,0,-1.7,0,.75,3,.65,dark);shape(claw,0,0,0,1.19,1,.56,dark)
for(let i=-2;i<=2;i++){shape(claw,i*.32,.61-.064*i*i,0,.25,1.05,.4,dark).rotation.z=-.17*i;shape(claw,i*.4,1-.06*i*i,.07,.22,.35,.41,0xbd1355)}
let cracks=group(phone,0,0,.7)
for(let i=0;i<11;i++){let l=group(cracks);l.rotation.z=i*2.4;shape(l,0,.51,0,.02,1,.04,white,0,true);shape(l,.12,1.23,0,.021,.55,.034,white,0,true).rotation.z=-.48}
let sparks=group(s)
for(let i=0;i<75;i++)ball(sparks,0,0,0,.044,.044,.044,i%2?white:0xff3b9b,true)

window.frame=t=>{
let times=[0,3,4.7,6.8,10.5,13.6,17,20,21.4,24,27.4,31,32.9,35,38.5,41,43,45,46.55,48.3,51.3,54.65,57.25,60],i=times.findLastIndex(v=>t>=v),p=(t-times[i])/(times[i+1]-times[i]),b=sin(t*4)
street.visible=i<19;moon.visible=i==8||i==0||i==6||i==9;kitchen.visible=!street.visible
for(let o of [mom.g,mia.g,leo.g,phone,heart,hud,claw,sparks])o.visible=false
function pose(a,x,y,z,size,turn=0,m=0,lr=0,rr=0){
let {g,h,eyes,brows,arms,legs,jaw}=a;g.visible=true;g.position.set(x,y+.044*b,z);g.scale.setScalar(size);g.rotation.y=turn
h.rotation.set(.075*cos(t*4),.1*sin(2*t),.09*sin(3*t)+m*.09)
eyes.forEach((o,k)=>{o.scale.y=1-.94*Math.pow(Math.max(0,sin(t*2.5+.72)),150);brows[k].rotation.z=(k?1:-1)*(-.11-m*.24+.08*b)})
jaw.scale.y=(m==2?.21:.58)+.53*Math.abs(sin(t*15))
arms.forEach((o,k)=>{o.rotation.set((k?rr:lr)+.074*b,0,(k?1:-1)*.11)})
legs.forEach(o=>o.rotation.x=0)}
let X=0,Y=1,Z=8,D=0,U=.13*sin(t*1.7)
function camera(x,y,z,d=0){X=x;Y=y;Z=z;D=d}
function cell(x,y,z,sc){phone.visible=true;phone.position.set(x,y,z);phone.scale.setScalar(sc);phone.rotation.set(0,.05,.085*b);pose(fake,0,-.69,.21,.82,0,i<5?0:-1);fake.g.scale.z=.13;fake.arms.concat(fake.legs).forEach(o=>o.visible=false);cracks.visible=i==18}
function show(o,x,y,z,sc=1){o.visible=true;o.position.set(x,y,z);o.scale.setScalar(sc)}
if(i==0){pose(mom,.79,-.25,0,.92,-.24,1,1);cell(-.87,.88,1,.63);camera(0,.68,9-1.3*p)}
if(i==1||i==5){cell(0,.72,0,1);camera(0,1,7.9-p)}
if(i==2||i==10){pose(mom,0,0,0,1,.1,1);show(hud,0,3.18,0);camera(0,1.62,7.3-p)}
if(i==3||i==4||i==14){pose(mia,0,0,0,1,.26-.51*p,1,.7,1.08);camera(0,1.21,6.65-.83*p)
if(i==14){cell(.62,.53-3.5*p**3,1.5,.4);phone.rotation.y=PI+.28;phone.rotation.z=p*p*3}}
if([6,7,9,11].includes(i)){pose(mom,-1.16,i==6?-.9*smooth(p):-.9,0,1,.67,1,0,1.2);pose(leo,1,-.75,.38,.73,-.61,1,1.34,0);camera(0,.24,11-p)
if(i==7)camera(-1,.51,6.65-p)
if(i==11)camera(.8,.18,8-2*p)}
if(i==8){pose(leo,-.36,-.56,0,.8,.34);moon.position.set(.85,5,-8);camera(0,1.95,8.8-p)}
if([12,13,15,16].includes(i)){pose(leo,0,0,0,1,-.1,1,.49,.26);let q=i==16?smooth(p):0
show(heart,0,-.07-.67*q,.97+.89*q,.93+.068*sin(t*12));heart.rotation.y=.32*b;show(sparks,0,0,1)
camera(0,.49,i==12?8-3*p:8.4-p)
if(i==13){pose(mom,-1.1,.65,-1,1,.42,1,.1,1.5);leo.g.position.x=.6;heart.position.x=.6;camera(0,.81,10-p)}
if(i>=15){cell(.12,-2.1,2,.53);phone.rotation.x=-1.19;let v=i==15?smooth(p):1;show(claw,.09,-3+v*2.39-q*.7,1.61+q*.75,.69);claw.rotation.z=.18*b;camera(0,-.2,9-p)}}
if(i==17||i==18){cell(0,-2.83,1,.66);phone.rotation.x=-PI/2;phone.rotation.z=.22;pose(leo,-.39,.17,-.25,1,0,1)
leo.legs[1].rotation.x=-1.21*(i==17?1-smooth(p):0);leo.g.position.z+=i==17?smooth(p):1
camera(0,-2.52,6-i%2,1);if(i==18){leo.g.position.x=-1.41;show(sparks,0,-2.55,1)}
}
if(i>=19){pose(mia,0,0,0,1,i<21?PI:i==21?PI*(1-smooth(p*1.9)):.05,-1)
camera(0,.94,i==19?11.7-1.7*p:i==20?10-2*p:i==21?7.6-1.5*p:6-p)
if(i==22){mia.h.rotation.z=-.27;mia.jaw.scale.y=.35;mia.eyes.forEach(o=>o.children[0].material=new T.MeshBasicMaterial({color:0xff0033}))}}
sparks.children.forEach((a,k)=>{let u=(t*.62+k*.618)%1;a.position.set(2*u*cos(k*7),2*u*sin(k*7),u*sin(k*18));a.scale.setScalar(.063*(1-u))})
let shake=i==18?.09*(1-p):0
cam.position.set(X+U+.46*sin(t*.92)+shake*sin(t*77),Y+(i==17||i==18?4.8:.35),Z+D)
cam.lookAt(X,Y+shake*cos(t*61),D);cam.rotation.z=.027*sin(t*3)
if(i==9){mom.arms[1].rotation.x=.18;leo.arms[0].rotation.x=.18;mom.arms[1].rotation.z=-.34;leo.arms[0].rotation.z=.28}
if(i==8)moon.position.set(.85,5.7,-8)
if(i==13)leo.g.scale.setScalar(.74)
if(i==19){cam.position.x=-2.15*(1-p);cam.position.y=2.7-p}
if(i>=19){if(i>19)cam.position.y=Y;cam.lookAt(X,Y,D)}
r.render(s,cam);return r.domElement.toDataURL('image/jpeg',.94)
}
