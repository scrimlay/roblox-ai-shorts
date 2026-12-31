// ---------- 011 LIAR: body parts that grow, wobble and drag behind ----------
const vcM=(rough=.55)=>new T.MeshStandardMaterial({vertexColors:true,roughness:rough,side:T.DoubleSide}),Zx=V(0,0,1),Xx=V(1,0,0)
// bendy tube: colour cf(s,angle), radius rf(s,angle). bend() curls it in its own XY plane, path() takes any curve
function tube(p,{L=3,n=22,m=12,rf,cf,rough}){
 let g=G(p,0,0,0),N=(n+1)*m,geo=new T.BufferGeometry(),pos=new Float32Array(N*3),col=new Float32Array(N*3),ix=[],c=new T.Color()
 for(let a=0;a<=n;a++)for(let b=0;b<m;b++){let k=a*m+b;c.set(cf(a/n,b/m*TAU));col.set([c.r,c.g,c.b],k*3);if(a<n){let d=a*m+(b+1)%m;ix.push(k,d,k+m,d,d+m,k+m)}}
 geo.setAttribute('position',new T.BufferAttribute(pos,3));geo.setAttribute('color',new T.BufferAttribute(col,3));geo.setIndex(ix)
 let o=mesh(g,0,0,0,geo,vcM(rough));o.frustumCulled=false;let end=G(g,0,0,0),Pn=Array.from({length:n+1},()=>V()),Tn=V(),Nn=V(),Bn=V(),stuck=[]
 const path=(f,ref=Zx)=>{for(let a=0;a<=n;a++)Pn[a].set(...f(a/n))
  for(let a=0;a<=n;a++){Tn.copy(Pn[min(n,a+1)]).sub(Pn[max(0,a-1)]).normalize();Nn.crossVectors(Tn,ref).normalize();Bn.crossVectors(Nn,Tn);for(let b=0;b<m;b++){let q=b/m*TAU,r=rf(a/n,q),k=(a*m+b)*3,x=cos(q)*r,z=sin(q)*r;pos[k]=Pn[a].x+Nn.x*x+Bn.x*z;pos[k+1]=Pn[a].y+Nn.y*x+Bn.y*z;pos[k+2]=Pn[a].z+Nn.z*x+Bn.z*z}
   for(let[q,s,u2]of stuck)if(s==a){let r=rf(a/n,u2)*.92;q.position.copy(Pn[a]).addScaledVector(Nn,cos(u2)*r).addScaledVector(Bn,sin(u2)*r);q.quaternion.setFromUnitVectors(Zx,V().copy(Nn).multiplyScalar(cos(u2)).addScaledVector(Bn,sin(u2)))}
   if(a==n){end.position.copy(Pn[n]);end.quaternion.setFromUnitVectors(V(0,1,0),Tn)}}
  geo.attributes.position.needsUpdate=true;geo.computeVertexNormals()}
 const bend=({a0=0,curl=0,amp=.25,w=4,ph=0,z=.12,len=1,tight=0}={})=>{let x=0,y=0,l=L*len/n,pp=[[0,0,0]];for(let a=1;a<=n;a++){let q=a/n,th=a0+curl*q+tight*q*q*q+amp*q*sin(t*w-q*4+ph);x+=sin(th)*l;y+=cos(th)*l;pp.push([x,y,z*q*sin(t*w*.8-q*3+ph+1)*L])}path(q=>pp[round(q*n)])}
 return{g,o,end,path,bend,stick:(ob,s,a)=>stuck.push([ob,round(s*n),a])}}
const round=Math.round,taper=(a,b,k=1)=>s=>b+(a-b)*pow(1-s,k)
// eyeball looking along +z
function eyeball(p,r,iris=0x2fae6a,lid=0xf6bd95){let g=G(p,0,0,0);ball(g,0,0,0,r*2,r*2,r*2,mat(0xffffff,.2));let e=G(g,0,0,0);let a=cyl(e,0,0,r*.93,r*.55,r*.12,mat(iris,.3),r*.46);a.rotation.x=PI/2;let b=cyl(e,0,0,r*.99,r*.3,r*.12,mat(0x0c0a10,.2),r*.26);b.rotation.x=PI/2;ball(e,-r*.2,r*.24,r*1.02,r*.22,r*.22,r*.12,basic(0xffffff))
 let hs=new T.SphereGeometry(r*1.07,20,10,0,TAU,0,PI/2),m=mat(lid,.7);m.side=T.DoubleSide;let up=mesh(g,0,0,0,hs,m),dn=mesh(g,0,0,0,hs,m)
 g.look=(x,y,shut=0)=>{e.rotation.set(-y,x,0);up.rotation.x=lerp(-.75,.12,shut);dn.rotation.x=PI+lerp(.75,-.05,shut)};g.look(0,0);return g}
