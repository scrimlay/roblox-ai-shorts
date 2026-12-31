// ---- 014: New Year's Eve
const OY=14,NY=13,GIANT=2.9
const day=[0xffd76a,0xff8f5a,0x7fd8ff,0xff7ab8,0x9dff9a,0xc9a4ff]
const clkFace=paint(256,256,c=>{c.fillStyle='#fff4d6';c.fillRect(0,0,256,256);for(let k=0;k<60;k++){c.save();c.translate(128,128);c.rotate(k*TAU/60);c.fillStyle='#2a1c30';k%5?c.fillRect(-1.5,-116,3,9):c.fillRect(-5,-117,10,26);c.restore()}c.fillStyle='#2a1c30';c.font='900 34px "Archivo Black"';c.textAlign='center';c.textBaseline='middle';for(let k=1;k<13;k++)c.fillText(k,128+76*sin(k*TAU/12),130-76*cos(k*TAU/12))})
const clks=[]
function clk(p,x,y,z,r,sp=0,lit=.35){let g=G(p,x,y,z),f=mesh(g,0,0,0,new T.CircleGeometry(r,36),new T.MeshStandardMaterial({map:clkFace,emissive:0xffe2a0,emissiveMap:clkFace,emissiveIntensity:lit,roughness:.6}),false)
 mesh(g,0,0,0,new T.TorusGeometry(r*1.03,r*.12,10,36),brass);let o=cyl(g,0,0,-r*.1,r,r*.18,brass);o.rotation.x=PI/2
 g.h=G(g,0,0,r*.05);box(g.h,0,r*.22,0,r*.12,r*.5,r*.03,0x1b1530);g.m=G(g,0,0,r*.08);box(g.m,0,r*.36,0,r*.08,r*.8,r*.03,0xc9252f);o=cyl(g,0,0,r*.1,r*.09,r*.05,brass);o.rotation.x=PI/2
 g.sp=sp;clks.push(g);return g}
const setClk=(g,m)=>{g.m.rotation.z=-m*TAU/60;g.h.rotation.z=-m*TAU/720}
slateM.color.set(0xe6eeff)
const navyM=mat(0x18225e,.8),trim=mat(0xffc84f,.35,.3)
const OYp=cast[OY],oc={}
{let h=G(OYp.head,0,.72,-.08);h.rotation.x=-.1;cyl(h,0,0,0,1.32,.13,navyM);cyl(h,0,.86,0,.86,1.65,navyM,1.02);cyl(h,0,.2,0,.9,.26,trim,.9);clk(h,0,.98,1.13,.56,.9,.6).rotation.x=-.09
 for(let k=0;k<7;k++){let a=k*TAU/7+.45,w=G(h,1.24*sin(a),-.06,1.24*cos(a));if(cos(a)<.62){cyl(w,0,-.2,0,.02,.4,brass);clk(w,0,-.52,0,.17,1+k%3).rotation.y=a}}
 let L=mesh(OYp.head,0,-.5,.36,new T.ConeGeometry(.52,1.35,14),mat(0xf6f4ff,.9));L.rotation.x=PI-.28;L.visible=false
 let b=OYp.body;oc.in=box(b,0,.95,.5,1.7,2,.1,mat(0x0a0820,1));oc.f=sides.map(j=>{let f=G(b,j*1.02,.95,.6);box(f,-j*.5,0,0,1.04,2.15,.16,navyM,.05);box(f,-j*.98,0,.03,.12,2.17,.18,trim,.03);box(f,-j*.5,0,-.09,.98,2.05,.03,0x7a2a6a);if(j<0)for(let y of [-.75,.75])ball(f,.6,y,.12,.2,.2,.1,trim);return f})
 oc.c=clk(oc.f[1],-1.02,-.24,.17,.66,0,.75)
 for(let j of sides){let o=clk(b,j*1.36,2.02,.15,.42,1.3*j,.5);o.rotation.set(-.7,j*.35,0)}
 oc.l=Array.from({length:64},(_,k)=>{let o=glow(b,0,0,0,.3,day[k%6],0);o.r=[rand(),rand(),rand(),rand()];return o})}
