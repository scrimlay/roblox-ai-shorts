// ---------- 008 GLOW: winter town, school, canteen, bedroom, nursery, space ----------
for(let g of [front,catchNet,...crates])g.visible=false
const snowTex=paint(512,512,c=>{c.fillStyle='#eef4ff';c.fillRect(0,0,512,512);for(let k=0;k<900;k++)dot(c,rand()*512,rand()*512,4+rand()*26,3+rand()*12,k%2?'#ffffff40':'#b9c9ec22');grain(c,512,512,12)});snowTex.wrapS=snowTex.wrapT=T.RepeatWrapping;snowTex.repeat.set(9,9)
const snowMat=mat(0xffffff,.95,0,snowTex);{let o=mesh(street,0,.022,0,new T.PlaneGeometry(70,70),snowMat,false);o.rotation.x=-PI/2;o.receiveShadow=true}
for(let k=0;k<26;k++){let a=rand()*TAU,d=8.5+rand()*4;let o=ball(street,cos(a)*d,.0,sin(a)*d*1.0-1,2+rand()*3,.7+rand()*.9,1.6+rand()*2,snowM);o.castShadow=false}
for(let [x,z] of [[3.3,2.4],[-7,5],[7.5,-3],[-7.5,-4],[7,11]])ball(street,x,7.72,z,.62,.3,.62,snowM)
const flakeN=330,flakes=new T.InstancedMesh(new T.IcosahedronGeometry(.055,0),new T.MeshBasicMaterial({color:0xffffff,transparent:true,opacity:.9}),flakeN);flakes.frustumCulled=false;s.add(flakes);const flP=Array.from({length:flakeN},()=>[rand(),rand(),rand(),rand()])
function snowing(cz=0,v=1.5,span=20){flakes.visible=true;flP.forEach(([a,b,c,d],k)=>{let y=((b*15-t*v*(.6+d*.8))%15+15)%15,X=(a-.5)*span+.5*sin(t*.9+b*20),Z=cz+(c-.5)*span+.4*cos(t*.7+a*20),q=(.55+.7*d)*(Z>2.6?0:1);M4.makeScale(q,q,q).setPosition(X,y,Z);flakes.setMatrixAt(k,M4)});flakes.instanceMatrix.needsUpdate=true}
// fairy lights where the umbrellas hung
const bulbCol=[0xffcf6a,0xff8a6a,0x7fe0ff,0xffe39a,0xff9ac0]
for(let k=0;k<5;k++)for(let q=-6;q<=6;q++){let x=q*1.6,z=-5+k*5.5;ball(street,x,8.55-.3*cos(q*.5),z,.2,.28,.2,basic(bulbCol[(q+6+k)%5]));if(q%2==0)glow(street,x,8.5-.3*cos(q*.5),z+.05,1.3,bulbCol[(q+6+k)%5],.42)}
// school front
const school=G(street,0,0,-8.2);{
 let br=paint(512,512,c=>{c.fillStyle='#8d3f38';c.fillRect(0,0,512,512);for(let y=0;y<16;y++)for(let x=-1;x<9;x++){c.fillStyle=['#b9574a','#c4634f','#a94c44','#b55f52'][floor(rand()*4)];c.fillRect(x*64+(y%2)*32+2,y*32+2,60,28)}grain(c,512,512,20)});br.wrapS=br.wrapT=T.RepeatWrapping;br.repeat.set(3.4,2)
 let bm=mat(0xffffff,.9,0,br);box(school,0,4.6,0,17,9.2,.8,bm);box(school,0,9.4,.1,17.8,.5,1.4,cream);box(school,0,9.8,.1,18,.36,1.6,snowM,.1);box(school,0,.5,.3,17,1,.5,0xd9cdb8)
 mesh(school,0,10.4,.1,new T.CylinderGeometry(.01,3.4,2.2,4),bm).rotation.y=PI/4;let cl=cyl(school,0,8.55,.5,.0,.01,cream)
 for(let j of [-1,1])for(let q of [0,1])for(let y of [3.1,6.4]){let x=j*(3.7+q*3);box(school,x,y,.42,2.1,2.3,.12,cream);box(school,x,y,.5,1.8,2,.06,basic(0xffd98c),0,false);box(school,x,y,.55,.08,2,.05,cream);box(school,x,y,.55,1.8,.08,.05,cream);box(school,x,y-1.2,.6,2.3,.16,.5,snowM,.05)}
 box(school,0,2.9,.45,3.6,5.8,.2,cream);for(let j of [-1,1]){box(school,j*.83,2.75,.58,1.6,5.4,.14,0x2a6fa8,.03);box(school,j*.83,3.9,.67,1,1.8,.04,basic(0xffe3a4));ball(school,j*.2,2.6,.72,.16,.16,.16,brass)}
 box(school,0,.12,1.1,4.6,.24,1.8,0xd9cdb8);sign(school,0,6.75,.55,4.9,1.15,'SCHOOL','#1f3f6b','#ffe9b8')}
