import * as T from 'three';
import {RoundedBoxGeometry} from 'three/addons/geometries/RoundedBoxGeometry.js';
const W=Number(new URLSearchParams(location.search).get('w')||720), H=Math.round(W*16/9);
const r=new T.WebGLRenderer({antialias:true,preserveDrawingBuffer:true,powerPreference:'high-performance'});
r.setSize(W,H,false);r.setPixelRatio(1);r.setClearColor(0x182d46);
r.shadowMap.enabled=true;r.shadowMap.type=T.PCFSoftShadowMap;r.toneMapping=T.ACESFilmicToneMapping;r.toneMappingExposure=1.25;
document.body.appendChild(r.domElement);
const camera=new T.PerspectiveCamera(43,W/H,.1,120);
const C=(v)=>new T.Color(v), V=(x,y,z)=>new T.Vector3(x,y,z), lerp=(a,b,t)=>a+(b-a)*t;
const clamp=(x,a=0,b=1)=>Math.max(a,Math.min(b,x)), ease=(x)=>{x=clamp(x);return x*x*(3-2*x)};
const matCache=new Map(), geoCache=new Map();
function mat(c,metal=0,rough=.8,emit=0){
 let k=[c,metal,rough,emit].join('/');if(!matCache.has(k))matCache.set(k,new T.MeshStandardMaterial({color:c,metalness:metal,roughness:rough,emissive:c,emissiveIntensity:emit}));return matCache.get(k);
}
function geo(w,h,d,rad=.045){
 let k=[w,h,d,rad].join('/');if(!geoCache.has(k))geoCache.set(k,new RoundedBoxGeometry(w,h,d,2,Math.min(rad,w/3,h/3,d/3)));return geoCache.get(k);
}
function box(parent,x,y,z,w,h,d,c,rad=.045,em=0){
 let m=new T.Mesh(geo(w,h,d,rad),mat(c,0,.76,em));m.position.set(x,y,z);m.castShadow=true;m.receiveShadow=true;parent.add(m);return m;
}
function ball(parent,x,y,z,rx,ry,rz,c,em=0){
 const m=new T.Mesh(new T.SphereGeometry(1,16,12),mat(c,0,.7,em));m.position.set(x,y,z);m.scale.set(rx,ry,rz);m.castShadow=true;parent.add(m);return m;
}
function cyl(parent,x,y,z,r1,r2,h,c,em=0){
 let m=new T.Mesh(new T.CylinderGeometry(r1,r2,h,20),mat(c,0,.65,em));m.position.set(x,y,z);m.castShadow=true;m.receiveShadow=true;parent.add(m);return m;
}
function ring(parent,col,rad,tube=.045){const m=new T.Mesh(new T.TorusGeometry(rad,tube,8,54),new T.MeshBasicMaterial({color:col,transparent:true,opacity:.85}));parent.add(m);return m}
function group(p,x=0,y=0,z=0){const g=new T.Group();g.position.set(x,y,z);p.add(g);return g}
function shadowTexture(){const c=document.createElement('canvas');c.width=c.height=128;const x=c.getContext('2d');const g=x.createRadialGradient(64,64,2,64,64,63);g.addColorStop(0,'rgba(0,0,0,.55)');g.addColorStop(.48,'rgba(0,0,0,.32)');g.addColorStop(1,'rgba(0,0,0,0)');x.fillStyle=g;x.fillRect(0,0,128,128);return new T.CanvasTexture(c)}
const shadowTex=shadowTexture();
function shadow(parent,x,z,size=1.65){let m=new T.Mesh(new T.PlaneGeometry(size,size),new T.MeshBasicMaterial({map:shadowTex,transparent:true,depthWrite:false,opacity:.8}));m.rotation.x=-Math.PI/2;m.position.set(x,.022,z);parent.add(m);return m}
function sign(parent,text,color='#c4ffff',bg='#102136',w=2.3,h=.85){
 const c=document.createElement('canvas');c.width=768;c.height=288;
 const x=c.getContext('2d');x.clearRect(0,0,c.width,c.height);
 x.fillStyle=bg;x.beginPath();x.roundRect(8,8,752,272,40);x.fill();x.strokeStyle=color;x.lineWidth=6;x.stroke();
 x.font='900 112px Arial';x.textAlign='center';x.textBaseline='middle';x.fillStyle=color;x.shadowBlur=24;x.shadowColor=color;x.fillText(text,384,145,690);
 const tex=new T.CanvasTexture(c);tex.colorSpace=T.SRGBColorSpace;
 const sp=new T.Sprite(new T.SpriteMaterial({map:tex,transparent:true,depthWrite:false}));sp.scale.set(w,h,1);parent.add(sp);return sp
}
const people={
 hero:{coat:'#22b6ad',pants:'#344f74',shoe:'#e5eef0',skin:'#ffd6a1',hair:'#322627',trim:'#f7c35c',hairType:0},
 kai:{coat:'#f2bc3f',pants:'#333c66',shoe:'#ffdfab',skin:'#d99d66',hair:'#442c21',trim:'#ffffff',hairType:1},
 nova:{coat:'#9e73f4',pants:'#2f2a53',shoe:'#e1d7ff',skin:'#f5c5a4',hair:'#db9c41',trim:'#fbb6ff',hairType:2},
 teacher:{coat:'#324b6d',pants:'#1c2944',shoe:'#c0c6d7',skin:'#edd1ae',hair:'#8c817c',trim:'#c2e6ff',hairType:1},
 grandpa:{coat:'#b66037',pants:'#76624c',shoe:'#493b2f',skin:'#f3c5a0',hair:'#ddd5c2',trim:'#ffc974',hairType:3},
 guard:{coat:'#152335',pants:'#101624',shoe:'#121627',skin:'#8393aa',hair:'#141f30',trim:'#fa4b52',hairType:4}
};
function character(scene,kind,x,z,y=0,scale=1){
 const p=people[kind],root=group(scene,x,y,z);root.scale.setScalar(scale);
 const sh=shadow(scene,x,z,1.55*scale); const body=group(root,0,1.31,0);
 box(body,0,0,0,.88,.86,.52,p.coat,.09);box(body,0,-.15,.277,.065,.53,.055,p.trim,.015);
 // Hoodie collar and front pocket
 box(body,-.23,.30,.11,.31,.16,.40,p.coat,.055);box(body,.23,.30,.11,.31,.16,.40,p.coat,.055);
 if(kind==='hero'){box(body,0,-.24,.287,.53,.21,.06,'#187d7a',.055);box(body,0,.26,.287,.18,.13,.055,'#ffe083',.025);}
 if(kind==='grandpa'){box(body,-.31,0,.286,.13,.76,.06,'#7f402d');box(body,.31,0,.286,.13,.76,.06,'#7f402d');box(body,.0,.12,.28,.20,.20,.06,'#f5d395');}
 if(kind==='guard'){box(body,0,.12,.30,.63,.33,.13,'#222e3f');box(body,0,.13,.39,.11,.11,.035,'#f53b51',.02,1.3)}
 let arms=[];
 for(let side of [-1,1]){
  const a=group(root,side*.57,1.64,0);a.rotation.z=side*.08;box(a,0,-.27,0,.31,.59,.38,p.coat,.055);
  box(a,0,-.57,0,.31,.22,.38,p.skin,.06);box(a,0,-.45,0,.32,.12,.39,p.trim,.035);arms.push(a);
 }
 let legs=[];for(let s of [-1,1]){const l=group(root,s*.24,.92,0);box(l,0,-.33,0,.42,.64,.43,p.pants,.06);box(l,0,-.73,.08,.45,.23,.60,p.shoe,.06);box(l,0,-.80,.08,.46,.06,.61,'#2c3448',.02);legs.push(l)}
 box(root,0,1.83,0,.34,.17,.34,p.skin,.04);
 const head=group(root,0,2.10,0);box(head,0,0,0,.85,.79,.75,p.skin,.13);
 // little ears and face
 box(head,-.45,-.03,0,.13,.20,.24,p.skin,.055);box(head,.45,-.03,0,.13,.20,.24,p.skin,.055);
 const eyes=[], brows=[];
 for(let s of [-1,1]){
  const eye=ball(head,s*.205,.02,.382,.078,.111,.035,'#17233c');eyes.push(eye);
  ball(head,s*.205-.017,.045,.408,.024,.027,.012,'#ffffff');
  const brow=box(head,s*.20,.19,.389,.17,.044,.032,p.hair,.02);brows.push(brow);
 }
 const mouth=box(head,0,-.205,.38,.19,.052,.027,'#563737',.025);
 const cheek1=ball(head,-.30,-.12,.38,.059,.032,.012,'#f3a091');const cheek2=ball(head,.30,-.12,.38,.059,.032,.012,'#f3a091');
 if(p.hairType===0){box(head,0,.37,-.055,.90,.27,.78,p.hair,.09);for(let i=0;i<4;i++){let h=box(head,-.32+i*.19,.30+Math.sin(i*1.5)*.07,.36,.22,.26,.20,p.hair,.05);h.rotation.z=.13*(i-1)}box(head,-.39,.17,-.10,.13,.30,.55,p.hair,.055);}
 else if(p.hairType===1){box(head,0,.38,-.035,.89,.24,.78,p.hair,.085);box(head,.18,.31,.34,.55,.14,.17,p.hair,.05);box(head,-.33,.22,-.08,.19,.23,.61,p.hair,.055);}
 else if(p.hairType===2){box(head,0,.36,-.02,.93,.28,.82,p.hair,.09);box(head,.36,.05,-.20,.25,.75,.61,p.hair,.08);box(head,-.36,.05,-.20,.25,.75,.61,p.hair,.08);box(head,0,.29,.38,.63,.13,.14,p.hair,.055);}
 else if(p.hairType===3){box(head,0,.35,-.02,.88,.25,.76,p.hair,.10);box(head,-.35,.17,-.09,.20,.32,.65,p.hair,.08);box(head,.35,.17,-.09,.20,.32,.65,p.hair,.08);box(head,0,-.25,.40,.47,.14,.11,p.hair,.04);box(head,0,-.34,.35,.34,.15,.18,p.hair,.055);
  for(let s of [-1,1]){const g=ring(head,'#855b3b',.124,.022);g.position.set(s*.205,.025,.431);g.scale.y=.83;}box(head,0,.04,.44,.16,.027,.03,'#855b3b',.012)
 }else{box(head,0,.06,.02,.91,.79,.79,'#162133',.09);box(head,0,.06,.44,.73,.19,.10,'#f93f54',.025,1.5);mouth.visible=false;cheek1.visible=cheek2.visible=false}
 const api={root,sh,head,body,arms,legs,eyes,brows,mouth,kind,scale};
 api.expression=(which)=>{
  let open=which==='shock'||which==='laugh';mouth.scale.set(open?.85:1,open?2.6:which==='sad'?.7:1,1);mouth.rotation.z=which==='sad'?-.12:0;
  brows[0].rotation.z=which==='sad'?-.30:which==='angry'?.35:which==='shock'?.22:0;
  brows[1].rotation.z=which==='sad'?.30:which==='angry'?-.35:which==='shock'?-.22:0;
  eyes.forEach(e=>e.scale.y=which==='laugh'?.045:which==='shock'?.143:.111);
 };
 api.pose=(mode,t=0)=>{
  const swing=Math.sin(t*7.5), idle=Math.sin(t*2.7);
  root.rotation.z=mode==='sad'?-.025:0;body.rotation.z=mode==='laugh'?Math.sin(t*7)*.065:0;
  head.rotation.set(mode==='sad'?.20:mode==='shock'?-.06:Math.sin(t*2)*.025,0,0);
  for(let i=0;i<2;i++){let s=i===0?-1:1;arms[i].rotation.set(mode==='walk'?swing*s*.50:idle*.04,0,s*.08);legs[i].rotation.set(mode==='walk'?-swing*s*.48:0,0,0)}
  if(mode==='point'){arms[0].rotation.set(-1.23,0,-.10);head.rotation.z=-.10;}
  if(mode==='power'){arms[0].rotation.set(-1.10,0,-.20);arms[1].rotation.set(-.83,0,.24);head.rotation.x=-.15;}
  if(mode==='fly'){arms[0].rotation.set(-.38,0,-.99);arms[1].rotation.set(-.38,0,.99);legs[0].rotation.x=.28;legs[1].rotation.x=-.16;}
  if(mode==='laugh'){arms[0].rotation.set(-.80,0,-.32);arms[1].rotation.set(-.35,0,.20);head.rotation.x=Math.sin(t*6)*.15-.12;}
  if(mode==='offer'){arms[1].rotation.set(-1.18,0,.10);arms[0].rotation.set(-.22,0,-.11)}
  sh.position.x=root.position.x;sh.position.z=root.position.z;sh.scale.setScalar(root.position.y>.1?Math.max(.45,1-root.position.y*.30):1);sh.material.opacity=root.position.y>.1?.34:.75;
 };
 return api
}
function makeScene(kind){
 let scene=new T.Scene();const day=kind==='day',evening=kind==='evening',city=kind==='city';
 scene.background=C(day?'#9bd8f8':city?'#101c3b':evening?'#57456c':'#151f39');
 scene.fog=new T.FogExp2(scene.background,day?.021:city?.025:.035);
 let hemi=new T.HemisphereLight(day?'#d5efff':evening?'#ffd197':'#9cc8ff',day?'#a98aab':'#312c4d',day?2.15:1.0);scene.add(hemi);
 let sun=new T.DirectionalLight(day?'#fff0cb':evening?'#ffc079':'#9fc6ff',day?2.55:kind==='city'?1.6:2.0);sun.position.set(-4,8,6);sun.castShadow=true;sun.shadow.mapSize.set(1024,1024);sun.shadow.camera.left=-9;sun.shadow.camera.right=9;sun.shadow.camera.top=9;sun.shadow.camera.bottom=-9;sun.shadow.bias=-.001;sun.shadow.normalBias=.025;scene.add(sun);
 if(!day){const rim=new T.PointLight('#8c8fff',22,14,2);rim.position.set(3,4,-3);scene.add(rim)}
 return scene
}
function floor(scene,color,w=25,d=22){let f=box(scene,0,-.12,0,w,.24,d,color,.04);f.castShadow=false;return f}
function tree(scene,x,z,scale=1){const g=group(scene,x,0,z);g.scale.setScalar(scale);cyl(g,0,.68,0,.11,.17,1.35,'#906348');for(let i=0;i<3;i++){const b=ball(g,(i-1)*.18,1.6+i*.14,0,.60,.65,.60,i%2?'#78c673':'#4da877');b.castShadow=true}}
function academy(scene){
 floor(scene,'#c6d6dc');for(let x=-7;x<=7;x++)for(let z=-4;z<=4;z++){if((x+z)%2===0)box(scene,x*1.4,.017,z*1.4,1.35,.04,1.35,'#e7edf2',.025);}
 for(let i=0;i<11;i++){let x=(i-5)*2.2,z=-12-((i*7)%3)*.7,h=3+((i*13)%5);box(scene,x,h/2,z,1.8,h,2.0,['#85a5c8','#b3b8e8','#98c7d9'][i%3],.04);for(let j=0;j<h/1.1;j++)box(scene,x,.7+j*1.05,z+1.02,1.22,.34,.08,'#d2eaf5',.02,.08)}
 box(scene,0,2.6,-6.4,10.8,5.1,.50,'#efe5f3',.14);box(scene,0,5.38,-6.4,11.5,.48,1.25,'#7598cb',.10);
 for(let x of [-4.7,-2.9,2.9,4.7]){box(scene,x,2.40,-5.91,.53,4.55,.72,'#a5bde0',.07);box(scene,x,.16,-5.91,.87,.32,.94,'#8098bf',.07)}
 box(scene,0,1.58,-5.95,2.1,3.1,.47,'#6573b3',.08);
 for(let x of [-4,-2,2,4])box(scene,x,3.40,-6.08,1.22,1.18,.10,'#6eb7db',.08,.20);
 const h=sign(scene,'AWAKENING','#d5ffff','#364477',3.6,.9);h.position.set(0,4.72,-5.65);
 for(let x of [-5,5]){tree(scene,x,-2.3,1.2);box(scene,x,.20,-2.3,1.4,.4,1.4,'#c3d6dc',.13);for(let i=0;i<5;i++){const b=ball(scene,x+.5*Math.cos(i*1.4),.64,-2.3+.5*Math.sin(i*1.4),.16,.15,.16,'#ffa8c9');}}
 for(let x of [-3.9,3.9]){box(scene,x,.25,1,1.5,.25,2.8,'#8ed0b5',.10)}
}
function pedestal(scene,x=0,z=0){
 let base=cyl(scene,x,.19,z,1.0,1.08,.37,'#8599c9');cyl(scene,x,.42,z,.73,.88,.18,'#f2e8fa');cyl(scene,x,.81,z,.41,.55,.60,'#b2a9e3');cyl(scene,x,1.14,z,.62,.51,.13,'#69bbd9',.4);
 let crystal=new T.Mesh(new T.OctahedronGeometry(.53,0),new T.MeshStandardMaterial({color:'#a68cff',emissive:'#7443ff',emissiveIntensity:.85,metalness:.18,roughness:.12,flatShading:true}));crystal.position.set(x,1.86,z);scene.add(crystal);crystal.castShadow=true;
 const outer=ring(scene,'#aeecff',.67,.024);outer.rotation.x=Math.PI/2;outer.position.set(x,1.43,z);
 const light=new T.PointLight('#ad80ff',5,4,2);light.position.copy(crystal.position);scene.add(light);
 return {crystal,outer,light}
}
function pulsePedestal(p,t,black=false){p.crystal.rotation.y=t*.9;p.crystal.rotation.z=Math.sin(t)*.15;p.crystal.position.y=1.78+Math.sin(t*3)*.06;p.light.position.copy(p.crystal.position);p.crystal.material.color.set(black?'#151723':'#bda1ff');p.crystal.material.emissive.set(black?'#2c1634':'#7443ff');p.crystal.material.emissiveIntensity=black?.12:1.0+Math.sin(t*4)*.22;p.outer.material.opacity=black?.15:.72;p.light.intensity=black?.15:5+Math.sin(t*4)}
function lightning(scene,origin){
 const g=group(scene,...origin);let rods=[];for(let line=0;line<5;line++){let chain=[];for(let i=0;i<5;i++){const m=cyl(g,0,0,0,.045,.045,1,'#91edff',2.2);chain.push(m)}rods.push(chain)}
 return (t,active=1)=>{
  g.visible=active>.01;rods.forEach((chain,j)=>{let from=V(Math.sin(j*1.8)*.38,j%2*.12,Math.cos(j*1.8)*.35);
  chain.forEach((m,i)=>{let ang=j*1.35+t*4.0+i*.92;let dest=V(Math.cos(ang)*(.50+i*.17),.3+Math.sin(ang*1.7)*(.28+i*.13),Math.sin(ang)*(.6+i*.15));m.position.copy(from).add(dest).multiplyScalar(.5);let d=dest.clone().sub(from);m.scale.y=d.length();m.quaternion.setFromUnitVectors(V(0,1,0),d.normalize());from=dest})})
 }
}
function orbit(scene,color,center,num=15){
 let g=group(scene,...center);const parts=[];for(let i=0;i<num;i++){let m=ball(g,0,0,0,.045,.045,.045,color,1.6);m.castShadow=false;parts.push(m)}const rs=[ring(g,color,.95,.029),ring(g,color,1.18,.018)];rs[0].rotation.x=Math.PI/2;rs[1].rotation.y=.95;
 return (t,amp=1)=>{g.visible=amp>.01;g.scale.setScalar(Math.max(.05,amp));parts.forEach((m,i)=>{let a=t*2.1+i*Math.PI*2/num;let rad=.82+.20*Math.sin(i*1.8+t);m.position.set(Math.cos(a)*rad,Math.sin(a*1.7+i*.4)*.75,Math.sin(a)*rad);m.scale.setScalar(.040+.025*Math.sin(t*4+i))});rs[0].rotation.z=t*.7;rs[1].rotation.x=t*.55;g.rotation.y=t*.35}
}
function stone(scene,x,y,z){
 let g=group(scene,x,y,z);let rock=new T.Mesh(new T.DodecahedronGeometry(.29,0),new T.MeshStandardMaterial({color:'#384863',emissive:'#293459',emissiveIntensity:.45,metalness:.15,roughness:.4,flatShading:true}));g.add(rock);
 const core=ball(g,0,0,0,.14,.18,.14,'#9bffff',2);let streak=ring(g,'#bafaff',.295,.022);streak.rotation.set(.6,.8,-.4);
 const glow=new T.PointLight('#8af5ff',7,4,2);g.add(glow);return {g,rock,core,glow,streak}
}
function workshop(scene){
 floor(scene,'#5c493e',12,15);for(let i=-5;i<6;i++)box(scene,i*.9,.01,0,.85,.035,12,['#624f41','#6c5945','#594b45'][(i+6)%3],.02);
 box(scene,0,2.8,-4.4,10.7,5.6,.50,'#735e4d',.08);box(scene,-5.2,2.4,0,.4,4.8,9,'#6b5652',.08);box(scene,5.2,2.4,0,.4,4.8,9,'#6b5652',.08);
 for(let x of [-3.2,3.2]){box(scene,x,2.95,-4.08,2.12,1.9,.15,'#b29464',.04);box(scene,x,2.95,-3.97,1.82,1.58,.07,'#26345e',.03,.12);box(scene,x,2.95,-3.91,.09,1.65,.13,'#9d7c54');box(scene,x,2.95,-3.91,1.85,.09,.13,'#9d7c54')}
 for(let x of [-3.5,3.5]){
  box(scene,x,.98,-2.8,2.4,.19,.94,'#c08b5c',.08);for(let s of [-1,1])box(scene,x+s*.93,.50,-2.8,.18,1,.66,'#986948');for(let i=0;i<3;i++){box(scene,x-.55+i*.45,1.18,-2.8,.30,.36,.33,['#e2a75b','#7f9bd0','#9bb8a6'][i],.035)}
  const lamp=new T.PointLight('#ffb66b',12,6,2);lamp.position.set(x,2.5,-2.5);scene.add(lamp);ball(scene,x,2.42,-2.5,.17,.17,.17,'#ffce8c',1.4);
 }
 box(scene,0,1.55,-3.54,1.7,3.10,.28,'#403648',.04);for(let x of [-.93,.93])box(scene,x,1.56,-3.55,.17,3.2,.48,'#d3a361',.04);box(scene,0,3.19,-3.55,2.04,.18,.48,'#d3a361',.04);
 const hinge=group(scene,-.81,0,-3.36);box(hinge,.81,1.52,0,1.62,3.03,.21,'#906247',.05);for(let i=0;i<4;i++)box(hinge,.19+i*.40,1.53,.13,.11,2.91,.09,'#b0825b',.025);ball(hinge,1.39,1.55,.16,.075,.075,.075,'#e3c17a');
 const passage=new T.PointLight('#a5e8ff',20,7,2);passage.position.set(0,1.8,-3.12);passage.intensity=0;scene.add(passage);
 return {hinge,passage}
}
function basement(scene){
 floor(scene,'#41455c',16,16);
 for(let x=-7;x<=7;x+=2)for(let z=-6;z<=6;z+=2)box(scene,x,.015,z,1.93,.04,1.93,(x+z)%4===1?'#50556e':'#424b63',.045);
 box(scene,0,2.85,-5.6,13,5.7,.48,'#303e57',.05);box(scene,-6.2,2.6,-1,.45,5.2,10,'#283a55');box(scene,6.2,2.6,-1,.45,5.2,10,'#283a55');
 for(let x of [-5,-2.8,2.8,5]){box(scene,x,2.45,-5.22,.70,4.8,.72,'#5b6580',.10);box(scene,x,4.9,-5.22,1.0,.27,1.03,'#8390ab',.08);box(scene,x,.25,-5.22,1,.5,1.0,'#8390ab',.08)}
 for(let x of [-3.9,3.9]){const l=new T.PointLight('#78c7ff',16,8,2);l.position.set(x,2.35,-3.7);scene.add(l);cyl(scene,x,1.65,-3.7,.18,.25,1.32,'#556b89');ball(scene,x,2.35,-3.7,.23,.35,.23,'#92caff',1.5)}
 const arch=box(scene,0,1.75,-5.08,2.35,3.45,.25,'#131a30',.09);box(scene,-1.23,1.8,-4.97,.2,3.7,.36,'#687b98');box(scene,1.23,1.8,-4.97,.2,3.7,.36,'#687b98');box(scene,0,3.71,-4.97,2.8,.22,.41,'#687b98');return arch
}
function cam(start,end,targetStart,targetEnd,u,roll=0){let e=ease(u);camera.position.copy(start).lerp(end,e);let tar=targetStart.clone().lerp(targetEnd,e);camera.up.set(0,1,0);camera.lookAt(tar);if(roll)camera.rotateZ(roll)}
function face(c,theta=0){c.root.rotation.y=theta}
let shots=[];
function register(name,fn){shots.push({name,build:fn});}
register('Zero hook',()=>{
 const s=makeScene('day');academy(s);let h=character(s,'hero',0,.7),k=character(s,'kai',-1.52,-1),n=character(s,'nova',1.48,-1.18);let p=pedestal(s,0,-1.8);let label=sign(s,'ZERO','#ff556f','#270d22',2.25,.85);label.position.set(0,3.36,.2);h.expression('shock');k.expression('laugh');n.expression('laugh');
 return {s,animate(t,u){h.pose('shock',t);h.head.rotation.z=-.055;h.head.rotation.y=Math.sin(t*2)*.07;k.pose('laugh',t+.6);n.pose('point',t+.1);face(k,.36);face(n,-.38);pulsePedestal(p,t,true);label.scale.set(2.25*(1+.025*Math.sin(t*8)),.85,1);cam(V(.05,2.76,6.35),V(.07,2.59,4.35),V(0,2.0,.38),V(0,2.26,.65),u);}}
});
register('Awakening',()=>{
 const s=makeScene('day');academy(s);let p=pedestal(s,0,-.7),h=character(s,'hero',-1.4,1.3),k=character(s,'kai',-.7,-.16),n=character(s,'nova',1.6,.42),teach=character(s,'teacher',0,-2.4);face(teach,0);face(h,.52);face(k,.18);face(n,-.32);const a=orbit(s,'#ccafff',[0,1.82,-.7]);return {s,animate(t,u){pulsePedestal(p,t);h.pose('idle',t);k.pose('idle',t+.2);n.pose('idle',t+.5);teach.pose('offer',t);a(t,.65);cam(V(4.2,4.2,8.1),V(2.25,3.35,6.8),V(0,2,-.2),V(0,1.88,-.10),u);}}
});
register('Kai and Nova',()=>{
 const s=makeScene('day');academy(s);let p=pedestal(s,0,-1.65),k=character(s,'kai',-1.12,.45),n=character(s,'nova',1.12,.40),h=character(s,'hero',-2.38,-.62),teacher=character(s,'teacher',0,-2.8);
 const zap=lightning(s,[-1.12,1.50,.85]),a=orbit(s,'#ffbaff',[1.14,1.50,.55]);let signK=sign(s,'LIGHTNING','#b8f5ff','#23477c',1.8,.68),signN=sign(s,'FLIGHT','#ffe3ff','#694d92',1.5,.62);signK.position.set(-1.12,3.15,.3);signN.position.set(1.12,4.18,.4);k.expression('laugh');n.expression('laugh');h.expression('shock');
 return {s,animate(t,u){pulsePedestal(p,t);k.pose('power',t);h.pose('idle',t);teacher.pose('idle',t);const f=ease((u-.32)/.35);n.root.position.y=f*1.20+Math.sin(t*4)*.08*f;n.pose(f>.2?'fly':'idle',t);zap(t,1);a(t,Math.max(.15,f));signN.visible=f>.25;signK.visible=u<.72;signN.position.y=3.2+n.root.position.y;cam(V(-2.05,2.45,5.25),V(2.45,3.75,7.1),V(-.92,1.98,.4),V(1.03,2.53,.4),ease((u-.15)/.80));}}
});
register('The crystal goes black',()=>{
 const s=makeScene('day');academy(s);let p=pedestal(s,0,-.65),h=character(s,'hero',0,1.28),k=character(s,'kai',-1.50,-1.0),n=character(s,'nova',1.50,-1.0),teach=character(s,'teacher',0,-2.45);let l=sign(s,'0 / ZERO','#ff7188','#29182d',2.5,.78);l.position.set(0,3.18,-.14);face(h,0);face(k,.57);face(n,-.57);h.expression('sad');
 return {s,animate(t,u){const q=ease(u/.36);h.root.position.z=lerp(1.25,.42,q);h.pose(u<.33?'walk':'sad',t);h.expression(u<.33?'shock':'sad');pulsePedestal(p,t,u>.22);l.visible=u>.20;k.expression('laugh');n.expression('laugh');k.pose('laugh',t);n.pose('point',t);teach.pose('point',t);cam(V(.28,2.65,6.75),V(-.28,2.52,4.90),V(0,1.95,.1),V(0,2.01,.53),u);}}
});
register('Workshop door',()=>{
 const s=makeScene('evening');const w=workshop(s);let h=character(s,'hero',-.9,1.25),g=character(s,'grandpa',.75,-.86,0,1.05);face(h,Math.PI*.78);face(g,Math.PI*.18);h.expression('shock');g.expression('sad');
 return {s,animate(t,u){let q=ease((u-.18)/.55);w.hinge.rotation.y=-q*1.38;w.passage.intensity=q*19;h.root.position.z=lerp(1.25,-.19,ease(u/.80));h.pose(u<.7?'walk':'idle',t);g.pose('offer',t);face(g,Math.PI*.12);cam(V(2.85,2.75,6.7),V(2.20,2.61,4.7),V(0,1.57,-1.34),V(0,1.65,-1.85),u);}}
});
register('The truth',()=>{
 const s=makeScene('dark');basement(s);let h=character(s,'hero',.91,.65),g=character(s,'grandpa',-.92,.26,0,1.10),st=stone(s,-.41,1.54,1.04);h.expression('shock');g.expression('sad');face(h,-.47);face(g,.34);const l=new T.PointLight('#ffbe85',12,5,2);l.position.set(-2.4,2.8,2.2);s.add(l);
 return {s,animate(t,u){h.pose('idle',t);h.head.rotation.y=-.32;g.pose('offer',t);g.head.rotation.y=.15;st.g.rotation.y=t*.7;st.g.position.y=1.54+Math.sin(t*2)*.07;st.glow.intensity=5+2*Math.sin(t*4);cam(V(-.01,2.38,5.5),V(.13,2.33,4.43),V(0,1.72,.45),V(-.08,1.85,.50),u);}}
});
register('Stone handover',()=>{
 const s=makeScene('dark');basement(s);let h=character(s,'hero',.93,.62),g=character(s,'grandpa',-.92,.36,0,1.1),st=stone(s,-.40,1.48,1.0);h.expression('shock');g.expression('shock');face(h,-.4);face(g,.4);const wave=ring(s,'#a4f9ff',1,.055);wave.rotation.x=Math.PI/2;wave.position.set(.65,.12,.75);const a=orbit(s,'#a2efff',[.93,1.52,.62],22);
 return {s,animate(t,u){const q=ease(u/.48);h.pose('offer',t);g.pose('offer',t);st.g.position.set(lerp(-.40,.72,q),lerp(1.48,1.81,q)+Math.sin(t*3)*.07,lerp(1.0,1.22,q));st.g.rotation.y=t*1.5;st.glow.intensity=7+q*16;const grow=ease((u-.40)/.50);wave.visible=grow>0;wave.scale.setScalar(.1+grow*6);wave.material.opacity=1-grow*.8;a(t,grow);cam(V(1.2,2.43,5.2),V(.30,2.40,4.22),V(-.15,1.70,.60),V(.45,1.81,.65),u);}}
});
register('Power outage',()=>{
 const s=makeScene('city');floor(s,'#26304c',32,32);let lights=[];for(let z=-10;z<=3;z+=3)for(let x=-10;x<=10;x+=3){if(Math.abs(x)<1.5)continue;let h=2+((Math.abs(x*7+z*5))%6)*.65;box(s,x,h/2,z,2.35,h,2.52,['#364a6b','#3c537f','#53618a'][Math.abs(x+z)%3],.06);for(let a=.7;a<h-.35;a+=.72){for(let v of [-.59,.55]){let win=box(s,x+v,a,z+1.275,.64,.37,.065,'#92dfff',.02);win.material=win.material.clone();win.material.emissive.set('#60bfff');win.material.emissiveIntensity=1.4;lights.push(win)}}}
 const road=box(s,0,.04,-4,2.6,.06,25,'#1a2136');for(let i=-12;i<6;i++)box(s,0,.09,i*1.3,.12,.015,.64,'#e6ce77',.01);
 let wave=ring(s,'#c4fbff',1,.085);wave.rotation.x=Math.PI/2;wave.position.set(0,.20,-3);let orbs=[];for(let i=0;i<8;i++){let o=ball(s,(i%2?1:-1)*(3+i*.44),1.15+(i%3)*1.0,-i*1.3,.20,.20,.20,['#f5b9ff','#b3f9ff','#ffcd69'][i%3],2);orbs.push(o)}
 return {s,animate(t,u){let q=ease(u/.85);wave.scale.setScalar(.1+q*13);wave.material.opacity=1-q*.85;lights.forEach((m,i)=>{m.material.emissiveIntensity=q>.14+(i%13)*.025?.03:1.5;m.material.color.set(q>.14+(i%13)*.025?'#29344e':'#92dfff')});orbs.forEach((o,i)=>{o.visible=q<.38+i*.035});cam(V(6.7,7.8,11),V(5.7,7.4,9.7),V(0,1.0,-4.8),V(0,.9,-5.9),u);}}
});
register('Source revealed',()=>{
 const s=makeScene('dark');basement(s);let h=character(s,'hero',0,.75),g=character(s,'grandpa',-1.55,-.55,0,1.1),st=stone(s,0,1.70,1.12);let a=orbit(s,'#acf4ff',[0,1.4,.75],27),label=sign(s,'SOURCE','#afffff','#133953',2.6,.78);label.position.set(0,3.50,.4);h.expression('shock');g.expression('shock');g.root.rotation.y=.55;
 return {s,animate(t,u){h.pose('power',t);h.head.rotation.y=Math.sin(t*2)*.08;g.pose('idle',t);st.g.rotation.y=t*1.2;st.g.position.y=1.72+Math.sin(t*3)*.08;st.glow.intensity=14+Math.sin(t*5)*3;a(t,1.2+Math.sin(t*2)*.1);label.visible=u>.12;cam(V(.32,2.65,6.15),V(-.22,2.57,4.9),V(0,2.0,.60),V(0,2.12,.72),u);}}
});
register('Source found',()=>{
 const s=makeScene('dark');basement(s);let h=character(s,'hero',.65,1.15),g=character(s,'grandpa',-.80,.48,0,1.10),st=stone(s,.55,1.62,1.54),guard1=character(s,'guard',-.62,-3.86,0,1.12),guard2=character(s,'guard',.62,-3.87,0,1.12);h.expression('shock');g.expression('shock');let alert=sign(s,'SOURCE FOUND','#ff7d85','#3d0e22',3.3,.86);alert.position.set(0,3.95,-1.8);let rl=new T.PointLight('#ff4058',26,9,2);rl.position.set(0,2.2,-2.65);s.add(rl);
 return {s,animate(t,u){const reveal=ease((u-.18)/.62);rl.intensity=8+20*(.5+.5*Math.sin(t*7));alert.visible=u>.12;alert.material.opacity=.77+.23*Math.sin(t*8);st.glow.color.set('#ff4455');st.core.material=mat('#ff4455',0,.6,2);st.glow.intensity=12;st.g.rotation.y=t*1.8;guard1.root.position.z=-3.9+reveal*1.3;guard2.root.position.z=-3.9+reveal*1.3;guard1.pose('walk',t);guard2.pose('walk',t+.25);h.pose('shock',t);g.pose('shock',t);h.head.rotation.y=-1.0*reveal;g.head.rotation.y=.72*reveal;cam(V(1.1,2.55,6.1),V(2.22,2.85,6.4),V(0,2.04,.72),V(0,2.15,-1.16),u);}}
});
let active=null;let shotData=new Map();
function get(i){if(!shotData.has(i))shotData.set(i,shots[i].build());return shotData.get(i)}
window.renderShot=(i,t,u)=>{let shot=get(i);shot.animate(t,clamp(u));r.render(shot.s,camera);};
window.getShotNames=()=>shots.map(x=>x.name);
window.capture=()=>r.domElement.toDataURL('image/jpeg',.94).split(',')[1];
window.studioStatus=()=>({shots:shots.length,w:W,h:H,webgl:r.getContext().getParameter(r.getContext().RENDERER)});
window.renderShot(0,0,0);window.ready=true;