const OL=add(s,new T.PointLight(0xffd9a0,0,60,1.1))
// the giant: op = coat open 0..1, day = lights out 0..1, min = minutes on the chest clock
function old(x,z,yaw,e,q={}){let p=A(OY,x,z,yaw,e,{k:GIANT,blink:q.talk?false:undefined,...q}),o=q.op||0
 oc.f.forEach((f,k)=>f.rotation.y=sides[k]*2.05*o);oc.in.visible=o>.02
 clks.forEach((c,k)=>c.sp&&setClk(c,t*c.sp*22+k*17));setClk(oc.c,q.min??(690+dt*.5))
 oc.l.forEach((l,k)=>{let[a,b,c,d]=l.r,w=t*(.25+.5*d)+a*9,v=q.day||0;l.visible=o>.05;l.position.set((a-.5)*1.5*(1+1.3*v*c)+.12*sin(w*2),.05+b*1.85+.12*cos(w*1.7)+v*c*.5,.62+c*(.25+1.2*v));l.scale.setScalar((.13+.24*d)*(.8+.3*sin(w*5))*min(1,o*1.6));l.material.opacity=.95})
 let c=here(p,0,1.4,2.6);OL.position.copy(c);OL.color.set(q.col??0xffd9a0);OL.intensity=q.glow??26;return p}
const stand=full({H:[0,1.93,0],S:[.04,0,0],F0:[-.62,0,.1],F1:[.62,0,-.1],A0:[.15,.35,0,.35],A1:[.15,.35,0,.35]})
const kneel=full({H:[0,1.02,0],S:[.34,0,0],N:[.38,0,0],F0:[-.62,0,.95],F1:[.62,.08,-.95,1.25],A0:[.55,.4,0,.5],A1:[.55,.4,0,.5]})
// baby New Year
const nyh=G(cast[NY].head,0,.72,0);nyh.rotation.set(-.12,0,-.16);cyl(nyh,0,.62,0,.72,1.35,0xe83f86,.03,24);for(let k=0;k<9;k++)ball(nyh,.5*(1-k/11)*cos(k*2.4),.15+k*.12,.5*(1-k/11)*sin(k*2.4)+.1,.15,.15,.15,day[k%3]);ball(nyh,0,1.34,0,.42,.42,.42,0xffe08a);const nyc=clk(cast[NY].body,0,1.05,.6,.44,0,.9),nyg=glow(cast[NY].body,0,1,-.4,7,0xffcf5a,.35)
function baby(x,z,yaw,e,q={}){let p=A(NY,x,z,yaw,e,{k:.5,...q});setClk(nyc,720+dt*2);nyg.material.opacity=.32+.1*sin(t*3);return p}
// snow
const pts=(n,size,add_)=>{let g=new T.BufferGeometry();g.setAttribute('position',new T.BufferAttribute(new Float32Array(n*3),3));g.setAttribute('color',new T.BufferAttribute(new Float32Array(n*3),3));let o=new T.Points(g,new T.PointsMaterial({map:halo,size,vertexColors:true,transparent:true,depthWrite:false,fog:false,blending:add_?T.AdditiveBlending:T.NormalBlending}));o.frustumCulled=false;return o}
const snowS=Array.from({length:900},()=>[rand(),rand(),rand(),rand()]),snowI=item(g=>{g.p=pts(900,.42,false);g.add(g.p);g.p.geometry.attributes.color.array.fill(1)})
function snow(x=0,z=0,v=1.5,span=26){snowI.visible=true;let P=snowI.p.geometry.attributes.position;snowS.forEach(([a,b,c,d],k)=>P.setXYZ(k,x+(a-.5)*span+.5*sin(t*(.7+d)+k),(((b*18-t*v*(.6+d))%18)+18)%18,z+(c-.5)*span));P.needsUpdate=true}
const snowM=mat(0xb4c2e4,.95),snowG=item(g=>{box(g,0,-.06,0,70,.2,70,snowM,0,false);for(let k=0;k<46;k++){let a=rand()*TAU,r=8.6+rand()*3;ball(g,r*cos(a)*1.1,0,r*sin(a)*1.35,2.4+rand()*2.6,.7+rand()*1.1,2.2+rand()*2,snowM)}})
const bulbs=item(g=>{for(let n=0;n<2;n++){let z=-13.6+n*1.2,P;for(let k=0;k<=16;k++){let x=-10.5+k*21/16,y=9.6-3.1*(1-((k-8)/8)**2)+(n%2)*1.4,q=V(x,y,z+.5*sin(k));if(P)beam(g,P.toArray(),q.toArray(),.05,0x14142a);P=q;if(k%1==0){let c=k%2?0xffd27a:0xffb45a;ball(g,q.x,q.y-.2,q.z,.24,.34,.24,basic(c));glow(g,q.x,q.y-.2,q.z,1.5,c,.4)}}}})
const leaves=[];for(let g of street.children)if(g.children.filter(o=>o.geometry?.type=='IcosahedronGeometry').length>10)g.children.forEach(o=>o.geometry.type=='IcosahedronGeometry'&&leaves.push([o,o.material]));const frost=mat(0x8fa3d8,.95),frosted=b=>leaves.forEach(([o,m])=>o.material=b?frost:m)
function nye(sn=1,look='night'){town(look);frosted(true);driftLeaves.forEach(l=>l[0].visible=false);snowG.visible=bulbs.visible=true;if(sn)snow(0,0,1.6*sn);BL(0xffd2a0,12,[0,6,8]);rim.intensity=3.4;sun.intensity=1.9;hemi.intensity=.85}
function past(look){town(look);frosted(false);slateM.color.set(0x7a5a66)}
// fireworks
const FN=14,FP=130,fwI=item(g=>{g.p=pts(FN*FP,1.15,true);g.add(g.p)}),fwS=Array.from({length:FN*FP},()=>{let a=rand()*TAU,y=rand()*2-1,r=sqrt(1-y*y);return[r*cos(a),y,r*sin(a),.75+.25*rand()]}),fwC=day.map(c=>new T.Color(c))
let fwN=0
function fw(x,y,z,q,R=7,col=0){if(fwN>=FN)return;let n=fwN++;fwI.visible=true;let P=fwI.p.geometry.attributes.position,Cc=fwI.p.geometry.attributes.color,c=fwC[col%6],c2=fwC[(col+2)%6]
 for(let k=0;k<FP;k++){let m=n*FP+k,[a,b,d,w]=fwS[m],f=q<0||q>1?0:(1-q)**1.1*(q>.5?.55+.45*sin(t*40+k):1)*1.5,e=(1-exp(-4.2*q))*R*(k%3?w:.55*w),C2=k%3?c:c2;P.setXYZ(m,x+a*e,y+b*e-2.6*q*q*R*.35,z+d*e);Cc.setXYZ(m,C2.r*f,C2.g*f,C2.b*f)}
 P.needsUpdate=Cc.needsUpdate=true;fwI.p.geometry.setDrawRange(0,fwN*FP);if(q>0&&q<.25){BL(day[col%6],34*(1-4*q)+12,[x*.3,8,4])}}
