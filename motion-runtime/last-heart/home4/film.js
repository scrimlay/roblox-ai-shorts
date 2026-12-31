import * as T from 'three'
import {RoundedBoxGeometry} from './RoundedBoxGeometry.js'
const rigs=await (await fetch('/rigs.json')).json(),r=new T.WebGLRenderer({antialias:true,preserveDrawingBuffer:true}),s=new T.Scene(),cam=new T.PerspectiveCamera(39,9/16,.02,90)
r.setSize(720,1280)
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
add(s,new T.HemisphereLight(0xffe5ff,0x8863db,1.15));add(s,new T.DirectionalLight(0xffebcc,1.15),3,6,5)
light(s,-4,3,-2,0x00afff,86);light(s,3,2,-1,0xff2070,74);light(s,0,2,5,0xffceaf,9)
function actor(name){
let g=group(s),head,arms=[],legs=[],leo=name=='Leo',mom=name=='Mom',hair=mom?0x582021:leo?0x402333:0x381627,shirt='#'+rigs[name].Torso[6]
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
let ring=add(s,new T.Mesh(new T.TorusGeometry(.61,.032,8,64),new T.MeshBasicMaterial({color:0x6bfaff})))

const twin=actor('Mia'),V=T.Vector3
function paint(w,h,draw){
let c=document.createElement('canvas');c.width=w;c.height=h;draw(c.getContext('2d'))
let tex=new T.CanvasTexture(c);tex.colorSpace=T.SRGBColorSpace;return tex}
function decal(p,x,y,z,w,h,map){
return add(p,new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({map,transparent:true})),x,y,z)}
let halo=paint(128,128,c=>{let g=c.createRadialGradient(64,64,0,64,64,64);for(let [a,b] of [[0,1],[.16,.54],[.5,.12],[1,0]])g.addColorStop(a,'rgba(255,255,255,'+b+')');c.fillStyle=g;c.fillRect(0,0,128,128)})
function glow(p,x,y,z,d,color,a=.65){
let o=add(p,new T.Sprite(new T.SpriteMaterial({map:halo,color,transparent:true,opacity:a,depthWrite:false,blending:T.AdditiveBlending})),x,y,z);o.scale.setScalar(d);return o}
const gold=0xffbd43,cyan=0x62faff,rose=0xff5698
for(let a of [mia,leo,dad,twin,mom]){
let {g,h,eyes,arms}=a,girl=a==mia||a==twin
a.locks=[];a.tears=[]
for(let [k,j] of [[0,-1],[1,1]]){
let e=eyes[k]
e.children[0].scale.set(.262,.365,.1)
ball(e,.037,-.085,.044,.148,.13,.024,girl?0x914366:0x337891,true)
ball(e,.054,-.059,.065,.047,.047,.02,white,true)
if(girl){
shape(e,j*.107,.112,.02,.129,.043,.055,dark,.02).rotation.z=j*.61
let lock=group(h,j*.87,.57,.56);a.locks.push(lock)
for(let i=0;i<4;i++)ball(lock,j*.037*i,-.38*i,0,.34,.73,.37,0x522039)
ball(h,.86*j,.36,.71,.28,.256,.16,rose)
shape(h,.86*j,.36,.8,.18,.18,.051,gold).rotation.z=.785
}
a.tears.push(ball(h,j*.395,-.16,a==dad?.93:.79,.102,.16,.071,cyan,true))
let arm=arms[k]
shape(arm,0,-.78,0,1.05,.14,1.06,girl?0xff92d5:white)
shape(arm,0,-1.48,0,1.02,.19,1.03,girl?0x542780:dark)
shape(g,j*.63,-.56,.52,.63,.47,.11,girl?0x702eb4:0x00668a,.05)
shape(g,j*.61,-.34,.595,.66,.058,.04,girl?rose:gold)
}
shape(g,0,0,.516,.055,1.94,.052,white)
let badge=group(g,.53,.27,.57);pixel(badge,girl?rose:gold);badge.scale.setScalar(.31)
if(a==dad){
for(let j of [-1,1])shape(g,j*.32,.72,.57,.49,.48,.13,white).rotation.z=j*.59
for(let k=0;k<3;k++)ball(g,0,.29-.41*k,.58,.11,.11,.08,dark)
}
}
let seed=31,rand=()=>((seed=seed*16807%2147483647)/2147483647)
for(let k=0;k<86;k++){
let x=rand()*20-10,y=rand()*11-3,z=-3-rand()*4,c=[gold,cyan,rose][k%3]
glow(street,x,y,z,.42+rand()*1.64,c,.44);ball(street,x,y,z,.095,.095,.095,c,true)}
for(let j of [-1,1]){
shape(street,j*2.8,0,-2,.137,12,.15,cyan,0,true)
for(let i=0;i<4;i++)shape(street,j*3.3,i*.4,-2.1,1.12,.08,.08,rose,0,true)
}
let rain=group(street)
for(let i=0;i<160;i++)shape(rain,rand()*10-5,0,rand()*7-4,.009,.08+rand()*.24,.009,0x82a7da,0,true).rotation.z=-.14
for(let i=0;i<40;i++){
let x=i*.24-4.8,y=3.33+.61*sin(x*1.5)
ball(kitchen,x,y,-1.75,.103,.14,.103,gold,true);glow(kitchen,x,y,-1.71,.84,gold)}
for(let k=0;k<65;k++)ball(pane,rand()*4.5-2.25,rand()*3.56-1.78,.155,.032,.032,.032,white,true)
let aura=glow(pane,0,.41,1.07,4.2,cyan)
for(let j of [-1,1]){
shape(pane,j*2,0,.34,.52,4.2,.44,0x207e81)
for(let i=0;i<4;i++)ball(pane,j*2+.14*i-.21,0,.54,.21,4.3,.21,0x17958c)}
for(let k=0;k<7;k++)ball(kitchen,1.1,-.28+k*.077,1.8,.84,.112,.84,k%2?0xda7131:0xffbd59)
ball(kitchen,1.1,.09,1.8,.46,.41,.46,0xdd2244)
let spoon=group(s)
shape(spoon,0,0,0,.09,1,.08,white);ball(spoon,0,.54,0,.33,.46,.09,white);ball(spoon,0,.54,.06,.22,.29,.07,gold)
let steam=group(kitchen,-1.15,.31,1.81)
for(let k=0;k<6;k++)glow(steam,0,0,0,.35,white,.24)
let target=new T.WebGLRenderTarget(432,768),screen=decal(phone,0,0,.21,2.32,4.22,target.texture)
fake.g.visible=cracks.visible=false
for(let j of [-1,1])shape(phone,j*1.25,0,.06,.036,4.25,.09,cyan,0,true)
let gleam=glow(phone,0,1.9,.41,2,cyan,.36)
let touch=group(phone)
ball(touch,.72,-1.68,.71,.56,.98,.62,0xffb384).rotation.z=.46
shape(touch,1.11,-2.29,.52,1.11,1.31,.72,0x8d42ec,.21).rotation.z=.46
for(let [j,lines] of [[1,['I NEVER LEFT']],[-1,["YOU’RE THE ONES","IN THE PHONE"]]]){
let m=paint(1200,540,c=>{
c.fillStyle='#fff1d4';c.fillRect(0,0,1200,540);c.strokeStyle='#df9365';c.lineWidth=13;c.strokeRect(19,19,1162,502)
c.textAlign='center';c.textBaseline='middle';c.font='bold 152px Impact, Arial'
lines.forEach((l,i)=>{c.fillStyle=i?'#b81646':'#231634';c.fillText(l,600,280+166*(i-(lines.length-1)/2),945)})})
decal(board,0,0,j*.08,3.19,1.49,m).rotation.y=j<0?PI:0}
const feed=new T.PerspectiveCamera(39,9/16,.02,90)