const flat=(pts,d=.08,k=1)=>{let h=new T.Shape();h.moveTo(...pts[0]);for(let q of pts.slice(1))q.length==2?h.lineTo(...q):h.bezierCurveTo(...q);return new T.ExtrudeGeometry(h,{depth:d,bevelEnabled:true,bevelSize:.05,bevelThickness:.04,bevelSegments:2,curveSegments:14})}
const earG=flat([[0,.55],[.5,1.15,1.5,1.1,1.75,.3],[1.9,-.4,1.3,-1.25,.8,-1.2],[.45,-1.1,.35,-.7,0,-.5]],.09),earIn=flat([[.2,.4],[.6,.85,1.3,.8,1.5,.25],[1.6,-.3,1.15,-.95,.8,-.92],[.55,-.85,.5,-.5,.2,-.35]],.02)
const wingUp=flat([[0,0],[.3,1.1,1.5,1.8,1.95,1.3],[2.2,.8,1.5,-.1,0,0]],.03),wingLo=flat([[0,0],[1,.05,1.6,-.4,1.25,-1],[.9,-1.5,.2,-.8,0,0]],.03)
const finG=flat([[-.7,0],[-.4,.9,.1,1.4,.75,1.5],[.45,.9,.5,.4,.7,0]],.12)
const dragG=flat([[0,0],[.3,.9,.8,1.6,1.5,1.9],[2.3,1.9],[2.9,1.2,3.1,.6,3.2,-.3],[2.7,-.1,2.4,-.2,2.2,-.7],[1.8,-.35,1.5,-.4,1.2,-.85],[.9,-.4,.5,-.4,0,-.5]],.03)
const pince=flat([[-.05,0],[-.75,.3,-.8,1.2,-.05,1.75],[-.2,1.2,-.12,.9,.02,.75],[.1,.5,.1,.2,.1,0]],.3)
const featherT=paint(128,512,c=>{c.clearRect(0,0,128,512);stroke(c,'M64 512V90','#c8b25a',6);for(let k=0;k<44;k++){let y=500-k*9,w=16+34*sin(k/44*PI*.8);stroke(c,`M64 ${y}q${-w*.6} -8 ${-w} -28M64 ${y}q${w*.6} -8 ${w} -28`,k%2?'#1f9a63':'#36b98a',4)}dot(c,64,82,58,76,'#2aa15e');dot(c,64,84,46,60,'#e2b13c');dot(c,64,90,36,46,'#19b5c9');dot(c,64,98,24,30,'#1b2a86');dot(c,64,106,11,13,'#0a0f35')})
const cols={tent:[[0x9b4fd0,0xffb3d9],[0x2fa7a0,0xffe3a8],[0xe0563c,0xffd9b0],[0x4c8a2f,0xf2f0a0],[0x3b62c9,0xbfe4ff],[0xe858a0,0xfff0f6]]}
const make={
 tent(p,n,o){let[a,b]=cols.tent[n%6],L=o.L||4.2,R=o.R||.36,u=tube(p,{L,n:26,rf:(s,q)=>taper(R,.05,.8)(s)*(1+.06*sin(s*40)),cf:(s,q)=>cos(q)>.35?b:(floor(s*13)%3==0?rgb(a).multiplyScalar(.72).getHex():a),rough:.35});for(let k=0;k<9;k++)for(let j of[-1,1]){let r=.17*(1-k/11)*R/.36,h=G(u.g,0,0,0);let w=mesh(h,0,0,.02,new T.TorusGeometry(r*.6,r*.35,6,12),mat(0xffe6f2,.5),false);u.stick(h,.06+k*.1,j*.55)}return u},
 trunk(p){return tube(p,{L:2.6,n:22,rf:s=>taper(.34,.17)(s)*(1+.05*sin(s*70)),cf:s=>floor(s*22)%2?0x9aa3b5:0x8b94a8})},
 fox(p){return tube(p,{L:3.6,n:24,m:16,rf:(s,q)=>(.14+.62*pow(sin(PI*min(1,s*.93+.03)),.9))*(1+.1*sin(q*8+s*22))*(s>.98?.3:1),cf:(s,q)=>s>.72+.05*sin(q*6)?0xfff4e2:(sin(q*8+s*22)>.3?0xf58a2c:0xe06a18),rough:.95})},
 eye(p,n,o){let u=tube(p,{L:o.L||1.35,n:12,m:10,rf:s=>.13+.03*sin(s*26),cf:s=>o.c||0xf6bd95});u.eye=eyeball(u.g,.42,[0x2fae6a,0x3b8ee0,0xd98a1f,0xb04ad0][n%4],o.c||0xf6bd95);return u},
 claw(p,n,o){let u=tube(p,{L:o.L||2.2,n:14,rf:s=>.2+.1*abs(sin(s*PI*4)),cf:s=>floor(s*8)%2?0xe0402e:0xc43020});let h=G(u.end,0,.1,0);h.scale.setScalar(o.s||1);let m=mat(0xe8452f,.35);u.a=G(h,.06,0,-.15);u.b=G(h,-.06,0,-.15);mesh(u.b,0,0,0,pince,m);let q=mesh(u.a,0,0,.3,pince,m);q.rotation.y=PI;ball(h,0,-.02,0,.75,.5,.6,m);for(let g of[u.a,u.b])for(let k=0;k<3;k++)ball(g,g==u.b?-.06:.06,.65+k*.3,0,.14,.14,.2,0xfff0d8);return u},
 ears(p){let g=G(p,0,0,0);g.e=[-1,1].map(j=>{let h=G(g,j*.62,.1,-.1);h.scale.x=j;let m=mat(0x98a2b8,.85);m.side=T.DoubleSide;let i=mat(0xf5a3b5,.8);i.side=T.DoubleSide;mesh(h,0,0,-.05,earG,m);mesh(h,0,0,.06,earIn,i);return h});return{g}},
 bunny(p,n){let u=tube(p,{L:2.0,n:14,rf:(s,q)=>(.12+.24*sin(PI*min(1,s*.9+.12)))*(s>.99?.2:1),cf:(s,q)=>sin(q)>.45&&s>.08&&s<.9?0xffa3bd:0xfaf6f0,rough:.95});return u},
 arm(p,n,o){let g=G(p,0,0,0),a=cast[o.id].arms[o.k||0].clone(true);a.position.set(0,0,0);a.rotation.set(0,0,0);g.add(a);return{g,a}},
 fly(p,n){let g=G(p,0,0,0),m=[mat(0xff9a3c,.6),mat(0x7a55d8,.6),mat(0xffe07a,.6)];m.forEach(x=>x.side=T.DoubleSide);g.w=[-1,1].map(j=>{let h=G(g,j*.1,0,0);h.scale.x=j;mesh(h,0,0,0,wingUp,m[0]);let i=mesh(h,.25,.12,.03,wingUp,m[1]);i.scale.set(.68,.68,1);let q=mesh(h,0,0,0,wingLo,m[1]);let q2=mesh(h,.2,-.12,.03,wingLo,m[0]);q2.scale.set(.6,.6,1);for(let[x,y]of[[1.35,1.05],[.95,.75],[.8,-.6]])ball(h,x,y,.09,.26,.26,.05,m[2]);return h});return{g}},
 antler(p){let g=G(p,0,0,0),m=mat(0x8a5a34,.8),m2=mat(0xf0dcb8,.8);for(let j of[-1,1]){let P=[[0,0,0],[j*.8,.5,0],[j*1.45,1.2,.1],[j*1.55,2.2,.2]];for(let k=0;k<3;k++){beam(g,P[k],P[k+1],.24-.04*k,m);ball(g,...P[k+1],.27-.04*k,.27-.04*k,.27-.04*k,m)}for(let[a,b]of[[[j*.8,.5,0],[j*.75,1.5,.25]],[[j*1.45,1.2,.1],[j*2.2,1.7,.2]],[[j*1.2,.9,.05],[j*1.1,2.0,.35]]]){beam(g,a,b,.15,m);ball(g,...b,.2,.26,.2,m2)}ball(g,...P[3],.2,.3,.2,m2)}return{g}},
 horn(p){return tube(p,{L:1.7,n:16,rf:s=>taper(.27,.02)(s)*(1+.12*sin(s*50)),cf:s=>floor(s*8)%2?0xffd9f0:0xffc53d,rough:.25})},
 beak(p){let g=G(p,0,0,0),m=mat(0xffa51f,.4);g.u=ball(g,0,.05,.42,.95,.24,1.05,m);g.l=G(g,0,-.06,0);ball(g.l,0,-.05,.36,.8,.18,.9,mat(0xe8860f,.4));for(let j of[-1,1])ball(g,j*.12,.16,.62,.06,.05,.1,0x6a3a08);return{g}},
 fin(p){let g=G(p,0,0,0),o=mesh(g,0,0,0,finG,mat(0x5b7f9e,.4));o.rotation.y=PI/2;return{g}},
 dragon(p){let g=G(p,0,0,0),m=mat(0xd83a3a,.55),b=mat(0x7a1626,.6);m.side=T.DoubleSide;g.w=[-1,1].map(j=>{let h=G(g,j*.15,0,0);h.scale.x=j;mesh(h,0,0,0,dragG,m);for(let q of[[3.2,-.3],[2.2,-.7],[1.2,-.85]])beam(h,[1.5,1.9,.06],[...q,.06],.09,b);beam(h,[0,0,.06],[1.5,1.95,.06],.17,b);beam(h,[1.5,1.9,.06],[2.35,1.95,.06],.13,b);return h});return{g}},
 peacock(p){let g=G(p,0,0,0),m=new T.MeshStandardMaterial({map:featherT,transparent:true,alphaTest:.35,side:T.DoubleSide,roughness:.6}),fg=new T.PlaneGeometry(1.15,4.2);fg.translate(0,2.1,0);g.f=Array.from({length:15},(_,k)=>mesh(g,0,0,-.02*k,fg,m));return{g}},
 leg(p,n){let u=tube(p,{L:4,n:22,rf:s=>s<.3?lerp(.42,.16,s/.3):.13+.03*sin(s*60)+.05*exp(-pow((s-.52)*14,2)),cf:s=>s<.28?0xfff2dc:floor(s*30)%2?0xffa51f:0xf08c10});u.foot=G(p,0,0,0);for(let k=-1;k<=1;k++){beam(u.foot,[0,.12,0],[k*.55,.09,1.0-.2*abs(k)],.18,0xffa51f);ball(u.foot,k*.55,.1,1.05-.2*abs(k),.2,.18,.36,0x5a3414)}beam(u.foot,[0,.12,0],[0,.09,-.5],.16,0xffa51f);return u},
 head(p,n,o){let g=G(p,0,0,0),src=cast[o.id],h=src.head.clone(true);h.position.set(0,.61,0);h.rotation.set(0,0,0);g.add(h);let i=src.head.children.indexOf(src.mask),k=h.children[i];k.material=src.mask.material.clone();let nk=ball(g,0,.05,0,.7,.7,.7,src.skin);if(o.bald){let r=src.head.children.indexOf(src.hair.root);h.children[r].visible=false}return{g,h,mask:k}}
}
const PP={}
// gr(id, kind, slot, on 'body'|'head'|'hat', [x,y,z], [rx,ry,rz], size, options) -> part, already posed
function gr(id,kind,n,on,atW,rot,k=1,o={}){
 let key=id+kind+n,p=cast[id],P=PP[key];if(!P){P=PP[key]=make[kind](on=='head'?p.head:on=='hat'?p.hair.hat:p.body,n,{id,...o});P.ph=n*1.9+id*.7}
 P.g.visible=k>.02;if(P.foot)P.foot.visible=k>.02;if(!P.g.visible)return P
 P.g.position.set(...atW);P.g.rotation.set(...rot,'YXZ');P.g.scale.setScalar(k);let ph=P.ph+(o.ph||0),w=o.w||4
 if(kind=='tent'||kind=='trunk'||kind=='fox'||kind=='horn'||kind=='bunny')P.bend({a0:o.a0||0,curl:o.curl??(kind=='horn'?.25:1.4),amp:o.amp??({fox:.35,horn:0,bunny:.3}[kind]??.45),w,ph,z:kind=='horn'?0:o.z??.1,tight:o.tight||0,len:o.len||1})
 if(kind=='eye'){P.bend({a0:o.a0||0,curl:o.curl??.35,amp:.3,w:w*.9,ph,z:.1});P.eye.position.copy(P.end.position);let b=((t*.9+ph)%2.9<.12)?1:0;P.eye.look((o.gx||0)+.35*sin(t*1.3+ph),(o.gy||0)+.2*sin(t*1.9+ph*2),o.shut??b);P.eye.rotation.set(o.ex||0,(o.ey||0)-rot[1],.12*sin(t*3+ph))}
 if(kind=='claw'){P.bend({a0:o.a0||0,curl:o.curl??.8,amp:.25,w,ph,z:.08});let s=o.snap??abs(sin(t*6+ph));P.a.rotation.z=-.08-.5*s;P.b.rotation.z=.08+.5*s}
 if(kind=='ears')P.g.e.forEach((h,j)=>{let f=o.flap??.35;h.rotation.set(0,(2*j-1)*(.35+f*sin(t*(o.w||5)+j*.5)),(2*j-1)*.12*sin(t*3+j))})
 if(kind=='arm'){P.a.rotation.set(-(o.arm??.3)+.06*sin(t*3+ph),0,(o.out??.5)+.05*sin(t*2.6+ph),'YZX')}
 if(kind=='fly'||kind=='dragon')P.g.w.forEach((h,j)=>{let f=o.flap??.5;h.rotation.set(0,(2*j-1)*((o.fold??.35)+f*sin(t*(o.w||7))),(2*j-1)*(o.droop||0))})
 if(kind=='antler')P.g.rotation.z+=.03*sin(t*4)
 if(kind=='beak')P.g.l.rotation.x=(o.quack??.25)*(1+sin(t*11))
 if(kind=='peacock')P.g.f.forEach((f,j)=>{let a=(j-7)/7;f.rotation.set(-.12+.04*sin(t*5+j),0,-a*1.45*(o.fan??1)+.025*sin(t*4+j*.6));f.scale.setScalar(.85+.15*cos(a*1.5))})
 if(kind=='head'){let e=face(id,o.e||'still',o.lip||0,(t+n*.9)%3.1<.12,o.gz||0,o.tear?1+floor(t*5+n)%4:0);P.mask.material.map=e;P.h.rotation.set((o.nod||0)+.08*sin(t*4+ph),(o.yaw||0)+.12*sin(t*2.4+ph),.08*sin(t*3+ph))}
 return P}
