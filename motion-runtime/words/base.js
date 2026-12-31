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
const slateM=mat(0x583849,.9),street=G(s)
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
 glow(g,0,0,0,3,0xffb235,.8);return g
}
function cottage(p,x,z,angle,n){
 let g=G(p,x,0,z);g.rotation.y=angle
 let h=10+(n%3)*1.65,plaster=[0x4f8c94,0xd98a6a,0x8b7bb0,0xe3b778,0x6a9a78][(n%5+5)%5];
 box(g,0,h/2,-3.1,8.2,h,6.2,plaster,0,false)
 for(let k=0;k<8;k++)box(g,0,h+k*.59,-3.1,8.05-k, .62,6.1,plaster,0,false)
 for(let k of [0,4.5,h])box(g,0,k,.1,8.36,.35,.36,ebony)
 for(let j of [-1,1]){
 for(let m of [1.02,3.99])box(g,j*m,h/2,.12,.24,h,.27,ebony)
 for(let k of [1,2])pane(g,j*2.5,k==1?2.6:h-2.6,.17,1.89,2.51,(n+k+(j+1))%4)
 beam(g,[0,h+5.12,-2.88],[j*4.75,h-.38,-2.88],.46,iron,7.52)
 beam(g,[j*3.94,4.65,.2],[j*1.1,h-1.1,.2],.18,ebony)
 }
 for(let j of [-1,1])beam(g,[0,h+5.45,-2.88],[j*4.95,h-.1,-2.88],.3,slateM,7.7);box(g,0,h+2.18,.15,.23,4.39,.32,ebony)
 box(g,2.63,h+1,-3,1,6,1.12,walnut)
 box(g,0,1.78,.06,2,3.56,.25,walnut)
 if(n%2===0){let post=G(g,2.8,0,1.72);cyl(post,0,2.7,0,.092,5.4,iron);cyl(post,0,.5,0,.27,1,iron,.13);lantern(post,0,5.85,0,1.38)}
}
for(let j=-2;j<=2;j++)for(let k of [-1,1]){cottage(street,j*8.5,k*17.5,k==1?PI:0,j+4+k);if(abs(j)<2)cottage(street,k*14,j*8.4,-k*PI/2,4+j-k)}
