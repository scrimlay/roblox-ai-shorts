const S=[
// 0 run, or this happens
()=>{town();let d=dt*12;if(u<.42){let v=u/.42,z=-13+d
 ;[6,13,17,10,12].forEach((id,k)=>A(id,[-3,3,-1.7,2,.3][k],z-3-1.7*k+.6*sin(dt*4+k),0,'panic',{pose:k%2?over(go(id,'sprint',d,k*.3),flail(t,id)):go(id,'sprint',d,k*.3),blink:false}))
 nell(-.2,z+.6,0,'grit',{pose:addP(go(NE,'sprint',d),{N:[0,.5*sin(v*5),0]}),blink:false});track(-.1,z,10.6-2*v,.2-.3*v,3.4,1.1,.05*sin(v*6),9)}
 else{let v=(u-.42)/.58,L=lerp(-.3,6.2,E(.18,.86,v)),live=1-E(.6,.75,v)
 for(let [id,x,k] of [[6,-3.2,0],[13,3.4,4],[10,-2.6,9]])A(id,x,-12+k+v*17,0,'panic',{pose:over(go(id,'sprint',v*17,k),flail(t,id))})
 let p=A(9,.1,2,0,v>.2?'panic':'worry',{still:true,blink:false,pose:mix(full({...framePose(1.9,.3,.3),A0:[1.2,.1,.8,1.9]}),play([[0,leanIn],[.14,{...framePose(1.7,.45,.35),A0:[.9,.3,.6,.7],A1:[.9,.3,.6,.7]},1.6],[.55,{S:[-.25,.35,.1],N:[-.3,.3,.1],A0:[2.4,.6,.2,.7],A1:[2.1,1,.2,.9]},1.5]],v*1.8),1)})
 stone(9,L);hit(1.75,.35);track(0,2,9.4-2.6*v,-.25+.25*v,3.5+.6*v,2.2,-.05*v,10)}},
// 1 nobody ever stops
()=>{town();let v=u,z=-9+dt*6
 for(let [id,x,b,kind,ph] of [[17,-1.9,1,'strut',0],[3,1.9,2.4,'jog',.3],[8,-.1,-1.6,'run',.6],[16,3.2,-3,'jog',.1],[4,-3.3,-3.6,'run',.8],[15,.9,-5,'run',.2]]){let D=dt*6
 A(id,x,z+b,0,id==17?'smug':'smile',{pose:addP(go(id,kind,D*(kind=='strut'?1.25:1),ph),{N:[0,.5*sin(t*3+ph*9),0]}),y:id==8?.5*abs(sin(t*6)):undefined})}
 track(0,z,13.4-1.6*v,.3-.45*v,3.7,1.5,.03)},
// 2 eating, homework
()=>{town();if(u<.4){let v=u/.4,d=dt*9,z=-9+d
 let p=nell(0,z,0,'laugh',{pose:addP(go(NE,'run',d),{N:[.12*sin(t*16),0,0]})});let m=headPos(p).add(V(0,-.5,.75)),q=abs(sin(t*9))
 grab(p,0,here(p,-.35,1.15,1.35));let h=grip(p,0);put(bowl,h.x+.25,h.y+.2,h.z+.25,.3*sin(t*13),0,.2*sin(t*11),1);grab(p,1,V(h.x+.5,h.y+.5,h.z+.3).lerp(m,q))
 extras.slice(0,6).forEach((o,n)=>{let f=(dt*2+n/6)%1;put(o,h.x+(n%3-1)*.8*f,h.y+.4+2.4*f-3*f*f,h.z-3*f,t*9,n,t*7,.28)})
 A(3,-2.5,z-3,0,'panic',{pose:over(go(3,'sprint',d),flail(t,3))});track(0,z,8.6-v,.3,3.1,1.8,.05,9)}
 else{let q=(dt*1.35)%1,h=4*q*(1-q),q2=(dt*1.35+.5)%1,h2=4*q2*(1-q2);put(tramp,0,0,1);tramp.m.scale.y=1;tramp.m.position.y=1.08-.2*(h<.15||h2<.15?1:0)
 let a=nell(-1.05,1,.35,'smile',{y:1.15+2.6*h,air:true,sq:-.16*(h<.12),pose:mix(full(tuck),full({...toss,A0:[1.3,.1,.7,1.4]}),h)});let b=A(BO,1.1,.8,-.35,'laugh',{y:1.15+2.4*h2,air:true,gx:-(q2)*TAU,pose:mix(full(toss),full(tuck),h2)})
 let g=grip(a,0);put(extras[0],g.x+.3,g.y+.35,g.z+.3,-.6,0,.2,1.6);extras.slice(1,11).forEach((o,n)=>put(o,3*sin(n*2.3+t*.6),2.5+n*.42+.5*sin(t*4+n),-.6+1.8*cos(n*1.7),t*2+n,n,t+n,1.1))
 track(0,1,11-1.2*u,-.25+.3*u,3.9,1.1,-.05,11)}},
// 3 teacher on skates
()=>{town();let z=-9+dt*5.6,crash=E(.66,.76),a=t*11,x=1.1*sin(dt*4)
 let slip=.5*sin(dt*9),p=A(2,x,z,.35*sin(dt*5),crash>.3?'shock':'panic',{y:.32+1.9*tossAt(.66,.98),air:u>.66,gx:-1.75*crash,blink:false,pose:over(full({...framePose(1.6,.3*sin(dt*9),-.2,0,.3*sin(dt*7)),F0:[-.6-.35*slip,.25*max(0,slip),.95*slip],F1:[.6-.35*slip,.25*max(0,-slip),-.95*slip]}),flail(t*.8,2))})
 for(let n of[0,1]){let w=world(p.ankle[n]);let q=skates[n];put(q,w.x,w.y-.55,w.z,0,0,0,1);p.ankle[n].getWorldQuaternion(q.quaternion);q.position.copy(p.ankle[n].localToWorld(V(0,-.6,.12)))}
 ;[13,15,20].forEach((id,k)=>A(id,[-2.7,2.8,-1.2][k],z-4.4-k*.6,0,k==1?'laugh':'shock',{pose:addP(go(id,'jog',dt*5.6,k*.3),{N:[-.1,.2*sin(t*4+k),0]})}))
 extras.forEach((o,n)=>{let f=dt-2.1-.02*n;if(f>0)put(o,x+3.4*sin(n*5)*f,3+7*f-9*f*f+n*.05,z+2*cos(n*3)*f,t*4+n,n,t*3)})
 hit(3.02,.9);track(x*.6,z,11.6-1.4*u,-.3+.4*u,3.5,1.7,.09*sin(dt*4),10)},
// 4 popcorn beds
()=>{inside();[[-2.8,NE],[.25,GD],[3.3,BO]].forEach(([x,id],n)=>{let c=(dt*1.9+n*.37)%1,h=4*c*(1-c),j=.1*abs(sin(t*23+n*2));put(beds[n],x,j,-.4,.035*sin(t*29+n),0,.05*sin(t*25+n))
 let q={y:1.55+(1.4+1*(n==1))*h,gx:-PI/2+.9*h*(n-1||.6),gz:.4*sin(dt*5+n)*h,air:true,pose:over(mix(standP,full(toss),h),flail(t*.7,n),.5*h),blink:n!=1?undefined:true}
 let z=1.55;if(id==NE)nell(x,z,0,'grit',q);else A(id,x,z,0,id==GD?'still':'panic',q)
 extras.slice(n*4,n*4+4).forEach((o,m)=>{let f=(dt*1.9+m*.25+n*.2)%1;put(o,x+(m-1.5)*.8,1.7+5*f-4.6*f*f,-1.6+f,t*6+m,m,t*4,.5)})})
 quake=.05;C(4.8-9*u*.35,9.3,11.4,.2,1.9,-.2,11.6,.06*sin(t*3))},
// 5 ten seconds
()=>{town();let p=nell(0,1.5,.12,'worry',{pose:addP(jogOn(NE),{N:[.05,.25*sin(dt*4),0]}),blink:false});grab(p,0,here(p,-.35,1.25,1.35));grab(p,1,here(p,.35,1.25,1.35));let h=grip(p,0).lerp(grip(p,1),.5);put(clock,h.x,h.y+.28+.05*pulse(0,.1,.3,(dt*4)%1),h.z+.18,-.1,.1,.07*sin(t*32),1.02);clock.hands.rotation.z=-floor(dt*4.4)*TAU/10-.12*pop(0,(dt*4.4%1)/4.4)
 A(5,-3,-1+6*u,0,'panic',{pose:go(5,'sprint',6*u*1.5)});A(12,3,-5+8*u,0,'panic',{pose:over(go(12,'sprint',8*u),flail(t,12))});track(0,1.5,7.4-2.1*u,-.2+.25*u,3.15,2.6,.04*sin(t*3),9)},
// 6 the sneeze
()=>{town();let L=lerp(-.4,6.4,E(.74,1)),v=u;for(let [id,x,b] of [[10,-3.2,-6],[6,3.3,-10]])A(id,x,b+14*u,0,'shock',{pose:go(id,'sprint',14*u)})
 let p=A(BELL,0,1.5,.2,v>.62?'cry':v>.3?'worry':'still',{blink:v>.55,still:v>.7,lip:v<.62&&v>.18?4:0,pose:act({...framePose(1.9,.05,0)},[.1,{S:[-.3,.1,0],N:[-.35,0,0],A0:[1.6,.2,.8,1.9],A1:[1.4,.5,.6,1.7]}],[.3,{S:[-.12,0,0],N:[-.1,0,0]}],[.42,{S:[-.55,.12,0],N:[-.6,0,.1],U:[.3,.3],A0:[2,.9,.2,1.5],A1:[1.9,1,.2,1.5]}],[.63,{...framePose(1.5,.9,.25),A0:[-.9,.5,0,.2],A1:[-.8,.5,0,.2],F0:[-.7,0,.7],F1:[.7,0,-.7]},2.4])})
 stone(BELL,L);let q=dt-.65*span();if(q>0){let h=headPos(p);jets([[h.x,h.y-.4,h.z+.6,1,2,9,.25,.8]]);wave(h.x,h.y,h.z+1,q*2,4)}hit(.65*span(),.7);track(0,1.7,9.6-2.6*u,.55-.1*u,3.4,2.2,-.04,10)},
// 7 very nice fountain
()=>{town();put(basin,0,0,0);let p=rock1(BELL,0,-.35,.3,'cry',{y:1.2,blink:true,pose:{...framePose(1.5,.6,-.05),A0:[-.9,.5,0,.2],A1:[-.8,.5,0,.2],F0:[-.7,0,.5],F1:[.7,0,-.5]}}),h=p.head.localToWorld(V(0,-.35,.75))
 jets([[h.x,h.y,h.z,1,3.2,4.2,.75,1.15],[-2,.8,1,.2,5,-.6,.8,.8],[2,.8,1,-.2,5,-.6,.8,.8]]);let z=-9+17*u;nell(3.1,z,-.35*pulse(.2,.45,.8),'laugh',{pose:addP(go(NE,'run',17*u),{N:[0,-.7,0],A0:[1.3,.6]},pulse(.1,.5,.9))})
 A(16,-3.6,6-13*u,PI,'smile',{pose:go(16,'jog',13*u)});track(0,.4,12.6-2.4*u,.35-.5*u,3.8,2.6,.02,11)},
// 8 in the middle of town, my mum
()=>{town();mum();let D=dt*9;[[17,-2.9,-9],[13,2.9,-13],[4,-3.4,-16]].forEach(([id,x,b],k)=>A(id,x,b+D,0,'smile',{pose:go(id,'run',D,k*.3)}))
 A(12,3.3,9-D,PI,'worry',{pose:go(12,'sprint',D)});let z=8.6-dt*2.6;nell(-1.9,z,PI-.25*E(.4,.8),'sad',{pose:addP(go(NE,'jog',dt*2.6),{N:[-.2,-.35,0]},E(.2,.7))});motes(0,4,0,4,0xffe2a0,.5);C(3.5-3*u,2.1,16-4*u,-.2,3.3,0,11.8-3.2*u,-.02)},
// 9 when I was a baby
()=>{town();let p=mum();let z=-7;motes(0,4,1,3,0xffe2a0,.5);A(6,3.2,-14+dt*8,0,'smile',{pose:go(6,'run',dt*8)});F(MU,6.8-1.5*u,{a:-.55+.45*u,dy:.16,up:.2})},
// 10 she just got tired
()=>{town();mum('smile',{x:.2,z:-.4});let k=E(.3,.45);A(8,-2.05,1.5,.75,'smug',{pose:addP(over(jogOn(8,7),{A1:[1.3,1.1,.1,1.4]},k),{U:[.35*k,.35*k],N:[0,.5*sin(dt*5),.2*k]})})
 A(10,2.35,1.6,-.8,u>.45?'laugh':'still',{pose:addP(over(jogOn(10,7,.5),{A0:[2.1,.2,1,2]},pulse(.4,.6,.9)),{N:[-.5,0,.2],S:[-.3,0,0]},pulse(.4,.6,.9)),lip:pulse(.4,.6,.9)>.4?4:0})
 nell(-3.3+dt*.7,-3.4,.6,'sad',{pose:addP(go(NE,'walk',dt*1.4),{S:[.2,0,0],N:[.15,.4,0]})});track(.1,0,10-1.3*u,.15-.3*u,3.5,2.4,-.03)},
// 11 coats on her
()=>{town();let p=mum('smile',{z:-.3});[[13,-2.6,1.9,.95],[12,2.7,1.8,-1],[15,-.5,3.4,PI]].forEach(([id,x,z,y],n)=>{let a=.06+.24*n,f=E(a+.08,a+.28);let q=A(id,x,z,y,'laugh',{pose:addP(over(jogOn(id,7,n*.3),{A1:[2.6,.2,.1,.2],A0:[2.2,.3,.1,.4]},pulse(a-.1,a+.1,a+.35)),{S:[-.2,0,0]},pulse(a,a+.12,a+.3)),y:.8*tossAt(a,a+.3)})
  let from=grip(q,1),to=n==0?world(p.elbow[0][1]).add(V(-.25,.25,.1)):n==1?world(p.elbow[1][1]).add(V(.25,.25,.1)):world(p.hand[0]).add(V(-.3,.25,.3));from.lerp(to,f).y+=1.6*sin(PI*f);put(coats[n],from.x,from.y,from.z,(1-f)*5*f,.5*(n==0?1:n==1?-1:0),.5*sin(dt*9)*(1-f)+.1*wob(n),.92)})
 hit((.62)*span(),.1);track(0,.3,10.2-.9*u,.5-.7*u,3.4,2.7,.03)},
// 12 your mum gave up
()=>{town();mum('smile',{x:1.5,z:-2.6});let w=world(cast[MU].hand[0]);coats.slice(0,2).forEach((o,n)=>{let h=world(cast[MU].elbow[n][1]);put(o,h.x,h.y+.2,h.z,0,.3,0,.9)})
 A(BO,-.7,1.4,.35,'laugh',{talk:true,pose:addP(act({},[.05,{S:[.35,.3,0],N:[-.1,-.2,0],A1:[1.55,.3,0,.05]},1.8],[.4,{S:[-.2,.2,0],A1:[1.5,.7,0,.1]}],[.62,{S:[.45,.3,.1],N:[-.2,-.2,.1],A1:[1.6,.3,0,0]},1.8]),{H:[0,-.12*abs(sin(t*9)),0]})});F(BO,7.2-1.3*u,{a:-.25,dy:.02,side:.5,roll:-.05})},
// 13 so I ran
()=>{let v=u;if(u<.24){town();mum('smile',{x:-1.2,z:-3.6});nell(0,1,.1,u<.12?'cry':'rage',{tear:u<.12,blink:false,pose:act(framePose(1.8,.28,.3),[.1,{S:[-.1,0,0],N:[-.15,0,0],U:[.2,.2]}],[.17,{...leanIn,S:[.5,.4,0]},1.8])});F(NE,6-3*u,{dy:.05,a:.1});return}
 town('sunset');let d=(dt-.97)*14,z=-17+d;let l=(u-.24)/.76
 for(let [id,x,b,sp] of [[4,-2.4,5,8],[17,2.3,7,8],[BO,-3.3,10,7.2],[11,3.2,13,7]]){let D=(dt-.97)*sp;A(id,x,-15+b+D,0,'shock',{pose:addP(go(id,'sprint',D,b),{N:[0,-Math.sign(x)*.7,0]},pulse(.2,.5,.8,l))})}
 z=min(z,15);let p=nell(0,z,0,'grit',{pose:go(NE,'sprint',d),blink:false});linesOn=.45;if(l<.5)track(0,z,9.5-2*l,.55-.6*l,2.9,.9,.07,9);else C(3.6*(1-l),1.1,z+7.4,0,2.9,z,7.4-1.5*l,-.09)},
// 14 won every race, never sat down
()=>{if(u<.42){town();let v=u/.42,D=dt*12,z=-11+D,br=E(.62,.66,v),q=max(0,dt-.93);put(tape,0,0,1);tape.a.rotation.y=-1.2*br;tape.b.rotation.y=1.2*br;tape.a.position.z=tape.b.position.z=br*1.1;tape.a.position.x=-1.6-br;tape.b.position.x=1.6+br
 for(let [id,x,b] of [[4,-2.2,-3],[17,2,-4.4]])A(id,x,z+b,0,'worry',{pose:over(go(id,'sprint',D),flail(t,id))})
 nell(0,z,0,v>.6?'laugh':'grit',{pose:over(go(NE,'sprint',D),{A0:[2.8,.5,0,.1],A1:[2.8,.5,0,.1],S:[-.1]},E(.55,.7,v))});if(q>0)extras.forEach((o,n)=>put(o,4*sin(n*3)*(.3+q),4.6+3*q-4*q*q+sin(n),2+2*cos(n*2),t*6+n,n,t*5,.6));C(1.6,1.6,14,0,3.5,2,11.8-1.5*v,.04)}
 else{town('sunset');let v=(u-.42)/.58,no=E(.38,.5,v),z=1;put(stool,2.2,0,.2,0,0,0,.85)
 let p=nell(-.4,z,.1,no>.5?'mad':'smile',{pose:addP(jogOn(NE,10),{N:[0,.9*sin(dt*14)*no*(1-E(.85,1,v)),0],S:[-.15,0,0]})});for(let n of[0,1])grab(p,n,here(p,sides[n]*.75,1.15,1.05));cups.forEach((o,n)=>{let h=here(p,(n%2-.5)*.95,1.05+(n>>1)*.85,1.15);put(o,h.x,h.y+.03*sin(t*17+n),h.z,0,n,.09*sin(t*11+n),.86)})
 A(GD,2.5,-1.5,-.5,'smile',{pose:addP(jogOn(GD,6),{A1:[1.2,.1,.2,.3],A0:[1.2,.1,.2,.3],S:[.2,0,0]})});track(.6,.6,9.5-v,-.12+.2*v,3.2,2.3,-.02)}},
