import * as T from 'three'
import {RoundedBoxGeometry} from './RoundedBoxGeometry.js'
const rigs=await (await fetch('/rigs.json')).json(),r=new T.WebGLRenderer({antialias:true,preserveDrawingBuffer:true}),s=new T.Scene(),cam=new T.PerspectiveCamera(39,9/16,.02,90)
r.setSize(810,1440)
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
function actor(name){
let g=group(s),head,arms=[],legs=[],leo=name=='Leo',mom=name=='Mom',hair=mom?0x582021:leo?0xffdec0:0x211438,shirt=leo?0x08314a:mom?0x41745f:0xffae12
for(let [key,[x,y,z,w,h,d,c]] of Object.entries(rigs[name])){
let j=Math.sign(x)
if(key=='Head'){head=group(g,x,y,z);shape(head,0,0,0,w*.83,h*1.49,d*1.48,'#'+c,.36)}
else if(key.includes('Arm')){let a=group(g,x,.78,0);arms.push(a);shape(a,0,-.78,0,w,h,d,'#'+c,.15);shape(a,0,-.27,0,1.035,1.05,1.05,shirt,.12)}
else if(key.includes('Leg')){let l=group(g,x,-1,0);legs.push(l);shape(l,0,-1,0,w,h,d,'#'+c,.09);shape(l,0,-1.8,.09,1.03,.44,1.24,white,.09)}
else shape(g,x,y,z,w,h,d,shirt,.16)
}
let h=head
ball(h,0,.42,-.2,2.04,1.54,1.88,hair)
if(!leo)shape(h,0,-.38,-.64,2.16,2.55,1.14,hair,.47)
for(let j of [-1,1]){
ball(h,j*.87,-.03,.08,.48,leo?1:2.13,1.23,hair).rotation.z=j*.1
if(!leo)ball(h,j*.98,-.69,.24,.43,1.57,.83,hair).rotation.z=j*.21
}
for(let k=0;k<5;k++){let j=k-2;ball(h,.32*j,.71-.035*j*j,.58-.05*j*j,.83,.48,.64,hair).rotation.z=j<0?.43:-.32}
if(leo){ball(h,0,.97,-.14,2.12,1.14,1.95,0x08b8ba);shape(h,0,.78,-.98,2.14,.15,1.35,0x0d3263);shape(h,0,.88,.81,1.28,.16,.13,0x6cffff)}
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
let trim=leo?0x54fffa:0xff3561
for(let j of [-1,1]){
 shape(g,j*.8,0,.505,.22,1.93,.11,trim,.02,true)
 shape(g,j*.54,-.56,.57,.54,.36,.14,dark)
 shape(g,j*.54,-.43,.65,.5,.05,.04,white)
 if(!leo&&!mom){
 ball(h,1.01*j,.79,-.24,1.14,1.21,1.09,hair)
 ball(h,.98*j,.73,.13,.87,.89,.62,hair)
 shape(h,j*1.1,.65,.53,.42,.42,.11,gold,.04,true).rotation.z=.78
 }
}
for(let arm of arms)shape(arm,0,-.66,0,1.062,.18,1.062,trim,.05,true)
for(let leg of legs)shape(leg,0,-1.94,.1,1.06,.16,1.27,trim)
if(leo){for(let j of [-1,1])shape(h,.39*j,.94,.83,.74,.48,.28,navy,.13);for(let j of [-1,1])shape(h,.39*j,.94,.98,.61,.31,.09,cyan,.08,true)}
else shape(g,0,.83,.16,2.28,.45,1.21,trim,.2)
let ink=new T.MeshBasicMaterial({color:0x120a28,side:T.BackSide})
let parts=[];g.traverse(o=>{if(o.isMesh&&o.material.isMeshStandardMaterial)parts.push(o)})
for(let o of parts)add(o,new T.Mesh(o.geometry,ink)).scale.setScalar(1.047)
let f={g,h,eyes,brows,arms,legs,jaw};return f}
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
add(s,new T.HemisphereLight(0xbadfff,0xff83b4,1.18))
let sun=add(s,new T.DirectionalLight(0xffebcb,2.23),6,11,6)
r.shadowMap.enabled=true;r.shadowMap.type=T.PCFShadowMap;sun.castShadow=true
Object.assign(sun.shadow.camera,{left:-10,right:10,top:10,bottom:-10});sun.shadow.mapSize.set(1024,1024);sun.shadow.normalBias=.027
light(s,-4,3,-4,0xff247d,300);light(s,-3,4,5,0x68ebff,62)
function words(g,str,x,y,z,w,h,bg,fg='#fff'){
 return decal(g,x,y,z,w,h,paint(768,256,c=>{c.fillStyle=bg;c.fillRect(0,0,768,256);c.textAlign='center';c.textBaseline='middle';c.font='900 172px Arial Black';c.fillStyle=fg;c.fillText(str,384,134,708)}))
}
let square=group(s),tower=group(s),fair=group(square),scanner=group(square),high=group(s),crowd=group(square)
let cream=0xffe4b1,navy=0x15294b,red=0xf63838,mint=0x16bcaf
function cyl(g,x,y,z,rad,h,c){return add(g,new T.Mesh(new T.CylinderGeometry(rad,rad,h,48),new T.MeshStandardMaterial({color:c})),x,y,z)}
let floor=shape(square,0,-3.21,0,68,.35,66,0x342455);floor.receiveShadow=true
for(let j=-10;j<11;j++)for(let k of [0,1])shape(square,k?j*2:0,-3.025,k?0:j*2,k?.026:42,.012,k?42:.026,0x9266ff,0,true)
for(let j=0;j<15;j++){
 let x=(j%5-2)*6.8,z=-14-Math.floor(j/5)*8,h=7+R()*11
 let block=group(fair,x,-3,z)
 shape(block,0,h/2,0,6.55,h,6,[0x59276e,0x372570,0x154870,0x532961][j%4])
 shape(block,0,h,0,6.86,.48,6.44,cream)
 for(let y=1.74;y<h-1;y+=3.4)for(let d of [-1,1]){
 shape(block,d*1.52,y,3,1.96,2.46,.26,cream)
 shape(block,d*1.52,y,3.16,1.63,2.14,.14,j%3?0xffaa51:0x45eaff,0,true)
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
 let flag=group(fair,j*.98,4.8+.018*j*j,-6)
ball(flag,0,0,0,.63,.85,.63,j%3?0xff5038:gold,true)
for(let sign of [-1,1])shape(flag,0,.39*sign,0,.39,.11,.39,navy)
shape(flag,0,-.61,0,.07,.41,.07,gold)
glow(flag,0,0,.36,2.3,0xff6b00,.48)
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
shape(tower,0,-13,-6,12,46,6,0x38204d)
for(let j=-9;j<4;j++)shape(tower,0,j*3,-3,12.7,.36,.43,cream)
for(let d of [-1,1])shape(tower,d*5.5,-12,-3,.69,44,.75,cream)
let face=group(tower,0,1,-2.54)
for(let [k,c] of [navy,gold,cream].entries())cyl(face,0,0,.14*k,5.34-k*.28,.24,c).rotation.x=PI/2
for(let j=0;j<12;j++)shape(face,4.17*sin(j*PI/6),4.17*cos(j*PI/6),.5,.21,.69,.15,navy).rotation.z=-j*PI/6
let hand=group(face);shape(hand,1.97,0,.8,4.47,.31,.44,navy);ball(face,0,0,.99,.8,.8,.36,gold)
let bell=group(tower,0,8,-1.8);add(bell,new T.Mesh(new T.CylinderGeometry(.67,1.59,2.13,40),new T.MeshStandardMaterial({color:gold})));ball(bell,0,-1.1,0,.81,.81,.81,navy)
for(let j=0;j<65;j++){
 let x=(R()>.5?-1:1)*(7+R()*19),y=-15-R()*13,z=-8-R()*21
 shape(high,x,y,z,4,23,5,[0x241250,0x273279,0x0c3252][j%3])
 R();for(let u=0;u<6;u++)shape(high,x,y+10-u*2,z+2.55,3,.23,.08,u%2?cyan:gold,0,true)}
let rails=group(high,0,0,-1.83)
for(let d of [-1,1])shape(rails,1.4*d,0,0,.19,42,.22,navy)
for(let j=-12;j<13;j++)shape(rails,0,j*1.48,0,3,.13,.23,gold)
const girl=actor('Mia'),kit=actor('Leo'),boy=actor('Leo'),ma=actor('Mom'),cast=[girl,kit,boy,ma]
for(let a of cast){
 a.arms.sort((a,b)=>a.position.x-b.position.x);a.locks=[];a.tears=[]
 for(let j of [-1,1]){
 a.tears.push(ball(a.h,.37*j,-.16,.789,.102,.16,.071,cyan,true))
 if(a==girl){let lock=group(a.h,j*.89,.55,.56);a.locks.push(lock)
 for(let i=0;i<4;i++)ball(lock,j*.08*i,-.34*i,0,.39,.62,.36,0x211438)
 ball(a.h,.83*j,.56,.78,.38,.36,.2,gold);shape(a.h,.84*j,.56,.91,.2,.18,.04,white)}
 }
 a.smile=add(a.h,new T.Mesh(new T.TorusGeometry(.214,.043,7,20,2.54),new T.MeshBasicMaterial({color:dark})),0,-.21,.79);a.smile.rotation.z=3.44
 a.watch=group(a.arms[1],0,-1.21,0)
 shape(a.watch,0,0,0,1.074,.48,1.07,navy)
 a.pow=shape(a.watch,0,0,.56,.74,.29,.09,cyan,.045,true)
 a.spark=glow(a.watch,0,0,.62,1.6,cyan)
 shape(a.g,0,-.78,0,2.05,.24,1.04,a==girl?gold:navy)
 for(let j of [-1,1])shape(a.g,j*.28,.46,.55,.08,.81,.06,cream)
 if(a==kit){for(let j of [-1,1]){ball(a.h,j*.94,.17,0,.36,.89,.76,cyan);shape(a.h,j*.99,.45,-.3,.12,.48,1.13,white).rotation.x=.5}}
 a.g.traverse(o=>{if(o.isMesh&&!o.material.transparent)o.castShadow=true})
}
boy.g.scale.setScalar(.7)
boy.g.traverse(o=>{if(o.material?.color?.getHex()==0x08314a||o.material?.color?.getHex()==0x08b8ba)o.material=new T.MeshStandardMaterial({color:0x59b638})})
let crowdList=[]
for(let k=0;k<22;k++){
 let a=group(crowd,(k%11-5)*2.71,-.8,-5.5-2.72*Math.floor(k/11)),c=[red,mint,gold,0x744bcc,0xff91be][k%5]
 a.scale.setScalar(.72+R()*.19);shape(a,0,0,0,1.86,2,1,c)
 shape(a,0,1.64,0,1.8,1.49,1.42,k%3?0xffb57e:0xaf603e,.34)
 ball(a,0,2.24,-.08,2.07,.96,1.68,k%3?dark:0x6d3522)
 a.limbs=[]
 for(let j of [-1,1]){
 ball(a,.36*j,1.69,.72,.19,.31,.08,dark,true)
 let b=group(a,j*1.29,.73,0);shape(b,0,-.74,0,.79,1.95,.85,c);a.limbs.push(b)
 shape(a,j*.48,-1.95,0,.88,1.91,.87,navy)}
 ball(a,0,1.28,.71,.28,.21,.1,dark,true);crowdList.push(a)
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

const skyMat=new T.ShaderMaterial({side:T.BackSide,depthWrite:false,vertexShader:'varying vec3 v; void main(){v=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:`varying vec3 v; void main(){vec3 d=normalize(v);float k=smoothstep(-.44,.35,d.y+.06*sin(d.x*7.));vec3 c=mix(vec3(.98,.23,.51),vec3(.055,.04,.28),k);float m=length(d-normalize(vec3(.23,.17,-1.)));c+=vec3(.4,.75,1.)*(1.-smoothstep(.09,.093,m)+.37*exp(-m*7.));gl_FragColor=vec4(c,1.);}`})
const dome=add(s,new T.Mesh(new T.SphereGeometry(66,48,32),skyMat))
let dust=new T.BufferGeometry(),coords=[]
for(let j=0;j<1300;j++)coords.push(68*(R()-.5),50*(R()-.5),-R()*36-1)
dust.setAttribute('position',new T.Float32BufferAttribute(coords,3))
let stars=add(s,new T.Points(dust,new T.PointsMaterial({size:.076,color:0xffed96,fog:false})))
let rim=light(s,4,4,-3,0x00faff,310)
for(let j=0;j<3;j++){let ring=add(scanner,new T.Mesh(new T.TorusGeometry(2.9+j*.52,.035,8,72),new T.MeshBasicMaterial({color:j==1?pink:cyan})),0,-2.78,0);ring.rotation.x=PI/2}
let jets=kit.legs.map(l=>{
 let jet=group(l,0,-2.05,0)
 for(let k=0;k<3;k++){let b=add(jet,new T.Mesh(new T.ConeGeometry(.35-.09*k,2.4-k*.63,16),new T.MeshBasicMaterial({transparent:true,opacity:.38+k*.2,color:k==2?white:cyan,depthWrite:false,blending:T.AdditiveBlending})),0,-1.2+.315*k,0);b.rotation.z=PI}
 glow(jet,0,0,.23,2,cyan);return jet})
let shock=Array.from({length:4},(_,j)=>add(s,new T.Mesh(new T.TorusGeometry(1,.016,8,72),new T.MeshBasicMaterial({color:j%2?gold:cyan,transparent:true,depthWrite:false}))))
let gusts=Array.from({length:56},(_,j)=>shape(s,0,0,0,.016,.55+j%5*.34,.016,j%2?0x90eaff:0xffacf2,0,true))
window.frame=t=>{const cuts=times;let i=cuts.findLastIndex(x=>x<=t),p=(t-cuts[i])/(cuts[i+1]-cuts[i]),q=smooth(p),wave=sin(t*4),burst=x=>Math.exp(-((t-x)**2)/.013),pulse=[19,20.35,25.7,26.24,30.98,31.66].reduce((a,x)=>a+burst(x),0)
function shot(c,x,y,z,X,Y,Z=0,tilt=0){
c.position.set(x,y,z);c.lookAt(X,Y,Z);c.rotateZ(tilt)}
function play(a,x,y,z,yaw,look,pitch,roll,worry,mouth,cry=0){
let {g,h,jaw,eyes,arms,tears,brows}=a,b=sin(3.3*t+x),blink=Math.pow(Math.max(0,cos(2.52*t+(a==kit?1.4:.4))),210)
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
let S=(a,b)=>smooth((p-a)/(b-a)),B=(a,w=.095)=>Math.exp(-(((p-a)/w)**2)),u=t-cuts[i]
let air=i>=24&&i<=52&&i!=37||i==21,clock=[21,24,25,38,39,40,41,42,43].includes(i)
square.visible=!air;high.visible=air;tower.visible=clock;rails.visible=air&&!clock&&i<45
scanner.visible=[0,1,4,9,10,11,12,13,14,15,37,58,59,60,61].includes(i)
crowd.visible=!air&&i<58;cape.visible=donut.visible=badge.visible=false
cake.visible=i>=53&&i<=56;cracks.visible=i==19||i==20;cracks.scale.setScalar(i==19?S(.31,.39):1)
s.background.set(air?0x74c1f4:0xffdfa4);s.fog.color.set(air?0xb0d4fb:0xffe4bf)
sun.position.set(6,11,6);sun.intensity=air?1.52:2.25
for(let a of cast){a.g.visible=false;a.smile.visible=false;a.jaw.visible=true;a.pow.visible=a.spark.visible=true;a.legs.forEach(o=>o.rotation.x=0)}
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
 let j=k%11;a.position.y=-.71+.12*sin(t*5+k)+rising*(4+k%6*1.2)
 a.rotation.z=.08*sin(t*3+k)+rising*.56*sin(t*2+k)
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
 else if(i==3){C(4-6*q,2,7,0,1.31,0,-.33+q*.68)}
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
wind.visible=air;wind.children.forEach((o,k)=>o.position.y=((k*11+t*(i>=43?3:.43))%20)-9)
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
for(let jet of jets){jet.visible=kit.g.visible&&[1,4,5,6,7,8,23,24,25,38,39,40,42,43,44,45,46,47,48,49,50,51].includes(i);jet.scale.y=.71+.21*sin(39*t)}
shock.forEach((o,k)=>{
 let age=p*1.65-k*.14-(i==52?.48:0);o.visible=[12,22,34,52,61].includes(i)&&age>0&&age<1
 o.position.set(0,i==22?-2:1,-.79);o.rotation.x=i==22?1.37:0;o.scale.setScalar(.3+age*9);o.material.opacity=cl(1-age)})
gusts.forEach((o,k)=>{o.visible=i>=44&&i<=52||i==22||i==23;o.position.set((k%2?1:-1)*(1.53+k%11*.5),((k*7.74+t*(i<50?-14:17))%20+20)%20-10,-2-k%6)})
dome.position.copy(cam.position);stars.position.y=4*sin(t*.44);stars.position.x=2*cos(t*.3)
s.fog.color.set(air?0x743ec8:0x391458);s.fog.near=11;s.fog.far=51
sun.position.set(-6,7,7);sun.intensity=air?1.64:2.04
for(let a of cast)if(a.g.visible){
 if(air&&i!=52)a.legs.forEach((l,k)=>{l.rotation.x+=(k?1:-1)*(.42+.25*sin(t*5));l.rotation.z=(k?1:-1)*.15})
 else a.legs.forEach(l=>l.rotation.z=0)
 a.h.rotation.z+=.044*sin(t*4+i)
}
if([0,1,4,6,9,11,15,17,22,23,25,27,33,38,40,43,49,55,58,62].includes(i)){
let pivot=new T.Vector3();cam.getWorldDirection(pivot);pivot.multiplyScalar(cam.position.length()*.88).add(cam.position)
let turn=(i%2?1:-1)*(.42-.66*q)
cam.position.sub(pivot).applyAxisAngle(new T.Vector3(0,1,0),turn).add(pivot)
cam.lookAt(pivot);cam.rotateZ(.12*sin(i+3*q))
}
cam.zoom=([6,8,15,24,40,43,52,54].includes(i)?1+.18*smooth(p*3):1)+.07*sin(p*PI);cam.updateProjectionMatrix()
r.render(s,cam);return r.domElement.toDataURL('image/jpeg',.934)}
