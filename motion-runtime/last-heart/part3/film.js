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

let dad=actor('Leo')
function age(a){
for(let o of a.h.children)if(o.position.y>.73||Math.abs(o.position.x)>.84)o.visible=false
for(let j of [-1,1]){
shape(a.h,j*.35,.016,.83,.63,.46,.044,0x152443,.09);shape(a.h,j*.35,.016,.86,.54,.37,.04,0xffcb98,.08)
a.eyes[j<0?0:1].position.z=.91
shape(a.h,j*.7,-.4,.56,.23,.77,.33,dark)
}
shape(a.h,0,-.637,.666,1.52,.26,.31,dark)
shape(a.h,0,.024,.821,.21,.054,.06,dark)
for(let i=-2;i<=2;i++)ball(a.h,i*.35,.74-.055*i*i,.37,.63,.61,.95,dark)
}
age(fake);age(dad)
let board=group(s)
shape(board,0,0,0,3.26,1.57,.13,0xffedc1)
for(let j of [-1,1])shape(board,j*1.58,0,.04,.31,.59,.35,0xffba84)
let lamp=light(s,0,3,2,0x82edff,0)
let pane=group(kitchen,0,2,-3.3);shape(pane,0,0,0,5,4,.1,0x161d40);shape(pane,0,0,.09,4.75,3.78,.09,0x063895,0,true)
let orb=ball(pane,0,.41,.18,1.67,1.67,1.67,white,true)
for(let j of [-1,1])shape(pane,1.41*j,0,.2,.09,4,.13,0x425d87)
let ring=add(s,new T.Mesh(new T.TorusGeometry(1.34,.032,8,64),new T.MeshBasicMaterial({color:0x6bfaff})))

window.frame=t=>{
let times=[0,2.6,4.8,8.7,10.6,12,13.6,15,16.9,18.6,22,25,29,30.6,32.6,36,40],i=times.findLastIndex(v=>t>=v),p=(t-times[i])/(times[i+1]-times[i]),b=sin(t*4)
street.visible=[0,1,5,7,10,11].includes(i);moon.visible=i==8||i==0||i==6||i==9;kitchen.visible=!street.visible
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