const seat=G(street,0,0,0);{for(let q of [-.38,0,.38])box(seat,0,1.2,q,5.6,.14,.32,oak,.03);for(let j of [-1,1]){box(seat,j*2.2,.6,0,.22,1.2,.9,iron);}}
const stretcher=G(street,0,0,0);{box(stretcher,0,2.35,-.68,2.9,5.4,.24,walnut,.05);box(stretcher,0,2.3,-.54,2.5,5.1,.14,0xc8433f,.05);ball(stretcher,0,4.05,-.5,2.1,1.2,.5,cream)}
const legsG=G(street);for(let [x,z,h] of [[1.2,0,1.0],[-2.2,0,2.0]])for(let j of [-1,1])box(legsG,x,h/2,z+1+j*1.1,.2,h,.2,iron)
// room shell
function room(w,h,col,floorM,trim){let g=G(s);box(g,0,-.1,0,w,.2,16,floorM);block(g,box(g,0,h/2,-5,w,h,.3,col));for(let j of [-1,1])block(g,box(g,j*w/2,h/2,1,.3,h,12,col));box(g,0,.35,-4.8,w,.7,.12,trim);box(g,0,h-.2,-4.75,w,.3,.2,trim);return g}
const wallp=(a,b,f)=>{let m=paint(512,512,c=>{c.fillStyle=a;c.fillRect(0,0,512,512);f(c,b);grain(c,512,512,9)});m.wrapS=m.wrapT=T.RepeatWrapping;m.repeat.set(4,2.4);return mat(0xffffff,.92,0,m)}
function windowAt(p,x,y,z,w,h,sk,moon){let g=G(p,x,y,z);box(g,0,0,0,w+.4,h+.4,.2,cream);plane(g,0,0,.12,w,h,paint(256,256,c=>{let q=c.createLinearGradient(0,0,0,256);q.addColorStop(0,sk[0]);q.addColorStop(1,sk[1]);c.fillStyle=q;c.fillRect(0,0,256,256);for(let k=0;k<60;k++)dot(c,rand()*256,rand()*256,1+rand()*2.4,1+rand()*2.4,'#ffffffbb');if(moon)dot(c,180,70,26,26,'#fff3cf');c.fillStyle='#e8f1ff';c.beginPath();c.moveTo(0,256);c.quadraticCurveTo(120,190,256,230);c.lineTo(256,256);c.fill()}));box(g,0,0,.17,.12,h,.08,cream);box(g,0,0,.17,w,.12,.08,cream);box(g,0,-h/2-.2,.3,w+.7,.16,.6,cream);return g}
// canteen
const hall=room(20,10,wallp('#f2d9a8','#e9c98a',(c,b)=>{for(let y=0;y<4;y++)for(let x=0;x<4;x++){c.fillStyle=(x+y)%2?b:'#f7e6c0';c.fillRect(x*128,y*128,128,128)}}),surface(0xffd9b0,plankTex,6,5,.03),0x2a6fa8);{
 for(let x of [-6,0,6])windowAt(hall,x,6,-4.8,3.4,3.4,['#7fbdf0','#dff1ff']);for(let q=0;q<13;q++){let o=mesh(hall,-9+q*1.5,8.7-.25*sin(q*1.2),-4.5,new T.ConeGeometry(.5,.8,3),mat([0xe85a4a,0x2f8f83,0xffc84f,0x274a86][q%4]));o.rotation.set(PI,0,0);o.scale.z=.1}
 block(hall,box(hall,0,2.02,.35,15,.2,1.9,mat(0x4fa3a0,.5),.05));for(let x of [-6,-2,2,6])box(hall,x,1,.35,.24,2,1.4,cream);box(hall,0,1.12,-1.35,15,.18,1.1,oak,.04);for(let x of [-6,0,6])box(hall,x,.55,-1.35,.2,1.1,.8,cream)}
