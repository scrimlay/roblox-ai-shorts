// ---------- things people lose ----------
function sign(p,x,y,z,w,h,txt,color='#2d1723',ink='#ffe4a4'){
 let g=G(p,x,y,z)
 let map=paint(768,256,c=>{
 c.fillStyle=color;c.fillRect(0,0,768,256);c.strokeStyle=ink;c.lineWidth=6;c.strokeRect(14,13,740,230)
 c.fillStyle=ink;c.textAlign='center';c.textBaseline='middle';c.font='bold 140px Georgia';c.fillText(txt,384,130,695);grain(c,768,256,15)
 })
 box(g,0,0,0,w+.11,h+.11,.12,brass,.032)
 plane(g,0,0,.063,w,h,map);return g
}
const cream=0xfff1d6,red=0xd8413c,teal=0x1f8a86,navy=0x274a86,felt=c=>mats['f'+c]??=mat(c,.92)
const solid=[] // furniture boxes the characters must never pass through
const block=(set,o)=>{solid.push({set,o});return o}
const kinds={
 key(g){let m=brass;mesh(g,0,.42,0,new T.TorusGeometry(.24,.075,10,24),m);cyl(g,0,-.12,0,.065,.72,m);for(let y of [-.42,-.26])box(g,.13,y,0,.2,.09,.09,m)},
 sock(g,c=0xe85a92){let m=felt(c),w=felt(cream);box(g,0,.18,0,.36,.78,.27,m,.11);box(g,.17,-.22,0,.68,.33,.28,m,.13);box(g,0,.52,0,.41,.18,.32,w,.07);for(let y of [.02,.24])box(g,0,y,0,.375,.085,.285,w,.03);ball(g,.45,-.22,0,.2,.3,.29,w)},
 tiny(g){kinds.sock(g,0xffc91c)},
 shoe(g,c=0x7a3d22){let m=mat(c,.5);box(g,-.16,.16,0,.4,.58,.37,m,.1);box(g,.14,-.08,0,.9,.3,.39,m,.13);box(g,.1,-.25,0,1,.1,.43,mat(0x1c1418,.8),.03);for(let k=0;k<3;k++)box(g,.12+k*.12,.09-k*.03,0,.05,.05,.26,felt(cream))},
 teddy(g){let m=felt(0xb9793f),l=felt(0xe8bd84);ball(g,0,-.14,0,.72,.78,.6,m);ball(g,0,.48,0,.66,.6,.56,m);ball(g,0,.4,.24,.3,.22,.22,l);ball(g,0,.45,.35,.09,.07,.06,0x1c1418);ball(g,0,-.14,.2,.46,.52,.3,l);for(let j of [-1,1]){ball(g,j*.27,.74,0,.25,.25,.17,m);ball(g,j*.11,.55,.27,.075,.095,.05,0x120c14);let a=ball(g,j*.42,-.02,.08,.24,.52,.26,m);a.rotation.z=j*.75;ball(g,j*.23,-.5,.16,.3,.3,.46,m);ball(g,j*.23,-.5,.4,.18,.18,.06,l)}box(g,0,.17,.27,.36,.13,.08,red,.04)},
 clock(g){let c=cyl(g,0,0,0,.46,.22,mat(0xc8433f,.4),.46,28);c.rotation.x=PI/2;let f=cyl(g,0,0,.115,.39,.02,mat(cream),.39,28);f.rotation.x=PI/2;box(g,0,.1,.14,.045,.24,.02,0x1c1418);box(g,.08,0,.14,.2,.04,.02,0x1c1418);for(let j of [-1,1]){ball(g,j*.27,.44,0,.28,.2,.22,brass);beam(g,[j*.24,-.36,0],[j*.34,-.56,0],.07,brass)}},
 glove(g,c=0x2f8f83){let m=felt(c);box(g,0,0,0,.5,.55,.2,m,.09);for(let k=0;k<4;k++)box(g,-.18+k*.12,.4-.03*abs(k-1.5),0,.105,.38,.17,m,.05);let t=box(g,.32,.06,0,.13,.34,.17,m,.05);t.rotation.z=-.6;box(g,0,-.34,0,.54,.2,.24,felt(cream),.06)},
 spoon(g){let m=mat(0xd9dde6,.25,.5);let b=ball(g,0,.38,0,.32,.46,.1,m);cyl(g,0,-.15,0,.036,.78,m);ball(g,0,-.55,0,.1,.14,.06,m)},
 book(g,c=navy){box(g,0,0,0,.72,.95,.22,mat(c,.7),.03);box(g,.03,0,0,.7,.88,.165,mat(cream));box(g,0,.1,.114,.4,.2,.01,brass)},
 duck(g){let m=mat(0xffd02e,.4);ball(g,0,-.1,0,.8,.55,.6,m);ball(g,.2,.3,0,.46,.44,.44,m);box(g,.46,.28,0,.22,.09,.24,0xff7d1f,.04);for(let j of [-1,1])ball(g,.34,.37,j*.17,.07,.09,.05,0x120c14)},
 ball(g){ball(g,0,0,0,.8,.8,.8,mat(red,.4));mesh(g,0,0,0,new T.TorusGeometry(.4,.05,8,30),mat(cream,.5)).rotation.y=.6},
 phone(g){box(g,0,0,0,.42,.82,.07,0x15151f,.03);box(g,0,0,.037,.37,.72,.01,basic(0x78c8ff))},
 brolly(g){canopy(g,.8,0x7a4bb0,.0);cyl(g,0,-.55,0,.035,1.2,walnut)},
 piano(g){let m=mat(0x241a26,.28);box(g,0,1.5,-.35,4.2,3,1,m,.05);box(g,0,1.25,.55,4.2,.35,.9,m,.04);for(let k=0;k<21;k++)box(g,-1.9+k*.19,1.46,.62,.175,.07,.72,mat(cream,.4));for(let k=0;k<21;k++)if(![2,6,9,13,16,20].includes(k))box(g,-1.8+k*.19,1.53,.46,.1,.07,.42,m);for(let j of [-1,1]){box(g,j*1.9,.55,.8,.25,1.1,.25,m);cyl(g,j*1.3,2.35,.17,.05,.5,brass)}box(g,0,2.35,.16,1.6,.9,.03,walnut)}
}
function canopy(g,R,c,y){let m=[mat(c,.75),mat(cream,.8)];m.forEach(x=>x.side=T.DoubleSide);for(let k=0;k<8;k++)mesh(g,0,y,0,new T.SphereGeometry(R,5,7,k*TAU/8,TAU/8,0,PI*.42),m[k%2]).scale.y=.62;ball(g,0,y+R*.64,0,.09,.22,.09,brass)}
const items=[],item=f=>{let g=G(s);f(g);items.push(g);return g}
const put=(g,x,y,z,rx=0,ry=0,rz=0,k=1)=>{g.visible=true;g.position.set(x,y,z);g.rotation.set(rx,ry,rz);g.scale.setScalar(k);return g}
const at=(g,p,rx=0,ry=0,rz=0,k=1)=>put(g,p.x,p.y,p.z,rx,ry,rz,k)
const one={};for(let k of Object.keys(kinds))one[k]=item(kinds[k])
const pal=[0xe85a92,0x2f8f83,0x274a86,0xd8413c,0x7a4bb0,0xf08a2c,0x4f9a4c]
const rainThings=[],kn=['sock','key','shoe','glove','teddy','spoon','clock','book','duck','ball','phone','sock','glove','brolly','shoe','key']
for(let k=0;k<44;k++){let g=item(o=>kinds[kn[k%kn.length]](o,['sock','glove','shoe','book'].includes(kn[k%kn.length])?pal[k%7]:undefined));rainThings.push([g,rand(),rand(),rand(),rand()])}
// deterministic shower of belongings. keep(x,z) clears space around the actors.
function shower(speed=5,n=40,top=15,clear=1.6,cx=0,cz=0,k=1){rainThings.slice(0,n).forEach(([g,a,b,c,d],j)=>{let x=cx+(a-.5)*17,z=cz+(b-.62)*17,fall=((c*top+t*speed*(.8+.4*d))%top+top)%top;if(Math.hypot(x-cx,z-cz)<clear)x+=clear*1.7*(x<cx?-1:1);put(g,x,top-fall,z,t*(1+d*2),a*6+t,t*1.3*(b-.5),k*(.8+.5*d))})}
function lampGlow(g,o){g.add(o)}
const brollies=[0xd8413c,0x1f8a86,0x274a86,0xf08a2c,0x7a4bb0,0x4f9a4c,0xffc91c].map(c=>item(g=>{canopy(g,1.95,c,2.75);cyl(g,0,1.9,0,.05,4.1,walnut);let h=mesh(g,.17,-.13,0,new T.TorusGeometry(.17,.055,8,14,PI),walnut);h.rotation.z=PI}))
const lamp=item(g=>{lantern(g,0,-.75,0,1);mesh(g,0,.0,0,new T.TorusGeometry(.2,.035,8,20),iron)})
const keyring=item(g=>{mesh(g,0,0,0,new T.TorusGeometry(.33,.045,8,28),iron);for(let k=0;k<5;k++){let q=G(g,sin((k-2)*.35)*.33,-.33*cos((k-2)*.35),(k-2)*.05);let o=G(q,0,-.42,0);o.rotation.z=PI+(k-2)*.16;o.scale.setScalar(.7);kinds.key(o)}})
const pen=item(g=>{cyl(g,0,0,0,.055,.95,mat(0xb13230,.35));cyl(g,0,-.55,0,.05,.18,brass,.015).rotation.x=PI;cyl(g,0,.44,0,.062,.14,brass)})
const cupcake=item(g=>{cyl(g,0,0,0,.24,.36,0x9d4630,.34,14);ball(g,0,.25,0,.74,.4,.74,0xffa9c0);ball(g,0,.42,0,.5,.32,.5,0xffc4d4);cyl(g,0,.72,0,.045,.42,cream);let f=G(g,0,1.02,0);ball(f,0,0,0,.13,.28,.13,basic(0xffc53a));glow(f,0,0,0,1.1,0xff9a2a,.9);g.flame=f})
const mug=item(g=>{cyl(g,0,0,0,.27,.5,0x3e7f9c,.29,20);mesh(g,.3,0,0,new T.TorusGeometry(.14,.05,8,18),mat(0x3e7f9c));cyl(g,0,.245,0,.25,.02,0x3b1f14)})
// ---------- paper ----------
function drawKid(c,x,y,k){c.save();c.translate(x,y);c.scale(k,k)
 fill(c,'M-92 210Q-96 96 0 92Q96 96 92 210Z','#fff0d2');for(let q of [120,158,196])stroke(c,`M-86 ${q}Q0 ${q-14} 86 ${q}`,'#d8413c',13)
 c.fillStyle='#ffc593';c.beginPath();c.roundRect(-78,-66,156,170,40);c.fill()
 for(let j of [-1,1]){dot(c,j*33,14,13,19,'#130d18');dot(c,j*33+4,6,4,5,'#fff');dot(c,j*56,44,13,8,'#ff6a5a55');fill(c,`M${j*80} -40Q${j*104} 20 ${j*76} 60L${j*62} -40Z`,'#c4501f')}
 stroke(c,'M-26 50Q0 80 26 50','#130d18',7)
 fill(c,'M-150 -22Q-104 -52 -92 -60Q-98 -170 0 -172Q98 -170 92 -60Q104 -52 150 -22Q70 -50 0 -48Q-70 -50 -150 -22Z','#ffc91c');stroke(c,'M-92 -62Q0 -84 92 -62','#e09a0c',14);c.fillStyle='#d8413c';c.fillRect(22,-130,36,32);c.restore()}
