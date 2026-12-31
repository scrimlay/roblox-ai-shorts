// Timber town. Colour, grain and relief share UVs at real world scale.
function finish(type){
 const w=1024,tex=paint(w,w,c=>{
 const rect=(x,y,w,h,col)=>{c.fillStyle=col;c.fillRect(x,y,w,h)}
 if(type=='wood'||type=='plank'){
 rect(0,0,w,w,'#b97f52')
 for(let n=0;n<3600;n++){
 let y=rand()*w,x=rand()*w,v=rand()>.45?'#3e19151a':'#ffefb51c'
 c.beginPath();c.moveTo(x,y);c.bezierCurveTo(x+140,y+8*sin(.05*y),x+230,y-4,x+600,y+6);c.strokeStyle=v;c.lineWidth=.7+rand()*2;c.stroke()
 c.beginPath();c.moveTo(x-w,y);c.bezierCurveTo(x-w+140,y+8*sin(.05*y),x-w+230,y-4,x-w+600,y+6);c.stroke()
 }
 for(let k=0;k<11;k++) {let x=rand()*w,y=rand()*w;for(let j=0;j<5;j++){c.beginPath();c.ellipse(x,y,6+j*8,2+j*2,.011,0,TAU);c.lineWidth=2;c.strokeStyle='#42191738';c.stroke()}}
 if(type=='plank')for(let i=0;i<8;i++){let y=128*i;rect(0,y,w,6,'#311c21');rect(0,y+6,w,3,'#deab78');let x=20+rand()*954;rect(x,y,5,128,'#32181f');for(let k of [-1,1])for(let j of [22,108])dot(c,x+k*16,y+j,3,3,'#411e19')}
 }else{
 rect(0,0,w,w,'#695967')
 for(let j=0;j<13;j++){
 let y=j*w/13,edges=[0];while(edges.at(-1)<840)edges.push(edges.at(-1)+72+rand()*98);edges.push(w)
 for(let k=1;k<edges.length;k++){
 let a=edges[k-1],b=edges[k],dx=rand()*w/10,V=139+rand()*52
 let pts=[[a+14,y+3],[b-16,y+2],[b-4,y+12],[b-2,y+65],[b-12,y+76],[a+18,y+77],[a+4,y+66],[a+3,y+13]].map(([x,y])=>[x+rand()*5,y+rand()*5])
 for(let t of [0,-w]){
 c.save();c.translate(t,0);let path='M'+pts.map(v=>v.join(' ')).join('L')+'Z'
 stroke(c,path,'#332733',7);fill(c,path,'rgb('+V+','+(V*.88)+','+(V*.84)+')')
 stroke(c,'M'+pts.slice(0,3).map(v=>v.join(' ')).join('L'),'#ffedcc88',3)
 stroke(c,'M'+pts.slice(3,7).map(v=>v.join(' ')).join('L'),'#39273666',5)
 c.restore()}
 }}
 for(let j=0;j<33000;j++){let x=rand()*w,y=rand()*w;dot(c,x,y,rand()*5,rand()*4,j%2?'#372c4119':'#fff2c513')}
 }
 grain(c,w,w,type=='wood'?28:41)
 });tex.wrapS=tex.wrapT=T.RepeatWrapping;return tex
}
const grainTex=finish('wood'),pavers=finish('stone'),plankTex=finish('plank')
function surface(c,tex=grainTex,a=1,b=1,scale=.012){
 let m=tex.clone();m.repeat.set(a,b);m.needsUpdate=true;let o=mat(c,.84,0,m);o.bumpMap=m;o.bumpScale=scale;return o
}
const walnut=surface(0x885362),oak=surface(0xda8763),ebony=surface(0x413141),pine=surface(0xffcf99),floorMat=surface(0xffd3bd,plankTex,7,7,.045),paving=surface(0xc1bbc2,pavers,7,7,.08),iron=mat(0x211e32,.45,.28)
const street=G(s),mall=G(s),booth=G(s),home=G(s),doorway=G(s),bake=G(s),decor=G(s),sets=[mall,booth,home,doorway,bake,decor]
const yard=box(street,0,-.15,0,70,.3,70,paving,0,false)
const windowMat=[basic(0xffdf87),basic(0xffb45a),basic(0x617fad),basic(0x394567)]
function pane(p,x,y,z,w,h,m=0){
 box(p,x,y,z,w+.22,h+.25,.22,ebony)
 box(p,x,y,z+.12,w,h,.065,windowMat[m],0,false)
 for(let j of [-1,1])box(p,x+j*w/6,y,z+.17,.067,h,.079,ebony)
 box(p,x,y+.19*h,z+.18,w,.076,.068,ebony)
 box(p,x,y-h*.52,z+.12,w+.46,.17,.52,walnut)
 if(m<2)glow(p,x,y,z+.3,w*2.4,0xffac4b,.26)
}
function lantern(p,x,y,z,size=1){
 let g=G(p,x,y,z);g.scale.setScalar(size)
 cyl(g,0,0,0,.29,.76,basic(0xffe089),.32,6)
 for(let k=0;k<6;k++)box(g,.315*sin(k*PI/3),0,.315*cos(k*PI/3),.045,.79,.045,iron)
 cyl(g,0,-.44,0,.33,.11,brass,.38,6);cyl(g,0,.51,0,.48,.32,iron,.13,6);ball(g,0,.69,0,.19,.23,.19,brass)
 glow(g,0,0,0,3,0xffb235,.8)
}
function cottage(p,x,z,angle,n){
 let g=G(p,x,0,z);g.rotation.y=angle
 let h=10+(n%3)*1.65,plaster=[0xb37761,0x69869b,0xffcb8a,0xc0796c,0xb79d86][n%5]
 box(g,0,h/2,-3.1,8.2,h,6.2,plaster,0,false)
 for(let k=0;k<8;k++)box(g,0,h+k*.59,-3.1,8.05-k, .62,6.1,plaster,0,false)
 for(let k of [0,4.5,h])box(g,0,k,.1,8.36,.35,.36,ebony)
 for(let j of [-1,1]){
 for(let m of [1.02,3.99])box(g,j*m,h/2,.12,.24,h,.27,ebony)
 for(let k of [1,2])pane(g,j*2.5,k==1?2.6:h-2.6,.17,1.89,2.51,(n+k+(j+1))%4)
 beam(g,[0,h+5.12,-2.88],[j*4.75,h-.38,-2.88],.46,iron,7.52)
 beam(g,[j*3.94,4.65,.2],[j*1.1,h-1.1,.2],.18,ebony)
 }
 box(g,0,h+2.18,.15,.23,4.39,.32,ebony)
 box(g,2.63,h+1,-3,1,6,1.12,walnut)
 box(g,0,1.78,.06,2,3.56,.25,walnut)
 if(n%2===0){let post=G(g,2.8,0,1.72);cyl(post,0,2.7,0,.092,5.4,iron);cyl(post,0,.5,0,.27,1,iron,.13);lantern(post,0,5.85,0,1.38)}
}
for(let j=-2;j<=2;j++)for(let k of [-1,1]){cottage(street,j*8.5,k*17.5,k==1?PI:0,j+4+k);if(abs(j)<2)cottage(street,k*14,j*8.4,-k*PI/2,4+j-k)}
function bunting(p,y,z,w){
 for(let k=-7;k<=7;k++){let x=k*w/15,h=y+.012*x*x
 if(k<7)beam(p,[x,h,z],[x+w/15,y+.012*(x+w/15)**2,z],.034,walnut)
 if(k%2===0){let a=cyl(p,x,h-.38,z,.015,.74,[0xffbb33,0xcd2946,0x218880][(k+8)%3],.43,4);a.scale.z=.11}
 else ball(p,x,h-.08,z,.142,.193,.14,basic(0xffda6f))
 }}
