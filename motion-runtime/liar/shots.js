const wob=(k=0,a=.08,sp=3)=>a*sin(dt*sp+k)
const pop=(a,x=dt)=>{let q=x-a;return q<0?0:1-exp(-5.5*q)*cos(13*q)}        // springy 0 -> 1 with overshoot
const sqz=(a,k=.35,x=dt)=>{let q=x-a;return q<0?0:-k*exp(-7*q)*cos(15*q+.6)}   // squash that rings out
const boom=(a,k=1,x=dt)=>{let q=x-a;return q<0?0:k*exp(-4.5*q)}
const hop=(sp=9,h=.5,ph=0)=>{let v=abs(sin(dt*sp/2+ph));return{y:v*h,air:v>.12,foot:[.25*v,-.25*v],sq:.12*(v-.5)}}
const sitOn=(H,id,k=1)=>({sit:1,y:H-1.5*sizes[id]*k,foot:[PI/2,PI/2],spread:[.12,.12],floor:0,k})
const walk=(id,x,z,yaw,dist,e,q={})=>{let st=q.st||.6;return A(id,x,z,yaw,e,{step:stepFor(dist,st*(q.k||1),id),stride:st,y:.0,...q})}
const cutN=n=>min(n-1,floor(u*n)),vN=n=>(u*n)%1
const open=(g,look)=>{for(let q of [].concat(g))q.visible=true;light(look)}
function F(id,h,{a=0,up=0,push=0,roll=0,side=0,d,dy=.11,fo}={}){let p=headPos(cast[id]),K=cast[id].K,y=cast[id].g.rotation.y+a,hh=(h-push*u)*K;d=(d||9)*K;let sx=cos(y)*side*K,sz=-sin(y)*side*K;C(p.x+sin(y)*d+sx,p.y+up*K,p.z+cos(y)*d+sz,p.x+sx,p.y-dy*hh,p.z+sz,hh,roll,fo||d)}
const crowd=(L,e,q=()=>({}))=>L.forEach(([id,x,z,w=0],k)=>A(id,x,z,w,typeof e=='function'?e(k):e,q(k,id)))
const mist=(n=5,y=2,z=1)=>{for(let k=0;k<n;k++){let g=cPuff[k];g.visible=true;g.position.set((k-(n-1)/2)*2.6+.4*sin(t+k),y+.2*sin(t*1.3+k),z+.5*sin(k*2));g.scale.setScalar(.38)}}
const ez=(a,b)=>E(a,b,dt),bw=(...a)=>a.reduce((s,q)=>s+pop(q),0)
const pie=item(g=>{cyl(g,0,0,0,.62,.28,0xb9c0cc,.46);cyl(g,0,.16,0,.6,.14,0xd9963c,.56);for(let k=0;k<9;k++){let a=k*TAU/9;ball(g,.55*sin(a),.17,.55*cos(a),.24,.18,.24,0xe8ad52)}for(let k of[-1,0,1]){box(g,k*.26,.25,0,.09,.05,.95,0xe8ad52);box(g,0,.26,k*.26,.95,.05,.09,0xe8ad52)}})
const flyP=[0,1,2].map(()=>item(g=>{ball(g,0,0,0,.13,.11,.17,0x1a1a22);for(let j of[-1,1])ball(g,j*.09,.06,0,.14,.03,.09,basic(0xdfefff))}))
const fishP=item(g=>{ball(g,0,0,0,.5,.24,.16,0x5fb0d8);ball(g,-.28,0,0,.16,.26,.06,0x3f86b0);ball(g,.15,.05,.08,.07,.07,.04,0x101018)})
const parcelP=item(g=>{box(g,0,0,0,1.1,.85,.8,mat(0xc99255,.9),.03);box(g,0,0,.01,.16,.87,.82,cream,.01);box(g,0,.0,.41,.5,.3,.02,mat(0xffffff,.8),.01)})
const prize=[['teddy',.8],['duck',.8],['ball',.6],['teddy',.75],['duck',.7],['clock',.8]].map(([k,z])=>{let o=item(g=>kinds[k](g));o.z0=z;return o})
const cup=item(g=>{let m=mat(0xffc53d,.22,.75);cyl(g,0,0,0,.3,.12,m);cyl(g,0,.25,0,.07,.4,m);cyl(g,0,.7,0,.42,.6,m,.2);for(let j of[-1,1]){let r=mesh(g,j*.42,.72,0,new T.TorusGeometry(.17,.045,8,18),m)}})
const law=item(g=>{box(g,0,0,0,2.3,3.0,.05,mat(0xffffff,.8,0,paint(460,600,c=>{c.fillStyle='#f3e2b8';c.fillRect(0,0,460,600);grain(c,460,600,16);c.fillStyle='#8a1420';c.textAlign='center';c.font='900 84px Georgia';c.fillText('LAW',230,120);c.fillStyle='#2b1c14';c.font='900 62px Georgia';c.fillText('10 PARTS',230,290);c.fillText('=',230,370);c.fillStyle='#c0182a';c.font='900 84px Georgia';c.fillText('OUT!',230,470)})),.01);for(let y of[-1.55,1.55]){let o=cyl(g,0,y,0,.14,2.6,0xb98a3a);o.rotation.z=PI/2}})
const hatP=item(g=>{let m=mat(0xfffaf0,.6);cyl(g,0,0,0,.95,.12,m);cyl(g,0,1.1,0,.62,2.2,m,.68);cyl(g,0,.25,0,.65,.36,0xc9252f)})
const needleP=item(g=>{beam(g,[0,0,0],[0,.55,0],.04,0xe6ecf8)})
const atW=(id,on,x,y,z)=>(on=='h'?cast[id].head:cast[id].body).localToWorld(V(x,y,z))
const holdN=(g,id,k,o=0,s=1)=>{let p=world(cast[id].hand[k]);put(g,p.x,p.y+o,p.z,0,.2,.06*sin(t*7),s);return p}
const endP=(P)=>P.end.getWorldPosition(V())
// townsfolk with the parts they already earned
function folk(id,x,z,yaw,e,q={}){let p=A(id,x,z,yaw,e,q);
 if(id==3)for(let j of[0,1])gr(3,'tent',j,'body',[j?.8:-.8,1,-.4],[0,0,0],.9,{a0:(j?1:-1)*1.4,curl:(j?-1:1)*1.6,tight:(j?1:-1)*2})
 if(id==4){gr(4,'claw',0,'body',[1,1.6,-.3],[0,0,0],1,{a0:1,curl:-.9});gr(4,'fin',0,'body',[0,1.2,-.62],[0,0,0],1.2)}
 if(id==7)for(let j of[0,1])gr(7,'head',j,'body',[(j?1:-1)*1.25,1.85,-.1],[0,0,(j?-1:1)*.55],.72,{e:q.e2||e,bald:0})
 if(id==6)gr(6,'beak',0,'head',[0,-.13,.62],[0,0,0],1.1,{quack:.2})
 if(id==8)for(let j of[0,1])gr(8,'bunny',j,'head',[(j?1:-1)*.35,.95,-.1],[0,0,0],1,{a0:(j?.25:-.25),curl:j?.6:-.6})
 if(id==9){gr(9,'trunk',0,'head',[0,-.1,.55],[0,-PI/2,0],.9,{a0:1.9,curl:-1.6,amp:.3});gr(9,'fox',0,'body',[0,.1,-.5],[0,0,0],.8,{a0:1.5,curl:-1.5})}
 if(id==5)gr(5,'dragon',0,'body',[0,1.4,-.6],[0,0,0],.8,{flap:.3})
 if(id==1)gr(1,'antler',0,'head',[0,.62,0],[0,0,0],1)
 if(id==13)for(let j of[0,1])gr(13,'eye',j,'head',[(j?1:-1)*.4,.8,.2],[0,0,0],1,{a0:j?.5:-.5})
 if(id==14)gr(14,'fly',0,'body',[0,1.3,-.6],[0,0,0],.9,{})
 return p}