const trays=Array.from({length:5},(_,k)=>item(g=>{box(g,0,0,0,1.25,.08,.8,[0xe85a4a,0xffc84f,0x7a4bb0,0x2f8f83,0xe85a92][k],.03);cyl(g,-.32,.14,.05,.2,.24,cream,.24,16);ball(g,-.32,.26,.05,.36,.14,.36,0xf08a2c);box(g,.25,.12,.08,.42,.2,.36,0xe9b765,.06);cyl(g,.42,.2,-.22,.1,.32,0x78c8ff,.1,12)}))
// bedroom
const bedr=room(15,9.5,wallp('#5b6bb0','#7f90d6',(c,b)=>{for(let k=0;k<26;k++){let x=rand()*512,y=rand()*512,q=5+rand()*8;fill(c,`M${x} ${y-q}l${q*.3} ${q*.7}l${q*.7} ${q*.3}l${-q*.7} ${q*.3}l${-q*.3} ${q*.7}l${-q*.3} ${-q*.7}l${-q*.7} ${-q*.3}l${q*.7} ${-q*.3}Z`,b)}}),surface(0xd9a07c,plankTex,5,4,.03),cream);{
 windowAt(bedr,-3.2,5.6,-4.8,3.6,3.8,['#0b1638','#3a5596'],1);block(bedr,box(bedr,0,.7,-1.6,7.4,1.0,3.4,walnut,.06));box(bedr,0,1.28,-1.6,7.2,.5,3.3,mat(0xf4ead6),.16);box(bedr,.9,1.42,-1.55,5.6,.4,3.36,mat(0x46a9b8),.14);for(let q=0;q<5;q++)box(bedr,-1.3+q*1.05,1.44,-1.55,.32,.42,3.38,mat(0xffd36b),.05);ball(bedr,-2.9,1.75,-1.7,1.3,.6,2,cream);box(bedr,-3.8,1.7,-1.6,.25,3,3.5,walnut,.08);
 let tb=G(bedr,5.6,0,-2.8);box(tb,0,1.1,0,1.7,2.2,1.5,oak,.05);cyl(tb,0,2.6,0,.12,.8,brass);cyl(tb,0,3.3,0,.75,.8,basic(0xffdf9a),.45,20);glow(tb,0,3.3,.3,5,0xffb050,.4)
 for(let q=0;q<4;q++){let o=plane(bedr,.6+q*.95-(q>1?.4:0),5.9-(q%2)*1.35,-4.78,1.05,1.3,paint(128,160,c=>{c.fillStyle='#fbf3df';c.fillRect(0,0,128,160);c.save();c.translate(64,60);c.scale(1.4,1.4);fill(c,'M0 30C-40 0 -30 -28 -12 -24Q0 -22 0 -8Q0 -22 12 -24C30 -28 40 0 0 30',['#46e6ff','#ffc34a','#ff86b0','#8f7fd0'][q]);c.restore();stroke(c,'M20 130L108 130','#8f7fd0',5)}));o.rotation.z=.06*(q-1.5)}
}
const bdoor=G(bedr,3.4,0,-4.8);{box(bdoor,0,3.1,0,3.3,6.4,.14,cream);bdoor.d=G(bdoor,0,0,.1);box(bdoor.d,0,3,0,2.8,6,.16,0xd98a4a,.03);for(let y of [1.7,4.3])box(bdoor.d,0,y,.1,2,1.9,.06,0xc07436,.03);ball(bdoor.d,1.1,3,.2,.24,.24,.24,brass);bdoor.l=box(bdoor,0,.06,.12,2.8,.1,.1,basic(0xffd27a))}
// nursery
const nurs=room(17,9.5,wallp('#f7d7c4','#f2b9a4',(c,b)=>{for(let y=0;y<5;y++)for(let x=0;x<5;x++)dot(c,x*102+51*(y%2)+25,y*102+50,13,13,b)}),surface(0xffe0c0,plankTex,5,4,.03),cream);{windowAt(nurs,-4.4,5.6,-4.8,3.2,3.6,['#14224f','#5b78bc'],1);windowAt(nurs,4.4,5.6,-4.8,3.2,3.6,['#14224f','#5b78bc']);sign(nurs,0,8.2,-4.7,4.2,.9,'NEW LIGHTS','#2f7a5c','#fff0cf');for(let j of [-1,1])for(let q of [-1,1])for(let k=0;k<3;k++)box(nurs,j*4.4+q*(1.75+k*.2),5.4,-4.5+.06*(k%2),.24,4.6,.12,mat(0xe0705a))}
const cots=[-1,1,0].map((j,k)=>{let g=G(nurs,0,0,0);box(g,0,1.5,0,2.3,.2,1.8,cream,.04);box(g,0,1.72,0,2.1,.3,1.6,mat(0xffffff),.12);for(let a of [-1,1]){for(let b of [-1,1])box(g,a*1.12,1.4,b*.88,.16,2.8,.16,cream,.04);for(let q=0;q<4;q++)box(g,a*1.12,2.1,-.6+q*.4,.08,1.1,.08,cream);box(g,a*1.12,2.7,0,.12,.12,1.8,cream)}box(g,0,3.2,-.9,2.3,.14,.14,cream);for(let q=0;q<6;q++)box(g,-.85+q*.34,2.4,-.9,.08,1.6,.08,cream);box(g,0,1.95,.9,2.3,.14,.12,cream);for(let q=0;q<6;q++)box(g,-.85+q*.34,1.6,.9,.08,.6,.08,cream);return g})
function baby(id,blanket,col,tuft){return item(g=>{let w=felt(blanket);ball(g,0,-.42,0,1.15,1.35,.95,w);for(let k=0;k<2;k++)mesh(g,0,-.55-.26*k,.02,new T.TorusGeometry(.5-.05*k,.05,8,24),mat(rgb(blanket).multiplyScalar(.8))).rotation.x=PI/2+.2;let h=G(g,0,.42,.04);h.scale.setScalar(.72);mesh(h,0,0,0,headShape,mat(hues.skin[id]));g.mask=mesh(h,0,-.035,0,decalShape,new T.MeshStandardMaterial({transparent:true,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-1}),false);g.id2=id;for(let k=0;k<4;k++){let o=mesh(h,(k-1.5)*.18,.68+.06*(k%2),.1,curlGeo,mat(tuft,.8));o.scale.setScalar(.34)}
 g.heart=makeHeart(g,0,-.34,.49,.62,col);g.arms=[-1,1].map(j=>{let a=G(g,j*.52,-.16,.2);box(a,0,-.28,0,.26,.58,.26,w,.08);ball(a,0,-.62,0,.3,.3,.3,hues.skin[id]);return a})})}