for(let z of [-9,14])bunting(street,7.3,z,23)
for(let k=-2;k<=2;k++){
 let z=k*5
 for(let j of [-1,1]){
 let g=G(mall,j*8.5,0,z);cyl(g,0,4,0,.22,8,iron);cyl(g,0,.73,0,.52,1.46,walnut,.42,8)
 for(let h of [1.47,7.4,7.72])cyl(g,0,h,0,.42,.13,brass)
 beam(g,[0,5.67,0],[-j*2.8,9.74,0],.19,iron)
 beam(g,[0,7.87,0],[-j*8.55,13,0],.25,iron)
 let glass=box(g,-4.24*j,10.44,0,9.88,.07,4.95,mats.glassRoof??=new T.MeshBasicMaterial({color:0x75b6ea,opacity:.37,transparent:true,depthWrite:false}),0,false);glass.rotation.z=-j*.54
 lantern(g,-j*.79,6.42,0)
 }}
for(let j=-3;j<=3;j++)box(mall,j*2.81,13-abs(j)*1.69,0,.13,.17,25,iron)
for(let z of [-8,11])bunting(mall,6.34,z,16)
function wall(p,x,y,z,w,h){
 box(p,x,y,z,w,h,.3,0x935343)
 for(let j=-2;j<=2;j++)box(p,x+j*w/4,y,z+.19,.23,h,.3,ebony)
 for(let j of [-1,1])box(p,x,y+j*h*.42,z+.17,w,.19,.28,ebony)
}
function lampWall(p,x,y,z){box(p,x,y+.8,z,.18,.186,1.12,iron);lantern(p,x,y,z+.44)}
function sign(p,x,y,z,w,h,txt,color='#2d1723',ink='#ffe4a4'){
 let g=G(p,x,y,z)
 let map=paint(768,256,c=>{
 c.fillStyle=color;c.fillRect(0,0,768,256);c.strokeStyle=ink;c.lineWidth=6;c.strokeRect(14,13,740,230)
 c.fillStyle=ink;c.textAlign='center';c.textBaseline='middle';c.font='bold 140px Georgia';c.fillText(txt,384,130,695);grain(c,768,256,15)
 })
 box(g,0,0,0,w+.11,h+.11,.12,brass,.032)
 plane(g,0,0,.063,w,h,map);return g
}
wall(home,0,4.9,-5,18,10)
box(home,0,-.08,0,26,.19,24,floorMat)
for(let j of [-1,1]){
 pane(home,j*3.5,4.4,-4.78,3.38,4.2,2)
 for(let k of [-1,1])for(let n=0;n<4;n++)cyl(home,j*3.5+k*(1.57+n*.157),4.41,-4.4,.21,4.92,n%2?0x872538:0xa33236,.25,10)
 box(home,j*5,1,-4,5.9,2,1.51,walnut)
 lampWall(home,j*1.03,5.1,-4.47)
}
bunting(home,6.69,-2.9,16);box(home,0,2.38,0,4.7,.25,3.65,oak,.046)
for(let j of [-1,1])for(let k of [-1,1])box(home,j*1.96,1.2,k*1.43,.3,2.45,.28,walnut)
box(home,0,2.514,0,1.45,.029,3.68,0xac243a);lantern(home,0,3.01,-1.29,.96)
for(let j of [-1,1]){cyl(home,j*1.36,2.564,.06,.74,.09,ivory);cyl(home,j*1.36,2.62,.06,.67,.035,brass);cyl(home,j*1.36,2.646,.06,.622,.035,ivory)
 cyl(home,j*1.77,2.84,-.98,.22,.63,0x427274,.28);cyl(home,j*1.77,3.158,-.98,.236,.017,walnut)}
