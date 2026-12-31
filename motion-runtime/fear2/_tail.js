// 25
()=>{if(u<.6){let v=u/.6;harbor(.2,.55,1.5);let dn=E(.06,.4,v),x=.35,z=-.2
  let w=wren(x,z,.12,v<.45?'panic':'wide',{y:2.1*(1-dn),air:dn<.95,pose:act(toss,[.05,tuck],[.2,leanIn],[.29,standP],[.38,{N:[-.3,-.42,.12],S:[-.08,-.2,0]}],[.5,{N:[-.42,-.55,-.1]}]),blink:pulse(.62,.68,.76,v)>.5})
  let hold=here(w,-1.25,1.5,.1),away=E(.44,.6,v),hd=headPos(w)
  gus(-.5,-3,{kind:true,k:1.05,nod:-1.05+.3*away,pitch:.3,hands:[hold.lerp(V(-3,1.5,-1.4),away),here(w,1.25,1.5,.1).lerp(hd.clone().add(V(1.05,.95-.35*pulse(.68,.8,.92,v),.1)),E(.5,.66,v))]})
  oceanLight(1.5);track(0,z,10.6-1.2*v,-.16,3.9,2.6,.03)
 }else{let v=(u-.6)/.4;harbor(.3,1.5);let c=pulse(.18,.42,1.2,v)
  let w=wren(.15,1,.2,'panic',{pose:play([[0,leanIn],[.05,tuck,1.5],[.5,{...fold,N:[-.3,.3,.1]}]],v*1.12)})
  gus(-.1,-1.5,{kind:true,k:1.24,nod:-1.75*c,pitch:.34,roll:.09*sin(t*9)*c,hands:[V(-2.6+.4*c,2.4,1.2),V(2.7-.4*c,2.4,1.2)]})
  jets([[-4,-1,-5,2,12,1.5,.95,2.1],[4,-1,-5,-2,12,1.5,.95,2.1]]);hit(.6*span()+.36,.9);rainfall(0,0,5,12,9);oceanLight(1.6)
  track(0,0,11-.8*v,.2,3.6,1.4,.06)}},
// 26
()=>{let k=u<.42?0:u<.78?1:2;harbor(.12,.8);let n=3+8*E(.03,.38),lit=E(.34,.46)
 let step=1.5*E(.42,.62),w=wren(k===2?0:.9,1.4+step,k===0?PI*.93:.1,'wide',{pose:k===0?act(leanIn,[.06,{N:[-.55,.1,0],S:[-.2,0,0]}],[.24,{A0:[.7,.7,0,.6],A1:[.7,.7,0,.6]}]):addP(go(WR,'walk',step),{N:[-.22,-.35+.7*E(.5,.95),0],S:[-.12,.1,0]}),blink:false})
 gus(-.3,-3,{kind:true,k:1.22,eyes:n,lit,nod:.35*E(.36,.5),pitch:.05,hands:[V(-4.3-.5*lit,3.5+2.4*lit,-1.6),V(4+.5*lit,3.5+2.4*lit,-1.6)]})
 eyeBeams.forEach((o,m)=>{if(lit<.05)return;let a=(m-2.5)*.42+.5*sin(t*1.7+m*.6);put(o,-.3+(m-2.5)*.55,7.1+.5*(m%2),-1.3,.22+.12*sin(t*2+m),a,0,1);o.children[0].material.opacity=.2*lit})
 fx.bloom.value=.5+.5*lit;fx.flash.value=.5*pulse(.35,.4,.5);BL(0xffd676,8+18*lit,[0,5,3]);HL(V(0,4,5),9*lit,0xffcf74)
 if(k===0)C(1.4,5.3,9,-.2,7,-2,7.6-1.2*u,.03)
 else if(k===1)track(0,-1,19-3*E(.42,.78),.32,5.2,1.6,-.05,16)
 else F(WR,6.2,{a:-.3,up:-.6,push:1})},