const posterMap=n=>paint(512,704,c=>{c.fillStyle=['#f6e6bd','#efdcae','#f9ecd0','#e9d3a0'][n%4];c.fillRect(0,0,512,704);c.textAlign='center'
 c.fillStyle='#c3222b';c.font='900 104px Arial Black';c.fillText('MISSING',256,112,470);c.fillStyle='#fffaf0';c.fillRect(66,140,380,366);c.strokeStyle='#3a2320';c.lineWidth=6;c.strokeRect(66,140,380,366);c.save();c.beginPath();c.rect(69,143,374,360);c.clip();c.fillStyle='#a8d8e6';c.fillRect(66,140,380,366);drawKid(c,256,322,1.04);c.restore()
 c.fillStyle='#2a1a20';c.font='900 40px Arial Black';c.fillText('HAVE YOU SEEN',256,566,460);c.fillText('MY BABY?',256,612,460);c.fillStyle='#c3222b';c.font='900 40px Arial Black';c.fillText('DAY '+[1,2,9,31,87,204,365,700,1204,2011,2999,3650][n],256,676)
 for(let k=0;k<7;k++)stroke(c,`M${rand()*512} ${rand()*704}l${rand()*200-100} ${rand()*200-100}`,'#7a5a3a1c',3+rand()*6);for(let k=0;k<5;k++)dot(c,rand()*512,rand()*704,10+rand()*40,8+rand()*30,'#8a5a2412');grain(c,512,704,16)})