// birdy legs that lift a character by h (body units)
function birdLegs(id,h,k,ph=0){let p=cast[id];p.legs.forEach(l=>l.visible=k<.05);[-1,1].forEach((j,n)=>{let P=gr(id,'leg',n,'body',[0,0,0],[0,0,0],1),st=sin(ph+n*PI),lift=max(0,cos(ph+n*PI))*.8*(ph?1:0),X=j*.55,H=h+2,fy=-H+lift,fz=st*(ph?1.3:0)+(n?.25:-.1);P.g.visible=k>.05;P.foot.visible=k>.05;P.path(s=>[X*(1+.35*s),lerp(0,fy+.15,s),lerp(0,fz,s)-1.0*sin(PI*min(1,s*1.0))*(H/7)],Xx);P.foot.position.set(X*1.35,fy,fz);P.foot.rotation.set(lift*.5,j*.2,0)})}
const hideParts=()=>{for(let q of Object.values(PP)){q.g.visible=false;if(q.foot)q.foot.visible=false}for(let p of cast)p.legs.forEach(l=>l.visible=true)}

// ---------- the coat ----------
const coatM=mat(0xe5a51c,.92,0,paint(256,256,c=>{c.fillStyle='#fff';c.fillRect(0,0,256,256);for(let k=0;k<9;k++){stroke(c,`M${k*32} 0V256`,'#c98a2455',7);stroke(c,`M0 ${k*32}H256`,'#fff3c855',5)}grain(c,256,256,22)}))
const coats={};for(let id of[15,16]){let p=cast[id],L=[],k=id==15?1:.8,furr=mat(0xfff3dc,1);
 L.push(box(p.body,0,1.0,0,2.24,2.1,1.26,coatM,.1));let sk=G(p.body,0,.12,0);let o=mesh(sk,0,id==15?-.78:-.45,0,new T.CylinderGeometry(.98,id==15?1.55:1.28,id==15?1.65:1.0,4,1),coatM);o.rotation.y=PI/4;o.geometry.rotateY(0);o.scale.set(1.12,1,.78);o.rotation.y=0;o.geometry=o.geometry.clone().rotateY(PI/4);L.push(sk)
 for(let j of[0,1]){L.push(box(p.arms[j],0,id==15?-.92:-.6,0,1.24,id==15?2.1:1.5,1.24,coatM,.12));L.push(box(p.arms[j],0,id==15?-1.9:-1.3,0,1.34,.34,1.34,furr,.12))}
 for(let q=0;q<9;q++){let a=q*TAU/9;L.push(ball(p.body,.72*sin(a),2.03,.6*cos(a),.62,.42,.5,furr))}
 for(let q=0;q<4;q++)L.push(ball(p.body,0,1.55-q*.5,.66,.24,.24,.12,0x7a3d1c));for(let j of[-1,1])L.push(box(p.body,j*.62,.55,.65,.6,.55,.1,mat(0xc98a16,.9),.03))
 L.sk=sk;coats[id]=L}