// 27
()=>{town('night');let v=vN(2),k=cutN(2),d=v*13;BL(0xffb45c,14,[0,5,6])
 ;[7,13,17,10,6,1,2,3,5,8,9,11,12].forEach((id,n)=>{let row=floor(n/4),kind=['sprint','run','jog'][n%3],D=d*(.86+.07*(n%4)),x=(n%4-1.5)*2.15+.5*sin(n*4),z=-10-row*4.4+D+(k?1:0),trip=n===(k?1:2)?pulse(.25,.5,.85,v):0
  let P=go(id,kind,D,n*.23);P=n%3===0?over(P,flail(t,n)):n%3===1?over(P,headGrab(t,n)):addP(P,{N:[-.1,.9*sin(t*4+n),0]})
  if(trip)P=mix(P,full({...tuck,H:[0,1,.4]}),trip)
  let p=A(id,x,z,.12*sin(n+t*2),n%2?'panic':'shock',{pose:P,blink:false,lip:.5+.4*sin(t*11+n)})
  if(n===(k?2:1))A(4,x+.1,z-.2,PI/2,'panic',{pose:over(full({}),flail(t*1.3,4)),gz:0,gx:-1.35,y:4.6+.25*sin(t*14),air:true})})
 chicken(-3.8,-19+d*1.05,1.35,runner(d));dog(3.6,-18+d,1.35,runner(d+1));spider(0,-23+d,1.6,runner(d+2));broccoli(1.7,-20+d,1.4,runner(d*1.4))
 quake=.03;if(!k)track(0,-4.5+d*.7,14.5,.12,3.6,1.1,.05,13);else track(0,-6+d*.8,12.4,-.42,3.8,2.6,-.07,12)},
// 28
()=>{let k=cutN(2),v=vN(2);harbor(k?.75:.5,.7);let turn=E(.18,.5,v)
 if(!k){let w=wren(.2,1.6,PI*.9*(1-turn),'wide',{pose:play([[0,leanIn],[.14,{S:[0,.5,0],N:[0,.7,0]}],[.36,{...standP,N:[-.2,.05,.08]}],[.62,{...leanIn,S:[-.24,0,0],N:[-.3,.1,0]}]],v*1.03),blink:false})
  let hide=E(.52,.85,v);gus(1.5-1.2*hide,-2.4,{k:1.05,yaw:PI*.8*(1-turn),nod:.5-2.9*hide,pitch:-.05+.2*hide,hands:[here(w,-1.3,1.7,0).lerp(V(-1.6,2,-1.4),1-hide),here(w,1.3,1.7,0).lerp(V(3.6,2,-1.4),1-hide)]});BL(0xc9e6ff,10,[0,5,5]);track(.3,0,11.4-.9*v,.1,4.1,2.7)}
 else{titan(9+.5*v,{z:-24+2*v,x:.8*sin(v*4),bow:.05,turn:.2*sin(v*5)});wren(-1.3,4,PI,'wide',{pose:play([[0,standP],[.2,{S:[-.15,0,0],N:[-.4,0,.05]}],[.5,{F0:[-.6,0,.7,0],S:[-.25,0,0]}]],v)})
  gus(3,2.2,{yaw:PI,nod:-1.9,k:.8});C(-1.9,2.3,14,-.1,6.2,-8,17.5-1.2*v,.03)}},
// 29
()=>{let k=cutN(2),v=vN(2);harbor(.36,.9);sweep.visible=false
 if(!k){let g=titan(12,{x:4-3*E(0,1,v),z:-17,y:6,yaw:-.35,arm:[.2,1.9-1.1*E(.05,.8,v)],out:[.2,.8-1.25*E(.05,.8,v)],roll:.1});tower.position.set(-3.2,-2,-10);tower.scale.setScalar(.72);let e=world(g.arms[0].end);C(-1,1.6,18,lerp(e.x,-2,.35),lerp(e.y,8,.35),-13,30-3*v,-.06)}
 else{titan(11,{z:-13,y:3.6,turn:-1.25+1.3*E(.12,.62,v),bow:.3*E(.4,.9,v)-.1,yaw:-.25+.25*v});C(1.8,1.3,18,0,14.6,-13,27-3*v,.05)}
 sweep.visible=true;quake=.025},