function show(rate=1.5,z=-16,y=17,T0=dt){for(let k=0;k<8;k++){let q=T0*rate/2.2-k/4,n=floor(q);if(q<0)continue;q-=n;let h=k*5+n*3;fw(((h*37)%17)-8,y+((h*13)%8)-2,z-((h*7)%5),q,6.5+(h%3)*1.6,h)}}
const bikeP=[];for(let k=0;k<60;k++)for(let j of sides)bikeP.push([j*1.75+1.2*cos(k*TAU/60),1.2*sin(k*TAU/60)]);for(let[a,b]of[[[-1.75,0],[-.75,1.75]],[[-.75,1.75],[1.2,1.75]],[[1.2,1.75],[0,0]],[[0,0],[-1.75,0]],[[0,0],[-.75,1.75]],[[1.75,0],[1.1,2.35]],[[1.1,2.35],[1.75,2.6]],[[-1.2,2],[-.4,2]]])for(let k=0;k<22;k++)bikeP.push([lerp(a[0],b[0],k/21),lerp(a[1],b[1],k/21)])
const skyI=item(g=>{g.p=pts(bikeP.length,.95,true);g.add(g.p)})
function skyBike(x,y,z,k,f){skyI.visible=true;let P=skyI.p.geometry.attributes.position,Cc=skyI.p.geometry.attributes.color;bikeP.forEach(([a,b],n)=>{let w=clamp(f*2-n%7/7);P.setXYZ(n,x+a*k*(.1+.9*w),y+b*k*(.1+.9*w),z);let m=1.3*w*(.7+.3*sin(t*9+n));Cc.setXYZ(n,m,m*.8,m*.4)});P.needsUpdate=Cc.needsUpdate=true}
// props
const boot=item(g=>{box(g,0,.35,.3,1.15,.7,2,0x5a2f22,.2);box(g,0,1.35,-.25,1.05,1.7,1.05,0x6e3a2a,.16);cyl(g,0,2.2,-.25,.66,.36,0xf7f0e0);box(g,0,.05,.3,1.22,.16,2.06,0x20161c,.05);for(let k=0;k<4;k++)box(g,0,.85+k*.3,.32,.6,.09,.1,trim,.02);clk(g,.6,1.5,-.25,.28,2,.6).rotation.y=PI/2})
const gate=item(g=>{for(let j of sides){box(g,j*6.2,8,0,2,16,2,0x59658c,.12);for(let k=0;k<5;k++)box(g,j*6.2,1.5+k*3.2,0,2.2,.3,2.2,0x79869f,.06);box(g,j*6.2,16.4,0,2.8,.9,2.8,snowM,.3);lantern(g,j*4.95,6,1.2,1.7);let d=G(g,j*5.1,0,-.6);d.rotation.y=j*1.15;for(let k=0;k<6;k++)cyl(d,-j*(.4+k*.8),5,0,.09,10,iron);for(let y of [1,5,9.4])box(d,-j*2.4,y,0,4.8,.22,.2,brass)}
 box(g,0,18.2,0,14.8,2.2,1.4,0x3a4470,.2);box(g,0,19.5,0,15,.6,1.8,snowM,.25);plane(g,0,18.2,.74,11,1.7,paint(1024,160,c=>{c.fillStyle='#ffd45c';c.font='900 118px "Archivo Black"';c.textAlign='center';c.textBaseline='middle';c.fillText('GOODBYE GATE',512,86)}),true)
 let pl=plane(g,0,18.2,-.74,11,1.7,g.children.at(-1).material.map,true);pl.rotation.y=PI})