const babes=[baby(10,0x8f7fd0,AQUA,0x2a1712),baby(11,0xd8574c,AQUA,0xffc53d),baby(4,0xffd36b,0xffc34a,0xd9541e)]
function babe(k,x,y,z,tilt,e,v,q={}){let g=put(babes[k],x,y,z,-tilt,q.ry||0,q.rz||0,q.k||.95);g.mask.material.map=face(g.id2,e,q.lip||0,q.blink||0,q.gaze||0,q.tear||0);g.heart.set(v);g.arms.forEach((a,j)=>a.rotation.set(-(q.arm?.[j]??.25),0,(2*j-1)*(q.out?.[j]??.25)));g.updateMatrixWorld(true);return g}
const babyHand=(k,j)=>babes[k].arms[j].localToWorld(V(0,-.62,0))
// jar of fireflies, taped to Juno
const glassM=new T.MeshStandardMaterial({color:0xcfefff,transparent:true,opacity:.28,roughness:.08,depthWrite:false})
const jar=item(g=>{cyl(g,0,0,0,.46,.95,glassM,.46,24);g.lid=G(g,0,.55,0);cyl(g.lid,0,0,0,.42,.2,brass,.42,24);cyl(g,0,-.47,0,.45,.04,mat(0xbfe4ee),.45,24);g.glow=glow(g,0,0,.2,3.2,0xd8ff5a,.6);g.tape=G(g);for(let q of [-1,1]){let o=box(g.tape,0,q*.2,.42,1.75,.17,.05,mat(0xc4c8d2,.45),.01);o.rotation.z=q*.12}})
const flies=Array.from({length:11},(_,k)=>[item(g=>{ball(g,0,0,0,.07,.07,.07,basic(0xf4ff9a));g.s=glow(g,0,0,0,.55,0xd8ff5a,.95)}),rand(),rand(),rand()])
function inJar(k=1){jar.updateMatrixWorld(true);flies.forEach(([g,a,b,c],n)=>{let w=t*(1.5+a)+n*2,p=jar.localToWorld(V(.26*sin(w),.3*sin(w*.7+b*6),.26*cos(w*1.1)));put(g,p.x,p.y,p.z,0,0,0,k);g.s.material.opacity=.6+.4*sin(t*6+n)})}
function wearJar(){let p=cast[10].body,q=p.localToWorld(V(0,1.08,.98));put(jar,q.x,q.y,q.z,0,0,0,.78);jar.quaternion.copy(p.getWorldQuaternion(new T.Quaternion()));jar.tape.visible=true;inJar(.9)}
const tapeRoll=item(g=>{mesh(g,0,0,0,new T.TorusGeometry(.42,.17,12,28),mat(0xc4c8d2,.4)).scale.z=1.5})
const pie=item(g=>{cyl(g,0,0,0,.9,.6,0xffc4d4,.9,24);cyl(g,0,.32,0,.95,.12,0xfff4ea,.95,24);for(let k=0;k<7;k++)ball(g,.62*sin(k*.9),.46,.62*cos(k*.9),.2,.2,.2,red)})
// space
const space=G(s);{let em=paint(1024,512,c=>{c.fillStyle='#0d2a5e';c.fillRect(0,0,1024,512);for(let k=0;k<46;k++){let x=rand()*1024,y=60+rand()*390;for(let j=0;j<12;j++)dot(c,x+rand()*130-65,y+rand()*70-35,14+rand()*34,10+rand()*22,['#1f5a3c','#2a6b45','#34543a'][j%3])}for(let k=0;k<70;k++)dot(c,rand()*1024,rand()*512,30+rand()*60,4+rand()*8,'#ffffff2c');for(let k=0;k<300;k++)dot(c,rand()*1024,60+rand()*390,1,1,'#ffd98a99')});let o=mesh(space,0,0,0,new T.SphereGeometry(10,64,40),new T.MeshStandardMaterial({map:em,roughness:.9,fog:false}),false);space.globe=o;let at=mesh(space,0,0,0,new T.SphereGeometry(10.5,48,30),new T.MeshBasicMaterial({color:0x5aa8ff,transparent:true,opacity:.13,side:T.BackSide,blending:T.AdditiveBlending,fog:false}),false);
 space.a=glow(space,0,3.2,9.9,2,0xfff0b8,1);space.b=glow(space,0,3.2,10.1,7,AQUA,.6);space.a.material.fog=space.b.material.fog=false;space.a.material.depthTest=space.b.material.depthTest=false
 space.sat=G(space);box(space.sat,0,0,0,1,1.1,1,mat(0xd9dde6,.4,.3),.08);for(let j of [-1,1]){box(space.sat,j*1.7,0,0,2,.8,.06,0x2a55b8);box(space.sat,j*.7,0,0,.4,.1,.1,brass)}space.eye=mesh(space.sat,0,0,.53,new T.PlaneGeometry(.9,.6),new T.MeshBasicMaterial({transparent:true,fog:false}),false)}