function coat(id,on,swing=0){coats[id].forEach(o=>o.visible=on);coats[id].sk.rotation.set(.07*sin(t*7)*swing,0,.05*sin(t*7+1)*swing+.015*sin(t*2.4))}

// ---------- the cast ----------
const O=15,M=16,Z=17
function olive(x,z,yaw,e,q={}){let p=A(O,x,z,yaw,e,q);coat(O,q.coat!==false,q.stride?1:.25);return p}
// Mum's nine, in the order she earned them. n = how many so far (fraction = the last one still popping)
function mum(x,z,yaw,e,q={},n=9){let p=A(M,x,z,yaw,e,q);coat(M,!!q.coat,q.stride?1:.2);let g=k=>max(0,min(1.35,n-k+1)),w=q.wave||0,W=3.6+w*4,ex=q.ex||0
 gr(M,'tent',0,'body',[-.75,.85,-.45],[0,0,0],min(1,g(1)),{a0:(q.ta??-1.9)+.7*w,curl:q.tc??1.5,amp:.35+.3*w,w:W,tight:1.2})
 gr(M,'fox',0,'body',[.25,.1,-.55],[0,-.25,0],g(2),{a0:1.75-.3*w,curl:-1.9,amp:.3+.3*w,w:W})
 for(let j of[0,1])gr(M,'eye',j,'head',[(j?1:-1)*.52,.62,.32],[0,0,0],g(3+j),{a0:j?.75:-.75,curl:j?-.5:.5,gx:q.gx2||0,gy:q.gy2||0,shut:q.shut,ex})
 gr(M,'claw',0,'body',[.95,1.75,-.35],[0,0,0],g(5),{a0:.95-.3*w,curl:-.8,w:W,s:1.05})
 gr(M,'ears',0,'head',[0,0,0],[0,0,0],g(6),{flap:q.flap??.25+.3*w,w:4+w*5})
 for(let j of[0,1])gr(M,'arm',j,'body',[(j?1:-1)*1.25,.95,.12],[0,j?0:PI,0],.82*g(7+j),{k:1,arm:(j?1:-1)*(q.a2?.[j]??.35+.2*sin(t*W+j)*w),out:(q.o2?.[j]??.75+1.3*w+.35*w*sin(t*9+j))})
 gr(M,'fly',0,'body',[0,1.35,-.62],[0,0,0],1.05*g(9),{flap:q.wf??.25+.35*w,w:5+4*w,droop:q.droop??-.15,fold:.15})
 gr(M,'antler',0,'head',[0,1.35,.1],[0,0,0],1.6*g(10))
 return p}
