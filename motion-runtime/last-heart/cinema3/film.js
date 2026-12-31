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
for(let a of [mia,leo,dad,twin]){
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
window.frame=t=>{
const cuts=[0,1.58,2.58,4.67,7.1,8.64,10.4,11.91,13.48,14.93,16.73,18.54,19.9,21.86,23.48,24.97,26.85,28.84,30.58,32.63,36.31,38.47,40]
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
function breakfast(c){
scene(true);dad.arms[0].visible=true
let stop=smooth((t-28.88)*3.6),answer=smooth((t-10.36)*3),lift=smooth((t-32.7)*.97)
let turn=.62*sin(t*2.19),bite=.42+.44*cos((t-5)*3.1)
play(dad,-.97,0,0,.26,.32-turn*.31-.63*stop,.24*bite-.37*stop,-.11+.23*stop,stop*.97,.16+.22*bite+answer*.24,stop*.62)
play(twin,1.56,-.07,-.56,-.63,-.34,.055,.13,.05,t>8.65&&t<9.87?.27+.52*Math.abs(sin(13*t)):.14)
reach(twin,0,0,-1,.14);if(i==4||i==5){dad.arms[0].visible=false;spoon.visible=false}else dad.arms[0].visible=true
reach(dad,0,-.74,-.92+bite*.81,1)
spoon.visible=t<29.38;spoon.position.set(-.29,.11+bite*.62,1.37);spoon.rotation.z=.91
if(i==3)shot(c,2.25-q*2,2.61,12.22-p,0,.91)
else if(i==4||i==5)shot(c,-.96+p,1.53,6.01-p,1.43,1.28,-.5,-.06+.069*p)
else if(i==6||i==8||i==17)shot(c,.48-p,1.24+.47*p,6.31-1.32*q,-.91,1.42)
else if(i==10||i==12||i==14||i==18){
dad.g.visible=twin.g.visible=spoon.visible=false;let d=i==10?11.35-2*p:8.45-p
shot(c,.73*cos(t),2.03,d-3.3,0,2.28,-3.3,.049*sin(t*2))}
else if(i==19||i==20){
twin.g.visible=false;dad.g.position.x=0;dad.g.rotation.y=0;dad.h.rotation.set(.04,0,.065*wave)
board.visible=true;board.position.set(0,-2.03+2.59*lift,1.96)
board.rotation.set(-.21*(1-lift),PI*smooth((t-36.43)*1.39),.028*wave)
for(let j of [-1,1])reach(dad,j==1?0:1,j*.44,-1.9+1.65*lift,1)
shot(c,.32*wave,.96,12.1-.72*p,0,.84)}
else shot(c,.4,1.72,6.81,-.98,1.29)}
function kid(){mia.legs[1].rotation.x=0;
let yell=i==7?sin(PI*p):0,hope=i==16||i==13||i==21
play(mia,0,0,0,-.18,-.28+.42*q,.145-yell*.39,-.13+.22*q,.84,.24+.87*yell+.21*burst(22.2),hope?.73:.16+.76*q)
reach(mia,1,.16,-.62+.89*yell,1)
reach(mia,0,-.14,-.72+.68*yell,1)
shot(cam,-1.75+1.67*p,1.97-.66*q,(i==1?5.04:6.77)-.92*p,0,1.36,0,.093-.14*q)}
function handset(c,reverse){
if(reverse){scene(false);play(mia,-.94,0,0,.17,0,-.14,.15,1,.82,1);play(leo,1.19,-.18,-1,-.27,.11,-.24,-.15,.83,.61);shot(feed,0,1.22,10.3,0,1)}
else breakfast(feed)
r.setRenderTarget(target);r.render(s,feed);r.setRenderTarget(null)
scene(reverse);phone.scale.setScalar(1);phone.visible=true;phone.position.set(0,.79,0)
phone.rotation.set(-.08+.12*p,.31-.53*q,.13-.21*p)
touch.visible=i==15;touch.position.set(-.41*pulse,.22*pulse,-.23*pulse)
ring.visible=i==15&&pulse>.01;ring.position.set(.26,-.57,1.02);ring.scale.setScalar(.56-.41*pulse)
gleam.material.opacity=.26+.72*pulse
shot(c,.39-.72*p,.94,(reverse?5.75+3*q:i==2?8.52-4.41*q:8.83-1.17*q),0,.87)}
if([0,2,15,21].includes(i))handset(cam,i==21)
else if([1,7,9,11,13,16].includes(i)){
scene(false);kid()
if(i==9){play(leo,0,0,0,.19,.46*q,-.32*q,-.17,.75,.25+.61*q);mia.g.visible=false;reach(leo,0,-.07,-1+2.3*smooth(p*3),1);shot(cam,-1.24,.61,14.87-3*p,0,.32,0,-.13)}
if(i==13){shot(cam,3.2-2*p,2,14-3*q,0,.27);mia.g.rotation.z=.23-.4*q;mia.legs[1].rotation.x=.54*sin(p*PI)}if(i==11||i==16){let a=groupDummy();a.position.set(-.87,.56,1.69);a.rotation.set(-.21,2.78,-.13);a.scale.setScalar(.38);shot(cam,1.22,1.62,7.76-p,0,1.14)}
}else breakfast(cam)
r.render(s,cam);return r.domElement.toDataURL('image/jpeg',.95)}
function groupDummy(){phone.visible=true;touch.visible=false;return phone}