// 30
()=>{harbor(.24);let w=wren(0,0,.1,'wide',{pose:act({N:[-.35,0,0],S:[-.1,0,0]},[.12,{N:[.3,-.08,.05],S:[.1,0,0]}],[.4,{N:[.36,.12,-.06]}],[.62,{N:[-.36,.05,.08],S:[-.16,.08,0]}]),blink:u>.1&&u<.16||u>.58&&u<.64})
 let f=E(.14,.34)*(1-E(.7,.95)*.35);grab(w,1,world(w.zip).add(V(.06,.02,.12)),f);grab(w,0,here(w,-.75,1.05,.72),E(.24,.45)*.9)
 gus(-.2,-3.6,{nod:-1.9,eyes:5});BL(0xffe2ae,10,[0,4,4]);track(0,0,8.1-1.5*u,.22,3.75,3.5,.02,8)},
// 31
()=>{let k=u<.52?0:1,v=k?(u-.52)/.48:u/.52;harbor(.2,1.4)
 if(!k){let st=E(.1,.5,v),im=max(0,v-.5);titan(12.5,{x:1.3*sin(st*PI)-.5,z:-25+7*st,y:5+1.5*sin(st*PI),roll:.13*sin(st*PI),arm:[.5-.8*st,-.3+.9*st],bow:.08})
  hit(.5*.52*span(),1.1);boats.forEach((b,n)=>{b.position.y+=2.6*tossAt(.52+.04*n,.9+.03*n,v);b.rotation.z+=.6*sin(im*12+n)*(im>0)*(1-v)})
  jets([[-7,-1,-14,-2,17*exp(-im*3)*(v>.5),1,v>.5?.95:0,2.6],[8,-1,-14,2,17*exp(-im*3)*(v>.5),1,v>.5?.95:0,2.6]])
  A(DA,-.6,2-3*v,PI,'shock',{pose:go(DA,'run',3*v)});C(-2.5,1.4,17,0,10.2,-16,29,.05)}
 else{let g=titan(8.5,{z:-9+5*E(.05,.8,v),y:5.4,bow:.95*E(.08,.7,v),turn:.4*sin(v*3.6)-.2,pitch:.24*E(.05,.8,v),yaw:0});let e=world(g.h);C(0,3.4+3*v,17,e.x,lerp(9.5,e.y,E(.05,.5,v)),e.z,19-7*E(.1,.95,v),-.04+.08*v)}},
// 32
()=>{let k=u<.3?0:u<.66?1:2;harbor(.2,1);let L=span()
 if(k===0){let v=u/.3,d=v*11;titan(10,{z:-21,y:4.4,arm:[.3+.3*sin(v*4),.3-.3*sin(v*4)],roll:.07*sin(v*4)});dad(0,-12+d,0,'panic',{pose:go(DA,'sprint',d),lip:.7});C(-4,3.4,17,0,8.4,-14,21-2*v,.05)}
 else if(k===1){let v=(u-.3)/.36,d=9*E(0,.36,v)*.9+2.2*E(.3,.6,v)+7*max(0,v-.74),z=-8+d,sl=pulse(.32,.46,.78,v),run=1-E(.3,.4,v)+E(.74,.86,v)
  titan(10,{z:-24,y:4.4,arm:[.2,.5]});dad(0,z,0,sl>.3?'grit':'panic',{pose:mix(play([[0,leanIn],[.46,{...toss,H:[0,1.2,-.3],S:[-.4,.2,.3]},1.6],[.62,{H:[0,.95,0],S:[.7,.1,0],N:[-.6,0,0],A0:[1.2,.5,0,.2],A1:[1.2,.5,0,.2],F0:[-.6,0,.9],F1:[.65,.1,-1.1,1.2]},1.6],[.95,{...leanIn,F0:[-.6,0,.8],F1:[.6,0,-.7,.6]},1.4]],v*.36*L),go(DA,'sprint',d),clamp(run)),lip:.6})
  splash(0,z+.5,.3+.36*.44,0,.7);BL(0xcfeaff,13,[0,5,z+4]);track(0,z,11.3,.42,3.3,1.5,-.08,10)}
 else{let v=(u-.66)/.34,c=E(.08,.3,v);titan(10,{z:-22,y:4.4,arm:[.4,.1],bow:.3});let p=dad(0,0,.12,'panic',{pose:play([[0,leanIn],[.1,{S:[-.2,0,0],N:[-.2,0,0],U:[.2,.2]}],[.4,{S:[.42,.12,0],N:[-.28,0,0],F0:[-.6,0,.8]},1.5],[.78,{S:[-.05,-.2,0],N:[-.18,-.2,0]}],[1,{S:[.45,-.1,0],N:[-.3,0,.05]},1.5]],v*.34*L),lip:.55+.45*abs(sin(v*9)),tear:true})
  for(let n of [0,1])grab(p,n,p.head.localToWorld(V(sides[n]*.92,-.42,.95)),c,V(1.8*sides[n],-.4,.2))
  BL(0xffe0b8,14,[0,5,5]);track(0,0,9.5-1.1*v,.2,4.7,3,-.03,10)}},