let brick=paint(1024,1024,c=>{
c.fillStyle='#67433e';c.fillRect(0,0,1024,1024)
for(let y=0;y<24;y++)for(let x=-1;x<9;x++){
c.fillStyle='hsl(18,45%,'+(37+rand()*19)+'%)'
c.fillRect(128*x+(y%2)*64,42.66*y,124,39)}
for(let i=0;i<70000;i++){c.fillStyle=rand()>.5?'#ffffff20':'#00000033';c.fillRect(rand()*1024,rand()*1024,3,2)}})
for(let j of [-1,1]){
decal(street,j*5.4,0,-7.89,5,7,brick)
for(let i=0;i<8;i++)ball(street,j*(2.7+i*.36),-2.42,-2.3,1.66,1.1+rand(),1.8,0x106451)}
for(let k=0;k<3;k++)shape(street,0,-2.96+k*.15,-3.2-k*.6,8,.3,.71,0x526388)
for(let a of [leo,mia]){
let o=decal(a.g,0,-2.986,0,5,2.9,halo);o.rotation.x=-PI/2;o.material.color.set(0x070828)}
const times=await (await fetch('/cuts.json')).json()
const cast=[mia,leo,mom,dad,twin]
for(let a of cast){
 a.arms.sort((a,b)=>a.position.x-b.position.x)
 a.tongue=ball(a.h,0,-.49,.83,.28,.34,.12,rose,true)
 a.shade=ball(s,0,-3,0,3.5,.035,1.9,0x100b24,true)
 a.smile=add(a.h,new T.Mesh(new T.TorusGeometry(.19,.04,6,20,2.57),new T.MeshBasicMaterial({color:dark})),0,-.24,.79);a.smile.rotation.z=3.43
}
for(let o of kitchen.children)if(o.position.z>1.5&&o.position.z<2)o.visible=false
for(let k=-9;k<10;k++)shape(kitchen,k*1.31,-3.17,0,1.29,.2,24,k%2?0x904448:0x71303f)
let fold=group(street,0,-3,-3)
for(let j=-7;j<=7;j++){
 shape(fold,j*1.37,0,-6,1.345,.16,12,0x344268)
 for(let k=0;k<5;k++)shape(fold,j*1.37,.09,-k*2.5,.052,.03,1.6,j%3?0x6884ae:gold,0,true)
}
let warning=group(s)
decal(warning,0,0,0,4,2,paint(512,256,c=>{c.strokeStyle='#ffede5';c.lineWidth=13;c.strokeRect(33,42,406,172);c.fillStyle='#ff1337';c.fillRect(48,56,36,144);c.fillRect(452,97,30,65);c.fillStyle='white';c.font='bold 135px Arial';c.fillText('1%',165,175)}))
glow(warning,0,0,-.3,9,0xff1825)
let pieces=Array.from({length:105},()=>shape(s,0,0,0,.09+rand()*.28,.28+.45*rand(),.055,rand()<.55?cyan:white,0,true))
let crack=group(s)
for(let k=0;k<6;k++){
 let x=0,y=0
 for(let j=0;j<7;j++){let b=k*1.047+rand()*.84-.42,dx=sin(b),dy=cos(b);shape(crack,x+dx*.5,y+dy*.5,0,.018+.032*(1-j/7),1.03,.024,cyan,0,true).rotation.z=-b;x+=dx;y+=dy}
}
let life=[gold,gold,rose,rose].map(c=>{let o=group(s);pixel(o,c);glow(o,0,0,.18,3.2,c,.54);return o})
let beam=glow(s,0,.6,2.8,18,white)
let dust=Array.from({length:85},(_,k)=>glow(s,rand()*14-7,rand()*9-3,rand()*8-4,.04+rand()*.16,gold,.74))
let porch=group(s)
shape(porch,0,0,-4,19,18,.4,0x2b2641)
for(let k=-9;k<11;k++)shape(porch,0,k*.72,-3.73,19,.68,.18,0x322e55)
shape(porch,0,.5,-3.5,5,9,.35,0x142144)
for(let j of [-1,1]){shape(porch,2.34*j,.7,-3.21,.26,8.5,.33,0xf3a275);shape(porch,j,1.64,-3.21,1.84,3.69,.16,gold,0,true)}
let bulb=ball(porch,0,5.65,-2.72,.94,1.21,.94,white,true),bloom=glow(porch,0,5.65,-2.14,7,gold)
shape(porch,0,6.34,-2.72,1.58,.23,1.54,dark)
shape(porch,0,-3.14,0,23,.2,16,0x422444)
let keyLight=light(s,0,3,2,gold,0)