const mySets=[hall,bedr,nurs,space]
Object.assign(looks,{
 snowday:['morning',.6,[0xdcebff,0xc9d4f0,1.05],[0xffe6c4,2.7,[-7,10,8]],[0xcfe4ff,1.8],[0xffc07a,3,[3,5,3]],[0xa8c8ff,6,[-4,4,5]],[0xd3e2f4,.016]],
 snowdusk:['dusk',.55,[0xa4b4ff,0xb88aa8,.9],[0xffb98a,2.0,[-7,9,7]],[0xa8c0ff,2.2],[0xffa347,30,[3.3,6.4,2.8]],[0xffb45e,22,[0,4,-4]],[0x6a70a8,.02]],
 snownight:['night',.42,[0x7f96e8,0x4a5590,.75],[0x8fb0ff,1.2,[-6,11,7]],[0x9cc4ff,2.2],[0xffa347,34,[3.3,6.3,2.8]],[0xffb45e,18,[0,4,-4]],[0x26376a,.022]],
 hall:['morning',.45,[0xfff0dc,0xc09a78,.95],[0xffe6c0,2.2,[-5,9,8]],[0xbfdcff,1.2],[0xffc98a,14,[2,6.5,3]],[0x9fc8ff,8,[-6,5,3]],[0xe8d6b8,.006]],
 bedr:['night',.3,[0x8494e0,0x4a3a58,.6],[0x9db8ff,.9,[-6,8,8]],[0x8fb2ff,.8],[0xffa850,42,[4.6,4.4,-.2]],[0x7fa3ff,14,[-4,5,2]],[0x1d2650,.012]],
 nurs:['night',.35,[0xffd9c0,0x8a6070,.72],[0xffd6a8,1.2,[-4,9,8]],[0x9fb8ff,.9],[0xffb060,34,[2.5,6.5,2.4]],[0x8fa8ff,10,[-5,5,3]],[0x3a2c48,.008]],
 space:['night',.4,[0x9db4ff,0x202c60,1.0],[0xe6f0ff,3.6,[-9,8,9]],[0x5a90ff,3],[0xffffff,0,[0,20,0]],[0xffffff,0,[0,20,0]],[0x050816,.0001]]})