// 33
()=>{harbor(.24);let d=2.6*E(0,.2),b=.1*sin(dt*13)
 let p=dad(0,-2.6+d,.16,u>.7?'wide':'worry',{pose:mix(go(DA,'run',d),addP(act(leanIn,[.14,{H:[0,1.62,0],S:[1,0,0],N:[.05,0,0],F0:[-.75,0,.3],F1:[.75,0,-.2]},1.5],[.44,{S:[.9,.12,.06],N:[.1,.1,0]}],[.62,{S:[.62,.1,0],N:[-.62,-.12,0]}],[.8,{H:[0,1.86,0],S:[.22,0,0],N:[-.2,0,.05]}]),{S:[b,0,0],U:[-b,-b]}),E(.1,.24)),lip:.4+3*b})
 let kn=E(.18,.32)*(1-E(.72,.9));for(let n of [0,1])grab(p,n,world(p.knee[n][1]).add(V(sides[n]*.2,.3,.45)),kn,V(2*sides[n],.1,-.6))
 BL(0xffd9b0,14,[0,5,5]);track(0,0,10.6-1.6*u,.3,3.7,2.2,.03,9)},
()=>{harbor(.3);let p=dad(0,0,-.1,u<.35?'worry':'cry',{tear:u>.25,pose:act({S:[.05,0,0]},[.12,{N:[-.05,.16,.1],U:[.2,.2]}],[.36,{N:[.16,-.06,-.1],S:[.22,0,.05],U:[.3,.3]}],[.62,{N:[-.12,.1,.14],S:[.12,0,-.05]}],[.84,{N:[.12,-.05,0],S:[.28,0,0]}])})
 grab(p,1,here(p,.12,1.35,.72),E(.2,.42));BL(0xffd2a4,15,[1,6,5]);F(DA,6,{a:.28,dy:.1,push:1.2})},
// 35
()=>{let k=cutN(3),v=vN(3)
 if(k===0){inside();empty(.6,-4,2.5,{y:4.5,bow:.3,arm:[.4,.4],out:[.4,.4]});let w=zipGirl(cast[DA],0,0,0),p=dad(1.25,-.5,-.86,'smile',{pose:play([[0,fold],[.08,{S:[.5,.2,0]}],[.4,{S:[.3,.1,.05],N:[-.1,-.2,.1]}]],v)});w=zipGirl(p,1,E(.1,.6,v),.8*pulse(.55,.68,.85,v));track(0,0,10.4-.8*v,.1,3.7,3.4)}
 else if(k===1){town();let d=v*4.4,z=d-3;empty(.2,z-4.5,2.7,{y:4.4+.2*sin(t*7),bow:.35,arm:[.5*sin(t*7),-.5*sin(t*7)]});let p=dad(.95,z,0,'smile',{pose:addP(go(DA,'walk',d),{N:[.12,-.65*pulse(.1,.4,.9,v),0]})}),w=wren(-1.25,z,0,'joy',{pose:addP(go(WR,'jog',d,.2),{N:[-.15,.6*pulse(.2,.5,1,v),0]}),y:.5*tossAt(.35,.8,v)});joinHands(p,w,-.25,2.35+.3*tossAt(.35,.8,v),z+.1);track(0,z,12.2,-.2,4.3,2.6)}
 else{town();let h=tossAt(.12,.85,v),x=-1.6+3*E(.12,.85,v);empty(.3,-4.4,2.7,{y:4.4,bow:.35,arm:[.9*h,.9*h]});put(pudl,0,.04,1.2,0,0,0);let p=dad(.2,-.7,0,'joy',{pose:mix(full({...fold,F1:[.7,0,-.4]}),full({...standP,S:[-.18,.4*(v-.5),0]}),E(.08,.4,v)*(1-E(.7,.95,v)))}),w=wren(x,1.3,.1,'joy',{y:2.3*h,air:h>.05,pose:mix(full(tuck),full(toss),h),gz:-.2*sin(v*6)});for(let n of [0,1])grab(p,n,here(w,sides[n]*.85,1.55,-.55),1);track(0,0,11.4,-.12,4.1,3)}
 fx.tint.value=.5;fx.flash.value=.5*exp(-v*9)},