const posterMats=Array.from({length:12},(_,n)=>{let m=mat(0xffffff,.92,0,posterMap(n));m.side=T.DoubleSide;return m})
const sheetGeo=new T.PlaneGeometry(1,1.375,8,10)
const poster=item(g=>{let geo=sheetGeo.clone();g.sheet=mesh(g,0,0,0,geo,posterMats[11]);g.base=geo.attributes.position.clone()})
function bend(v,w=0){let p=poster.sheet.geometry.attributes.position,b=poster.base;for(let k=0;k<p.count;k++){let x=b.getX(k),y=b.getY(k);p.setZ(k,v*x*x+w*sin(y*4+t*9)*.05)}p.needsUpdate=true;poster.sheet.geometry.computeVertexNormals()}
const loose=Array.from({length:16},(_,k)=>[item(g=>mesh(g,0,0,0,sheetGeo,posterMats[k%12])),rand(),rand(),rand()])
const tagMap=(txt,prog=1)=>paint(768,384,c=>{c.fillStyle='#f3dca6';c.beginPath();c.moveTo(110,14);c.lineTo(754,14);c.lineTo(754,370);c.lineTo(110,370);c.lineTo(14,270);c.lineTo(14,114);c.closePath();c.fill();c.lineWidth=8;c.strokeStyle='#a8743a';c.stroke();dot(c,84,192,28,28,'#a8743a');dot(c,84,192,17,17,'#3a2018');c.save();c.beginPath();c.rect(130,0,610*prog,384);c.clip();c.fillStyle='#2a1a2c';c.textAlign='center';c.textBaseline='middle';let l=txt.split('|');c.font=`bold ${l.length>1?120:128}px "Segoe Print","Comic Sans MS"`;l.forEach((a,k)=>c.fillText(a,440,l.length>1?122+k*146:192,590));c.restore();grain(c,768,384,12)})
const tagShape=(g,map,k=1)=>{let m=mat(0xffffff,.9,0,map);m.transparent=true;m.alphaTest=.4;m.side=T.DoubleSide;let o=mesh(g,.42*k,0,0,new T.PlaneGeometry(1*k,.5*k),m);return o}
const wrenMap=tagMap('Wren|is here'),writeMaps=Array.from({length:16},(_,k)=>tagMap('Wren|is here',k/15)),dadMap=tagMap('Still yours,|Dad.')
const bigTag=item(g=>{g.o=tagShape(g,wrenMap,1);beam(g,[0,0,0],[-.45,.28,-.03],.018,0xb13230)})
const tags=Array.from({length:10},()=>item(g=>{let q=G(g);q.rotation.z=-PI/2+.15;tagShape(q,wrenMap,.62)}))
const hatFree=item(g=>{makeHat(g)}),hatMoss=makeHat(cast[1].head);hatMoss.position.set(0,.36,-.02);hatMoss.rotation.x=-.1;hatMoss.scale.setScalar(.86)
const bundle=item(g=>{let w=felt(0xf3e4c8);let b=ball(g,0,-.35,0,1.05,1.3,.95,w);for(let k=0;k<3;k++)mesh(g,0,-.12-.25*k,.02,new T.TorusGeometry(.47-.03*k,.05,8,24),felt(0xd8c39a)).rotation.x=PI/2+.25;let h=G(g,0,.42,.04);h.scale.setScalar(.58);mesh(h,0,0,0,headShape,mat(hues.skin[0]));g.mask=mesh(h,0,-.035,0,decalShape,new T.MeshStandardMaterial({transparent:true,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-1}),false);g.mask.material.map=face(0,'smile',0,false,0,0);let k=makeHat(h);k.position.set(0,.2,-.02);k.scale.setScalar(1.02)})
// ---------- sky ----------
const skyMaps={};function sky(name,stops){skyMaps[name]=paint(8,512,c=>{let g=c.createLinearGradient(0,0,0,512);stops.forEach(([a,b])=>g.addColorStop(a,b));c.fillStyle=g;c.fillRect(0,0,8,512)})}
sky('dusk',[[0,'#1c2a5c'],[.32,'#3e4c8c'],[.45,'#b06a8c'],[.5,'#ffb27a'],[1,'#ffb27a']]);sky('night',[[0,'#070d26'],[.35,'#142350'],[.5,'#345089'],[1,'#345089']])
sky('morning',[[0,'#4c9be0'],[.36,'#a5d8f2'],[.5,'#ffe6bd'],[1,'#ffe6bd']]);sky('garden',[[0,'#2f8be0'],[.3,'#77c3f5'],[.5,'#d9f3ff'],[1,'#d9f3ff']]);sky('sunset',[[0,'#4a3b8e'],[.25,'#c25b8c'],[.42,'#ff9558'],[.5,'#ffe09a'],[1,'#ffe09a']])
const dome=add(s,new T.Mesh(new T.SphereGeometry(100,24,24),new T.MeshBasicMaterial({map:skyMaps.dusk,side:T.BackSide,fog:false,depthWrite:false})));dome.renderOrder=-5
const stars=G(s);for(let k=0;k<160;k++){let a=rand()*TAU,h=.12+rand()*1.3;glow(stars,cos(a)*cos(h)*90,sin(h)*90,sin(a)*cos(h)*90,.5+rand()*1.1,0xdde8ff,.9).material.fog=false}
{let m=ball(stars,-22,44,-68,10,10,10,new T.MeshBasicMaterial({color:0xfff3cf,fog:false}));glow(stars,-22,44,-68,30,0xcfdcff,.5).material.fog=false}
const puffGeo=new T.IcosahedronGeometry(.5,3),cloudMat=new T.MeshStandardMaterial({color:0xffffff,roughness:1,emissive:0x8899cc,emissiveIntensity:.12})
function cloud(p,x,y,z,k){let g=G(p,x,y,z);for(let j=0;j<9;j++){let a=(j-4)*.62,q=1.9-.27*abs(j-4)+rand()*.5;mesh(g,a*1.25,q*.22+rand()*.25,rand()*1.1-.5,puffGeo,cloudMat,false).scale.setScalar(q)}g.scale.set(k,k*.8,k);return g}
const clouds=G(s);for(let k=0;k<15;k++){let a=k*TAU/15;cloud(clouds,sin(a)*(38+rand()*22),15+rand()*20,cos(a)*(38+rand()*22),2.4+rand()*2.4)}
// ---------- the town ----------
paving.roughness=.42;paving.color.set(0x8f97ad);iron.color.set(0x262b3d)
const lampPost=G(street,3.3,0,2.4);cyl(lampPost,0,3.1,0,.13,6.2,iron);cyl(lampPost,0,.45,0,.36,.9,iron,.2,10);cyl(lampPost,0,5.9,0,.2,.12,brass);block(street,lampPost.children[0]);lantern(lampPost,0,6.75,0,1.45)
for(let [x,z] of [[-7,5],[7.5,-3],[-7.5,-4],[7,11]]){let g=G(street,x,0,z);cyl(g,0,3.1,0,.13,6.2,iron);cyl(g,0,.45,0,.36,.9,iron,.2,10);lantern(g,0,6.75,0,1.45)}
const puddle=new T.MeshStandardMaterial({color:0x33457a,roughness:.06,metalness:.75});for(let [x,z,a,b] of [[-2.4,2.6,2.8,1.4],[4.6,5.2,3,1.7],[.9,8,3.4,1.3],[-5.5,8.4,2.6,1.6],[-4.7,-1.2,2.2,1]]){let o=mesh(street,x,.012,z,new T.CircleGeometry(.5,30),puddle,false);o.rotation.x=-PI/2;o.scale.set(a,b,1)}
for(let k=0;k<5;k++){let z=-5+k*5.5;for(let q=-5;q<=5;q++)if((q+k)%2)canopyHang(q*1.75,8.6-.4*cos(q*.5),z,brollies.length&&pal[(q+5+k)%7]);beam(street,[-11,8.9,z],[11,8.9,z],.035,iron)}
function canopyHang(x,y,z,c){let g=G(street,x,y,z);(globalThis.hung??=[]).push(g);canopy(g,.62,c,0);cyl(g,0,-.1,0,.02,.95,walnut);g.rotation.z=.2*sin(x*3)}
const bellTower=G(street,-6.2,0,-8.6);box(bellTower,0,5,0,2.6,10,2.6,0x6d7d97);for(let j of [-1,1])for(let k of [-1,1])box(bellTower,j*1.1,11.2,k*1.1,.35,2.6,.35,ebony);cyl(bellTower,0,13.6,0,2.4,2.3,0x35507e,.05,4).rotation.y=PI/4
const bell=G(bellTower,0,12.3,0);mesh(bell,0,-.9,0,new T.LatheGeometry([[.001,.72],[.3,.7],[.42,.5],[.5,.05],[.62,-.22],[.78,-.38],[.7,-.4]].map(a=>new T.Vector2(...a)),30),brass);ball(bell,0,-1.35,0,.26,.26,.26,iron)
// Lost and Found shop front
const front=G(street,0,0,-8);{
 let w=mat(0x3c7d74,.8),wd=surface(0x2e6a63,plankTex,2,1.4,.03)
 for(let j of [-1,1]){block(street,box(front,j*4.3,3.6,0,5.4,7.2,.6,wd));box(front,j*4.2,3.2,.32,3.7,3.5,.2,ebony);box(front,j*4.2,3.2,.44,3.3,3.1,.05,basic(0xffc56a),0,false);for(let q of [-.55,.55])box(front,j*4.2+q,3.2,.5,.09,3.1,.07,ebony);box(front,j*4.2,2.05,.62,3.5,.14,.7,walnut)
 for(let q=0;q<4;q++){let o=G(front,j*4.2-1.2+q*.8,2.6,.72);o.scale.setScalar(.85);kinds[['teddy','shoe','clock','duck','ball','book','sock','teddy'][q+(j>0?4:0)]](o)}
 for(let q=0;q<3;q++)lantern(front,j*(1.95+q*2.45),6.0,.9,.62);glow(front,j*4.2,3.2,.9,7,0xffa648,.3)}
 box(front,0,7.0,0,3.4,.9,.6,wd);box(front,0,8.1,0,14,1.9,.7,wd);box(front,0,9.15,.1,14.6,.35,1.1,walnut);let sg=sign(front,0,8.05,.5,9.4,1.5,'LOST & FOUND','#7e2028','#ffe3a0')
 for(let q=0;q<14;q++){let o=box(front,-6.5+q,6.75,1.15,1.0,.1,2,q%2?mat(cream):mat(0xc8433f),0);o.rotation.x=.3}
 box(front,0,.1,1,4.4,.2,1.6,paving);box(front,0,3.3,-.25,3.2,6.6,.1,basic(0x5a3320));for(let j of [-1,1])box(front,j*1.72,3.3,.15,.26,6.6,.75,ebony)
}
const shopDoor=G(front,-1.58,.2,.1);box(shopDoor,1.58,3.1,0,3.1,6.2,.18,surface(0xc8433f,grainTex,1,1),.03);box(shopDoor,1.58,4.1,.1,1.9,2.6,.06,basic(0xffcf7d),.02);for(let q of [0])box(shopDoor,1.58,4.1,.14,.1,2.6,.05,walnut),box(shopDoor,1.58,4.1,.14,1.9,.1,.05,walnut);ball(shopDoor,2.8,2.7,.2,.26,.26,.26,brass)
for(let [x,z,c] of [[-5,-5.2,0],[5.3,-5.3,1],[7.4,-5,0]]){let g=G(street,x,0,z);block(street,box(g,0,.55,0,1.7,1.1,1.2,oak,.03));for(let q=0;q<6;q++){let o=G(g,-.55+(q%3)*.55,1.25+.2*floor(q/3),-.2+.4*floor(q/3));o.rotation.set(q,q*2,q);o.scale.setScalar(.7);kinds[kn[(q+c*5)%12]](o,pal[q%7])}}
const catchNet=G(street,8.8,0,3);beam(catchNet,[0,0,0],[-1.4,7,0],.13,walnut);mesh(catchNet,-2.5,7.1,0,new T.TorusGeometry(1.1,.07,8,30),brass).rotation.x=PI/2;mesh(catchNet,-2.5,6.4,0,new T.SphereGeometry(1.08,14,8,0,TAU,PI/2,PI/2),new T.MeshBasicMaterial({color:0xf6e7c4,wireframe:true}),false)
// rain
const rainN=520,rainI=new T.InstancedMesh(new T.BoxGeometry(.016,.62,.016),new T.MeshBasicMaterial({color:0xb9d4ff,transparent:true,opacity:.42,depthWrite:false}),rainN);rainI.frustumCulled=false;s.add(rainI);const rainP=Array.from({length:rainN},()=>[rand(),rand(),rand()]),M4=new T.Matrix4()
function rainfall(cx=0,cy=0,cz=0,v=17,span=20){rainI.visible=true;rainP.forEach(([a,b,c],k)=>{let y=((b*16-t*v)%16+16)%16;M4.makeTranslation(cx+(a-.5)*span,cy+y,cz+(c-.5)*span);rainI.setMatrixAt(k,M4)});rainI.instanceMatrix.needsUpdate=true}
// particles
const dust=[];const dustG=G(s);for(let k=0;k<70;k++)dust.push([glow(dustG,0,0,0,.2,0xffe2a0,.9),rand(),rand(),rand()])
function motes(x,y,z,r=5,col=0xffdf9c,k=1,rise=.25){dustG.visible=true;for(let [o,a,b,c] of dust){o.material.color.set(col);o.scale.setScalar((.06+.12*a)*k);o.position.set(x+(a-.5)*2*r+.3*sin(t+b*9),y+(((b*r+t*rise*(.4+c))%r)+r)%r-r*.3,z+(c-.5)*2*r);o.material.opacity=.85*abs(sin(t*.8+a*20))}}
const puffs=[];const puffG=G(s);for(let k=0;k<30;k++)puffs.push([mesh(puffG,0,0,0,puffGeo,new T.MeshStandardMaterial({color:0xffffff,transparent:true,roughness:1}),false),rand(),rand(),rand()])
function poof(x,y,z,v,r=2.4,col=0xe9e2da){if(v<=0||v>=1)return;puffG.visible=true;puffs.forEach(([o,a,b,c],k)=>{let g=k*2.4,e=1-(1-v)**3;o.material.color.set(col);o.material.opacity=.8*(1-v);o.position.set(x+cos(g)*r*e*(.5+a),y+b*r*.5*e,z+sin(g)*r*e*(.5+a));o.scale.setScalar((.4+c*.9)*(.4+e)*r*.4)})}
// ---------- inside the shop ----------
const shop=G(s);{
 box(shop,0,-.1,0,22,.2,20,floorMat);let wl=surface(0x7c9a86,plankTex,2.4,1.4,.03);block(shop,box(shop,0,5,-5.2,22,10.4,.4,wl));for(let [y,z,h,d] of [[1.45,1,2.9,13],[8.25,1,3.9,13],[4.6,-2.35,3.4,6.3],[4.6,5.75,3.4,3.5]])block(shop,box(shop,-8.2,y,z,.4,h,d,wl));block(shop,box(shop,8.2,5,1,.4,10.4,13,wl));box(shop,0,.45,-4.95,22,.9,.14,ebony)
 for(let q=-3;q<=3;q++)box(shop,q*2.6,9.6,0,.35,.5,12,ebony)
 const shelf=(p,w,rows,seed)=>{for(let y=0;y<rows;y++){box(p,0,.4+y*1.5,0,w,.14,1.1,oak,.03);for(let k=0;k<w/.85-.5;k++){let o=G(p,-w/2+.55+k*.86,.98+y*1.5,.1);o.rotation.y=(rand()-.5)*.9;o.scale.setScalar(.8);let kd=['teddy','shoe','clock','duck','book','ball','glove','sock','book','shoe'][floor(rand()*10)];kinds[kd](o,pal[floor(rand()*7)]);if(k%2==0){let q=G(o,.2,0,.42);q.rotation.z=-1.2;tagShape(q,wrenBlank,.5)}}}for(let j of [-1,1])box(p,j*w/2,rows*.75+.3,0,.16,rows*1.5+.4,1.2,walnut);block(shop,box(p,0,rows*.75+.2,-.1,w,rows*1.5,.8,wlDark))}
 const wrenBlank=tagMap('?'),wlDark=surface(0x3b2a30);let a=G(shop,-3.6,0,-4.3);shelf(a,6.6,5)
 // counter
 block(shop,box(shop,-1.6,1.2,-.4,7.4,2.4,1.5,walnut));box(shop,-1.6,2.48,-.4,7.8,.18,1.9,oak,.05);for(let q=0;q<6;q++)box(shop,-4.6+q*1.2,1.25,.38,1,1.7,.07,ebony,.03)
 let till=G(shop,-4.4,2.57,-.5);box(till,0,.4,0,1.2,.8,.9,brass,.06);box(till,0,1,-.2,1,.5,.4,brass,.05);var deskLamp=lantern(shop,-.45,3.3,-.75,.72)
 // hanging gloves, never low enough to touch a head
 for(let q=0;q<15;q++){let x=-6.6+q*.95,l=.7+.7*abs(sin(q*2.1));beam(shop,[x,9.4,.4],[x,8.4-l+.5,.4],.02,cream);let o=G(shop,x,8.1-l,.4);o.rotation.set(PI,q,0);kinds.glove(o,pal[q%7])}
 for(let [x,z] of [[-5,2.5],[5.6,3.6]])lantern(shop,x,8.0,z,1.1)
 }