const folks=(L,e,q=()=>({}))=>L.forEach(([id,x,z,w=0],k)=>folk(id,x,z,w,typeof e=='function'?e(k):e,q(k,id)))
const breath=()=>{let h=headPos(cast[O])}
const inHall=()=>{open(hall,'lamp');motes(0,3.5,1,4.5,0xffd9a0,.8)}
const inHome=()=>{open(home,'cosy');motes(0,3,0,4,0xffd0a0,.6)}
// Olive as a full monster, standing on birdy legs of height h
const mega=(x,z,yaw,e,h,q={})=>{let k=1.12;olive(x,z,yaw,e,{coat:false,k,y:h*cast[O].size*k,air:1,...q});lies(9,q);birdLegs(O,h,h>.02?1:0,q.step||0)}
const nose=(id,x,y,z)=>atW(id,'h',x,y,z)
const S=[
// 0 every lie grows a part
()=>{town('wday');let a=[.45,1.35,2.6].map(q=>pop(q));folk(1,-3.7,-3.2,.5,'wide');folk(5,3.8,-3.4,-.5,'wide');
 let e=dt<.4?'smile':dt<2.6?'wide':'panic';A(8,0,1.2,.04,e,{k:1.05,sq:sqz(.45,.3)+sqz(1.35,.3)+sqz(2.6,.4),arm:[.4+1.9*a[2],.4+1.9*a[2]],out:[.3+.5*a[1],.3+.5*a[1]],y:.3*boom(2.6)*abs(sin(dt*14)),gaze:0});
 for(let j of[0,1])gr(8,'bunny',j,'head',[(j?1:-1)*.38,.8,-.05],[0,0,0],1.25*a[0],{a0:(j?.3:-.3),curl:j?.7:-.7,w:7});
 for(let j of[0,1])gr(8,'tent',j,'body',[(j?.8:-.8),1.1,-.4],[0,0,0],1.05*a[1],{a0:(j?1:-1)*1.2,curl:(j?-1:1)*1.4,tight:(j?1:-1)*2.4,w:6});
 gr(8,'dragon',0,'body',[0,1.3,-.6],[0,0,0],1.15*a[2],{flap:.5,w:13});gr(8,'eye',0,'head',[-.3,.7,.5],[0,0,0],a[2],{a0:-.4});gr(8,'eye',1,'head',[.3,.7,.5],[0,0,0],a[2],{a0:.4});
 let q=ez(2.5,2.8),w=ez(1.2,1.6);quake=boom(.45,.12)+boom(1.35,.2)+boom(2.6,.45);linesOn=boom(2.6,.8);fx.radial.value=.1*boom(2.6);poof(0,2,1,(dt-2.6)/.8,3);wave(0,.1,1.2,(dt-2.6)/.7,8);
 C(.5,lerp(3.2,1.9,q),14,0,lerp(lerp(3.7,3.6,w),3.9,q),0,lerp(lerp(6.4,8.6,w),12.4,q)-.5*u,.04,12.8)},
// 1 baker
()=>{town('wday');folk(6,3.6,-3,-.5,'laugh');let q=pop(1.35);A(3,-.2,1.6,.08,dt<1.3?'smile':'wide',{arm:[1.25,1.25],out:[-.2,-.2],talk:dt<1.3,sq:sqz(1.35,.35),lean:-.12*q});let p=atW(3,'b',0,1.0,1.55);put(pie,p.x,p.y,p.z,.25,0,.05*sin(t*8),1.25);flyP.forEach((g,k)=>put(g,p.x+.8*sin(t*7+k*2),p.y+.6+.35*sin(t*9+k*3),p.z+.6*cos(t*7+k*2),0,t*7+k,0,1.1));
 for(let j of[0,1,2,3])gr(3,'tent',j,'body',[(j%2?.8:-.8),j>1?.5:1.25,-.4],[0,0,0],1.1*pop(1.35+.05*j),{a0:(j%2?1:-1)*(j>1?1.7:1.1),curl:(j%2?-1:1)*1.5,tight:(j%2?1:-1)*2.2,w:7});gr(3,'horn',0,'head',[0,.9,.45],[.3,0,0],pop(1.5));
 quake=boom(1.35,.25);linesOn=boom(1.35,.5);C(-1.4,2.4,13,0,3.35,0,8.6+1.2*q,-.05,11.4)},
// 2 fisherman
()=>{town('wday');let g=ez(.75,1.25),q=pop(1.0);A(4,0,1.4,-.06,dt<.9?'smug':'wide',{arm:[.5+.8*g,.5+.8*g],out:[-.2+1.55*g,-.2+1.55*g],talk:1,sq:sqz(1.0,.3)});
 let c0=gr(4,'claw',0,'body',[.95,1.6,-.3],[0,0,0],1.15*q,{a0:1.15,curl:-1.0,L:2.6,snap:abs(sin(dt*12)),s:1.35}),c1=gr(4,'claw',1,'body',[-.95,1.6,-.3],[0,0,0],1.15*q,{a0:-1.15,curl:1.0,L:2.6,snap:abs(sin(dt*12+1)),s:1.35});gr(4,'fin',0,'head',[0,.75,-.1],[0,0,0],1.2*pop(1.3));
 let p=atW(4,'b',0,1.1,1.9);put(fishP,p.x,p.y,p.z,0,0,.35*sin(t*16),.75);quake=boom(1.0,.2);linesOn=boom(1.0,.4);C(.9,2.2,13,0,3.7,0,lerp(6.6,11,ez(.7,1.15)),.04,11.6)},
// 3 postman: every word a head
()=>{town('wday');let z=ez(1.9,2.3),h=[2.3,3.0,3.5].map(a=>pop(a)),bt=[2.3,3.0,3.5].reduce((s,a)=>s+sqz(a,.28),0);A(7,0,1.4,.05,dt<2.2?'smile':'sad',{talk:dt<2.2,gaze:.3*sin(dt*2),sq:bt,arm:[dt<2.2?.5+.9*E(.1,.25):.4,dt<2.2?.5+.9*E(.1,.25):.4],out:[.5,.5]});
 gr(7,'head',0,'body',[-1.05,1.95,0],[0,-.15,.5],.92*h[0],{e:'panic'});gr(7,'head',1,'body',[1.05,1.95,0],[0,.15,-.5],.92*h[1],{e:'cry',tear:1});gr(7,'head',2,'head',[0,.95,0],[0,0,0],.92*h[2],{e:'smug',bald:0});
 // the lost parcel sits on his back the whole time
 let p=atW(7,'b',1.5,.55,-.75);put(parcelP,p.x,p.y,p.z,0,.3,-.12+.05*sin(t*5),1);A(10,-3.4,-1.8,.6,'mad',{arm:[1.6,.2],out:[.1,.1]});quake=boom(2.3,.2)+boom(3,.25)+boom(3.5,.35);linesOn=boom(3.5,.5);C(1.0,2.6,13,0,lerp(3.2,3.75,z)+.5*h[2],0,lerp(7.2,8.8,z)+1.1*h[2]-.8*E(0,.4),lerp(.03,-.05,z),11.6)},
// 4 never comes off
()=>{town('wday');let P=pop(.75),tug=dt>1.5?abs(sin((dt-1.5)*6)):0,s0=dt>2.45;A(6,-.4,1.3,.1,dt<.7?'smile':s0?'sad':'grit',{red:tug*.5,sq:sqz(.75,.35),arm:[dt>1.4&&!s0?2.1:.3,dt>1.4&&!s0?2.1:.3],out:[dt>1.4&&!s0?-.42:.2,dt>1.4&&!s0?-.42:.2],lean:-.28*tug*!s0,twist:.12*sin(dt*22)*tug*!s0});let b=gr(6,'beak',0,'head',[0,-.32,.62],[0,0,0],.85*P,{quack:s0?.5:.05});b.g.scale.z*=1+.5*tug*!s0;
 folks([[13,2.9,-1.4,-.4],[14,-3.7,-2.2,.4]],'laugh',k=>({...hop(8,.25,k)}));quake=.05*tug*!s0+boom(.75,.15);C(lerp(1.8,-.6,u),2.6,12,-.35,4.0,0,lerp(7.4,5.4,E(.3,.7)),.05*sin(dt*2),10.6)},
// 5 the reveal
()=>{open([street,ground,drift],'wday');front.visible=false;snow(0,4.5,3,14,1.5,.3);let n=1+8*E(.04,.62);let up=E(0,.4);mum(0,.4,.0,'laugh',{wave:.7,arm:[2.3+wob(0,.3,9),.5],out:[.5,.4],sq:.05*sin(dt*18)*(1-u)+boom(.65,.12)},n>8.98?9:n);quake=boom(.65,.3);ray(0,5,-4,.35,0xfff0b0,1.7);linesOn=boom(.65,.5);C(lerp(-3.5,.4,E(0,.6)),lerp(.8,2,up),13,.15,lerp(3.6,4.5,up),0,lerp(6.5,13.4,E(.0,.5)),lerp(-.12,.02,up),12.8)},
// 6 orbit
()=>{town('wday');mum(0,.2,0,'smile',{wave:.35,arm:[.4,.4],out:[.3,.3],gx2:.5*sin(dt*3)});let a=lerp(1.5,-.6,smooth(u));C(13*sin(a),1.6,.2+13*cos(a),0,4.4,.2,11-1.4*u,.06,12.4)},
// 7 school
()=>{town('wday');let pt=abs(sin(dt*9));mum(.1,-1.6,.0,'worry',{wave:.1,k:.94,arm:[.2,.2],gx2:.4});folks([[8,-2.9,1.2,.75],[9,3.5,.0,-.75],[10,-4.2,-1.6,.9]],'laugh',k=>({...hop(10,.4,k),arm:[.3+.2*pt,.3+.2*pt]}));let sgn=0;C(1.6,3.1,14,0,3.9,-1,12.2-.9*u,-.04,13)},
// 8 proud Olive
()=>{town('wday');let sp=ez(1.6,2.4);olive(0,1.6,.0,'smug',{arm:[.35+.5*sp,.35+.5*sp],out:[.55,.55],side:[-.9*sp,.9*sp],lean:-.14*sp,pitch:-.12*sp,blink:dt>2.3&&dt<3?1:undefined,sq:.05*sp});ray(0,4,-3,.25*sp,0xfff2b0,1);folk(7,-3.3,-2.6,.5,'sad');folk(4,3.4,-3,-.5,'sad');if(sp>.3)motes(0,4,2,2.6,0xffe070,1.1);C(.5,2.0,12,0,2.75,0,lerp(7.6,5.4,E(0,.75)),.03,10.5)},
// 9 ten steps behind
()=>{town('wday');let z=-9+dt*1.6,z2=.2+dt*1.6;walk(O,.9,-6.3+dt*1.6,-.12,dt*1.6,'worry',{});hideO();olive(-3.1,-5.2+dt*1.6,-.1,dt%1.6<.8?'worry':'sad',{step:stepFor(dt*1.6,.6,O),stride:.6,turn:.55*sin(dt*2.4),pitch:.12,arm:[1.9,1.9],out:[-.3,-.3]});mum(1.1,z2-1.6,.1,'smile',{step:stepFor(dt*1.6,.6,M),stride:.6,wave:.12,ta:-.9,gx2:0});C(1.3,2.5,16.5,-.4,3.9,0,lerp(9.2,12.2,E(.1,.7)),.03,14)},
// 10 waves everything
()=>{town('wday');let w=ez(1.35,1.75);mum(0,.6,0,w>.3?'joy':'smile',{wave:.15+1.15*w,arm:[2.5+wob(0,.35,10),lerp(.3,2.5,w)+wob(1,.35,11)*w],out:[.35,.4],y:.35*w*abs(sin(dt*9)),sq:sqz(1.5,.18),wf:.2+.5*w});quake=.05*w;linesOn=.25*w;C(-1.0,2.2,13,.1,lerp(4.2,4.5,w),0,lerp(8,13.2,w),-.04,12.4)},
// 11 never asked
()=>{town('wday');mum(-1.6,-3.4,.15,'smile',{wave:.6,arm:[2.5+wob(0,.3,8),.2],k:.95});let s0=E(.35,.6);olive(.5,2.2,.1,'sad',{turn:.7*s0,pitch:.14*s0,gaze:.3*s0,arm:[.1,.1]});C(-.4,2.6,12.5,.15,3.15,0,8.4-1.4*u,.02,lerp(15.5,10,E(.05,.3)))},
// 12 the Mayor and his hat
()=>{open([street,ground,drift],'wday');front.visible=false;snow(0,6,3,14,1.5,.3);let up=E(.3,.8),tw=dt>2.75?sin(dt*50)*.09*boom(2.75):0;mayor(0,.4,.0,'smug',{pitch:-.08,arm:[.25,1.0],out:[.2,.1],side:[0,-.6],hatOff:[0,.0,tw]});cast[Z].hair.hat.scale.y=1+.12*boom(2.75)*abs(sin(dt*30));folks([[1,-3.6,-2.6,.6],[13,3.6,-2.4,-.6]],'wide',()=>({pitch:-.2}));C(-.9,lerp(1.5,2.6,up),13,0,lerp(3.6,6.9,up),0,lerp(7.4,8.8,up),lerp(.03,-.05,up),12.6)},
// 13 one law
()=>{town('wday');let d0=pop(.25);mayor(-.2,.3,.05,'smug',{arm:[.2,.5],out:[.2,.5],talk:0});put(law,1.75,lerp(9,4.5,min(1.05,d0)),1.6,0,-.12,.05*sin(dt*12)*boom(.3),1);quake=boom(.4,.15);C(.8,2.4,13,.75,4.5,0,8.8-.5*u,.03,11.8)},
// 14 ten parts and you're out
()=>{town('wday');let g=ez(1.15,1.4);mayor(0,.6,0,'rage',{talk:1,red:.25*g,lean:.12+.16*g,arm:[.2,lerp(2.3,1.55,g)],out:[.3,.05],sq:sqz(1.35,.15)});folks([[7,-3.4,-1.8,.5],[13,3.5,-2.2,-.5]],'panic',()=>({arm:[1.8,1.8],twist:.04*sin(dt*40)}));let h=headPos(cast[Z]);quake=boom(1.35,.3);linesOn=boom(1.3,.7);C(-1.2,3.0,12,h.x+.1,h.y-.1,0,lerp(7.6,5.8,g),-.06,10.8)},
// 15 I would lose her
()=>{town('wfair');mum(.75,-.6,-.15,'smile',{wave:.12,arm:[.2,.2],a2:[.2,.2]});olive(-1.25,1.6,.25,'worry',{turn:.35,pitch:-.2,arm:[.1,1.6],out:[.1,.3],twist:.02*sin(dt*30)});let h=headPos(cast[O]);C(-.8,3.2,12,lerp(.1,-1.1,E(.35,.85)),lerp(4,3.1,E(.35,.85)),0,lerp(10.4,5.6,E(.35,.85)),.03,10.7)},
// 16 fair
()=>{open([ground,fair],'wfair');snow(0,4.5,3,14,1.4,.3);let k=dt<1.1?0:1,w=ez(1.0,1.4);mum(0,.2,0,'joy',{wave:.7,arm:[2.4+wob(0,.2,9),2.4+wob(2,.2,9)],out:[.45,.45],y:.3*abs(sin(dt*8)),a2:[.4,.4],o2:[1.3+.2*sin(dt*9),1.3-.2*sin(dt*9)],flap:.4},9);
 let n=0;for(let j of[0,1]){let p=world(cast[M].hand[j]);if(dt>.3+j*.35)put(prize[j],p.x,p.y+.45,p.z,0,.2,.15*sin(t*8+j),prize[j].z0*pop(.3+j*.35)*1.1)}
 let te=endP(PP['16tent0']),cl=endP(PP['16claw0']);if(dt>1.0)put(prize[2],te.x,te.y+.2,te.z+.3,t*3,t*2,0,.9*pop(1.0));if(dt>1.3)put(cup,cl.x,cl.y+.9,cl.z,0,.4*sin(t*4),0,1.1*pop(1.3));let hd=atW(M,'h',0,2.35,0);if(dt>1.65)put(prize[3],hd.x,hd.y,hd.z,0,0,.15*sin(t*7),1.0*pop(1.65));for(let j of[0,1]){let b=PP['16arm'+j];if(dt>1.9+j*.2){let p=b.a.localToWorld(V(0,-1.55,.1));put(prize[4+j],p.x,p.y,p.z+.4,0,0,.2*sin(t*8+j),.75*pop(1.9+j*.2))}}
 folks([[8,-3.7,2,.9],[13,3.8,2,-.9]],'joy',q=>({...hop(9,.35,q),arm:[2.5,2.5],out:[.3,.3]}));if(dt>2)confP(0,7,1.5,dt-2);C(.8,2.1,14,0,4.4,0,12.4+.8*w,.03*sin(dt*3),13.6)},
// 17 next to her
()=>{open([ground,fair],'wfair');snow(0,4.5,3,14,1.4,.3);let z=-2.6+dt*1.15;mum(-1.25,z,.1,'joy',{step:stepFor(dt*1.15,.5,M),stride:.5,wave:.45,arm:[2.5+wob(0,.3,9),.35]});olive(1.35,z+.5,-.05,dt<1.4?'smile':'joy',{step:stepFor(dt*1.15,.5,O),stride:.5,turn:-.25,arm:[.5,.2],out:[.4,.2]});reach(cast[O],0,world(cast[M].hand[1]).lerp(world(cast[O].arms[0]),.35));folks([[7,-4.6,.2,.9],[9,4.5,-.4,-.9],[14,-4.4,-3,.7],[1,4.6,-3.2,-.7]],'joy',q=>({...hop(9,.35,q),arm:[2.5+wob(q,.3,12),2.5-wob(q,.3,12)],out:[.3,.3]}));confP(0,8,1,dt*1.0);C(.9,2.2,14.5,0,3.95,0,lerp(12.4,9.6,E(.3,.9)),-.03,14)},
// 18 spin
()=>{open([ground,fair],'wfair');snow(0,4.5,3,14,1.4,.3);let sp=dt*dt*2.6+dt*2;olive(0,1.4,sp,'joy',{arm:[.2,.2],out:[1.4,1.4],foot:[.35*sin(sp*2),-.35*sin(sp*2)],y:.12+.15*abs(sin(dt*6)),air:1,floor:0});coat(O,true,1.6);coats[O].sk.scale.set(1+.22*u,1,1+.22*u);linesOn=.35*u;fx.radial.value=.05*u;let a=-dt*.7;C(12*sin(a)*.5,1.5+1.2*u,1.4+12*cos(a*.5),0,2.95,1.2,7.8,.12*sin(dt*2.6),12)},
// 19 statue
()=>{open([ground,fair,statue],'wfair');chunkC(chunkIce);let a=1.15,r=dt-a,k=1.0;snow(0,4.5,3,14,1.4,.3);statue.position.set(1.4,0,-.9);let hit=dt>a;statue.rotation.z=hit?0:.03*sin(dt*40)*E(.6,1.1,dt);statue.q.visible=!hit;let x=lerp(-3.6,.0,E(0,a*.92,dt));olive(hit?-.5-.9*E(0,.4,r):x,1.6,hit?.7:lerp(-9,.6,E(0,a,dt)),hit?'shock':'joy',{arm:hit?[2.2,2.2]:[.2,.2],out:hit?[.6,.6]:[1.4,1.4],lean:hit?-.35*boom(a):0,sq:sqz(a,.3)});if(!hit)coat(O,true,1.6);
 if(hit){burst(1.4,3.6,-.5,r,{n:90,sp:7,up:9,k:.95});poof(1.4,4,.4,r/1.0,4,0xd6f2ff);if(r<.0){}}quake=boom(a,.7);linesOn=boom(a,.8);fx.flash.value=.35*boom(a,1)*(r<.18);fx.radial.value=.12*boom(a);C(-.8,2.0,14,.4,lerp(4.4,3.9,E(0,a,dt)),0,lerp(11.2,10.2,u),lerp(.02,-.07,E(1.0,1.3,dt)),13.6)},
// 20 who did this
()=>{open([ground,fair],'wfair');snow(0,4.5,3,14,1.4,.3);let j=boom(.45,1);mayor(0,.8,.02,'rage',{talk:1,red:.55,lean:.2,arm:[1.9+wob(0,.12,30),1.9+wob(1,.12,31)],out:[.75,.75],hatOff:[0,.12*abs(sin(dt*22)),.05*sin(dt*30)]});steam(Z);let h=headPos(cast[Z]);quake=.12+.25*j;linesOn=.7;fx.radial.value=.08;C(.7,1.7,11,h.x,h.y+.35,0,lerp(8,6,E(0,.3)),.08,9.8)},
// 21 nothing came out
()=>{open([ground,fair],'wfair');snow(0,4.5,3,14,1.0,.2);let o=ez(.1,.6),shut=dt>1.3;folks([[7,-3.5,-2,.6],[9,3.5,-2.2,-.6],[13,.6,-3.6,0]],'mad',()=>({arm:[.2,.2]}));olive(0,1.8,0,'panic',{lip:shut?.15+.15*abs(sin(dt*9)):o*.9,tear:dt>1.6,twist:.02*sin(dt*45),arm:[.9*o,.9*o],out:[-.2,-.2],pitch:-.04,sq:-.03*E(.4,1)});let h=headPos(cast[O]);sun.intensity*=.6;C(.12,2.9,11.5,h.x,h.y-.18,0,lerp(7,3.7,E(0,.85)),.05*u,9.6)},
// 22 It was me
()=>{open([ground,fair],'wfair');snow(0,4.5,3,14,1.0,.2);let s0=E(0,.3,dt*.9);olive(-1.7,1.3,.45,'wide',{turn:.4*s0,pitch:-.18,tear:1});mum(lerp(4.2,1.05,s0),.3,lerp(-1.1,-.05,s0),'still',{wave:.05,step:dt*8*(1-s0),stride:.4*(1-s0),arm:[.35*s0,.2],out:[.45*s0,.1],a2:[-.6,-.6],o2:[.2,.2]});C(-.5,2.7,12.5,0,4.15,0,lerp(10.4,9.4,u),-.02,11.6)},
// 23 pop
()=>{open([ground,fair],'wfair');snow(0,4.5,3,14,1.0,.2);let q=pop(.82);mum(0,1.0,0,dt<.78?'still':'sad',{wave:.05,sq:-.12*pulse(.5,.78,.84,dt)+sqz(.82,.4),blink:dt>.6&&dt<.95?1:0,arm:[.15,.15],a2:[0,0],o2:[.5,.5]},9+q);folks([[7,-3.6,-2,.6],[14,3.6,-2.2,-.6]],k=>dt>.8?'shock':'mad');let h=headPos(cast[M]);quake=boom(.82,.35);linesOn=boom(.82,.8);wave(0,h.y+1,.6,(dt-.82)/.6,4);C(.3,3.4,12.5,h.x,h.y+lerp(.2,1.3,ez(.75,.95)),0,lerp(6,8.4,ez(.75,.95)),.04,11.4)},
// 24 that's ten
()=>{open([ground,fair],'wfair');snow(0,4.5,3,14,1.0,.2);mayor(0,.8,0,'smug',{talk:1,arm:[.15,1.45],out:[.2,-.05],pitch:-.1});let h=headPos(cast[Z]);sun.intensity*=.55;BL(0xff4a3a,12,[2,3,6]);C(.8,3.2,11,h.x,h.y-.1,0,5.6-1.0*u,-.07,9.8)},
// 25 march
()=>{wall('wnight',1.5);let z=4.2-dt*1.9;mum(0,z,PI,'sad',{step:stepFor(dt*1.9,.55,M),stride:.55,pitch:.2,wave:0,a2:[-.2,-.2],o2:[.4,.4],droop:-.5},10);for(let j of[-1,1])folk(j<0?6:5,j*3.0,z+.4,PI-j*.1,'mad',{step:stepFor(dt*1.9,.55,6),stride:.55,arm:[1.3,1.3]});C(.8,3.1,17,0,5.4,-3,lerp(14.8,12.8,u),.02,15)},
// 26 why do you always have to lie
()=>{wall('wnight',1.5);let y0=boom(1.75,1);olive(0,1.6,.1,'rage',{tear:1,talk:0,lip:.35+.65*(speech[floor(t*30)]||0),red:.25,lean:.16+.1*y0,pitch:-.12,arm:[-.4,-.4],out:[.45,.45],twist:.03*sin(dt*40),sq:.05*sin(dt*16)});let h=headPos(cast[O]);folk(7,-3.6,-1.6,.6,'worry');folk(13,3.5,-1.8,-.5,'worry');quake=.05+.2*y0;linesOn=.6*y0;C(-.7,2.2,11.5,h.x,h.y-.3,0,lerp(6.4,4.1,E(0,.75)),.06,9.8)},
// 27 four hands button the coat
()=>{wall('wnight',1.5);let b=dt*6;mum(1.55,1.1,-1.0,'smile',{coat:false,lean:.2,pitch:.14,wave:.03,arm:[1.3,1.3],out:[0,0],a2:[1.0+.14*sin(b),1.0+.14*sin(b+2)],o2:[-.15,-.15],droop:-.45,gx2:-.6,gy2:-.5},10);olive(-1.25,1.5,.45,'cry',{tear:1,pitch:-.16,turn:.35,arm:[.1,.1]});for(let j of[0,1])reach(cast[M],j,atW(O,'b',.3,(j?1.5:.9)+.12*sin(b+j*2),.9));let m0=E(.45,.65);C(-1.0,3.0,12,lerp(.1,-.2,m0),lerp(4.1,3.2,m0),1,lerp(10.6,7.4,m0),.02,10.7)},
// 28 the gate closed
()=>{let a=1.35*(1-pow(clamp(dt/.62),3));wall('wnight',a);mum(0,-6.6-dt*.6,.0,'smile',{arm:[2.4+wob(0,.25,7),.2],out:[.3,.1],wave:.05,pitch:.05,k:.95},10);olive(0,2.6,PI,'cry',{arm:[.2+1.2*E(.1,.35),.2+1.2*E(.1,.35)],out:[.25,.25],lean:.08});quake=boom(.62,.6);poof(0,.4,-3.2,(dt-.62)/.9,4,0xffffff);C(.4,3.2,16,0,4.6,-3,lerp(11.6,9.8,E(0,.3))+1.5*E(.4,1),.0,15.5)},
// 29 the book
()=>{inHall();let P=book.t0,flip=(k,q)=>{let h=book.fl[k];if(q>0&&q<1){h.visible=true;h.rotation.z=PI*smooth(q);h.position.z=0}};for(let k=0;k<4;k++)flip(k,(dt-.45-.22*k)/.5);book.pg[1].material=scrib;let wr=max(0,dt-1.7),ln=floor(wr*1.7),lx=(wr*1.7)%1,W=P.localToWorld(V(.35+1.25*lx,.18,-1.1+(ln%7)*.36));if(dt>1.5){put(quill,W.x,W.y+.03*abs(sin(dt*30)),W.z,-.15,0,-.45+.12*sin(dt*26),1.0);HL({x:W.x,y:W.y+.5,z:W.z+.3},2,0xffd38a)}else put(quill,lerp(1.5,W.x,ez(.8,1.5)),lerp(6,W.y,ez(.8,1.5)),W.z,-.15,0,-.45+dt*0,1.0);ray(0,4.6,-2.5,.3,0xffd38a,1.1);let q=E(.0,.45);C(lerp(-3,.5,q),lerp(5,7.4,q),lerp(13.5,9.5,q),.8*q,lerp(4.4,3.3,q),0,lerp(10,6.2,q)-.5*E(.5,1),.04*(1-q),lerp(13,10,q))},
// 30 her page
()=>{inHall();let f=ez(.0,.45);book.fl[0].visible=f<1;book.fl[0].rotation.z=PI*f;book.pg[1].material=pagesM[0];olive(-.1,-2.9,0,'wide',{y:1.75,pitch:.42,floor:1.5,arm:[.3,.3],out:[.3,.3]});ray(0,5,-3.4,.3,0xffd38a,1.1);C(.3,7.2,10.5,.1,3.7,-.6,lerp(8.6,7.8,u),.02,11.2)},
// 31 I already ate
()=>{inHome();let q=pop(1.05);mum(-.9,-.9,.15,dt<1?'smile':'grit',{coat:true,wave:.05,ta:-.95,arm:[.2,1.2],out:[.1,-.1],turn:.3,talk:0},q>.01?q:0);olive(1.75,-.5,-.45,'joy',{coat:false,y:.35,arm:[1.1,1.1],out:[-.1,-.1],turn:-.3});let sl=lerp(-.7,1.2,ez(.35,.95));put(bowl,sl,2.02,.95,0,0,0,1.25);reach(cast[M],1,V(sl-.35,2.15,1.0));put(bowl2,1.2,2.02,.95,.0,0,0,.0001);steamAt(sl,2.4,.95);put(candle,.1,2.1,.3,0,0,0,.8);C(-.6,3.2,11.5,-.35,4.0,0,10.6-.6*u,-.03,12)},
// 32 I'm not cold
()=>{town('wnight',1.2);let g=ez(.45,.85),q=pop(1.05);mum(1.15,.9,-.65,'smile',{coat:g<.4,lean:.22,twist:.03*sin(dt*50)*(g>.4),red:0,arm:[1.4,1.4],out:[.1,.1],wave:.04},q>.01?1+q:1);olive(-1.2,1.5,.35,'smile',{coat:g>=.4,turn:.3,pitch:-.14,arm:[.15,.15],sq:sqz(.62,.15)});if(dt<1.1)poof(-.4,2.6,1.8,(dt-.45)/.6,1.8,0xffe0a0);let h=headPos(cast[M]);breathP(h.x-.5,h.y-.2,h.z+.8);C(-.7,2.9,12.5,.45,3.7,0,10-.7*u,.03,11.4)},
// 33 I'm not tired
()=>{inHome();sun.intensity*=.7;let q=pop(1.15),nod=dt<.85?.35+.25*E(0,.8,dt):.12;mum(.35,-1.1,-.1,dt<.85?'sad':'grit',{y:0,blink:dt<.85?1:0,pitch:nod,arm:[1.35,1.35+.35*abs(sin(dt*5))],out:[-.15,-.15],wave:.03,sq:sqz(1.15,.25),gx2:-.4},q>.01?3+q:3);let p=world(cast[M].hand[1]),p0=world(cast[M].hand[0]);put(sockP,p0.x+.05,p0.y+.15,p0.z+.2,0,0,.2,1.1);put(needleP,p.x,p.y,p.z+.2,0,0,.7,1.2);put(candle,-1.2,2.1,1.0,0,0,0,1.1);A(O,-3.6,-3.2,.5,'still',{blink:1,sit:1,y:-.6,foot:[PI/2,PI/2],coat:0});coat(O,true);let h=headPos(cast[M]);C(-.9,3.4,11,h.x-.1,h.y-.5,0,lerp(6.4,7.6,ez(1.0,1.2)),.03,11)},
// 34 trumpet
()=>{inHome();let q=pop(1.75),bl=.5+.5*abs(sin(dt*10));olive(-1.9,.5,.6,'grit',{coat:true,red:.55*bl,k:1,arm:[1.75,1.75],out:[-.32,-.32],lean:-.1,sq:.1*sin(dt*20)});let m=atW(O,'h',0,-.12,.6),D0=V(sin(.75),0,cos(.75));put(trumpet,m.x,m.y,m.z,.0-.1,.6,0,.95+.12*sin(dt*20));let b=atW(O,'h',0,-.1,2.6);notes.forEach((g,k)=>{let v=((dt*1.1+k/9)%1);put(g,b.x-.3+v*.7+.35*sin(k*3+t*5),b.y+v*3.6-.2,b.z+.4*cos(k*4),0,0,.4*sin(t*7+k),.55*sin(PI*v))});mum(1.75,-1.0,-.4,dt<1.7?'grit':'smile',{wave:.1,flap:q>.1?.9*boom(1.75)+.35:.2,lean:-.15,hh:0,sq:sqz(1.75,.3),arm:[.4,.4],out:[.2,.2],turn:-.2},q>.01?5+q:5);table.visible=false;quake=.05+boom(1.75,.2);wave(b.x,b.y,b.z,(dt*2.2)%1,3);C(.4,2.8,12.5,.35,4.3,0,lerp(10.4,12.4,ez(1.6,1.9)),.03*sin(dt*9),12.4)},
// 35 walking alone
()=>{town('wnight',.9);let q=pop(1.75),z=-1+dt*1.2;mum(.5,z,.12,dt<1.6?'sad':'smile',{step:stepFor(dt*1.2,.5,M),stride:.5,wave:.02,ta:-.9,pitch:.1,a2:[0,0],o2:[.45,.45],droop:-.3},q>.01?8+q:8);olive(-3.4,-5.2+dt*1.0,.1,'worry',{step:stepFor(dt,.5,O),stride:.5,arm:[1.8,1.8],out:[-.3,-.3]});C(-.2,2.7,15,-.35,4.1,0,lerp(9.2,11.6,E(.3,.75)),.02,lerp(13.4,14,u))},
// 36 for me
()=>{inHall();book.pg[1].material=pagesM[1];olive(-.1,-1.7,0,'cry',{y:1.55,floor:1.5,tear:1,pitch:.3-.15*E(.4,.9),arm:[1.0,1.0],out:[.1,.1],sq:.03*sin(dt*12)});HL({x:0,y:4.6,z:1.5},7,0xffc880);let h=headPos(cast[O]);C(-.3,4.6,9.5,h.x,h.y-.35,-1.5,5.2-1.1*u,.03,10.6)},
// 37 the ink was still wet
()=>{inHall();book.pg[1].material=pagesM[2];let P=book.t0,a=E(.0,.55),L=P.localToWorld(V(1.2,.15,lerp(-.5,.12,a)));put(quill,...P.localToWorld(V(2.1,.2,.5)).toArray(),-.2,0,-.5+.05*sin(t*8),.8);HL({x:L.x,y:L.y+1.2,z:L.z+.8},1.6+.5*sin(dt*5),0xbfd8ff);let d0=P.localToWorld(V(1.2+0,.17,.18));C(L.x-.15,L.y+5.2,L.z+3.6,L.x-.2,L.y,L.z,lerp(4.9,4.0,a),-.03+.03*u,6.3)},
// 38 ran
()=>{town('wnight',2.2);let z=-6+dt*7.2;olive(.15*sin(dt*9),z,0,'cry',{tear:1,step:stepFor(dt*7.2,1.0,O),stride:1.0,lean:.22,arm:undefined});coat(O,true,1.8);linesOn=.45;fx.radial.value=.06;quake=.08;C(.9,1.5,z+10,0,2.9,z,7.2,.07*sin(dt*7),9.8)},
// 39 a lie is a lie
()=>{wall('wnight',0);let g=ez(1.0,1.25);mayor(.9,-1.2,-.1,'mad',{talk:1,arm:[.3,lerp(.5,2.6,g)],out:[.3,.15],lean:.05+.1*g});folks([[5,-3.5,-1.6,.4],[6,4.9,-1.6,-.4]],'mad',()=>({arm:[1.2,.1]}));olive(-1.7,2.4,PI-.75,'cry',{lean:.1,sq:.05*sin(dt*16),arm:[.2,.2]});quake=boom(1.15,.2);C(1.2,2.0,14.5,.2,5.0,-1,lerp(11.8,10.4,u),.04,14.8)},
// 40 biggest breath
()=>{wall('wnight',0);let b=E(.12,.92);mayor(2.3,-2.4,-.3,'smug',{});olive(-.2,1.7,0,dt<1.4?'grit':'mad',{red:.5*b,sq:.22*b+.02*sin(dt*30)*b,k:1+.18*b,blink:dt<1.2?1:0,arm:[-.3-.3*b,-.3-.3*b],out:[.3+.4*b,.3+.4*b],lean:-.25*b,pitch:-.1*b,lip:.4*b});let h=headPos(cast[O]);for(let k=0;k<0;k++);linesOn=.4*b;fx.radial.value=-.05*b;C(.4,2.4,12,h.x+.2,h.y-.4,0,lerp(7.4,5.6,b),-.05,10.4)},
// 41 lie one: horn
()=>{wall('wnight',0);let q=pop(.95);mayor(2.5,-1.8,-.4,dt>.95?'wide':'smug',{lean:-.12*q});olive(-.3,1.8,.15,'rage',{coat:false,lip:speech[floor(t*30)]||0,arm:[.2,1.6],out:[.4,.1],lean:.12,sq:sqz(.95,.3)});lies(q>.01?q:0);quake=boom(.95,.25);linesOn=boom(.95,.7);let h=headPos(cast[O]);C(-1.0,2.5,12,.1,3.5,0,lerp(6.6,7.6,ez(.9,1.1)),.05,10.6)},
// 42 two and three, four and five
()=>{wall('wnight',0);let a=pop(.25),b=pop(.85);mayor(-2.9,-2.0,.4,'wide',{lean:-.15,arm:[1.4,1.4]});olive(.2,1.6,-.1,'rage',{coat:false,lip:speech[floor(t*30)]||0,arm:[1.5,1.5],out:[.7,.7],lean:.05,sq:sqz(.25,.25)+sqz(.85,.3),y:.4*boom(.85)*abs(sin((dt-.85)*9))});lies(b>.01?3+2*min(1.1,b):1+2*min(1.1,a),{w:8});quake=boom(.25,.25)+boom(.85,.3);linesOn=boom(.85,.7);C(1.0,2.2,13,-.1,3.7,0,lerp(8.2,9.6,ez(.2,.9)),-.06,11.6)},
// 43 wings and tail
()=>{wall('wnight',0);let a=pop(.5),b=pop(1.3);folks([[5,-4,-1.6,.5],[13,4,-1.8,-.5]],'shock',()=>({arm:[1.8,1.8]}));olive(0,.8,0,'rage',{coat:false,k:1.12,lip:speech[floor(t*30)]||0,arm:[2.0,2.0],out:[.8,.8],pitch:-.1,sq:sqz(.5,.3)+sqz(1.3,.35),y:.6*E(.45,1,dt)+.25*sin(dt*8)*E(.6,1,dt),air:1});lies(b>.01?7.0+min(1.2,b):a>.01?5+a:5,{flap:.55,fw:12,w:8});if(a>.01)PP['15dragon0'].g.scale.setScalar(1.15*a);quake=boom(.5,.3)+boom(1.3,.4);linesOn=boom(1.3,.8);ray(0,5,-2.5,.35*min(1,b),0xffe08a,1.4);C(-.5,1.9,14,0,lerp(3.7,4.2,ez(1.1,1.5)),0,lerp(9.6,12.8,ez(1.1,1.5)),.05,13.4)},
// 44 soup: up she goes
()=>{wall('wnight',0);let g=pop(1.05)*1.0,h=max(0,3.6*g);mayor(2.6,-1.2,-.35,'shock',{pitch:-.2*g,lean:-.1});mega(-.5,.4,.05,dt<1?'smug':'joy',h,{lip:speech[floor(t*30)]||0,arm:[.4,.4],out:[1.3,1.3],flap:.5,fw:11,roll:.05*sin(dt*9)*g,sq:sqz(1.05,.12)});quake=boom(1.05,.45);poof(-.5,.2,.6,(dt-1.05)/.9,3.2,0xffffff);linesOn=boom(1.05,.7);let q=ez(.95,1.3);C(.4,lerp(2,1.6,q),16,0,lerp(3.8,6.3,q),0,lerp(10,15.6,q),lerp(-.03,.05,q),15.6)},
// 45 towering
()=>{wall('wnight',0);let st=dt*3.2;mega(-1.4,-1.4+dt*.55,.55,'mad',3.6,{step:st,arm:[.5,1.5],out:[.8,.15],lean:.3,pitch:.2,lip:speech[floor(t*30)]||0,flap:.4,fw:7});mayor(2.0,1.2,-2.35,'shock',{lean:-.2,pitch:-.3,arm:[1.2,1.2],twist:.03*sin(dt*40)});quake=.12*abs(sin(st));C(1.6,1.5,15.5,0,6.2,-.6,lerp(15,12.8,u),-.05,15.6)},
// 46 I have never told a lie
()=>{wall('wnight',0);let g=ez(2.3,2.9);mayor(0,1.2,0,dt<.7?'rage':'panic',{talk:1,red:.35,arm:[1.3+.4*sin(dt*7),1.3-.4*sin(dt*7)],out:[.5,.5],lean:.06,hatOff:[0,0,.03*sin(dt*30)*g]});let h=headPos(cast[Z]);linesOn=.3*boom(.1);C(-.5,3.4,11,h.x,h.y+.1,0,lerp(7,4.9,u),.04,9.6)},
// 47 the hat trembles
()=>{wall('wnight',0);let b=E(.1,1);mayor(0,1.2,0,'worry',{gaze:0,pitch:0,arm:[.1,.1],hatOff:[.04*sin(dt*70)*b,.35*b*abs(sin(dt*24)),.1*sin(dt*52)*b],sq:-.05*b});cast[Z].hair.hat.scale.set(1+.16*b*abs(sin(dt*20)),1+.1*b*sin(dt*37),1+.16*b*abs(sin(dt*20)));let h=headPos(cast[Z]);for(let j of[0,1])gr(Z,'eye',j+20,'head',[(j?1:-1)*.42,.5,.35],[0,0,0],.8*E(.55,.8),{a0:(j?1:-1)*1.0,curl:(j?-1:1)*1.0});quake=.04*b;C(0,3.6,11.5,h.x,h.y+1.0,0,lerp(6.2,7.2,u),0,10)},
// 48 POP
()=>{wall('wnight',0);chunkC(chunkHat);let a=.3,r=dt-a,q=r<0?0:min(1.2,r/.9);mayor(0,.2,0,r<0?'grit':'shock',{hat:r<0,hatOff:[0,0,.1*sin(dt*60)],arm:[2.2,2.2],out:[1,1],sq:r<0?-.2*E(0,a,dt):sqz(a,.4),twist:.05*sin(dt*30)});forty(q);if(r>0){put(hatP,r*2.6,8.3+17*r-8*r*r,1,r*9,0,r*6,1.1);burst(0,7,1,r,{n:70,sp:9,up:9,k:.5});poof(0,6,1.2,r/.9,4.5,0xfff2dc);wave(0,5,1,r/.7,13)}quake=boom(a,1.0);linesOn=boom(a,1.1);fx.flash.value=r>0&&r<.12?.5:0;fx.radial.value=.2*boom(a);let z=ez(a,a+.35);C(.4,lerp(3,2.0,z),15,0,lerp(6.2,6.0,z),0,lerp(8,16.6,z)-.5*u,.05,14.8)},
// 49 forty-one
()=>{wall('wnight',0);mayor(0,-.8,0,'cry',{hat:false,tear:1,arm:[1.4+.5*sin(dt*8),1.4-.5*sin(dt*8)],out:[1,1]});forty(1.3);mega(-4.1,-1.5,.6,'laugh',1.8,{k:.7,arm:[.4,1.5]});folks([[8,3.9,2.2,-.7],[13,-3.6,2.8,.7]],'joy',k=>({...hop(9,.35,k),k:.75,arm:[2.2,2.2]}));let a=lerp(-.4,.35,u);C(16*sin(a),2.4,16*cos(a),0,5.7,-.6,16.4-.8*u,.03,16.4)},
// 50 the gate falls
()=>{let f=dt<.15?0:min(1,((dt-.15)/.75)**2),r=dt-.9,bn=r>0?.05*boom(.9)*abs(sin(r*14)):0;wall('wdawn',0,-(PI/2-.03)*f+bn);mum(.5,-14+dt*.9,0,dt>1.2?'joy':'cry',{wave:dt>1.2?.8:.1,arm:dt>1.2?[2.4+wob(0,.3,9),.4]:[.2,.2],out:[.4,.3],k:1.15},10);olive(-2.2,1.7,PI-.35,'wide',{coat:false,arm:[.4,.4],out:[.3,.3]});lies(7,{fold:1.35,flap:.06});gr(O,'tent',0,'body',[0,0,0],[0,0,0],0,{});poof(0,.4,-9,r/1.1,6,0xffffff);quake=boom(.9,.7);ray(0,6,-20,.55*E(.3,.7),0xffd9a0,2.6);C(.5,3.4,15,.1,lerp(5.4,4.6,E(.3,.8)),-6,lerp(13.5,9.6,E(.35,1)),.0,24)},
// 51 the hug
()=>{wall('wdawn',0,-(PI/2-.03));let r=ez(0,.45),hg=ez(.4,.75);mum(.95,-.1,-.75,'cry',{tear:1,wave:.05,pitch:.2,lean:.12,arm:[1.0,1.0],out:[-.1,-.5*hg],a2:[-.2,.1],o2:[1.5-.3*hg,1.4-.4*hg],roll:.04*sin(dt*4),droop:-.05,wf:.3},10);
 olive(lerp(-4.2,-.85,r),lerp(1.6,.55,r),1.05,'joy',{coat:false,tear:1,step:dt*14*(1-r),stride:.7*(1-r),lean:.12+.1*hg,pitch:-.2,arm:[1.5,1.6],out:[-.1,-.35*hg],sq:sqz(.45,.2)});
 lies(8,{fold:.9,flap:.25});gr(O,'horn',0,'head',[0,.85,.1],[-.55,0,0],.7,{});for(let j of[0,1])gr(M,'tent',j+3,'body',[(j?-.6:-.8),.75-.35*j,.35],[0,-1.2,0],.95*hg,{a0:-1.4,curl:-1.6,amp:.15,L:3.4});ray(0,5,-6,.4,0xffd9a0,1.6);motes(0,4.5,2,3.4,0xffe0a0,1);C(lerp(-1.6,.8,u),2.8,13,.15,4.0,0,lerp(11.6,9.4,E(.1,.9)),.03,13)},
// 52 are you cold
()=>{wall('wdawn',0,-(PI/2-.03));mum(.3,.2,-.05,'smile',{tear:1,talk:0,lip:speech[floor(t*30)]||0,pitch:.14,tilt:.08*sin(dt*2),twist:.012*sin(dt*50),arm:[1.0,.9],out:[-.1,-.1],wave:.03,gx2:-.2,gy2:-.4},10);let h=headPos(cast[M]);breathP(h.x-.2,h.y-.3,h.z+1.1);ray(0,6,-6,.35,0xffd9a0,1.6);C(-.5,4.0,10.5,h.x,h.y+.25,0,6.2-.5*u,.03,10)},
// 53 no
()=>{wall('wdawn',0,-(PI/2-.03));let q=pop(.62);mum(1.35,-.3,-.5,'smile',{coat:true,pitch:.2,turn:-.25,wave:.05,arm:[.4,.4]},10);olive(-.95,1.3,.3,dt<.6?'smile':'smug',{coat:false,turn:.25,pitch:-.05,twist:.035*sin(dt*55),arm:[1.3,1.3],out:[-.45,-.45],lip:0,sq:sqz(.62,.25)});lies(8,{fold:1.2,flap:.12});gr(O,'bunny',0,'body',[-.15,.0,-.7],[0,.0,0],.0001);gr(O,'fox',0,'body',[-.45,.6,-.5],[0,0,0],1.0*q,{a0:-1.15,curl:1.9,amp:.45,w:9});quake=boom(.62,.08);let h=headPos(cast[O]);C(-.9,2.6,12,-.45,3.55,0,lerp(9.6,9.0,u),-.03,10.8)},
// 54 check for a tail
()=>{town('wnight',.2);let W=ez(2.4,3.0),z=-3.2+dt*1.0;mum(.95,z,-.05,'smile',{coat:true,step:stepFor(dt,.45,M),stride:.45,wave:.12+.45*W,arm:[.35,.2],a2:[0,0],o2:[.6,.6],turn:-.3*pulse(.12,.3,.6),pitch:.06},10);olive(-1.35,z+.35,.05,dt<2.4?'smile':'laugh',{coat:false,step:stepFor(dt,.45,O),stride:.45,turn:.35*pulse(.15,.35,.6),arm:[.2,.6],out:[.2,.4],sq:.04*sin(dt*16)*W});lies(8,{fold:.7,flap:.2+.2*W});gr(O,'fox',0,'body',[-.45,.5,-.5],[0,0,0],1.0,{a0:-1.2+.35*W*sin(dt*9),curl:1.9,amp:.4+.35*W,w:5});reach(cast[O],1,world(cast[M].hand[0]));motes(0,4,2,4,0xffe0a0,.8);folks([[3,-5,-7,.6],[7,5,-7.5,-.6]],'smile',()=>({arm:[.2,2.4+wob(0,.3,8)]}));C(lerp(-.8,.6,u),lerp(2.0,2.8,u),14,-.1,lerp(3.5,4.3,E(.4,.95)),0,lerp(lerp(10,9.6,E(.1,.4)),13.2,E(.5,1)),.02,lerp(16,13.5,u))}
]
function hideO(){cast[O].g.visible=false}
const confG=G(s),confA=Array.from({length:60},(_,k)=>[mesh(confG,0,0,0,new T.PlaneGeometry(.22,.14),new T.MeshBasicMaterial({color:[0xff5a4a,0xffc53d,0x36b98a,0x4a90e2,0xe858a0][k%5],side:T.DoubleSide}),false),rand(),rand(),rand()])
function confP(x,y,z,q){confG.visible=true;confA.forEach(([o,a,b,c],k)=>{let v=q-b*.5;o.visible=v>0;o.position.set(x+(a-.5)*9+.4*sin(t*4+k),y+2*v*3-3.2*v*v-c*1.5,z+(c-.5)*5);o.rotation.set(t*5+k,t*3,k)})}
const brG=Array.from({length:6},()=>add(s,new T.Sprite(new T.SpriteMaterial({map:halo,color:0xe8f2ff,transparent:true,depthWrite:false})),0,0,0))
function breathP(x,y,z){brG.forEach((o,k)=>{let v=((dt*.7+k/6)%1);o.visible=true;o.position.set(x-.5*v+.1*sin(k*3),y+.35*v,z+.6*v);o.scale.setScalar(.25+1.1*v);o.material.opacity=.4*(1-v)*min(1,v*5)})}
const steamAt=(x,y,z)=>breathP(x+.25,y,z)


const pre=time=>{wsetup(time);S[i]();
 if(quake>0){cam.position.x+=quake*(.6*sin(t*71)+.4*sin(t*113+1));cam.position.y+=quake*(.6*sin(t*83+2)+.4*sin(t*127));cam.rotateZ(quake*.05*sin(t*67))}
 if(linesOn>.02){lineP.visible=true;let h=Math.tan(cam.fov*PI/360)*.5;lineP.quaternion.copy(cam.quaternion);lineP.position.copy(cam.position).add(V(0,0,-.5).applyQuaternion(cam.quaternion));lineP.scale.setScalar(h);lineP.rotateZ(floor(t*24)*1.7);lineM.opacity=min(.75,linesOn);lineM.color.set(lineC)}}
window.frame=time=>{pre(time);return render()}

// snowflakes near the lens would cover faces
S.forEach((f,i)=>{S[i]=()=>{f();if(snowI.visible){for(let k=0;k<sP.length;k++){snowI.getMatrixAt(k,M4);V1.setFromMatrixPosition(M4);if(V1.distanceTo(cam.position)<.86*fx.focus.value){M4.makeScale(0,0,0);snowI.setMatrixAt(k,M4)}}snowI.instanceMatrix.needsUpdate=true}}})