// 36
()=>{harbor(.18,1);let k=cutN(2),v=vN(2),d=dt*12.5
 if(!k){let z=3.4-d,gr=pulse(.12,.4,.85,v);titan(9,{z:-23,y:4,arm:[.6,.6],out:[.5,.5]});let w=wren(-.55,z,PI,'grit',{pose:addP(go(WR,'sprint',d),{S:[0,.4,0]},gr)})
  let p=dad(1.7,-1.6,-.5-1.1*E(.3,.8,v),'panic',{pose:play([[0,leanIn],[.12,{S:[.3,.5,.2],F0:[-.9,0,.6]}],[.34,{H:[-.3,1.3,.2],S:[.7,.5,.2],N:[-.4,0,0],F0:[-1.1,0,1.1],F1:[.6,0,-.7,.7]},1.5]],v*.92),lip:.8});grab(p,0,headPos(w).add(V(.5,-.7,.8)),gr);gallop(-1,z+5,d);cast[WR].g.visible=true
  C(3.6,3.6,-11,-.3,3.7,-1,12.5-1*v,.05);cam.position.x+=0}
 else{let z=15-d;titan(8,{z:-24,y:3.6});let w=wren(.3,z-2,PI,'grit',{pose:go(WR,'sprint',d)});gus(-2.5,z+.6,{run:true,yaw:PI,k:.9,y:.7*abs(sin(d)),nod:-.8});BL(0xffe7bc,16,[2,4,z-8]);track(-.7,z-1.4,10.6,2.62,3.6,1.1,-.08,9)}},
// 37
()=>{harbor(.12,.8);let k=u<.26?0:u<.62?1:2
 if(k===0){let v=u/.26,up=E(.4,.85,v);titan(9,{z:-9,y:5});let w=wren(.2,1.2-1.4*E(0,.4,v),2.5,'grit',{y:1.5*E(.2,.4,v)+4.6*up,pose:play([[0,tuck],[.2,{...tuck,F1:[.6,.9,.5]}],[.55,toss,1.6],[.85,{A0:[2.9,.2],A1:[2.6,.3]}]],v*1.18),air:v>.2})
  let f=here(w,0,-1.9,0);gus(-.4,-2.6,{kind:true,k:1,nod:-1.2+1.7*up,yaw:.1,hands:[f.clone().add(V(-.75,-.2,.3)),f.clone().add(V(.75,-.2,.3))]});BL(0xffdf9c,14,[1,5,5]);track(0,0,12.8,.42,4.8+2*up,2.4,.04)}
 else if(k===1){let v=(u-.26)/.36,G9=titan(9,{x:0,z:-6,y:6,roll:.02,bow:.25,yaw:0,arm:[.1,.1]}),n=v*5,s0=floor(n),f=E(0,.62,n-s0),y=1.2+1.25*(s0+f),lr=s0%2?1:-1,zf=frontZ(G9)
  let yaw=PI-.5,w=wren(.1+.22*lr*(1-2*f),zf+1,yaw,'grit',{y,air:true,gz:.13*lr*(1-2*f),pose:{H:[0,1.8,0],S:[.05,.25*lr*(1-2*f),0],N:[-.45,.3,0],F0:[-.55,lr>0?.8+.5*f:1.3-.5*f,.55,.3],F1:[.55,lr>0?1.3-.5*f:.8+.5*f,.55,.3]}})
  let hi=y+5.1;for(let h of [0,1]){let mv=(h?1:-1)===-lr,yy=mv?hi-1.3+1.25*1*f*1.5:hi+.1-1.25*f;grab(w,h,V(.1+(h?-.62:.62),yy,zf+.45+(mv?.5*sin(PI*f):0)),1)}
  climbButtons.forEach((o,m)=>put(o,.1,2.4+1.55*m,zf+.12));BL(0xffe3a4,16,[-3,y+4,zf+8]);track(.1,zf+1,9.6,.95,y+3.2,y+1.6,-.05,10)}
 else{let v=(u-.62)/.38,rise=E(0,.3,v),con=E(.3,.62,v),g=titan(10,{x:13.54,z:-2.2,y:6.71,roll:.02*sin(v*9),yaw:0,out:[.08,.2],arm:[.32,.41]}),end=world(g.arms[0].end),x=end.x-1.97,y=lerp(end.y-5.4,end.y-3.86,rise)
  let w=wren(x,1.16,.5,'wide',{y,air:true,pose:play([[0,tuck],[.1,{A1:[1.3,.4,0,1.2],F0:[-.5,.2,.2],F1:[.5,.6,.5]}],[.52,{A1:[2.4,.3,0,.3],S:[-.08,.2,-.1],N:[-.45,.5,0]}],[1.1,{N:[-.5,.55,.1],F1:[.5,.3,.1]}]],v*1.73)})
  grab(w,1,end.clone().add(V(0,.6,.1)),con);gus(x-.2,-2.2,{kind:true,y:y-3.3,k:.95,nod:-1.1,hands:[V(x-.8,y-.1,1),V(x+.8,y-.1,1)]});BL(0xffdfa1,15,[x,y+4,5]);if(con>.9)fx.flash.value=.25*pulse(.6,.68,.9,v)
  C(x-3+v,y+3.4,14,x+.7,y+3.5,0,10.8-2.1*con,-.04)}},
