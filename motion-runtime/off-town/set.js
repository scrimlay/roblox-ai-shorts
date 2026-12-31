let times=await(await fetch('/cuts.json')).json(),seed=81,R=()=>((seed=seed*16807%2147483647)/2147483647)
let sky=0x97cfea
s.background=new T.Color(sky);s.fog=new T.Fog(0xffd6af,17,65)
add(s,new T.HemisphereLight(0xfff1dd,0xceadff,1.44))
let sun=add(s,new T.DirectionalLight(0xffd6a5,2.23),6,11,6)
r.shadowMap.enabled=true;r.shadowMap.type=T.PCFShadowMap;sun.castShadow=true
Object.assign(sun.shadow.camera,{left:-10,right:10,top:10,bottom:-10});sun.shadow.mapSize.set(1024,1024);sun.shadow.normalBias=.027
light(s,-4,3,-4,0xff9551,117);light(s,-3,4,5,0x68ebff,27)
function words(g,str,x,y,z,w,h,bg,fg='#fff'){
 return decal(g,x,y,z,w,h,paint(768,256,c=>{c.fillStyle=bg;c.fillRect(0,0,768,256);c.textAlign='center';c.textBaseline='middle';c.font='900 172px Arial Black';c.fillStyle=fg;c.fillText(str,384,134,708)}))
}
let square=group(s),tower=group(s),fair=group(square),scanner=group(square),high=group(s),crowd=group(square)
let cream=0xffe4b1,navy=0x15294b,red=0xf63838,mint=0x16bcaf
function cyl(g,x,y,z,rad,h,c){return add(g,new T.Mesh(new T.CylinderGeometry(rad,rad,h,48),new T.MeshStandardMaterial({color:c})),x,y,z)}
let floor=shape(square,0,-3.21,0,68,.35,66,0xf9b98a);floor.receiveShadow=true
for(let j=-10;j<11;j++)for(let k of [0,1])shape(square,k?j*2:0,-3.025,k?0:j*2,k?.026:42,.012,k?42:.026,0xc8896c,0)
for(let j=0;j<15;j++){
 let x=(j%5-2)*6.8,z=-14-Math.floor(j/5)*8,h=7+R()*11
 let block=group(fair,x,-3,z)
 shape(block,0,h/2,0,6.55,h,6,[0xd06948,0xf39f53,0x4c9798,0xd78278][j%4])
 shape(block,0,h,0,6.86,.48,6.44,cream)
 for(let y=1.74;y<h-1;y+=3.4)for(let d of [-1,1]){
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
shape(tower,0,-13,-6,12,46,6,0xc65f3e)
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
 ball(high,x,12*R()-3,z,8,2,4,white,true)}
let rails=group(high,0,0,-1.83)
for(let d of [-1,1])shape(rails,1.4*d,0,0,.19,42,.22,navy)
for(let j=-12;j<13;j++)shape(rails,0,j*1.48,0,3,.13,.23,gold)
const girl=actor('Mia'),kit=actor('Leo'),boy=actor('Leo'),ma=actor('Mom'),cast=[girl,kit,boy,ma]
for(let a of cast){
 a.arms.sort((a,b)=>a.position.x-b.position.x);a.locks=[];a.tears=[]
 for(let j of [-1,1]){
 a.tears.push(ball(a.h,.37*j,-.16,.789,.102,.16,.071,cyan,true))
 if(a==girl){let lock=group(a.h,j*.89,.55,.56);a.locks.push(lock)
 for(let i=0;i<4;i++)ball(lock,j*.08*i,-.34*i,0,.39,.62,.36,0x532028)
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
boy.g.traverse(o=>{if(o.material?.color?.getHex()==0x156cd7||o.material?.color?.getHex()==0x143680)o.material=new T.MeshStandardMaterial({color:0x59b638})})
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