const heartL=add(s,new T.PointLight(AQUA,0,16,1.6))
function HL(p,i,c=0x9fe6ff){heartL.position.set(p.x,p.y+.2,p.z+1.3);heartL.color.set(c);heartL.intensity=i*.42}
const chest=id=>cast[id].body.localToWorld(V(0,1.16,1.1))
const rays=G(s),rayM=new T.MeshBasicMaterial({color:AQUA,transparent:true,opacity:.2,depthWrite:false,blending:T.AdditiveBlending,side:T.DoubleSide,fog:false});for(let k=0;k<14;k++){let g=new T.BufferGeometry(),a=k*TAU/14,w=.09+.06*rand(),R=9+5*rand();g.setAttribute('position',new T.Float32BufferAttribute([0,0,0,cos(a-w)*R,sin(a-w)*R,0,cos(a+w)*R,sin(a+w)*R,0],3));rays.add(new T.Mesh(g,rayM))}
function ray(p,o,c=AQUA,k=1){rays.visible=o>0;rays.position.set(p.x,p.y,p.z-1.9);rays.rotation.z=t*.25;rays.scale.setScalar(k);rayM.color.set(c);rayM.opacity=o}
function setup(time){setup0(time);hung.forEach(g=>g.visible=false);mySets.forEach(g=>g.visible=false);flakes.visible=seat.visible=stretcher.visible=legsG.visible=rays.visible=false;heartL.intensity=0;jar.lid.position.set(0,.55,0);jar.lid.rotation.set(0,0,0);jar.glow.material.opacity=.6;bdoor.d.rotation.set(0,0,0);bdoor.d.position.set(0,0,.1);lampPost.visible=true;stars.scale.setScalar(1);dome.scale.setScalar(1)}