// 38
()=>{harbor(.1,.7);let q=[.12,.38,.62],e=q.map(a=>pop(a,u)*(u>a)),s1=(a)=>{let x=(u-a)*span();return x<0?0:min(1.12,pop(0,x))},k=lerp(lerp(lerp(8.4,5,s1(q[0])),2.5,s1(q[1])),1,s1(q[2])),fin=E(.7,.76),z=0
 let sq=q.reduce((a,b)=>a+sqz(b,.22,u*span()),0),y0=.79*k*2.02,drop=tossAt(.6,.76)*.8
 let w=wren(0,z+.02,0,u<.7?'wide':'joy',{jumper:fin<.5,y:u<.62?max(0,(k-1)*1.5):drop,air:u<.72,pose:act(toss,[.12,tuck],[.24,toss],[.38,tuck],[.5,toss],[.64,{...fold,N:[-.3,0,0]}],[.8,{...standP,N:[.25,0,0],A0:[.9,.55,0,.7],A1:[.9,.55,0,.7]}],[.91,{N:[-.25,.3,.1],A0:[1.1,1,0,.3],A1:[1.1,1,0,.3]}])})
 if(fin<.5)empty(0,z,max(1,k),{y:y0+drop,sq,bow:.1,arm:[.3+1.1*(k>1.4)*abs(sin(t*6)),.3+1.1*(k>1.4)*abs(cos(t*6))],out:[.5,.5],yaw:0,roll:.1*sin(t*8)*(k>1.4)})
 for(let a of q){let x=(u-a)*span();if(x>0&&x<.6)hit(a*span(),.8)}
 let ds=E(.76,.96);if(u>.74)dad(2.5-.35*ds,-3.4+3.6*ds,-.6,'cry',{tear:true,pose:addP(full({...fold,H:[0,1,0],A0:[1.2,.5,0,.5],A1:[1.2,.5,0,.5],F0:[-.6,0,.6,.0],F1:[.6,.1,-1,1.2]}),{S:[-.25*(1-ds),0,0]})})
 BL(0xffe2a0,16,[0,5,6]);let hh=lerp(9.8,31,clamp((k-1)/7.4));track(.4*E(.7,.9),z,hh+1*E(.74,.9),-.08,lerp(3.6,11.5,clamp((k-1)/7.4)),lerp(3,4,clamp((k-1)/7.4)),.02,lerp(12,23,clamp((k-1)/7.4)))},