const shopWin=G(shop,-7.9,4.6,2.4);shopWin.rotation.y=PI/2;for(let j of [-1,1]){box(shopWin,j*1.6,0,-.2,.22,3.7,.62,walnut);box(shopWin,0,j*1.7,-.2,3.5,.22,.62,walnut);let q=G(shopWin,j*1.6,0,-.5);q.rotation.y=j*1.2;box(q,j*.8,0,0,1.6,3.3,.1,walnut)}
const locked=G(shop,3.9,0,-4.94);box(locked,0,3.4,.0,4,6.9,.3,ebony);const holeM=basic(0x04050b);box(locked,0,3.2,.12,3.2,6.3,.1,holeM);const lockDoor=G(locked,-1.55,.05,.2);{box(lockDoor,1.55,3.1,.06,3.1,6.2,.2,surface(0x5a3b4a,plankTex,.7,1),.02);for(let y of [1.1,5.1])box(lockDoor,1.55,y,.19,3,.24,.07,iron);for(let y of [2.4,3.1,3.8]){box(lockDoor,2.75,y,.25,.44,.52,.2,brass,.06);mesh(lockDoor,2.75,y+.29,.25,new T.TorusGeometry(.15,.045,8,16,PI),iron);ball(lockDoor,2.75,y-.02,.37,.1,.14,.05,0x120c14)}}
const chair=G(shop,4.75,0,1.0);{let m=felt(0x8a2f3c);block(shop,box(chair,0,.65,0,4.8,1.3,2.2,m,.14));block(shop,box(chair,0,2.2,-1.1,4.8,3.4,.6,m,.18));for(let j of [-1,1])block(shop,box(chair,j*2.62,1.25,0,.55,1.9,2.4,m,.16));chair.rotation.y=-.3}
const shopFront=G(s);{let w=surface(0x7c9a86,plankTex,2.4,1.4,.03);box(shopFront,0,5,7.8,17,10.4,.3,w);for(let j of [-1,1]){box(shopFront,j*4.4,4.4,7.6,3.8,4,.1,ebony);box(shopFront,j*4.4,4.4,7.54,3.4,3.6,.05,basic(0x6d7fc0));for(let q of [-1,1])box(shopFront,j*4.4+q*.6,4.4,7.48,.1,3.6,.06,ebony)}box(shopFront,0,3.3,7.55,3.2,6.6,.15,mat(0xc8433f))}
const doorGlow=G(s);box(doorGlow,0,4,13,16,14,.1,basic(0xe08a3c),0,false)
const hook=G(shop,1.75,3.6,-4.9);box(hook,0,.2,0,.5,.8,.1,walnut,.03);beam(hook,[0,.2,0],[0,.24,.35],.06,brass)
const hole=G(shop,0,9.7,0);// broken roof for the flashback
{let c=mesh(hole,0,0,0,new T.CircleGeometry(1.7,9),basic(0xbcd6ff),false);c.rotation.x=PI/2;let b=mesh(hole,0,-4.8,0,new T.CylinderGeometry(1.5,2.3,9.8,24,1,true),new T.MeshBasicMaterial({color:0xa9c8ff,transparent:true,opacity:.16,side:T.DoubleSide,depthWrite:false,blending:T.AdditiveBlending}),false);for(let k=0;k<9;k++){let a=k*TAU/9,o=box(hole,1.8*cos(a),-.1,1.8*sin(a),1.1,.14,.4,oak);o.rotation.set(.3*sin(k),-a,.35*sin(k*3))}}
// ---------- the locked room ----------
const secret=G(s);{
 let dk=surface(0x3f4359,plankTex,2,1.4,.03);box(secret,0,-.1,0,14,.2,14,surface(0x5a5468,plankTex,3,3,.04));for(let [x,z,r] of [[0,-6,0],[-6,0,PI/2],[6,0,-PI/2]]){let g=G(secret,x,0,z);g.rotation.y=r;block(secret,box(g,0,5,-.2,12.4,10,.3,dk))
 for(let row=0;row<6;row++)for(let q=0;q<9;q++){let o=mesh(g,-5.3+q*1.32+(rand()-.5)*.4,1.0+row*1.52+(rand()-.5)*.4,.0+.035*((q+row*2)%4),sheetGeo,posterMats[floor(rand()*12)],false);o.rotation.z=(rand()-.5)*.34;o.scale.setScalar(1.08+.2*rand())}}
 for(let j of [-1,1])block(secret,box(secret,j*4.2,5,6,4.8,10,.3,dk));box(secret,0,8.4,6,3.8,3.2,.3,dk);for(let j of [-1,1])box(secret,j*1.75,3.4,5.95,.3,6.8,.5,ebony)
 for(let [x,z,h] of [[-4.3,-4.4,1],[4.5,-4.2,2],[4.7,-1.5,1]]){block(secret,box(secret,x,.6*h,z,1.7,1.2*h,1.5,oak,.04));for(let q=0;q<7;q++){let o=mesh(secret,x+(rand()-.5)*.3,1.22*h+q*.018,z+(rand()-.5)*.3,sheetGeo,posterMats[q],false);o.rotation.set(-PI/2,0,rand()*2)}}
 for(let q=0;q<16;q++){let a=rand()*TAU,d=2.4+rand()*2.6,o=mesh(secret,sin(a)*d,.02+q*.002,cos(a)*d,sheetGeo,posterMats[q%12],false);o.rotation.set(-PI/2,0,rand()*6)}
}
const trunk=G(secret,0,0,-3.9);block(secret,box(trunk,0,.62,0,2.8,1.24,1.5,walnut,.05));for(let j of [-1,1])box(trunk,j*.9,.62,0,.2,1.28,1.55,brass);const back=G(secret,0,0,6.5);box(back,0,3.4,0,3.4,6.8,.1,basic(0x04050b))
// ---------- above the clouds ----------
const garden=G(s);{
 let lawn=paint(512,512,c=>{c.fillStyle='#79b83f';c.fillRect(0,0,512,512);for(let k=0;k<9000;k++){let x=rand()*512,y=rand()*512;c.strokeStyle=['#5f9f33aa','#94cf52aa','#4d8a2daa','#b5e067aa'][k%4];c.lineWidth=1.5;c.beginPath();c.moveTo(x,y);c.lineTo(x+rand()*6-3,y-5-rand()*7);c.stroke()}});lawn.wrapS=lawn.wrapT=T.RepeatWrapping;lawn.repeat.set(12,12)
 let gm=mat(0xffffff,.95,0,lawn);const ring=new T.Shape();ring.absarc(0,0,60,0,TAU);let hh=new T.Path();hh.absarc(0,0,1.75,0,TAU);ring.holes.push(hh);let rg=new T.ShapeGeometry(ring,48),uv=rg.attributes.uv;for(let k=0;k<uv.count;k++)uv.setXY(k,uv.getX(k)/8/12,uv.getY(k)/8/12);let gr=mesh(garden,0,0,0,rg,gm,false);gr.rotation.x=-PI/2;gr.receiveShadow=true
 const blades=(p,n,f)=>{let g=new T.ConeGeometry(.05,.5,3);g.translate(0,.22,0);let im=new T.InstancedMesh(g,mat(0x7cc043,.9),n),o=new T.Object3D(),c=new T.Color();for(let k=0;k<n;k++){let [x,y,z]=f();o.position.set(x,y,z);o.rotation.set((rand()-.5)*.7,rand()*3,(rand()-.5)*.7);o.scale.setScalar(.5+rand()*.8);o.updateMatrix();im.setMatrixAt(k,o.matrix);im.setColorAt(k,c.setHSL(.24+rand()*.05,.55,.36+rand()*.2))}im.receiveShadow=true;p.add(im)}
 garden.blades=blades;blades(garden,5200,()=>{let a=rand()*TAU,d=1.95+13*pow(rand(),.7);return[cos(a)*d,0,sin(a)*d]})
 for(let k=0;k<90;k++){let a=rand()*TAU,d=2.3+rand()*10,x=cos(a)*d,z=sin(a)*d,cl=[0xffffff,0xff7fa8,0xffd23c,0xb98cff][k%4];cyl(garden,x,.25,z,.025,.5,0x4d8a2d,.02,5);let f=G(garden,x,.55,z);f.rotation.set(.4,rand()*3,.2);for(let j=0;j<5;j++)ball(f,.11*cos(j*1.257),0,.11*sin(j*1.257),.15,.06,.15,cl);ball(f,0,.03,0,.11,.08,.11,0xffb81f)}
 for(let k=0;k<13;k++){let q=puffRing(garden,k)}
 function puffRing(p,k){let a=k*TAU/13;mesh(p,1.85*cos(a),-.02,1.85*sin(a),puffGeo,cloudMat,false).scale.set(.95,.5,.95)}
 for(let q=-9;q<=9;q++){let g=G(garden,q*1.15,0,-7);box(g,0,.95,0,.62,1.9,.14,cream,.04);let c=cyl(g,0,2.02,0,.44,.42,cream,.01,4);c.rotation.y=PI/4;c.scale.z=.22}for(let y of [.6,1.4])box(garden,0,y,-7.1,22,.2,.12,cream)
}
const tree=(p,x,z,k,c=0x5fae45)=>{let g=G(p,x,0,z);g.scale.setScalar(k);cyl(g,0,2,0,.48,4,walnut,.3,10);beam(g,[0,2.8,0],[1.3,4.4,.2],.26,walnut);beam(g,[0,2.6,0],[-1.2,4.2,-.2],.26,walnut);for(let j=0;j<13;j++){let a=j*2.4,d=1.7*sqrt(j/13),o=mesh(g,cos(a)*d*1.15,4.9+1.4*sin(j*1.7),sin(a)*d,new T.IcosahedronGeometry(1.15,1),mat(rgb(c).multiplyScalar(.82+.35*rand()),.9));o.material.flatShading=true;o.rotation.set(j,j*2,j)}return g}
tree(garden,-8.5,-10,1.4);tree(garden,8,-12,1.7,0x7dbb4a);tree(garden,11,-4,1.2,0xf59ab5);tree(garden,-12,-2,1.3,0xf59ab5)
{let k=G(garden,2.4,0,-17);cottage(k,0,0,0,3)}
for(let k=0;k<9;k++){let a=-PI+k*PI/8;let h=ball(garden,cos(a)*52,-4,sin(a)*52,42,20+6*sin(k*3),30,mat([0x6fb04a,0x5a9d57,0x8bc255][k%3],1));h.castShadow=false}
const hill=G(s);{let m=mat(0x7da83c,1);mesh(hill,0,-14,0,new T.SphereGeometry(14,48,24),m,false).receiveShadow=true;garden.blades(hill,3600,()=>{let a=rand()*TAU,d=5.5*sqrt(rand());return[cos(a)*d,sqrt(196-d*d)-14.02,sin(a)*d]});tree(hill,-3.4,-2.6,1.05,0xf0883e).position.y=-.62;for(let k=0;k<20;k++){let a=k*TAU/20;cloud(hill,cos(a)*(22+6*(k%3)),-11-rand()*3,sin(a)*(22+6*(k%3)),2.6+rand()*1.6)}for(let k=0;k<14;k++)cloud(hill,(k-7)*7,-13,-40,4)}
const all=[street,shop,secret,garden,hill]
// ---------- light recipes ----------
const envs={};{let pm=new T.PMREMGenerator(r);for(let [k,v] of Object.entries(skyMaps)){let q=new T.Scene();q.add(new T.Mesh(new T.SphereGeometry(10,16,16),new T.MeshBasicMaterial({map:v,side:T.BackSide})));envs[k]=pm.fromScene(q,.03).texture}}
const spot=add(s,new T.SpotLight(0xffc98a,0,40,.5,.6,1.3));spot.target=G(s);spot.castShadow=false
//          sky    env hemi[c,g,i]            sun[c,i,pos]                rim[c,i]       key[c,i,pos]                 bounce[c,i,pos]            fog
const looks={
 dusk:['dusk',.5,[0x8fa4ff,0xb0748a,.75],[0xffb98a,2.5,[-7,9,7]],[0x9fb8ff,2.4],[0xffa347,30,[3.3,6.4,2.8]],[0xffb45e,24,[0,4,-5.4]],[0x59629c,.022]],
 night:['night',.4,[0x6d86dd,0x2c2f58,.62],[0x8fb0ff,1.35,[-6,11,6]],[0x9cc4ff,2.4],[0xffa347,42,[3.3,6.3,2.8]],[0xffb45e,26,[0,4,-5.4]],[0x22315f,.026]],
 morning:['morning',.55,[0xd6e8ff,0xd9b18c,1.0],[0xffe0b0,3.1,[-7,9,7]],[0xffe0b4,1.5],[0xffc07a,3,[3,5,3]],[0x9fc4ff,5,[-4,4,4]],[0xcfe0ee,.014]],
 shop:['dusk',.3,[0xffe1c0,0x6a4030,.62],[0xffd09a,1.7,[-5,8,8]],[0x8fb2ff,1.2],[0xffa84e,52,[1.4,5.6,1.8]],[0x7fa3ff,14,[-6.8,5,3]],[0x3a2430,.012]],
 shopnight:['night',.3,[0x7189d8,0x3a2c44,.62],[0x9db8ff,1.25,[-8,8,5]],[0x8fb2ff,1.3],[0xffa040,17,[5,6.5,2.8]],[0x7fa3ff,16,[-6.8,5,3]],[0x141830,.02]],
 secret:['night',.17,[0x5a6db8,0x2a2440,.5],[0x8aa4ff,.35,[-3,8,6]],[0x7f9cff,.8],[0xffa040,13,[0,5.4,3.4]],[0x5570d0,6,[-4,6,4]],[0x0b0f20,.035]],
 garden:['garden',.6,[0xe8f6ff,0xa8d070,1.05],[0xfff0c8,3.5,[-6,10,7]],[0xfff3c4,2],[0xffe2a8,3,[3,4,4]],[0xbfe4ff,4,[-4,4,4]],[0xd9f3ff,.009]],
 sunset:['sunset',.6,[0xffc6b0,0xa06a6a,.95],[0xffb066,3.4,[-8,5,6]],[0xffc27a,2.6],[0xff9a52,6,[-3,4,4]],[0xb48cff,8,[4,4,4]],[0xffb98a,.009]]}