window.frame=t=>{
const cuts=times
let i=cuts.findLastIndex(x=>x<=t),p=(t-cuts[i])/(cuts[i+1]-cuts[i]),q=smooth(p),wave=sin(t*4),burst=x=>Math.exp(-((t-x)**2)/.013),pulse=[19,20.35,25.7,26.24,30.98,31.66].reduce((a,x)=>a+burst(x),0)
function shot(c,x,y,z,X,Y,Z=0,tilt=0){
c.position.set(x,y,z);c.lookAt(X,Y,Z);c.rotateZ(tilt)}
function scene(room){
street.visible=!room;kitchen.visible=room
for(let o of [mom.g,mia.g,leo.g,dad.g,twin.g,phone,heart,hud,claw,sparks,board,ring,spoon,moon])o.visible=false
lamp.intensity=pulse*68+(!room?9:0)
orb.scale.setScalar(1.21+.38*pulse)
aura.material.opacity=.48+pulse*.51
rain.children.forEach((o,k)=>{o.position.y=7-((k*7.413+t*(5+k%3))%10)})
steam.children.forEach((o,k)=>{let f=(t*.73+k/6)%1;o.position.set(.105*sin(f*7),f*.87,0);o.material.opacity=.27*(1-f)})}
function play(a,x,y,z,yaw,look,pitch,roll,worry,mouth,cry=0){
let {g,h,jaw,eyes,arms,tears,brows}=a,b=sin(3.3*t+x),blink=Math.pow(Math.max(0,cos(2.52*t+(a==dad?1.4:.4))),210)
g.visible=true;g.position.set(x,y+.037*b,z);g.rotation.set(.029*b,yaw,.033*b)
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
let u=t-cuts[i],S=(a,b)=>smooth((p-a)/(b-a)),hit=(a,w=.07)=>Math.exp(-(((p-a)/w)**2)),jolt=0
let room=i==0||i>=9&&i<=11||i>=16
scene(room);street.visible=!room;porch.visible=i==21;if(i==21)kitchen.visible=false
let red=i>=1&&i<=4?(1+sin(10*t))*.5:0
s.background.setRGB(.024+.59*red,.008,.078)
lamp.color.set(0xff193b);lamp.intensity=red*98;keyLight.intensity=room?21:0
fold.rotation.x=i==2?1.49*S(.1,.93):i>=3?1.47:0
moon.visible=false;warning.visible=i==1;warning.position.set(0,4,-2);warning.scale.setScalar(.2+S(0,.23)+.13*hit(.23))
beam.material.opacity=0;crack.visible=false
for(let a of cast){a.tongue.visible=a.smile.visible=false;a.jaw.visible=true;a.legs.forEach(l=>l.rotation.x=0)}
life.forEach(h=>h.visible=false);pieces.forEach(o=>o.visible=false)
let A=(a,x,y,z,r=0,h=0,n=0,w=.62,m=.22,c=0)=>{
 play(a,x,y,z,r,h,n,.072*wave,w,m,c)
 a.g.rotation.z+=.04*sin(t*5+x)
}
let smile=a=>{a.jaw.visible=false;a.smile.visible=true}
let hands=(a,y=0,x=0,z=1)=>{for(let k of [0,1])reach(a,k,(k?1:-1)*x,y,z)}
let C=(x,y,z,X=0,Y=.8,Z=0,r=0)=>shot(cam,x,y,z,X,Y,Z,r)
let H=(k,x,y,z,size=1)=>{let h=life[k];h.visible=true;h.position.set(x,y+.055*wave,z);h.rotation.y=.24*wave;h.scale.setScalar(size*(1+.065*sin(t*9)))}
let G=(x,y,z,scale=1)=>{crack.visible=true;crack.position.set(x,y,z);crack.scale.setScalar(scale)}
if(i==0){
 A(dad,0,0,0,0,0,.14-.27*q,.84,.32,.6);hands(dad,-.42,-.26)
 board.visible=true;board.position.set(0,.05+.51*q,1.94);board.rotation.set(-.09,PI*S(.02,.34),.08*wave)
 C(1.31-1.7*q,1.67,13-2*q,0,.88)
}else if(i==1){
 let f=S(.07,.31)
 A(mia,0,0,0,0,-.42+.63*f,.19-.76*f,.95,.1+f*.84)
 mia.g.rotation.x=-.25*f;hands(mia,-1,.23+f*.7,.14)
 if(p<.52)C(-1+2*p,.3,6-p,0,1.5,0,.14-.28*p)
 else{mia.g.visible=false;C(-.25,1.2,12-3*p,0,4,-2,-.13+.15*p)}
}else if(i==2||i==3){
 let fall=i==3?S(.02,.27)-.64*S(.32,.76):0
 for(let [k,a] of [mia,leo].entries()){
 let d=k?1:-1,b=sin(t*15+3*k),v=i==2?1:1-S(.08,.3)
 A(a,d*1.79,.29*Math.abs(b)*v-(k?1.31:.67)*fall,k?.47:0,-d*fall*.59,-d*(.34+fall*.28),.13+.22*fall,.97,.66)
 a.g.rotation.x=.22*v+(k?.87:.41)*fall;a.g.rotation.z=d*(.11*b*v+.48*fall)
 a.legs[0].rotation.x=b*v+.93*fall;a.legs[1].rotation.x=-b*v-.44*fall
 for(let l of [0,1])reach(a,l,l?.17:-.17,-.58,(l?1:-1)*b*v+.43*fall)
 }
 if(i==2)C(-3+5*q,-1.7+3*p,16-4*p,0,1.32,0,-.16+.31*q)
 else{
 reach(mia,1,.54,-.47+fall*.67,1);reach(leo,0,-.44,.24,1)
 let f=S(.52,.95);H(1,-1.46+1.56*f,.17+.72*sin(f*PI),1.14+f,.29+.56*f)
 if(p<.53)C(2.42-5*p,3.47,13-5*p,0,-.35,0,.35*fall)
 else C(-1.82+q,1.21,9-2*q,-1.06+f,.7)
 }
}else if(i==4){
 let grab=S(.03,.23)
 A(leo,0,0,0,0,-.49*S(.35,.5),.48-.63*S(.28,.51),1,.3+.58*Math.abs(sin(15*t)),S(.42,.92))
 hands(leo,-.17,-.09-.66*grab);H(1,0,.39+1.65*(1-grab),2,.91)
 leo.g.rotation.x=.18-.29*hit(.28);C(-1.34+2*q,1.6,10-3*q,0,1.08)
}else if(i<=9){
 let f=i==7?S(.08,.47):i==8?1-S(.02,.43):0
 let reveal=i==9?S(.12,.77):0
 A(twin,-3.8*reveal,0,0,0,.1*wave,-.08,.44,.14)
 A(mia,-3.8*reveal,0,3.65,PI,-.1*wave,-.08,.44,.14)
 for(let [a,k] of [[twin,1],[mia,0]]){
 reach(a,k,0,-2+2.57*f,1)
 a.tongue.visible=i==8&&p>.25&&p<.86
 if(a.tongue.visible){a.jaw.scale.y=1.35;a.h.rotation.z=.23;a.tongue.scale.y=.38+.09*wave}
 }
 G(-.5,-.53,1.82,i==5?S(0,.52):1)
 if(i==5||i==6||i==8){mia.g.visible=false;C(i==5?.3:1.2-2*q,i==5?.4:1.39,i==5?4.21+5*q:i==8?6.8-1.58*q:11-4*q,0,i==5?-.45+q:1.37,0,.11-.2*q)}
 else if(i==7)C(8.9-1.2*p,1.24,4.74-2*p,0,.96,1.82)
 else{A(dad,0,0,-1.69,0,.08*wave,-.1,.72,.25,.87);hands(dad,.3);mia.g.visible=false;C(1.3-2*q,1.1,9-3*q,0,1.25)}
}else if(i<=11){
 let k=u<1&&i==10?mia:dad,b=[.25,.61,1.29,1.68].reduce((v,x)=>v+Math.exp(-(((u-x)/.067)**2)),0)
 if(i==11)b=0
 A(k,0,0,0,.22,-.17,.08,.91,.24,.75);reach(k,0,.29,.28,1);reach(k,1,-.36,.27,1)
 k.g.position.z=b*.53;k.g.rotation.x=.26*b
 G(-1,.31,2.38);ring.visible=b>.02;ring.position.set(-.94,1.16,2.49);ring.scale.setScalar(.44+1.2*b)
 C(1.52-p,1.6,8.9-2.45*q+b*.5,0,1.25,0,.07*b)
}else if(i<=14){
 let f=i==12?0:i==13?S(.42,.95):1,g=i==14?S(.25,.84):0
 A(leo,0,0,0,0,.26*wave,.48-.71*S(.35,.72),.64-.48*q,.25)
 if(i>12||p>.64)smile(leo)
 hands(leo,-.84+f, .37+g)
 H(0,0,.18,1.39,.66);H(1,-1.36-2.44*f,.43+0.71*sin(f*PI),1.26,.68);H(2,1.36+2.44*g,.43+0.76*sin(g*PI),1.26,.68)
 if(i==12)C(-1.1+2*q,2.76-1.9*q,11.4-3*q,0,.68+q*.58)
 else{let a=i==13?mia:mom,d=i==13?-1:1,b=i==13?f:g
 A(a,4.11*d,0,0,-.38*d,-.36*d,.31,.85,.43,b*.84);hands(a,-.27,-.31)
 C(1.5*d,1.56,12-3*b,d*(1.16+2.86*b),.73)}
}else if(i==15){
 let pull=S(.15,.43),punch=S(.48,.59),bounce=hit(.63,.09)
 A(mom,0,0,0,-.67*pull+1.14*punch,.42*pull-.77*punch,.19,.04,.19+.68*punch)
 mom.g.rotation.x=-.31*pull+.69*punch;mom.g.position.z=punch*.6
 reach(mom,0,.16,.26,1-2*pull+2.45*punch);reach(mom,1,.26,-.74,.41)
 H(2,.48,.02,.88,.5)
 if(p<.59)G(-.38,.4,2.47)
 let d=Math.max(0,u-(cuts[16]-cuts[15])*.59)
 pieces.forEach((o,k)=>{o.visible=d>0;o.position.set(-.5+sin(k*66)*d*7,.83+cos(k)*d*9-6*d*d,2.41+d*(k%9));o.rotation.set(k+7*d,k-d*4,k)})
 beam.material.opacity=hit(.59,.043);C(1.36-2.7*q,1.02,9.88-3.51*pull+5*punch,-.32,1,0,-.17*pull+.23*punch+.12*bounce)
}else if(i==16){
 let b=S(.3,.83)
 A(dad,-2.19,0,0,1.13,0,.12,.91,.52);A(mom,2.51-1.18*b,.47*b,0,-1.23,0,.14,.77,.58)
 dad.g.rotation.z=.42*b;mom.g.rotation.z=.38*b
 hands(dad,-.09,-.25);hands(mom,-.09,-.25)
 C(1.45-3*q,2.2,11+4*q,0,.63,0,.16-.38*q)
}else if(i==17){
 let f=S(.04,.42),v=hit(.51,.108)
 A(dad,0,-1.33*f,0,0,.11,-.45,.96,.82);dad.g.rotation.x=-.64*f
 for(let [k,a] of [mia,leo].entries()){let d=k?1:-1;A(a,d*1.58,6-5.56*f+.72*v,1.51,-d*.42,0,.41,.68,.65);a.g.rotation.z=-d*(.74-.3*f);hands(a,.86-f,.54)}
 C(-1+q,4.4,15-3*q,0,3.4-3*f,0,.15*v)
}else if(i==18||i==19){
 A(mia,0,0,0,-.16,.19,.39-.62*q,.89,i==19&&p>.63?.46:.075,q)
 reach(mia,1,-.81,-.44,1);if(i==19&&p>.7)smile(mia)
 C(1.11-1.97*q,1.38,i==18?9.2-2.68*q:6.5-.84*q,0,1.35)
}else if(i==21){
 let on=p<.72;bulb.visible=bloom.visible=on;keyLight.intensity=on?85:0
 A(leo,0,1.26*hit(.72,.13),-1,2.97,0,-.58);reach(leo,1,.08,-1+2.7*S(.16,.68),.53)
 C(-1+2*q,1.12+4*q,12-4*q,0,1.54+3.54*q,-3)
}else{
 let f=i==20?S(.03,.42):1,lift=i==20?S(.39,.73):0
 A(dad,0,0,0,0,.31*wave,.36,.36,.16,.77);smile(dad);hands(dad,-.24,.17)
 for(let [k,a] of [mia,leo].entries()){let d=k?1:-1;A(a,d*(2.54-1.14*f),lift*.79,3.4-1.89*f,-d*2.58,0,-.11,.16,.12);hands(a,0,-.24);a.legs[k].rotation.x=-.83*lift}
 if(i==22){A(mom,-2.97,0,-.29,.69,.29,.12,.12,.15);smile(mom);reach(mom,1,.18,-.11,1)}
 C(5.6-10*q,5.8,i==20?16+3*q:20+5*q,i==20?0:-.66,.42)
}
for(let a of cast){a.shade.visible=a.g.visible&&i!=17;a.shade.scale.y=.012;a.shade.position.set(a.g.position.x,-2.98,a.g.position.z)}
dust.forEach((o,k)=>{o.position.y=-3+(k*.91+t*.48)%10;o.material.opacity=.41+.37*sin(t*2+k)})
r.render(s,cam);return r.domElement.toDataURL('image/jpeg',.94)}