// 39
()=>{harbor(.11,.39);hugPair({kn:1-E(.6,.92),rush:E(0,.14),back:E(.12,.3),lift:E(.6,.92),talk:DA});track(.2,0,10.8-.9*u,.34-.5*u,3.6+.8*E(.6,.92),2.7,.03)},
()=>{harbor(.11,.39);let w=wren(-1,.7,.95,'smile',{talk:true,tear:true,pose:act({},[.1,{S:[-.18,0,0],N:[-.12,0,.08]}],[.3,{S:[.12,-.2,0],N:[-.05,.1,.12]}],[.6,{S:[.05,.15,0],N:[-.12,-.1,-.08]}])}),wipe=E(.22,.38),r=.3*sin(u*24)
 let p=dad(1.25,-.45,-.62,'cry',{tear:u<.5,pose:act(fold,[.1,{S:[.25,0,.05],N:[-.05,-.1,-.05]}],[.34,{N:[.02,-.25,.16]}],[.52,{N:[.02,.02,-.1]}],[.7,{N:[-.06,-.2,.1],S:[.18,0,0]}])})
 grab(w,1,p.head.localToWorld(V(-.72,-.3+r*.5,.72)),wipe,V(1,-1,-.3));grab(p,0,here(w,.9,1.3,-.35),1);BL(0xffd2ac,14,[.5,5,5]);guard(-3.2,-5,.9,{nod:-.8});track(.15,0,8.7-.8*u,.2,3.6,3.3,0,10)},
()=>{harbor(.11,.39);let tug=pulse(.5,.62,.86),hd=PP[WR+'hood0'].g
 let w=wren(-1,.8,.75,u>.52&&u<.8?'laugh':'smile',{pose:act({},[.12,{N:[-.1,.1,.08]}],[.55,{N:[.35,0,-.1],S:[.18,0,0],U:[.25,.25]}],[.78,{N:[-.35,.2,.14],S:[-.1,0,0]}])})
 let p=dad(1.25,-.4,-.7,u<.42?'cry':'joy',{talk:true,tear:u<.6,pose:addP(act(fold,[.08,{S:[-.05,0,0],N:[-.2,0,.12]}],[.26,{S:[.3,0,0],N:[.12,-.12,-.06]}],[.46,{S:[.42,.12,0],N:[.06,-.15,.08]}],[.8,{S:[.05,0,.05],N:[-.22,0,-.12]}]),{U:[.07*sin(t*17)*E(.1,.3),.07*sin(t*17)*E(.1,.3)]})})
 hd.rotation.x=.55*tug;grab(p,0,headPos(w).add(V(.35,1.1-.75*tug,.35)),E(.34,.5)*(1-E(.84,.97)));grab(p,1,here(w,1.2,1.4,.2),1);BL(0xffd2ac,14,[.3,5,5]);guard(-3.2,-5,.9,{nod:-.8+.2*sin(t*9)});track(.1,.2,9.2-.9*u,.12,3.6,3.2,0,10)},
// 42
()=>{town();let k=u<.36?0:u<.66?1:2,L=span(),z,d
 if(k===0){let v=u/.36;d=v*7.2;z=d-6;wren(-1.5,z+.6,.05,'joy',{pose:addP(go(WR,'jog',d),{N:[-.1,.7*pulse(.2,.5,.95,v),0]})});let b=abs(sin(d*.95));gus(1.4,z-1.6,{kind:true,k:.86,run:true,y:1.3*b,roll:.13*sin(d*.95),nod:.2,hands:[V(-.3,2.4+1.3*b,z-.2),V(3.5,3.9+1.3*b,z-.2)]});put(schoolBag,3.5,3.1+1.3*b,z+.1,0,0,.5*sin(d*1.9),1.25);chicken(-5,z-5,1.1,{yaw:.3});track(.2,z,13.4-v,-.18,4.4,2.6)}
 else if(k===1){let v=(u-.36)/.3,f=E(.14,.48,v),z=-1+4.4*E(0,.6,v);wren(-2,.8+2*v,.7*E(.4,.7,v),v>.45?'shock':'joy',{pose:play([[0,standP],[.42,{...toss,F0:[-.6,0,-.3],F1:[.6,0,.3]},1.4],[.85,leanIn]],v*.3*L)})
  gus(1.2,z-1,{kind:v<.2,k:.86,y:1.6*tossAt(.12,.5,v),nod:-.4-3.2*f,pitch:.5*f,roll:.3*sin(f*PI),hands:[V(-1.6*f-.6,2.5-2.1*f,z+1.4*f),V(3.4,2.5-2.1*f,z+1.4*f)]});let b=E(.18,.72,v);put(schoolBag,2.6-1.4*b,2.8+4*b-6.2*b*b,z+1+3*b,b*7,0,b*4,1.25);hit(.36*L+.5*.3*L,.7);track(0,1.4,12.2,.16,3.3,3.4,-.04)}
 else{let v=(u-.66)/.34;d=v*3.4;z=d-1;let tug=.5+.5*sin(d*3.4);let w=wren(-.9,z+1.2,.12,'grit',{pose:over(addP(go(WR,'tired',d),{S:[.3,0,0]}),{N:[.1,.25,0]})});let hh=here(w,.55,1.1,-1.35);grab(w,1,hh,1,V(1,-.5,-1));gus(1.3,z-3.1,{kind:true,k:.86,nod:-3.3,pitch:.1,roll:.16,hands:[hh.clone(),V(3.8,.45,z-3.6)]});reach(w,1,hh,V(1,-.5,-1));put(schoolBag,1.2,2.55,z-2.2,.2,0,.12*sin(d*5),1.2);track(.2,z,11.6,-.52,3.2,2.6,.03)}},