function mayor(x,z,yaw,e,q={}){return A(Z,x,z,yaw,e,{out:[.12,.12],...q})}
// what was under the hat: 41 parts. q = 0..1
function forty(q,fl=0){if(q<=0)return;let k=(a,s=1)=>s*max(0,pop(0,(q-a)*1.6)),b='body',h='head'
 for(let n=0;n<14;n++){let a=n*TAU/14,r=n%2;gr(Z,'tent',n,r?b:h,r?[.75*sin(a),.9+.5*cos(a),-.35]:[.45*sin(a*1.03),.55,.4*cos(a)-.15],[0,(n%5-2)*.35,0],k(.02*n,1.05),{L:4.6,a0:r?(sin(a)>0?1:-1)*(1.1+.25*(n%3)):sin(a)*1.3,curl:(sin(a)>=0?1:-1)*(n%3?-1.2:1.3),tight:(n%2?2:-2),amp:.5,w:5})}
 for(let n=0;n<8;n++){let a=(n-3.5)*.36;gr(Z,'eye',n,h,[.5*sin(a*1.4),.6,.15],[0,0,0],k(.05+.03*n,.95),{L:1.5+.7*(n%3),c:[0x8bd35a,0xffc9a8,0x9b6ae0][n%3],a0:a,curl:-a*.4,gy:-.15})}
 for(let n=0;n<4;n++){let j=n%2?1:-1;gr(Z,'head',n,b,[j*(1.25+.25*(n>1)),1.95-(n>1?1.3:0),n>1?.15:-.1],[0,j*.3,-j*(n>1?1.15:.6)],k(.1+.05*n,n>1?.62:.8),{bald:1,e:['laugh','cry','wide','rage'][n],tear:n==1})}
 for(let n=0;n<4;n++){let j=n%2?1:-1;gr(Z,'claw',n,b,[j*.9,1.7-.9*(n>1),-.4],[0,0,0],k(.12+.03*n,1.1),{a0:j*(.75+.7*(n>1)),curl:-j*.8,L:2.8})}
 for(let n=0;n<4;n++){let j=n%2?1:-1;gr(Z,'arm',n,b,[j*1.2,1.25-.55*(n>1),-.2],[0,j>0?0:PI,0],k(.2,.85),{k:1,arm:.4*j*sin(t*8+n),out:1.5+.5*(n>1?-1:1)+.5*sin(t*9+n)})}
 gr(Z,'peacock',0,b,[0,.6,-.95],[0,0,0],k(.08,1.25),{});gr(Z,'antler',0,h,[0,.6,0],[0,0,0],k(.16,1.2));gr(Z,'dragon',0,b,[0,1.4,-.7],[0,0,0],k(.1,1.2),{flap:.35,w:9});gr(Z,'fox',0,b,[.4,.1,-.6],[0,0,0],k(.2),{a0:1.9,curl:-1.6});gr(Z,'ears',0,h,[0,0,0],[0,0,0],k(.14,.95),{flap:.5,w:12});gr(Z,'beak',0,h,[0,-.13,.62],[0,0,0],k(.25,.85),{});gr(Z,'horn',0,h,[0,.5,.45],[.5,0,0],k(.22));return}
// Olive's ten. n as for Mum
function lies(n,q={}){let g=k=>max(0,min(1.35,n-k+1)),w=q.w||5
 gr(O,'horn',0,'head',[0,.72,.62],[.45,0,0],g(1),{})
 for(let j of[0,1])gr(O,'tent',j,'body',[(j?1:-1)*.8,1.1,-.55],[0,0,0],g(2+j),{L:4.2,a0:(j?1:-1)*1.25,curl:(j?-1:1)*1.5,tight:(j?1:-1)*2.4,w})
 for(let j of[0,1])gr(O,'eye',j+2,'head',[(j?1:-1)*.7,1.15,.35],[0,0,0],1.1*g(4+j),{a0:(j?1:-1)*.5,curl:(j?-.3:.3),c:0xffd2ad,L:1.7})
 gr(O,'dragon',0,'body',[0,1.3,-.85],[0,0,0],1.15*max(0,min(1.2,g(6))),{flap:q.flap??.3,w:q.fw||7,fold:q.fold??.1})
 gr(O,'peacock',0,'body',[0,.4,-1.1],[0,0,0],1.25*g(8),{fan:min(1,g(8))})}
