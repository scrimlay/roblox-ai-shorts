const ochre=[0xff9b16,0xe24618,0xffc831,0xc63419]
for(let j of [-1,1])for(let n=0;n<4;n++)tree(street,j*(8.74+sin(n)),n*7-13,1.52+.38*rand(),ochre[(n+j+1)%4])
const driftLeaves=Array.from({length:230},(_,n)=>{
 let o=mesh(street,0,0,0,curlGeo,ochre[n%4],false)
 o.scale.set(.23+rand()*.26,.033,.21)
 o.position.set(rand()*22-11,.045,rand()*23-14);o.rotation.y=n*2.4
 return [o,rand(),rand(),rand()]
})
const lamps=street.children.filter(g=>g.children.some(a=>a.children.some(b=>b.isSprite)))
paving.roughness=.22
const pier=G(s),shore=G(s),tower=G(shore,0,-2,-17)
const rock=surface(0x7b7894,pavers,1,1,.074)
for(let n=0;n<18;n++){
 let z=9-n*2
 box(pier,0,-1.72,z,5.36,3.41,2,rock,.05)
 for(let j of [-1,1]){
 box(pier,j*2.55,.047,z,.36,.21,1.98,0x81778b,.04)
 if(n%3==0){cyl(pier,j*2.43,.42,z,.194,1.01,walnut,.18,9);cyl(pier,j*2.43,.81,z,.206,.16,amber)}
 }}
for(let n=0;n<6;n++){
 let rad=3.13-n*.23
 cyl(tower,0,1.36+n*2.7,0,rad,2.72,n%2?0xb62231:cream,rad-.23)
 box(tower,0,1.36+n*2.7,rad-.06,.65,1.3,.23,iron,.06)
 box(tower,0,1.36+n*2.7,rad+.06,.42,1,.1,basic(0xffc352))}
cyl(tower,0,16.3,0,2.76,.47,iron)
cyl(tower,0,17.95,0,1.62,2.97,basic(0xffe699))
for(let n=0;n<16;n++){
 let a=n*TAU/16
 cyl(tower,2.53*sin(a),17,2.53*cos(a),.053,1.39,iron)
 if(n%2==0)cyl(tower,1.66*sin(a),18,1.66*cos(a),.115,3,iron)}
mesh(tower,0,17.66,0,new T.TorusGeometry(2.53,.08,8,40),iron).rotation.x=PI/2
cyl(tower,0,20.22,0,2.29,1.68,red,.31)
cyl(tower,0,21.63,0,.11,1.6,iron)
const sweep=G(tower,0,18,0)
let cone=mesh(sweep,0,0,14,new T.CylinderGeometry(4,.83,28,36,1,true),new T.MeshBasicMaterial({transparent:true,depthWrite:false,blending:T.AdditiveBlending,opacity:.155,color:0xffdf88,side:T.DoubleSide}),false);cone.rotation.x=-PI/2
glow(tower,0,18,1.88,12,0xffc35a,1)
for(let n=0;n<29;n++){
 let a=n*2.4,o=mesh(tower,5*sin(a),.3,4*cos(a),curlGeo,0x332c47)
 o.scale.set(4,2+rand()*3,4);o.rotation.y=a}
function boat(p){
 let g=G(p)
 box(g,0,-.41,0,6.77,.97,3.21,red,.35)
 box(g,0,.03,0,6.93,.34,3.33,cream,.13)
 for(let j of [-1,1]){box(g,0,.51,j*1.46,6.8,1, .34,teal,.09);box(g,0,1,j*1.46,6.96,.18,.49,oak,.06)
 for(let x of [-2,0,2])mesh(g,x,.54,j*1.75,new T.TorusGeometry(.43,.148,10,20),iron)}
 cyl(g,-2.68,2.86,-1,.09,5.72,oak);lantern(g,-2.68,5.9,-1,.81)
 return g}
const rescue=boat(s),boats=[boat(shore),boat(shore),boat(shore)]
const banks=Array.from({length:36},(_,n)=>add(shore,new T.Sprite(new T.SpriteMaterial({map:halo,transparent:true,depthWrite:false,color:0xa9d6ff,fog:false}))))
const casement=item(g=>{
 let wood=surface(0x825259,plankTex,3,3)
 box(g,0,4,-6,20,14,.4,basic(0xf79748))
 for(let j of [-1,1]){
 box(g,j*8.24,4,0,10,16,.5,wood);box(g,0,4+j*7.2,0,8,8,.5,wood)
 box(g,j*3.21,4,.31,.36,7,.71,pine);box(g,0,4+j*3.28,.3,7,.39,.88,pine)
 box(g,j*2.98,4,-.38,.81,6.42,.42,red,.14)
 lantern(g,j*4.09,4.25,.72)}
 box(g,0,6.63,.16,6.32,.16,.24,walnut);box(g,0,.62,.69,7.39,.33,1.76,oak)
})
lantern(kitchen,0,3.41,-2.95,.98)
function setup(time){
 start(time);dome.visible=true;tower.position.set(0,-2,-17);tower.scale.setScalar(1);cone.scale.y=1;cone.position.z=14
 for(let a of cast)a.g.visible=a.contact.visible=false
 for(let g of [...items,street,pier,shore,kitchen,rescue,sea,drops,shockR,rays,lineP,dustG,rainI,...cPuff,...brG])g.visible=false
 linesOn=0;heartL.intensity=bounceL.intensity=0;lampPost.visible=false
 clouds.position.x=t*.19;bell.rotation.z=.22*sin(t*2)
}
function town(look='morning',off=0){
 open(street,look)
 lamps.forEach((a,n)=>{a.visible=off<(n+1)/(lamps.length+1);if(a===lampPost)a.visible=false})
 driftLeaves.slice(0,49).forEach(([o,a,b,c],n)=>{
 o.visible=i!==6&&i!==7;let f=(t*(.19+.14*c)+a)%1;o.position.set((b-.5)*18+sin(t*3+n)+f*3,(1-f)*12,c*17-14);o.rotation.set(t*4+n,n+t,t*6+n)})
}
function harbor(fog=.21,rough=.59,end=10){
 open([sea,shore,pier],'night')
 key.intensity=0;bounce.intensity=0;rim.intensity=4.1
 s.fog.color.set(0x527ba2);s.fog.density=.008+fog*.026
 pier.position.z=end-10
 sea.scale.y=i===38?2.15:1;sea.position.y=-1.41;swell(rough)
 sweep.rotation.y=t*1.88
 boats.forEach((b,n)=>put(b,[-10,14,9][n],-1.31+.37*sin(t*2+n),-10*n-1,0,n,.12*sin(t*2+n),.84))
 banks.forEach((o,n)=>{let f=(t*.055+n*.374)%1
 o.position.set(36*f-18,1+sin(t+n)+n%7,-17+n%8*3)
 o.scale.set(22,7+n%7,1);o.material.opacity=fog*(.28+.21*cos(n+t))})
}
function inside(){open(kitchen,'shopnight');motes(0,4,0,4,0xffc564,.55);BL(0xffce92,11,[0,5,4])}