// 43
()=>{if(u<.62){let v=u/.62;open(casement,'night');put(casement,0,0,0);let pace=v<.62?2.5*sin(v*8.2):0,press=E(.62,.78,v),lk=pulse(.3,.4,.55,v)
  put(clock,-2.1,5.5,-3.6,0,0,0);clock.hands.rotation.z=-t*1.2
  empty(lerp(pace,0,press),-2.8+1.9*press,2.1,{y:1.35+.18*abs(sin(v*18)),yaw:(v<.62?.75*cos(v*8.2):0),turn:-.9*lk+.35*sin(v*9)*press,bow:.12+.2*press,roll:.07*sin(v*18)*(1-press),arm:[.4*sin(v*18)*(1-press)+1.9*press,-.4*sin(v*18)*(1-press)+1.9*press],out:[.18+.2*press,.18+.2*press]})
  BL(0xffb44b,18,[0,4,2]);rainfall(0,-1,4,14,9);C(-1+u*1.6,3.6,14,0,4,0,13.4-2.6*u,.02)}
 else{let v=(u-.62)/.38,d=v*8.5,z=d-6;town('night');BL(0xffc06a,14,[0,5,z+5]);let w=wren(-.7,z,0,'joy',{pose:over(go(WR,'run',d),{A1:[2.75,.55+.42*sin(v*22),0,.25]})});gus(1.6,z-3.2,{kind:true,run:true,k:.86,y:.8*abs(sin(d*.9)),hands:[null,V(4.3,5.6+.6*sin(v*20),z-2.4)]});track(.2,z,11.6-1*v,.14,4,2.4)}},
// 44
()=>{harbor(.05,.28);light('dusk');key.intensity=0;sun.intensity=2.05;sun.color.set(0xffd897);rim.color.set(0xa4eaff);rim.intensity=5;boats.forEach(b=>b.visible=false);tower.position.set(-5.4,-1,-26);tower.scale.setScalar(.6)
 let d=dt*2.5,z=5-d,h=tossAt(.36,.54)+.85*tossAt(.6,.76),look=pulse(.76,.86,1.3)
 let p=dad(1.5,z,PI,'smile',{pose:addP(go(DA,'walk',d),{N:[.08,.6*pulse(.08,.2,.34)-.4*look,0],S:[0,0,.08*h]})})
 let w=wren(-.5,z,PI,'joy',{y:1.9*h,air:h>.04,gx:.42*sin(clamp((u-.36)/.4)*PI*2)*(h>.02),pose:mix(addP(go(WR,'jog',d),{N:[-.1,-.6*pulse(.12,.25,.36)-.9*look,0]}),full(toss),min(1,h*2))})
 joinHands(p,w,.45,2.5+1.35*h,z+.05)
 let c=empty(-2.2+.08*sin(d*1.3),z+.3,1,{y:1.62+.12*abs(sin(d*2)),yaw:PI,arm:[.5*sin(d*2),-.5*sin(d*2)],roll:.06*sin(d*2),turn:2.4*E(.8,.92),bow:.1})
 HL(V(3,4,z+4),6,0xffdf9c);BL(0x8cefff,18,[3.7,4,z-4]);C(1.8-1.1*u,3.6+1.2*u,z+15,-.1,3.7,z,11.6-.7*u,0,14)},

]
