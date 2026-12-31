import * as T from 'three';
import {RoundedBoxGeometry} from 'three/addons/geometries/RoundedBoxGeometry.js';
const W=Number(new URLSearchParams(location.search).get('w')||720), H=Math.round(W*16/9);
const r=new T.WebGLRenderer({antialias:true,preserveDrawingBuffer:true,powerPreference:'high-performance'});
r.setSize(W,H,false);r.setPixelRatio(1);r.setClearColor(0x182d46);
r.shadowMap.enabled=true;r.shadowMap.type=T.PCFSoftShadowMap;r.toneMapping=T.ACESFilmicToneMapping;r.toneMappingExposure=1.08;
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
 const sh=shadow(scene,x,z,1.55*scale); const spine=group(root,0,.92,0),body=group(spine,0,.39,0);
 box(body,0,0,0,.88,.86,.52,p.coat,.09);box(body,0,-.15,.277,.065,.53,.055,p.trim,.015);
 // Hoodie collar and front pocket
 box(body,-.23,.30,.11,.31,.16,.40,p.coat,.055);box(body,.23,.30,.11,.31,.16,.40,p.coat,.055);
 if(kind==='hero'){box(body,0,-.24,.287,.53,.21,.06,'#187d7a',.055);box(body,0,.26,.287,.18,.13,.055,'#ffe083',.025);}
 if(kind==='grandpa'){box(body,-.31,0,.286,.13,.76,.06,'#7f402d');box(body,.31,0,.286,.13,.76,.06,'#7f402d');box(body,.0,.12,.28,.20,.20,.06,'#f5d395');}
 if(kind==='guard'){box(body,0,.12,.30,.63,.33,.13,'#222e3f');box(body,0,.13,.39,.11,.11,.035,'#f53b51',.02,1.3)}
 let arms=[], elbows=[],hands=[];
 for(let side of [-1,1]){
  const a=group(spine,side*.56,.72,0);box(a,0,-.145,0,.33,.35,.40,p.coat,.045);
  const elbow=group(a,0,-.34,0);box(elbow,0,-.10,0,.31,.22,.37,p.coat,.035);box(elbow,0,-.22,0,.32,.075,.39,p.trim,.02);const hand=box(elbow,0,-.32,0,.30,.20,.36,p.skin,.045);
  arms.push(a);elbows.push(elbow);hands.push(hand);
 }
 let legs=[],knees=[];for(let side of [-1,1]){
  const l=group(root,side*.24,.92,0);box(l,0,-.17,0,.42,.40,.43,p.pants,.045);const knee=group(l,0,-.40,0);
  box(knee,0,-.12,0,.41,.26,.42,p.pants,.035);box(knee,0,-.33,.08,.45,.23,.60,p.shoe,.045);box(knee,0,-.40,.08,.46,.06,.61,'#2c3448',.018);legs.push(l);knees.push(knee)
 }
 box(spine,0,.91,0,.34,.17,.34,p.skin,.04);
 const head=group(spine,0,1.18,0);box(head,0,0,0,.85,.79,.75,p.skin,.09);
 // little ears and face
 box(head,-.45,-.03,0,.13,.20,.24,p.skin,.055);box(head,.45,-.03,0,.13,.20,.24,p.skin,.055);
 const eyes=[], brows=[], glints=[];
 for(let s of [-1,1]){
  const eye=ball(head,s*.205,.02,.382,.078,.111,.035,'#17233c');eyes.push(eye);
  glints.push(ball(head,s*.205-.017,.045,.408,.024,.027,.012,'#ffffff'));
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
 const api={root,sh,head,body,spine,arms,elbows,hands,legs,knees,eyes,brows,mouth,kind,scale};
 let current='idle';
 api.expression=(which)=>{current=which;};
 api.faceAnimate=(t,amount=1)=>{
  const blink=Math.pow(Math.max(0,Math.cos(t*1.67+kind.length*1.51)),55);
  let open=current==='shock'||current==='laugh'||current==='talk'||current==='fear';
  let v=current==='talk'?1.10+.9*Math.abs(Math.sin(t*13)):current==='laugh'?1.65+1.25*Math.abs(Math.sin(t*9)):current==='shock'||current==='fear'?2.5:current==='sad'?.48:1;
  mouth.scale.set(open?.94:1,v,1);mouth.rotation.z=current==='sad'?-.22:current==='laugh'?.17:0;
  brows[0].rotation.z=current==='sad'?-.38:current==='angry'?.40:current==='shock'?.34:current==='fear'?-.25:0;
  brows[1].rotation.z=current==='sad'?.38:current==='angry'?-.40:current==='shock'?-.34:current==='fear'?.25:0;
  eyes.forEach((e,i)=>{e.scale.y=(current==='laugh'?.05:current==='shock'||current==='fear'?.15:current==='sad'?.085:.111)*(1-.91*blink);glints[i].visible=blink<.65;glints[i].position.y=.045+(current==='fear'?.022:0);});
 };
 api.pose=(mode,t=0,a=1)=>{
  const q=Math.sin(t*7.5),c=Math.cos(t*7.5),breath=Math.sin(t*3.2);
  root.rotation.z=0;spine.rotation.set(.025*breath,0,.025*breath);spine.position.y=.92;
  head.rotation.set(.045*Math.sin(t*2.1),0,.025*Math.sin(t*2.8));
  for(let i=0;i<2;i++){let side=i===0?-1:1;arms[i].rotation.set(.055*breath,0,side*.09);elbows[i].rotation.set(-.14,0,0);legs[i].rotation.set(0,0,0);knees[i].rotation.set(0,0,0);}
  function arm(i,x,z=0,e=-.2,y=0){arms[i].rotation.set(x*a,y*a,z*a);elbows[i].rotation.x=e*a}
  function leg(i,x,k,z=0){legs[i].rotation.set(x*a,0,z*a);knees[i].rotation.x=k*a}
  if(mode==='walk'||mode==='run'){let f=mode==='run'?1.25:.76;for(let i=0;i<2;i++){let d=i===0?-1:1;arm(i,q*d*f,d*.10,-.40);leg(i,-q*d*f,Math.max(0,c*d)*.92)}spine.rotation.x=mode==='run'?.28:.10;spine.rotation.y=q*.13;head.rotation.x=-.11;}
  if(mode==='wait'){arm(0,-.22,-.06,-.5);arm(1,-.08,.13,-.35);head.rotation.y=.42*Math.sin(t*2.4);}
  if(mode==='point'){arm(0,-1.35,-.16,-.13+.14*Math.sin(t*4));arm(1,-.35,.33,-.5);spine.rotation.y=.22;spine.rotation.x=.15;head.rotation.z=-.13;}
  if(mode==='reach'){arm(0,-.25,-.18,-.5);arm(1,-1.04,.22,-.42);spine.rotation.x=.20;head.rotation.x=.23;}
  if(mode==='power'){arm(0,-1.3,-.62,-.62+.20*q);arm(1,-1.26,.62,-.62-.18*q);leg(0,-.19,.42,-.14);leg(1,-.12,.29,.14);spine.rotation.x=-.18;head.rotation.x=-.19;spine.position.y=.86;}
  if(mode==='fly'){arm(0,-.38,-1.28,-.23+.22*q);arm(1,-.38,1.28,-.23-.22*q);leg(0,.55,.79,-.09);leg(1,-.29,.52,.09);spine.rotation.z=.16*Math.sin(t*3.1);head.rotation.x=-.14;}
  if(mode==='laugh'){arm(0,-.83,-.35,-.95+.25*q);arm(1,-.58,.34,-1.07-.22*q);leg(0,-.13,.26,-.07);leg(1,-.13,.26,.07);spine.rotation.x=.21+.20*Math.sin(t*8);spine.rotation.z=.13*Math.sin(t*7);spine.position.y=.85+.052*Math.sin(t*9);head.rotation.x=-.22+q*.25;}
  if(mode==='offer'||mode==='talk'){arm(0,-.17,-.24,-.43);arm(1,-.86-.34*Math.sin(t*3.5),.25,-.86+.18*q);spine.rotation.y=.11*Math.sin(t*2.6);head.rotation.x=.13*Math.sin(t*4);}
  if(mode==='shock'){arm(0,-.72,-.40,-.91);arm(1,-.76,.47,-.83);leg(0,-.19,.47,-.12);leg(1,-.24,.47,.12);spine.rotation.x=-.19;spine.position.y=.82;head.rotation.x=-.25;head.rotation.z=-.07;}
  if(mode==='sad'){arm(0,-.16,-.02,-.33);arm(1,-.12,.02,-.35);leg(0,-.10,.21,-.03);leg(1,-.13,.23,.03);spine.rotation.x=.28;spine.position.y=.84;head.rotation.x=.40;head.rotation.z=.16;}
  if(mode==='cry'){arm(0,-1.20,-.13,-1.44);arm(1,-.41,.14,-.84);leg(0,-.40,.88,-.06);leg(1,-.35,.80,.06);spine.rotation.x=.36;spine.position.y=.70;head.rotation.x=.36;spine.rotation.z=.035*Math.sin(15*t)}
  if(mode==='brace'){arm(0,-1.43,-.51,-.74);arm(1,-1.35,.55,-.86);leg(0,-.41,.77,-.19);leg(1,-.25,.61,.18);spine.rotation.x=.32;spine.position.y=.72;head.rotation.x=-.20;}
  if(mode==='defend'){arm(0,-.80,-1.12,-.42);arm(1,-.93,1.12,-.64);leg(0,-.22,.48,-.22);leg(1,-.11,.33,.22);spine.rotation.x=.17;spine.position.y=.82;head.rotation.x=-.11;}
  if(mode==='jump'){arm(0,-1.75,-.70,-.61);arm(1,-1.75,.70,-.61);leg(0,-.52,1.08,-.08);leg(1,-.51,1.05,.10);spine.rotation.x=-.09;head.rotation.x=-.14;}
  if(mode==='turn'){arm(0,-.36,-.27,-.6);arm(1,-.55,.27,-.55);leg(0,-.21,.39);leg(1,.08,.42);spine.rotation.y=.44*Math.sin(t*4);head.rotation.y=.5;}
  api.faceAnimate(t);
  sh.position.x=root.position.x;sh.position.z=root.position.z;sh.scale.setScalar(root.position.y>.1?Math.max(.45,1-root.position.y*.30):1);sh.material.opacity=root.position.y>.1?.34:.75;
 };

 return api
}
function makeScene(kind){
 let scene=new T.Scene();const day=kind==='day',evening=kind==='evening',city=kind==='city';
 scene.background=C(day?'#60b9f4':city?'#101c3b':evening?'#57456c':'#151f39');
 scene.fog=new T.FogExp2(scene.background,day?.021:city?.025:.035);
 let hemi=new T.HemisphereLight(day?'#d5efff':evening?'#ffd197':'#9cc8ff',day?'#a98aab':'#312c4d',day?1.22:.74);scene.add(hemi);
 let sun=new T.DirectionalLight(day?'#fff0cb':evening?'#ffc079':'#9fc6ff',day?3.5:kind==='city'?1.8:2.3);sun.position.set(-4,8,6);sun.castShadow=true;sun.shadow.mapSize.set(2048,2048);sun.shadow.camera.left=-9;sun.shadow.camera.right=9;sun.shadow.camera.top=9;sun.shadow.camera.bottom=-9;sun.shadow.bias=-.001;sun.shadow.normalBias=.025;scene.add(sun);
 if(day){const rim=new T.DirectionalLight('#829cff',2.6);rim.position.set(4,4,-5);scene.add(rim)}
 if(!day){const rim=new T.PointLight('#8c8fff',22,14,2);rim.position.set(3,4,-3);scene.add(rim)}
 return scene
}
function floor(scene,color,w=25,d=22){let f=box(scene,0,-.12,0,w,.24,d,color,.04);f.castShadow=false;return f}
function tree(scene,x,z,scale=1){const g=group(scene,x,0,z);g.scale.setScalar(scale);cyl(g,0,.68,0,.11,.17,1.35,'#906348');for(let i=0;i<3;i++){const b=ball(g,(i-1)*.18,1.6+i*.14,0,.60,.65,.60,i%2?'#78c673':'#4da877');b.castShadow=true}}
function academy(scene){
 floor(scene,'#809dcb');for(let x=-7;x<=7;x++)for(let z=-4;z<=4;z++){if((x+z)%2===0)box(scene,x*1.4,.017,z*1.4,1.35,.04,1.35,'#c0e8fe',.025);}
 for(let i=0;i<11;i++){let x=(i-5)*2.2,z=-12-((i*7)%3)*.7,h=3+((i*13)%5);box(scene,x,h/2,z,1.8,h,2.0,['#85a5c8','#b3b8e8','#98c7d9'][i%3],.04);for(let j=0;j<h/1.1;j++)box(scene,x,.7+j*1.05,z+1.02,1.22,.34,.08,'#d2eaf5',.02,.08)}
 box(scene,0,2.6,-6.4,10.8,5.1,.50,'#b5cce9',.14);box(scene,0,5.38,-6.4,11.5,.48,1.25,'#3769a9',.10);
 for(let x of [-4.7,-2.9,2.9,4.7]){box(scene,x,2.40,-5.91,.53,4.55,.72,'#e0ebf5',.07);box(scene,x,.16,-5.91,.87,.32,.94,'#8098bf',.07)}
 box(scene,0,1.58,-5.95,2.1,3.1,.47,'#354b8a',.08);
 for(let x of [-4,-2,2,4])box(scene,x,3.40,-6.08,1.22,1.18,.10,'#6eb7db',.08,.20);
 const h=sign(scene,'AWAKENING','#d5ffff','#364477',3.6,.9);h.position.set(0,4.72,-5.65);
 for(let x of [-5,5]){tree(scene,x,-2.3,1.2);box(scene,x,.20,-2.3,1.4,.4,1.4,'#c3d6dc',.13);for(let i=0;i<5;i++){const b=ball(scene,x+.5*Math.cos(i*1.4),.64,-2.3+.5*Math.sin(i*1.4),.16,.15,.16,'#ffa8c9');}}
 for(let x of [-3.9,3.9]){box(scene,x,.25,1,1.5,.25,2.8,'#8ed0b5',.10)}
 for(let side of [-1,1]){
  let x=side*3.15;box(scene,x,3.35,-5.61,.67,1.66,.14,side<0?'#1d57aa':'#8a39b5',.035);box(scene,x,3.78,-5.50,.37,.08,.08,'#f8dc60',.01,.4);
  for(let i=0;i<6;i++)box(scene,x, .05, 4.2-i*1.04,.09,.025,.71,'#f3c74d',.005,.15);
 }
 for(let i=0;i<7;i++){let x=(i-3)*1.12;box(scene,x,.055,-.9,.67,.06,.11,'#3466b2',.005,.08)}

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
const smooth=(u,a,b)=>ease((u-a)/Math.max(.001,b-a));
const bump=(u,a,b)=>Math.sin(Math.PI*clamp((u-a)/(b-a)))*(u>=a&&u<=b?1:0);
function cutCamera(phase,from,to,target,focus,roll=0){cam(V(...from),V(...to),V(...target),V(...focus),phase,roll)}
function shake(t,a){camera.position.x+=Math.sin(t*48)*a;camera.position.y+=Math.cos(t*39)*a*.6}
function labelFor(s,txt,color,bg,person,w=1.48){let l=sign(s,txt,color,bg,w,.55);l.userData.screenSafe=true;return {l,show:(y=2.94)=>{l.scale.set(w,.55,1);l.position.set(person.root.position.x,y+person.root.position.y,person.root.position.z+.12)}}}
function bloom(s,pos,col,n=34){let g=group(s,...pos),bits=[];for(let j=0;j<n;j++){let b=box(g,0,0,0,.07+(j%4)*.019,.07+(j%3)*.022,.07,col,.006,2);b.castShadow=false;bits.push(b)}
 return (u,amp=1)=>{g.visible=u>0&&u<1;for(let j=0;j<bits.length;j++){const a=j*2.399;const speed=.55+(j%7)*.25;let b=bits[j];b.position.set(Math.cos(a)*u*speed,Math.sin(a*1.7)*u*speed+.6*u,Math.sin(a)*u*speed);b.rotation.set(u*9+j,u*8,u*6);b.scale.setScalar((1-u)*amp+.01)}}}
function crowd(s){const out=[];for(let i=0;i<8;i++){let x=i<4?-3.1-(i%2)*.8:3.15+(i%2)*.8,z=-2.4+Math.floor((i%4)/2)*1.6;let c=character(s,['teacher','kai','nova','hero'][i%4],x,z,0,.82+(i%3)*.06);face(c,x<0?.85:-.85);out.push(c)}return out}
register('Zero hook — recoil and ridicule',()=>{
 const s=makeScene('day');academy(s);let p=pedestal(s,0,-1.15),h=character(s,'hero',0,.65),k=character(s,'kai',-1.48,-.5),n=character(s,'nova',1.48,-.5);let c=crowd(s),l=labelFor(s,'ZERO','#ff4b66','#25152d',h,1.7),burst=bloom(s,[0,2.10,-1.1],'#fbbcff');
 return {s,animate(t,u){
   const shock=smooth(u,.08,.24);h.root.position.set(0,.22*bump(u,.10,.29),.37+.63*shock);face(h,.12*Math.sin(t*3));h.expression(u<.08?'idle':u<.58?'shock':'sad');h.pose(u<.08?'reach':u<.53?'shock':u<.78?'turn':'cry',t);h.head.rotation.y=.55*Math.sin(t*2.1)*shock;h.spine.rotation.x+=.12*Math.sin(t*11)*bump(u,.1,.36);
   face(k,.52);face(n,-.52);k.expression('laugh');n.expression('laugh');k.pose(u>.12?'laugh':'wait',t+.3);n.pose(u>.22?'point':'wait',t+.65);k.root.position.x=-1.6+.25*shock;n.root.position.x=1.6-.23*shock;k.root.position.y=.10*Math.max(0,Math.sin(t*6))*shock;n.root.position.y=.06*Math.max(0,Math.sin(t*7))*shock;
   c.forEach((v,i)=>{v.expression('laugh');v.pose(u>.2?(i%2?'point':'laugh'):'wait',t+i*.37)});
   pulsePedestal(p,t,u>.09);l.show(3.12);l.l.visible=u>.09;l.l.scale.set(1.7*(1+.12*bump(u,.08,.27)),.56,1);burst(clamp((u-.06)*3),1.2);
   if(u<.23){cutCamera(u/.23,[.2,2.35,5.4],[.1,2.55,4.2],[0,1.9,.7],[0,2.26,.7]);shake(t,.045*shock)}
   else if(u<.59){cutCamera((u-.23)/.36,[.08,2.45,4.2],[.1,2.4,3.5],[0,2.25,.75],[0,2.2,.85])}
   else{cutCamera((u-.59)/.41,[0,3.2,6.5],[-.7,2.8,5.7],[0,1.55,.72],[0,1.7,.8],-.035)}
 }}
});
register('Awakening — teacher and queue',()=>{
 const s=makeScene('day');academy(s);let p=pedestal(s,0,-.7),h=character(s,'hero',-1.82,1.72),k=character(s,'kai',-.52,1.8),n=character(s,'nova',1.63,1.62),teach=character(s,'teacher',0,-2.3),c=crowd(s);
 const glow=orbit(s,'#d4aaff',[0,1.82,-.7],19);let card=sign(s,'AGE 12','#fff4bc','#263b82',1.25,.50);card.position.set(0,3.02,-.6);
 return {s,animate(t,u){let q=smooth(u,.26,.77);pulsePedestal(p,t);teach.root.position.z=-2.4+.78*smooth(u,.04,.26);face(teach,.12);teach.expression('talk');teach.pose(u<.26?'walk':'talk',t);h.root.position.set(-1.83+.45*q,0,1.8-.52*q);face(h,-.30);h.expression('idle');h.pose(u>.26&&u<.77?'walk':'wait',t);h.head.rotation.y=.4;k.root.position.z=1.8-1.18*q;face(k,Math.PI-.4);k.pose(u>.27&&u<.76?'walk':'wait',t+.4);n.pose('wait',t+.6);face(n,-.72);c.forEach((a,i)=>a.pose('wait',t+i));glow(t,1.02);card.visible=u>.12&&u<.96;card.position.y=2.95+.10*Math.sin(t*3);
 if(u<.37){cutCamera(u/.37,[4.3,4.15,8.2],[2.9,3.05,6.5],[0,1.8,.1],[0,1.85,.05])}
 else if(u<.69){cutCamera((u-.37)/.32,[2.4,2.45,5.4],[1.1,2.55,5.0],[0,1.85,-.25],[0,2.1,-.28])}
 else{cutCamera((u-.69)/.31,[-3.1,2.8,6.9],[-2.3,2.65,5.5],[-.7,1.6,.9],[-.65,1.9,.7])}
 }}
});
register('Kai and Nova — actual power performances',()=>{
 const s=makeScene('day');academy(s);let p=pedestal(s,0,-1.6),k=character(s,'kai',-.45,.45),n=character(s,'nova',1.45,-.16),h=character(s,'hero',-2.0,-1.45),teach=character(s,'teacher',0,-2.7),c=crowd(s);
 const zap=lightning(s,[-.6,1.8,.66]),a=orbit(s,'#ffbaff',[1.45,1.8,.1],24),eb=bloom(s,[-.45,1.2,.5],'#95f9ff',25),fb=bloom(s,[1.45,.35,0],'#ffc0ff',26);
 const lk=labelFor(s,'LIGHTNING','#8df5ff','#214b75',k,1.85),ln=labelFor(s,'FLIGHT','#fff0ff','#683599',n,1.45);
 return {s,animate(t,u){pulsePedestal(p,t);h.expression('shock');h.pose(u<.70?'shock':'wait',t);face(h,.65);teach.pose('point',t);const hit=smooth(u,.04,.20),take=smooth(u,.34,.65);k.root.position.set(-.45,.36*bump(u,.08,.29),.45+.25*hit);k.expression('laugh');k.pose(u<.07?'brace':u<.32?'power':'laugh',t);k.spine.rotation.z+=.30*bump(u,.09,.28);face(k,-.09);zap(t,u<.48?hit:0);eb(clamp((u-.10)*3.5));lk.show(3.12);lk.l.visible=u<.38;
 n.root.position.set(1.45+.33*take,1.65*take+.13*Math.sin(t*6)*take,-.16+.22*take);n.expression('laugh');n.pose(u<.30?'wait':u<.43?'jump':'fly',t);n.root.rotation.y=.42*Math.sin(t*2)*take;n.spine.rotation.z+=.22*Math.sin(t*4)*take;a(t,take);fb(clamp((u-.31)*3.5));ln.show(2.93);ln.l.visible=u>.38&&u<.80;
 c.forEach((v,i)=>{v.expression('shock');v.pose(i%2?'point':'shock',t+i*.27)});
 if(u<.37){cutCamera(u/.37,[-1.1,1.8,4.8],[-.65,2.2,4.5],[-.42,1.85,.44],[-.42,2.0,.58],-.02);shake(t,.075*bump(u,.07,.27))}
 else if(u<.79){cutCamera((u-.37)/.42,[2.9,2.3,6.1],[2.9,3.65,6.7],[1.45,2.0,.1],[1.72,3.47,.1],.035)}
 else{cutCamera((u-.79)/.21,[-2.4,2.35,3.4],[-1.95,2.28,2.8],[-1.95,1.9,-1.36],[-1.95,2.12,-1.36])}
 }}
});
register('The crystal goes black — walk, touch, recoil, mock',()=>{
 const s=makeScene('day');academy(s);const p=pedestal(s,0,-.45),h=character(s,'hero',-.1,1.85),k=character(s,'kai',-1.55,.1),n=character(s,'nova',1.52,.16),teach=character(s,'teacher',0,-2.2),c=crowd(s);
 const l=labelFor(s,'0 / ZERO','#ff6c75','#241225',h,1.8);const extinguish=bloom(s,[0,1.8,-.45],'#b990f5',31);let dust=bloom(s,[0,.10,1.1],'#d5e9ff',16);
 return {s,animate(t,u){let q=smooth(u,.0,.21),recoil=smooth(u,.23,.39),leave=smooth(u,.73,1);
 h.root.position.set(lerp(-.1,.18,leave),.18*bump(u,.23,.38),lerp(1.82,.66,q)+.73*recoil+.33*leave);face(h,u<.26?Math.PI-.25:Math.PI*(1-smooth(u,.22,.49))+.6*leave);h.expression(u<.25?'idle':u<.54?'shock':'sad');h.pose(u<.15?'walk':u<.25?'reach':u<.43?'shock':u<.72?'cry':'walk',t);h.head.rotation.y=u>.44?-.38:0;
 let black=u>.245;pulsePedestal(p,t,black);p.crystal.scale.setScalar(black?.84:1);extinguish(clamp((u-.21)*3.4),1.4);dust(clamp((u-.23)*4.5));
 k.root.position.x=-1.62+.32*smooth(u,.37,.58);n.root.position.x=1.56-.25*smooth(u,.37,.58);face(k,.66);face(n,-.66);k.expression(black?'laugh':'idle');n.expression(black?'laugh':'idle');k.pose(u>.32?'laugh':'wait',t+.4);n.pose(u>.34?'point':'wait',t+.7);teach.root.position.z=-2.2+.85*smooth(u,.55,.8);teach.expression('angry');teach.pose(u>.59?'point':'wait',t);
 c.forEach((v,i)=>{v.expression(black?'laugh':'idle');v.pose(black?(i%2?'laugh':'point'):'wait',t+i*.37)});
 l.show(3.0);l.l.visible=black&&u<.94;
 if(u<.21){cutCamera(u/.21,[2.0,2.2,4.9],[1.9,2.1,4.3],[.0,1.5,1.0],[.05,1.6,.6])}
 else if(u<.49){cutCamera((u-.21)/.28,[.1,2.4,4.7],[-.25,2.4,4.5],[0,2.2,.85],[0,2.10,1.03]);shake(t,.11*bump(u,.23,.39))}
 else if(u<.74){cutCamera((u-.49)/.25,[.0,2.64,6.45],[.4,2.9,5.8],[0,1.7,.8],[0,1.6,1]);}
 else{cutCamera((u-.74)/.26,[1.2,2.3,5.72],[.5,1.9,5.0],[.0,1.5,1.0],[.2,1.6,1.65],-.07)}
 }}
});
register('Workshop door — follow him and discover the door',()=>{
 const s=makeScene('evening');let w=workshop(s),h=character(s,'hero',-1.23,2.8),g=character(s,'grandpa',.75,-.48,0,1.08);
 const motes=bloom(s,[0,1.8,-3.3],'#b7e8ff',42);
 return {s,animate(t,u){let q=smooth(u,.08,.44),door=smooth(u,.34,.68),follow=smooth(u,.48,.96);
 h.root.position.set(lerp(-1.25,-.55,follow),0,lerp(2.8,-2.25,follow));face(h,Math.PI-.22);h.expression(u>.60?'shock':'idle');h.pose(u<.49?'wait':'walk',t);h.head.rotation.y=-.42*Math.sin(t*2.1);
 g.root.position.set(lerp(.74,.35,q),0,lerp(-.45,-2.62,q));face(g,u<.35?Math.PI-.34:u<.65?Math.PI+.45:.3);g.expression('talk');g.pose(u<.28?'walk':u<.66?'reach':'offer',t);w.hinge.rotation.y=-door*1.54;w.passage.intensity=door*27;motes(clamp((u-.36)*2),.9);
 if(u<.3){cutCamera(u/.3,[2.05,2.3,6.85],[1.6,2.25,5.9],[.1,1.48,-.3],[.15,1.7,-1.35])}
 else if(u<.70){cutCamera((u-.3)/.4,[2.8,2.4,.75],[1.82,2.5,.25],[0,1.7,-3.1],[0,1.7,-3.3],-.035)}
 else{cutCamera((u-.7)/.3,[.95,2.55,2.0],[.45,1.9,.15],[-.2,1.36,-3.2],[-.16,1.7,-3.23])}
 }}
});
register('The truth — grandpa kneels and talks',()=>{
 const s=makeScene('dark');basement(s);let h=character(s,'hero',.98,.68),g=character(s,'grandpa',-1.02,.40,0,1.10),st=stone(s,-.47,1.50,1.1);let warm=new T.PointLight('#ffa459',13,6,2);warm.position.set(-2.3,2.9,2.0);s.add(warm);
 return {s,animate(t,u){const lean=smooth(u,.07,.30);g.root.position.x=-1.04+.28*lean;face(g,.6);g.expression('talk');g.pose(u<.23?'walk':'talk',t);g.spine.position.y=.92-.15*lean;g.spine.rotation.x+=.18;g.head.rotation.y=.22;h.expression(u<.47?'sad':'shock');h.pose(u<.37?'sad':u<.65?'turn':'reach',t);face(h,-.57);h.head.rotation.y=-.16;st.g.rotation.y=t*.9;st.g.position.set(-.48,1.45+.16*smooth(u,.57,.89)+.05*Math.sin(t*5),1.13);st.glow.intensity=6+6*smooth(u,.55,.90);
 if(u<.38){cutCamera(u/.38,[.04,2.5,5.5],[.24,2.25,4.4],[-.05,1.5,.66],[-.12,1.76,.65])}
 else if(u<.70){cutCamera((u-.38)/.32,[-.1,2.3,3.22],[-.18,2.2,3.04],[-.78,1.97,.5],[-.78,2.0,.5],.02)}
 else{cutCamera((u-.7)/.30,[1.3,2.38,3.8],[1.18,2.28,3.3],[.97,1.85,.66],[.96,1.98,.66])}
 }}
});
register('Stone handover — hand reach and magical impact',()=>{
 const s=makeScene('dark');basement(s);let h=character(s,'hero',.94,.66),g=character(s,'grandpa',-.96,.36,0,1.10),st=stone(s,-.42,1.54,1.08);let orb=orbit(s,'#a2faff',[.92,1.45,.62],34),burst=bloom(s,[.52,1.55,1.12],'#baffff',45);let wave=ring(s,'#b6faff',1,.055);wave.rotation.x=Math.PI/2;wave.position.set(.8,.15,.7);
 return {s,animate(t,u){let q=smooth(u,.03,.43),hit=smooth(u,.41,.62),pulse=bump(u,.41,.76);face(g,.56);face(h,-.52+.2*hit);g.expression(u<.40?'talk':'shock');g.pose(u<.40?'offer':'brace',t);h.expression(u<.43?'idle':'shock');h.pose(u<.40?'reach':u<.68?'brace':'shock',t);
 h.root.position.x=.94+.43*hit;h.root.position.y=.18*pulse;h.spine.rotation.x=-.24*pulse;g.root.position.x=-.96-.23*hit;
 st.g.position.set(lerp(-.42,.84,q),lerp(1.52,1.74,q)+.23*pulse,lerp(1.08,1.2,q));st.g.rotation.y=t*2.5;st.glow.intensity=8+20*pulse+12*hit;st.core.scale.setScalar(.15*(1+pulse));wave.visible=hit>.01;wave.scale.setScalar(.1+hit*7);wave.material.opacity=1-hit*.77;orb(t,hit);burst(clamp((u-.40)*2.9),1.5);
 if(u<.37){cutCamera(u/.37,[.04,2.35,4.8],[.10,2.15,4.1],[-.15,1.7,.53],[.05,1.6,.57])}
 else if(u<.56){cutCamera((u-.37)/.19,[.8,1.9,3.1],[.5,1.9,2.8],[.50,1.55,.95],[.72,1.62,1.14]);shake(t,.12*pulse)}
 else{cutCamera((u-.56)/.44,[.7,2.55,5.9],[.5,2.7,5.0],[.5,1.5,.7],[.68,1.87,.72]);shake(t,.08*pulse)}
 }}
});
register('Power outage — city and powerless citizens',()=>{
 const s=makeScene('city');floor(s,'#26304c',32,32);let lights=[];for(let z=-10;z<=2;z+=3)for(let x=-10;x<=10;x+=3){if(Math.abs(x)<1.5)continue;let h=2+((Math.abs(x*7+z*5))%6)*.65;box(s,x,h/2,z,2.35,h,2.52,['#365a86','#3c6388','#596dab'][Math.abs(x+z)%3],.055);for(let a=.7;a<h-.35;a+=.72)for(let v of [-.59,.55]){let win=box(s,x+v,a,z+1.275,.64,.37,.065,'#92dfff',.02);win.material=win.material.clone();win.material.emissive.set('#97ebff');win.material.emissiveIntensity=2;lights.push(win)}}
 box(s,0,.04,-4,2.6,.06,25,'#202741');for(let i=-12;i<6;i++)box(s,0,.09,i*1.3,.12,.015,.64,'#f4d371',.01);
 let wave=ring(s,'#b1eeff',1,.12);wave.rotation.x=Math.PI/2;wave.position.set(0,.20,-3);let flyer=character(s,'nova',.1,-.1,1.7,.95),spark=character(s,'kai',-.63,1.1,0,.9),electric=lightning(s,[-.63,1.2,1.2]),mystic=orbit(s,'#f3b2ff',[.2,1.8,-.1],24);let c1=labelFor(s,'FLIGHT','#ffe1ff','#663fa6',flyer,1.3),c2=labelFor(s,'OFFLINE','#ff7181','#2f1d30',spark,1.6);
 return {s,animate(t,u){let q=smooth(u,.03,.66);wave.scale.setScalar(.1+q*15);wave.material.opacity=1-q*.85;lights.forEach((m,i)=>{let off=q>.10+(i%17)*.029;m.material.emissiveIntensity=off?.015:2;m.material.color.set(off?'#28324b':'#94edff')});let fall=smooth(u,.48,.76);flyer.root.position.y=1.72*(1-fall)+.13*bump(u,.76,.88);flyer.expression(u>.48?'shock':'laugh');flyer.pose(u<.46?'fly':u<.76?'shock':'brace',t);flyer.root.rotation.z=.41*bump(u,.48,.76);spark.expression(u>.48?'shock':'laugh');spark.pose(u>.48?'shock':'power',t);electric(t,u>.46?0:1);mystic(t,u>.46?0:.9);c1.show(2.95);c1.l.visible=u<.47;c2.show(2.87);c2.l.visible=u>.65;
 if(u<.38){cutCamera(u/.38,[7.4,8.8,12.6],[5.8,7.8,10],[0,1,-4.6],[0,1.4,-4.8],-.04)}
 else{cutCamera((u-.38)/.62,[1.5,3.0,6.7],[.8,2.4,5.9],[.0,2.1,.3],[0,1.5,.4]);shake(t,.07*bump(u,.48,.76))}
 }}
});
register('Source revealed — hero discovers control',()=>{
 const s=makeScene('dark');basement(s);let h=character(s,'hero',0,.75),g=character(s,'grandpa',-1.45,-.30,0,1.10),st=stone(s,0,1.68,1.14),a=orbit(s,'#a5fbff',[0,1.4,.76],37),burst=bloom(s,[0,1.55,.8],'#9cfaff',38),label=labelFor(s,'SOURCE','#afffff','#0e385d',h,1.9);const lightningFX=lightning(s,[0,1.52,.95]);
 return {s,animate(t,u){let q=smooth(u,.16,.55);h.root.position.y=.48*q+.09*Math.sin(t*5)*q;h.expression(u<.18?'shock':u<.70?'power':'angry');h.pose(u<.14?'brace':u<.32?'jump':'power',t);h.root.rotation.y=.35*Math.sin(t*2)*q;h.spine.rotation.z+=.22*Math.sin(t*3)*q;g.expression('shock');g.pose(u>.21?'brace':'talk',t);g.root.position.x=-1.45-.33*q;face(g,.58);st.g.rotation.y=t*2.0;st.g.position.y=1.65+.48*q+.07*Math.sin(t*6);st.glow.intensity=10+22*q;a(t,1.2*q+.15);burst(clamp((u-.14)*2.0),1.4);lightningFX(t,u>.18?1:0);label.show(3.05);label.l.visible=u>.21;
 if(u<.27){cutCamera(u/.27,[.14,2.25,4.5],[0,2.22,3.55],[0,1.88,.74],[0,2.1,.75])}
 else if(u<.69){cutCamera((u-.27)/.42,[1.5,1.75,6.2],[-1.0,2.5,6.1],[0,2.24,.75],[0,2.3,.72],.02);shake(t,.03)}
 else{cutCamera((u-.69)/.31,[.1,2.9,4.75],[0,2.85,4.05],[0,2.6,.74],[0,2.61,.74])}
 }}
});
register('Source found — guards charge and grandpa shields him',()=>{
 const s=makeScene('dark');basement(s);let h=character(s,'hero',.65,1.18),g=character(s,'grandpa',-.80,.42,0,1.10),st=stone(s,.55,1.61,1.54);let guard1=character(s,'guard',-.60,-4.30,0,1.17),guard2=character(s,'guard',.64,-4.45,0,1.17);let alert=sign(s,'SOURCE FOUND','#ff6578','#460d26',2.3,.62);alert.position.set(0,3.70,-1.4);alert.userData.screenSafe=true;let rl=new T.PointLight('#ff304b',34,9,2);rl.position.set(0,2.2,-2.65);s.add(rl);
 return {s,animate(t,u){const reveal=smooth(u,.23,.73),panic=smooth(u,.49,.81);rl.intensity=8+20*(.5+.5*Math.sin(t*7));alert.position.set(0,3.70,-1.4);alert.scale.set(2.3,.62,1);alert.visible=u>.11&&u<.82;alert.material.opacity=.8+.2*Math.sin(t*7);st.glow.color.set('#ff4455');st.core.material=mat('#ff4455',0,.6,2);st.glow.intensity=14+10*bump(u,.08,.25);st.g.rotation.y=t*2;
 guard1.root.position.z=-4.3+reveal*3.38;guard2.root.position.z=-4.45+reveal*3.02;guard1.pose(u<.75?'run':'defend',t*1.45);guard2.pose(u<.76?'run':'defend',t*1.45+.37);guard1.root.position.y=.08*Math.abs(Math.sin(t*13))*reveal;guard2.root.position.y=.08*Math.abs(Math.cos(t*13))*reveal;
 h.root.position.x=.65+.38*panic;h.root.position.z=1.18+.35*panic;face(h,-.22*Math.sin(t*5)-1.55*panic);h.expression('fear');h.pose(u<.32?'shock':u<.7?'turn':'brace',t);g.root.position.x=-.80+.67*panic;g.root.position.z=.42+.45*panic;face(g,Math.PI*panic);g.expression('fear');g.pose(u<.40?'shock':'defend',t); 
 if(u<.25){cutCamera(u/.25,[.62,2.15,3.75],[.52,2.04,3.25],[.55,1.63,1.4],[.55,1.63,1.4]);shake(t,.055*bump(u,.08,.25))}
 else if(u<.64){cutCamera((u-.25)/.39,[.2,2.45,5.6],[-.22,2.5,4.6],[0,2.0,-2.2],[0,2.0,-.96],-.035)}
 else{cutCamera((u-.64)/.36,[2.6,2.5,6.95],[2.2,2.3,5.0],[.20,1.9,.2],[.4,1.98,1.25],.035);shake(t,.032)}
 }}
});
let active=null;let shotData=new Map();
function get(i){if(!shotData.has(i))shotData.set(i,shots[i].build());return shotData.get(i)}
window.renderShot=(i,t,u)=>{let shot=get(i);shot.animate(t,clamp(u));camera.updateMatrixWorld(true);shot.s.traverse(obj=>{
 if(!obj.userData.screenSafe||!obj.visible)return;
 const pos=obj.position.clone(),view=pos.clone().applyMatrix4(camera.matrixWorldInverse),d=-view.z;
 if(d<=0)return;
 const h=d*Math.tan(camera.fov*Math.PI/360),w=h*camera.aspect;
 const halfW=obj.scale.x/(2*w),halfH=obj.scale.y/(2*h);
 const ratio=Math.min(1,.72/halfW,.18/halfH);
 const q=pos.project(camera),x=clamp(q.x,-.92+halfW*ratio,.88-halfW*ratio),y=clamp(q.y,-.68+halfH*ratio,.86-halfH*ratio);
 obj.scale.x*=ratio;obj.scale.y*=ratio;obj.position.copy(new T.Vector3(x,y,q.z).unproject(camera));
 });r.render(shot.s,camera);};
window.getShotNames=()=>shots.map(x=>x.name);
window.capture=()=>r.domElement.toDataURL('image/jpeg',.94).split(',')[1];
window.studioStatus=()=>({shots:shots.length,w:W,h:H,webgl:r.getContext().getParameter(r.getContext().RENDERER)});
window.renderShot(0,0,0);window.ready=true;
