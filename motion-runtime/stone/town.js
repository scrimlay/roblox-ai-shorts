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
const items=[],item=f=>{let g=G(s);f(g);items.push(g);return g}
const put=(g,x,y,z,rx=0,ry=0,rz=0,k=1)=>{g.visible=true;g.position.set(x,y,z);g.rotation.set(rx,ry,rz);g.scale.setScalar(k);return g}
const at=(g,p,rx=0,ry=0,rz=0,k=1)=>put(g,p.x,p.y,p.z,rx,ry,rz,k)
// ---------- sky ----------
const skyMaps={};function sky(name,stops){skyMaps[name]=paint(8,512,c=>{let g=c.createLinearGradient(0,0,0,512);stops.forEach(([a,b])=>g.addColorStop(a,b));c.fillStyle=g;c.fillRect(0,0,8,512)})}
sky('dusk',[[0,'#1c2a5c'],[.32,'#3e4c8c'],[.45,'#b06a8c'],[.5,'#ffb27a'],[1,'#ffb27a']]);sky('night',[[0,'#070d26'],[.35,'#142350'],[.5,'#345089'],[1,'#345089']])
sky('morning',[[0,'#4c9be0'],[.36,'#a5d8f2'],[.5,'#ffe6bd'],[1,'#ffe6bd']]);sky('garden',[[0,'#2f8be0'],[.3,'#77c3f5'],[.5,'#d9f3ff'],[1,'#d9f3ff']]);sky('sunset',[[0,'#4a3b8e'],[.25,'#c25b8c'],[.42,'#ff9558'],[.5,'#ffe09a'],[1,'#ffe09a']])
const dome=add(s,new T.Mesh(new T.SphereGeometry(157,24,24),new T.MeshBasicMaterial({map:skyMaps.dusk,side:T.BackSide,fog:false,depthWrite:false})));dome.renderOrder=-5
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
const bellTower=G(street,-6.2,0,-8.6);box(bellTower,0,5,0,2.6,10,2.6,0x6d7d97);for(let j of [-1,1])for(let k of [-1,1])box(bellTower,j*1.1,11.2,k*1.1,.35,2.6,.35,ebony);cyl(bellTower,0,13.6,0,2.4,2.3,0x35507e,.05,4).rotation.y=PI/4
const bell=G(bellTower,0,12.3,0);mesh(bell,0,-.9,0,new T.LatheGeometry([[.001,.72],[.3,.7],[.42,.5],[.5,.05],[.62,-.22],[.78,-.38],[.7,-.4]].map(a=>new T.Vector2(...a)),30),brass);ball(bell,0,-1.35,0,.26,.26,.26,iron)
// rain
const rainN=520,rainI=new T.InstancedMesh(new T.BoxGeometry(.016,.62,.016),new T.MeshBasicMaterial({color:0xb9d4ff,transparent:true,opacity:.42,depthWrite:false}),rainN);rainI.frustumCulled=false;s.add(rainI);const rainP=Array.from({length:rainN},()=>[rand(),rand(),rand()]),M4=new T.Matrix4()
function rainfall(cx=0,cy=0,cz=0,v=17,span=20){rainI.visible=true;rainP.forEach(([a,b,c],k)=>{let y=((b*16-t*v)%16+16)%16;M4.makeTranslation(cx+(a-.5)*span,cy+y,cz+(c-.5)*span);rainI.setMatrixAt(k,M4)});rainI.instanceMatrix.needsUpdate=true;rainI.computeBoundingSphere()}
// particles
const dust=[];const dustG=G(s);for(let k=0;k<70;k++)dust.push([glow(dustG,0,0,0,.2,0xffe2a0,.9),rand(),rand(),rand()])
function motes(x,y,z,r=5,col=0xffdf9c,k=1,rise=.25){dustG.visible=true;for(let [o,a,b,c] of dust){o.material.color.set(col);o.scale.setScalar((.06+.12*a)*k);o.position.set(x+(a-.5)*2*r+.3*sin(t+b*9),y+(((b*r+t*rise*(.4+c))%r)+r)%r-r*.3,z+(c-.5)*2*r);o.material.opacity=.85*abs(sin(t*.8+a*20))}}
const tree=(p,x,z,k,c=0x5fae45)=>{let g=G(p,x,0,z);g.scale.setScalar(k);cyl(g,0,2,0,.48,4,walnut,.3,10);beam(g,[0,2.8,0],[1.3,4.4,.2],.26,walnut);beam(g,[0,2.6,0],[-1.2,4.2,-.2],.26,walnut);for(let j=0;j<13;j++){let a=j*2.4,d=1.7*sqrt(j/13),o=mesh(g,cos(a)*d*1.15,4.9+1.4*sin(j*1.7),sin(a)*d,new T.IcosahedronGeometry(1.15,1),mat(rgb(c).multiplyScalar(.82+.35*rand()),.9));o.material.flatShading=true;o.rotation.set(j,j*2,j)}return g}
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