function light(n){let [k,e,h,su,ri,ke,bo,f]=looks[n];dome.material.map=skyMaps[k];s.environment=envs[k];s.environmentIntensity=e;s.background=null;hemi.color.set(h[0]);hemi.groundColor.set(h[1]);hemi.intensity=h[2];sun.color.set(su[0]);sun.intensity=su[1];sun.position.set(...su[2]);rim.color.set(ri[0]);rim.intensity=ri[1];key.color.set(ke[0]);key.intensity=ke[1];key.position.set(...ke[2]);key.distance=22;bounce.color.set(bo[0]);bounce.intensity=bo[1];bounce.position.set(...bo[2]);s.fog.color.set(f[0]);s.fog.density=f[1];stars.visible=k=='night';clouds.visible=k!='night';cloudMat.color.set(k=='dusk'?0xd7a6c0:k=='sunset'?0xffc3a6:0xffffff)}
const tint=v=>fx.tint.value=v
function setup(time,b){start(time);hung.forEach(g=>g.visible=true);if(b!==undefined){i=b}
 for(let a of cast){a.g.visible=a.contact.visible=false}all.forEach(g=>g.visible=false);items.forEach(g=>g.visible=false);rainI.visible=shopFront.visible=doorGlow.visible=dustG.visible=puffG.visible=hatMoss.visible=hole.visible=false;poster.sheet.material=posterMats[11];bend(0);spot.intensity=0;shopDoor.rotation.y=0;lockDoor.rotation.y=0;bell.rotation.z=0;bigTag.o.material.map=wrenMap;holeM.color.set(0x04050b);back.visible=chair.visible=true;lamp.scale.setScalar(1);tint(0);fx.focus.value=0;clouds.position.x=t*.25;sun.target.position.set(0,2,0);cupcake.flame.scale.set(1,1+.15*sin(t*17),1);cam.near=.09}