const bigC=item(g=>{box(g,0,8,-1.2,18,26,1.6,0x4b5680);for(let k=0;k<40;k++)box(g,-8+((k*5.3)%16),-3+((k*3.1)%22),-.42,1.7,.7,.14,k%2?0x57638f:0x414b74,.05);g.c=clk(g,0,8,0,5.4,0,.55)
 for(let j of sides){let c=G(g,j*7.4,2.5,.1);g['g'+(j>0?1:0)]=c;let o=mesh(c,0,0,0,new T.TorusGeometry(1.25,.34,8,24),brass);for(let k=0;k<10;k++)box(c,1.65*cos(k*TAU/10),1.65*sin(k*TAU/10),0,.42,.42,.5,brass,.05).rotation.z=k*TAU/10}})
const bike=item(g=>{let red=mat(0xe23a3a,.35,.2);g.w=sides.map(j=>{let w=G(g,0,.85,j*1.35);w.rotation.y=PI/2;let q=G(w);mesh(q,0,0,0,new T.TorusGeometry(.78,.1,10,32),0x1a1622);for(let k=0;k<6;k++){let o=box(q,0,0,0,.035,1.5,.035,0xd8e0ea);o.rotation.z=k*PI/6}return q});beam(g,[0,.85,-1.35],[0,2,-.55],.13,red);beam(g,[0,2,-.55],[0,2,.8],.15,red);beam(g,[0,2,.8],[0,.85,0],.15,red);beam(g,[0,.85,0],[0,2.2,-.6],.13,red);beam(g,[0,.85,0],[0,.85,-1.35],.12,red);beam(g,[0,.85,1.35],[0,2.6,.75],.13,red);beam(g,[-.85,2.65,.6],[.85,2.65,.6],.11,0xd8e0ea);for(let j of sides)ball(g,j*.88,2.65,.6,.24,.2,.2,0x1a1622);box(g,0,2.3,-.62,.52,.2,.85,0x3a1d16,.08);cyl(g,0,2.45,1.05,.4,.02,cream);box(g,0,2.35,1.15,.9,.6,.55,0xffe0a0,.08)})
const flames=Array.from({length:22},(_,k)=>item(g=>glow(g,0,0,0,1,k%3?0xff7a1a:0xffd23c,.85)))
function fire(x,y,z,k=1,w=1.5){flames.forEach((g,n)=>{let f=(t*(1.5+.1*(n%5))+n*.37)%1;put(g,x+(sin(n*7)*.5)*w*(1-.6*f)+.12*sin(t*9+n),y+f*2.3*k,z+cos(n*5)*.35*w*(1-.6*f),0,0,0,k*(1.5*(1-f)+.12))})}
const sausage=(p,x,y,z,k=1,c=0x5a2b18)=>{let g=G(p,x,y,z);let o=cyl(g,0,0,0,.17*k,.75*k,c);o.rotation.z=PI/2;for(let j of sides)ball(g,j*.375*k,0,0,.34*k,.34*k,.34*k,c);return g}
const grill=item(g=>{let o=ball(g,0,1.75,0,3,1.7,2.3,0xc9252f);cyl(g,0,2.12,0,1.55,.5,0x1c1a22,1.62);for(let j of sides)for(let l of sides)beam(g,[j*.8,1.3,l*.5],[j*1.2,0,l*.8],.13,iron);for(let k=0;k<9;k++)box(g,-1.2+k*.3,2.4,0,.05,.05,2,0x9aa3ad);for(let k=0;k<5;k++)sausage(g,-.7+(k%3)*.7,2.52,-.45+.75*(k>2),.85,0x17100f)})
const wurst=item(g=>{sausage(g,0,0,0,1.3,0x17100f);beam(g,[0,0,0],[0,-1.4,.2],.07,0xb9c4cc)})
const chair=item(g=>{let c=0x8a4a3a;box(g,0,.95,0,2.9,.8,2.6,c,.25);box(g,0,2.5,-1.15,2.9,3.2,.75,c,.35);for(let j of sides){box(g,j*1.55,1.45,.05,.65,1.7,2.7,0x9c5846,.28);cyl(g,j*1.2,.25,1,.14,.5,walnut)}box(g,0,1.45,.12,2.2,.35,2.2,0xb06a50,.15);box(g,.1,3.1,-.68,2,1.7,.2,0x2c5a34,.1);box(g,-.95,2.6,-.62,.55,1.5,.25,0x2c5a34,.1);box(g,1.1,2.6,-.62,.55,1.5,.25,0x2c5a34,.1);let s1=G(g,.1,1.72,.35);for(let j of sides)mesh(s1,j*.27,.05,0,new T.TorusGeometry(.2,.035,8,20),brass).rotation.x=-1.2;beam(s1,[-.07,.08,0],[.07,.08,0],.035,brass)})
const photo=item(g=>{box(g,0,0,0,1.7,2,.14,trim,.05);plane(g,0,0,.09,1.42,1.72,paint(284,344,c=>{c.fillStyle='#8fc7a0';c.fillRect(0,0,284,344);c.fillStyle='#2c5a34';c.beginPath();c.ellipse(142,340,120,95,0,0,TAU);c.fill();dot(c,142,160,82,88,'#f2ad82');dot(c,142,222,86,62,'#fff');dot(c,142,164,70,40,'#f2ad82');stroke(c,'M116 226Q142 250 168 226','#7a2a20',8);for(let j of sides){dot(c,142+j*32,148,8,12,'#130d18');c.lineWidth=6;c.strokeStyle='#d99a2b';c.beginPath();c.ellipse(142+j*32,148,24,24,0,0,TAU);c.stroke()}}))})
const wig=item(g=>{for(let k=0;k<26;k++){let a=k*2.4,r=.95*sqrt((k%13)/13);ball(g,r*cos(a),.15+.75*(1-r)+.55*(k%3)*.5,r*sin(a),.85,.85,.85,k%2?0xe85a1a:0xff8a2a)}for(let j of sides)for(let k=0;k<4;k++)ball(g,j*(1.05+.12*k),-.1-.42*k,-.1,.6,.6,.6,0xff8a2a);let n=G(g,.2,1.75,.1);for(let k=0;k<7;k++)beam(n,[cos(k)*.6,0,sin(k)*.6],[cos(k+2)*.6,.18,sin(k+2)*.6],.09,0x6a4526);ball(n,0,.35,0,.5,.45,.6,0x5fb8ff);ball(n,0,.6,.28,.32,.32,.32,0x5fb8ff);ball(n,0,.58,.5,.1,.09,.2,trim)})
const carrot=item(g=>{let o=cyl(g,0,0,0,.22,.9,0xff8a1a,.05,12);o.rotation.x=PI;for(let k=0;k<4;k++)beam(g,[0,.4,0],[.2*sin(k*1.6),.9,.2*cos(k*1.6)],.07,0x3fae4a)})
const donut=item(g=>{mesh(g,0,0,0,new T.TorusGeometry(.75,.42,14,30),0xd99b4e);mesh(g,0,0,.1,new T.TorusGeometry(.75,.39,14,30),0xff6fae);for(let k=0;k<26;k++){let a=k*2.4;let o=box(g,(.75+.2*sin(k*3))*cos(a),(.75+.2*sin(k*3))*sin(a),.48,.17,.06,.06,day[k%6]);o.rotation.z=k}})
const roses=item(g=>{for(let k=0;k<7;k++){let x=.3*cos(k*2.4)*(k?1:0),z=.3*sin(k*2.4)*(k?1:0);beam(g,[0,-.7,0],[x,.3,z],.05,0x3fae4a);ball(g,x,.35,z,.34,.34,.34,0xe8274a)}})
const orb=each(3,()=>item(g=>{g.a=glow(g,0,0,0,1,0xffd76a,.95);g.b=glow(g,0,0,0,.45,0xffffff,1)}))
const light1=(n,v,k=1,c=0xffd76a)=>{let o=orb[n];o.a.material.color.set(c);put(o,v.x,v.y,v.z,0,0,0,k*(1+.12*sin(t*7+n)))}
const globes=[0,1].map(n=>item(g=>{mesh(g,0,0,0,new T.SphereGeometry(1,32,22),new T.MeshBasicMaterial({color:n?0xffb070:0xbfe9ff,transparent:true,opacity:.16,depthWrite:false}),false);glow(g,0,0,-.6,4.4,n?0xff8a3a:0x8fd8ff,.6)}))
const crowdN=(list,e,f)=>list.forEach(([id,x,z,yaw],k)=>A(id,x,z,yaw,typeof e=='string'?e:e[k%e.length],f?f(id,k):{}))
const cheer=(id,k)=>({y:.45*abs(sin(t*6+k)),air:true,pose:full({H:[0,1.95,0],S:[-.08,0,.1*sin(t*6+k)],N:[-.2,0,.12*sin(t*5+k)],A0:[2.7,.35+.2*sin(t*9+k),0,.3],A1:[2.7,.35+.2*cos(t*9+k),0,.3],F0:[-.55,0,0],F1:[.55,0,0]})})
const wave1=(id,k)=>({pose:full({H:[0,1.93+.03*sin(t*5+k),0],S:[0,0,.08*sin(t*3+k)],N:[-.25,0,.1],A1:[2.6,.3+.45*sin(t*9+k),0,.4],A0:[.2,.15,0,.3]})})
const shout=(id,k)=>({pose:full({H:[0,1.9,0],S:[.22+.14*sin(t*9+k),.15*sin(t*4+k),0],N:[-.22,0,.08*sin(t*11+k)],A0:[k%2?2.5+.4*sin(t*10+k):1.3,.3,.2,k%2?.5:.2],A1:[k%2?1:1.5+.3*sin(t*11+k),.3,.1,.4]}),lip:sin(t*13+k*2)>0?4:3,blink:false})
const cr1=[[6,-4.4,1,.5],[3,4.6,.6,-.5],[2,-6.2,3.4,.7],[10,6.3,3,-.7],[8,-3.3,4.6,.3],[12,3.4,4.9,-.3]]
// Wren holding on to something at a world point with both hands
const hold2=(w,v,d=.35)=>{for(let n of [0,1])grab(w,n,v.clone().add(V(0,(n?1:-1)*d,0)),1)}