for(let j of [-1,1]){
 wall(doorway,j*6.61,4,-.46,8.62,9);pane(doorway,j*4.35,4,-.22,2.52,3.9,1);box(doorway,2.28*j,3.45,-.11,.28,6.91,.48,ebony)
 lampWall(doorway,j*2.66,5.2,.15)
}
box(doorway,0,8,-.45,5,2.9,.35,walnut);box(doorway,0,6.54,-.13,5,.42,.58,oak)
box(doorway,0,-.108,-4.7,16,.246,9.6,floorMat)
wall(doorway,0,4,-9,20,10);pane(doorway,1,3.82,-8.77,3.77,4,1);bunting(doorway,5.91,-6,10)
let door=G(doorway,-2.15,.05,-.24)
box(door,2.15,3.13,0,4.3,6.26,.22,walnut,.03)
for(let j of [1.11,3.19])for(let y of [1.62,4.64]){box(door,j,y,.12,1.73,2.74,.08,oak,.04);box(door,j,y,.17,1.52,2.49,.05,walnut,.02)}
ball(door,3.91,3.26,.37,.37,.37,.37,brass)
box(doorway,0,.028,1.16,3.99,.043,1.85,0x8e3530)
wall(bake,0,4.3,-5,22,10);pane(bake,0,4,-4.63,6.66,5.31,1)
for(let j=-7;j<=7;j++){box(bake,j*.82,6.86,-3.36,.816,.17,3.19,j%2?ivory:straw).rotation.x=.24;cyl(bake,j*.82,6.48,-1.81,.406,.21,j%2?ivory:straw).rotation.x=PI/2}
for(let j of [-1,1]){
 lampWall(bake,j*4,5,-4.12)
 for(let y of [2,3.6]){box(bake,j*4.25,y,-3.49,3.2,.17,1.61,pine)
 for(let m of [-1,0,1])ball(bake,j*4.25+.98*m,y+.34,-3.4,.92,.58,.87,0xef8726)}
}
box(bake,0,1.28,1.8,12,2.5,1.99,walnut)
box(bake,0,2.54,1.8,12.24,.17,2.15,pine,.043)
for(let j=-5;j<=5;j++)box(bake,j,1.35,2.81,.93,2.13,.075,j%2?0xb72140:ivory)
sign(bake,0,6.95,-1.37,5.8,1.1,'Berry Bakery','#981e36')
for(let j of [-1,1])for(let m=0;m<4;m++){
 let g=G(bake,j*(3.04+m*.82),2.93,1.86);cyl(g,0,0,0,.28,.54,0x8c4127,.37,14);ball(g,0,.32,0,.81,.57,.81,ivory);ball(g,0,.63,0,.24,.24,.24,straw)
}

