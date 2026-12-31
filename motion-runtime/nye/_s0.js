const S=[
// 0 in my town the old year is a real person
()=>{nye();fwN=0;let v=u,p=old(0,-6+1.6*v,0,'smile',{min:1410+dt*2,glow:34,pose:act({...stand,N:[.5,0,0]},[.18,{...stand,S:[-.1,0,.05],N:[.15,.2,-.1],A1:[2.4,.4,0,.5]},1.5],[.55,{...stand,S:[.12,.1,-.05],N:[.32,-.2,.1],A1:[2.6,.7,0,.3]}],[.8,{...stand,S:[.12,.1,.05],N:[.32,.1,.1],A1:[2.6,.2,0,.4]}])})
 crowdN([[6,-3.7,4,PI],[13,0,0,0]].slice(0,1),'joy',wave1);A(8,3.4,3.6,PI-.3,'joy',wave1(8,2));wren(-.6,5.2,.3+2.6*E(.35,.6),'wide',{pose:act(standP,[.45,{...standP,N:[-.7,0,0],S:[-.12,0,0],A0:[.6,.4,0,.6],A1:[.6,.4,0,.6]}])})
 hit(.12,.7);C(4.5-4*v,1.3+.6*v,13.5,.2,8.3-.5*v,-4,19-1.5*v,-.05+.06*v,17)},
// 1 forty feet, made of clocks
()=>{nye();let v=u,p=old(0,-5,-.25+.5*v,'smug',{min:1412+dt*30,glow:34,pose:{...stand,S:[.02,0,0],N:[.12,-.2+.4*v,.05],A0:[1.1,.9,0,1.7],A1:[1.1,.9,0,1.7]}})
 let y=lerp(1.5,13.2,E(.05,.8,v));C(6*cos(v*2),y+1,9,0,y,-4,lerp(7,8.4,v),.1*sin(v*3),13)},
// 2 we kick him out
()=>{nye();let v=u,d=dt*2.2,k=boom(.95,1),p=old(.4,-7+d+1.1*k,0,k>.15?'shock':'worry',{min:1415,glow:30,pose:addP(full(going(OY,'tired',d*.35,0)),{S:[.25*k,0,0],N:[.2-.4*k,0,0],A0:[.8*k,.6*k,0,0],A1:[.8*k,.6*k,0,0]})})
 let z=-10.8+d;[[6,-3.2],[3,3.9],[17,-5.2],[2,5.9]].forEach(([id,x],n)=>A(id,x*.92,z+1.2+(n>1?3:0),n%2?-.35:.35,n%2?'grit':'laugh',{pose:over(go(id,'jog',d*1.4,n*.3),{A0:[1.6+.3*sin(t*9+n),.3,.1,.2],A1:[1.6-.3*sin(t*9+n),.3,.1,.2]})}))
 let w=A(8,-2.8,2.6+d,.55,'laugh',shout(8,1));A(12,3.6,2.4+d,-.6,'joy',shout(12,2));hit(.95,.8);track(.3,-3+d*.8,17.5-1.5*v,.32-.3*v,7.2,2.2,.04*sin(v*5),16)},
// 3 everybody gives him a thing
()=>{nye();let v=u,p=old(0,-7,0,'smile',{min:1418,glow:34,pose:{...kneel,A0:[1,.35,0,.5],A1:[1,.35,0,.5],N:[.42,.35*sin(v*6),0]}})
 let ids=[6,3,10,4,16,12];ids.forEach((id,k)=>{let j=k%2?1:-1,z=6.4-k*1.7,x=j*(1.7+.35*(k%3)),pr=[tape,crate,cups[0],clock,cups[1],stool][k];let P=A(id,x,z-dt*.6,PI-.5*j*(1-.2),k%3?'worry':'grit',{pose:addP(full(going(id,'walk',dt*1.2,k*.3)),{A0:[1.3,0,0,.4],A1:[1.3,0,0,.4]})});if(k!=0){let h=here(P,0,1.5,1.7);put(pr,h.x,h.y+.1,h.z,.1*sin(t*5+k),P.g.rotation.y,.1*sin(t*4+k),k==1||k==5?.55:.9)}})
 wren(3.9,6.2,-2.5,'sad',{});C(1.5-3*v,9.5-1.5*v,14,0,4.8,-1.5,15-1.2*v,.03,17)},
// 4 mayor's haircut
()=>{nye();let v=u,off=E(.42,.6,v),p=A(17,-.5,0,.12,v<.42?'smug':'joy',{hat:false,pose:act({...standP,N:[-.1,.3,0],A0:[.7,.9,0,1.8]},[.16,{...standP,N:[-.12,-.35,.12],S:[0,-.2,.05],A0:[.7,.9,0,1.8],A1:[2,.9,.2,1.2]},1.5],[.4,{...standP,S:[.15,0,0],N:[.3,0,0],A0:[2.4,.5,.1,1],A1:[2.4,.5,.1,1]},1.5],[.55,{...standP,S:[-.12,0,0],N:[-.05,.25,0],A0:[2.3,.35,0,.4],A1:[2.3,.35,0,.4]},1.6],[.78,{...standP,S:[.2,.2,0],N:[0,.35,.1],A0:[1.5,.3,0,.2],A1:[1.5,.3,0,.2]}])})
 p.g.updateMatrixWorld(true);let H=p.head.localToWorld(V(0,.62,0)),h=grip(p,0).lerp(grip(p,1),.5);h.y+=.3;let q=H.lerp(h,off);put(wig,q.x,q.y+.35*boom(.3*span(),1),q.z,.1*sin(t*8)*(1+off),p.g.rotation.y+.3*sin(t*5),.12*sin(t*7),1.12*p.K*(1+sqz(.02,.3)))
 A(10,-3.6,-3,.6,'laugh',{});A(4,3.5,-3.2,-.6,'laugh',{});F(17,5.6-.7*v,{a:-.1+.25*v,dy:0,d:10,roll:.03})},
// 5 ex boyfriend
()=>{nye();let v=u,up=E(.55,.95,v),x=1.35,o=old(1.6,-7.8,-.05,'worry',{min:1425,glow:30,pose:{...kneel,N:[.5,.1,.1]}})
 let P=A(9,x,.3-.3*up,-.25,up>.02?'shock':'smug',{y:4.8*up,air:up>.02,blink:false,pose:up>.02?addP(full(flail(t,9)),{S:[.2,0,0]}):{...standP,N:[0,-.3,.1],A1:[1.4,.1,.2,.7]},gz:.12*sin(t*7)*up})
 P.g.updateMatrixWorld(true);let h=grip(P,1);put(roses,h.x,h.y+.45,h.z+.1,.2,0,.2*sin(t*6),1);let c=here(P,0,2.1,-.6);grab(o,0,c,E(.3,.52,v));
 let w=A(2,-1.5,.9,.95-.7*E(.6,.75,v),v<.55?'grit':'smug',{pose:act({...standP,S:[.4,0,0],A0:[1.5,.1,0,.2],A1:[1.5,.1,0,.2],F0:[-.5,0,.6],F1:[.5,0,-.8]},[.3,{...standP,S:[.55,0,0],A0:[1.6,.1,0,.05],A1:[1.6,.1,0,.05],F0:[-.5,0,.9],F1:[.5,0,-.9]},1.6],[.6,{...standP,S:[-.05,0,.1],N:[-.15,.1,.1],A0:[.6,.3,.6,.9],A1:[.6,.3,.6,.9]},1.5],[.8,{...standP,N:[-.1,.1,-.1],A1:[2.3,.3+.2*sin(t*10),0,.6]}])})
 track(.1,.2,9.8+1.8*up,.1-.2*v,3.4+1.7*up,2.4,.03,11)},
// 6 Mr Bell's diet
()=>{nye();let v=u,b=E(.5,.62,v),m=b*(.5+.5*abs(sin(t*10))),p=A(BELL,0,0,.1,v<.45?'sad':'joy',{lip:b>.2?(sin(t*20)>0?4:1):undefined,sq:.06*sin(t*20)*b,blink:false,pose:act({...standP,N:[.25,-.35,0],A0:[1.4,.2,0,.6],A1:[-.4,.3,0,.3]},[.35,{...standP,N:[0,.3,.1],S:[.05,.1,0],A0:[1.6,.3,0,.3],A1:[-.5,.3,0,.3]}],[.5,{...standP,S:[-.15,0,0],N:[-.2,.1,0],A0:[1.2,.8,0,.2],A1:[1.6,.1,.4,1.3]},1.6])})
 let f=headPos(p),T1=f.clone().add(V(.15,-.55,1.25));if(b>0)for(let n of[0,1])grab(p,n,T1.clone().add(V((n?1:-1)*.7,-.15,0)),b)
 let h=grip(p,0),fl=E(.44,.7,v);put(carrot,h.x-3.5*fl,h.y+.3+3*tossAt(0,1,fl),h.z+.2,.3,0,7*fl,.8);if(v>.36){let q=lerp(0,1,E(.38,.5,v));put(donut,T1.x,T1.y-2.2*(1-q)+.05,T1.z+.1-.5*m*b,-.25,.1,t*.5,.95*q)}
 if(b>.3)burst(f.x,f.y-.4,f.z+1.2,(dt*1.7)%1*.7,{n:9,sp:2.4,up:1.5,k:.16});A(12,3.2,-3,-.5,'shock',{});A(3,-3.3,-3,.6,'laugh',{});F(BELL,5.3-.6*v,{a:.12-.2*v,dy:.02,d:10})},
// 7 puts it all in his coat
()=>{nye();let v=u,o=E(.08,.25,v)*(1-E(.72,.9,v)),p=old(0,-6,0,v>.72?'smile':'still',{op:o*.72,day:.1,min:1430,glow:30,pose:act({...stand,N:[.3,0,0]},[.15,{...stand,N:[.45,.1,0],A0:[1.2,.4,.5,1.4],A1:[1.4,.7,0,1]},1.4],[.72,{...stand,N:[.05,0,.12],S:[-.04,0,.03],A0:[1.1,.1,.8,1.7],A1:[1.1,.1,.8,1.7]}])})
 for(let[g,k]of[[wig,0],[donut,1],[roses,2],[cups[0],3]]){let f=clamp((v-.14-k*.12)/.22),a=V([-6,6,-5,5][k],4,2),b=here(p,(k%2?.3:-.3),1,.8);if(f>0&&f<1){a.lerp(b,f);put(g,a.x,a.y+3.5*4*f*(1-f)*.5,a.z,t*5+k,t*4,k,2.1*(1-.75*f))}}
 C(-2+4*v,8.6,11,0,10.2+.8*v,-6,11.2-1.8*v,.03*sin(v*4),17)},
// 8 out of the gate, gone forever
()=>{nye(1.6);let d=dt*3.1,z=-9+d;put(gate,0,0,0);let p=old(0,z,0,'sad',{min:1440,glow:30,pose:addP(full(going(OY,'walk',d*.36,0)),{N:[.12,.25*sin(u*4),0],S:[.08,0,0]})})
 crowdN([[6,-4.4,-6,.2],[3,4.4,-6.5,-.2],[8,-3.2,-3.6,.1],[12,3.4,-3.8,-.1],[10,-5.4,-9,.2],[4,5.6,-9.5,-.2]],['joy','laugh'],wave1);snow(0,4,2.4)
 C(1.8-2*u,2.2,14.5,0,8.4,-1,21-1.5*u,.03,18)},
// 9 boy: bye bye
()=>{nye();let p=A(BO,0,0,.05,'laugh',{talk:true,y:.35*abs(sin(t*8)),air:true,blink:false,pose:full({...standP,S:[0,0,.1*sin(t*8)],N:[-.12,0,.1*sin(t*8)],A0:[2.6,.55+.3*sin(t*14),0,.3],A1:[2.6,.55-.3*sin(t*14),0,.3]})});A(8,-2.6,-2,.2,'joy',cheer(8,1));A(12,2.6,-2.2,-.2,'joy',cheer(12,2));F(BO,5-.5*u,{a:.1,dy:.02,d:9})},
// 10 I stole his boot
()=>{nye();let d=dt*10,z=-9+d,p=old(1.2,z-8.5,0,'shock',{glow:30,min:1431,pose:addP(full(going(OY,'jog',d*.33,0)),{A0:[1.4,.2,0,-.2],A1:[1.4,.2,0,-.2],S:[.25,0,0]})})
 let w=wren(-.3,z,.12*sin(t*3),'laugh',{y:.3*abs(sin(d)),pose:over(go(WR,'sprint',d),{A0:[2.75,.35,0,.35],A1:[2.75,.35,0,.35]}),blink:false});w.g.updateMatrixWorld(true);let h=grip(w,0).lerp(grip(w,1),.5);put(boot,h.x,h.y+.1,h.z-.1,.1*sin(t*9),.7+.2*sin(t*5),.14*sin(t*11),1.45)
 track(.2,z-1,14-1.6*u,-.3+.35*u,5.6,1.3,.06*sin(u*7),12)},
// 11 tied his foot to the bell tower
()=>{nye();let v=u,k=boom(.6*span(),1),tr=E(.52,.68,v),p=old(2.6+1*tr,-5+1.4*tr,.5,tr>0?'shock':'smug',{glow:30,min:1433,blink:false,pose:mix(full({...stand,F1:[.7,.5,.9],S:[.05,0,0]}),full({...stand,S:[.75,0,.12],N:[-.45,0,.1],A0:[2.2,1.1+.5*sin(t*13),0,.2],A1:[2.2,1.1-.5*sin(t*13),0,.2],F0:[-.7,0,-.8],F1:[.7,.4,.7]}),tr)})
 p.g.updateMatrixWorld(true);let f=world(p.ankle[0]),a=V(-4.8,1.3,-7.2),m=a.clone().lerp(f,.5);m.y-=1*(1-tr);rope(a,a.clone().lerp(m,.55).add(V(0,-.35*(1-tr),0)),m,m.clone().lerp(f,.5).add(V(0,-.3*(1-tr),0)),f);cords.forEach(c=>c.scale.x&&0)
 bell.rotation.z=.9*sin(t*9)*tr;wren(-3.6,-2.6,.25,'laugh',{pose:act({...standP,S:[.4,.2,0],N:[0,.2,0],A0:[1.1,.1,.4,.6],A1:[1.1,.1,.4,.6]},[.35,{...standP,S:[-.2,0,.1],N:[-.1,.2,0],A0:[1.7,.3,0,.9],A1:[1.9,.3,0,1]},1.6],[.6,{...toss}])});hit(.6*span(),.9)
 C(-.5+1.5*v,2,13.5,-.6,6.6,-5,16.4,.04,17)},
// 12 stopped the big clock with my body
()=>{open([],'night');BL(0xffdca0,40,[2,10,9]);snow(0,3,1.8);bigC.visible=true;let sh=.04*sin(t*38),ang=-.52+sh;setClk(bigC.c,0);bigC.c.m.rotation.z=.5+sh;bigC.c.h.rotation.z=.09;bigC.g0.rotation.z=sh*2;bigC.g1.rotation.z=-sh*2
 let tip=V(-sin(.5+sh)*3.1,8+cos(.5+sh)*3.1,.6),w=wren(tip.x+1.15,tip.z+.45,-.35,'grit',{y:tip.y-3.7,air:true,gz:.42+sh,blink:false,pose:full({H:[0,1.95,0],S:[.05,-.1,.12],N:[-.1,.45,-.15+sh],F0:[-.9,.2+.1*sin(t*21),.2],F1:[.9,.5+.1*cos(t*19),.35],A0:[2.5,.2,0,.3],A1:[2.5,.2,0,.3]})})
 for(let n of[0,1])grab(w,n,V(tip.x+(n?.25:-.12),tip.y+(n?.55:-.15),tip.z+.3),1);if(sin(t*31)>.2)burst(0,8,.8,(dt*2)%.5,{n:10,sp:3,up:3,k:.16,from:10});quake=.03;C(.5+1.5*u,6.5,14,-.3,8,0,13.5-4*u,.05+.05*u,14)},
// 13 whole town shouting
()=>{nye();let v=u;crowdN([[17,0,1.2,0],[6,-2.5,.4,.15],[3,2.6,.5,-.15],[2,-1.5,3,.1],[10,1.4,3.2,-.1],[8,-3.5,3.4,.2],[12,3.5,3.3,-.2],[4,-4.6,-1.4,.3],[7,4.6,-1.2,-.3],[16,-1.4,-1.8,0],[9,1.5,-1.9,0]],['panic','grit','shock'],shout);let p=old(0,-9.5,0,'worry',{glow:24,min:1430,pose:{...stand,N:[.35,.2*sin(t*2),0]}})
 C(-3+4*v,5.4-2*v,13.5,0,4.6,0,13.5-2.2*v,.07*sin(v*5),14)},
// 14 boy: let him go
()=>{nye();let p=A(BO,0,0,0,'panic',{talk:true,blink:false,pose:act({...standP,S:[-.1,0,0],A0:[2.3,.4,0,.5],A1:[2.3,.4,0,.5]},[.2,{...standP,S:[.45,0,0],N:[-.35,0,0],A0:[1.2,.5,0,.2],A1:[1.2,.5,0,.2],F0:[-.6,0,.6],F1:[.6,0,-.5]},1.7])});crowdN([[17,-2.6,-2.4,.2],[6,2.7,-2.4,-.2],[2,0,-4,0]],'panic',shout);hit(.2,.6);F(BO,4.8-.5*u,{a:.05,dy:.0,d:9,up:-.5})},
// 15 but I couldn't
()=>{nye(.6);let v=u;put(boot,-.1,0,.9,0,.5,0,1.5);let w=wren(.1,-.6,.1,'worry',{pose:{...standP,S:[.18,0,0],N:[.05,.25*sin(v*5),0],A0:[1.2,.35,.3,.8],A1:[1.2,.35,.3,.8]}});for(let n of[0,1])grab(w,n,V(n?.75:-.8,2.4,1),.9);w.g.updateMatrixWorld(true);C(.8,3.6,10,0,3,0,7.6-.8*v,.02,10)},
// 16 last year that had my grandad in it
()=>{nye(.6);let v=u,w=wren(0,0,.08,v>.45?'cry':'sad',{tear:v>.4,pose:act({...standP,N:[.35,-.1,0],S:[.12,0,0],A0:[1.2,.1,.4,1.1],A1:[1.2,.1,.4,1.1]},[.45,{...standP,N:[-.05,.1,.08],S:[.05,0,0],A0:[1.1,.1,.5,1.3],A1:[1.1,.1,.5,1.3]}],[.8,{...standP,N:[.12,-.12,-.1],S:[.1,0,0],A0:[1.1,.1,.5,1.45],A1:[1.1,.1,.5,1.45]}])}),h=here(w,0,.72,1.5);put(photo,h.x,h.y,h.z,-.14,.08,.03*sin(t*2),.86);for(let n of[0,1])grab(w,n,V(h.x+(n?1:-1)*.72,h.y-.1,h.z-.02),1);HL(V(1,5,4),5,0xffd9a0);let H=headPos(w);C(.4,H.y,9,0,H.y-1.05+.3*v,0,5.2-.5*v,.02,9)},
// 17 March: bike
()=>{past('morning');let d=dt*5.5,z=-10+d,wb=sin(t*5.2),w,x=.35*wb;put(bike,x,0,z,0,.16*wb,.13*wb,1);bike.w.forEach(q=>q.rotation.z=d/.8)
 w=wren(x-.05*wb,z-.35,.16*wb,'panic',{y:1.0,gz:.13*wb,air:true,blink:false,blow:-.2,sit:[1.15+.3*sin(d*1.3),1.15-.3*sin(d*1.3)],knee:[1.3+.3*sin(d*1.3),1.3-.3*sin(d*1.3)],pose:addP(standP,{S:[.25,0,-.1*wb],N:[-.15,.15*wb,-.15*wb]})});for(let n of[0,1])grab(w,n,bike.localToWorld(V(sides[n]*.8,2.7,.6)),1)
 let g=A(GD,2.5,z-1.5,-.35,'laugh',{pose:addP(go(GD,'jog',d),{S:[.2,0,0],N:[-.05,-.15,0]})});grab(g,0,bike.localToWorld(V(.15,2.4,-1)),.95);dog(-3,z-2.2,1.3,runner(d*1.3));flock(-2,6,z-9,u*.8,.6);track(.8,z-.3,9.4-.8*u,.62-.3*u,3.3,2,.04*wb,11)},
// 18 July: sausages
()=>{past('garden');let v=u;put(grill,.2,0,1.1,0,0,0,1);fire(.2,2.5,.9,1.5+.3*sin(t*9),2.4);HL(V(.2,4,2.5),12,0xff8a3a);let g=A(GD,-.1,-1.5,.1,v<.5?'shock':'joy',{blink:false,pose:act({...standP,S:[-.2,0,0],A0:[1.6,.7,0,.8],A1:[2,.7,0,.6]},[.25,{...standP,S:[.1,.2,0],N:[0,.2,0],A0:[1.5+.2*sin(t*18),.9,0,.6],A1:[1.6,.6,0,.5]},1.6],[.5,{...standP,S:[-.08,0,.08],N:[-.1,.1,.1],A0:[.6,.8,0,1.6],A1:[2.5,.45,0,.3]},1.5])});g.g.updateMatrixWorld(true);let h=grip(g,1);put(wurst,h.x,h.y+1.15,h.z+.1,0,0,.15*sin(t*8),1);flames[21].position.set(h.x,h.y+1.6,h.z);flames[21].scale.setScalar(1.6)
 wren(3.3,-.6,-.45,'laugh',{pose:addP(full(framePose(1.85,.25+.15*sin(t*9),-.15)),{A0:[.7,.1,.7,1.5],A1:[.7,.1,.7,1.5]})});brG.forEach((o,k)=>{let f=(t*.5+k/6)%1;o.visible=true;o.position.set(.2+sin(k)*f*2,4.5+5*f,.5);o.scale.setScalar(1.5+4*f);o.material.color.set(0x3a3440);o.material.opacity=.5*(1-f)});track(.9,0,10.4-1.2*v,-.12+.2*v,4,2.4,.03,12)},
// 19 October: empty chair
()=>{inside();let v=u;put(chair,-.4,0,-1.2,0,.18,0,1.15);HL(V(-.4,5.6,1.2),9,0xffcf8a);let w=wren(2.7,.7,-1.25,'sad',{pose:{...standP,S:[.1,0,0],N:[.18,.35,0],A0:[.15,.1,.2,.4],A1:[.15,.1,.2,.4]}});motes(-.4,2,0,3,0xffdf9c,.8,.1);C(1.5-1*v,4.2,12,.5,3,-.4,10.2-1.6*v,.0,12)},
// 20 new year never met him
()=>{nye(.8);put(gate,0,0,-6,0,0,0,.72);let v=u;for(let k=0;k<3;k++)light1(k,V((k-1)*1.6,3.4+k%2,-9),7+3*sin(t*2+k)*.3+3*v,0xffc84f);let w=wren(0,1,.45+.3*v,'sad',{tear:true,pose:{...standP,N:[.08,.25,.08],S:[.12,0,0],A0:[.7,.1,.7,1.6],A1:[.7,.1,.7,1.6]}});put(photo,...here(w,0,.8,1).toArray(),-.2,w.g.rotation.y,.1,.7);C(0,3.6,12,0,4.4,-1,10-1.8*v,.0,11)},
// 21 grabbed the leg
()=>{nye();let v=u,d=dt*2.6,p=old(1.3,-7+d,0,'worry',{glow:30,min:1437,pose:addP(full(going(OY,'walk',d*.34,.1)),{N:[.45,-.1,0],S:[.12,0,0]})});p.g.updateMatrixWorld(true);let a=world(p.ankle[0]),k=world(p.knee[0]),m=a.clone().lerp(k,.55),j=E(.05,.24,v);let w=wren(lerp(-4.5,m.x-1.0,j),lerp(m.z+4,m.z+.75,j),lerp(2.2,1.75,j),'grit',{y:max(0,m.y-2.4)*j+1.6*tossAt(.02,.24,v),air:true,blink:false,gx:.0,gz:.12*sin(t*5),pose:mix(full(toss),full({H:[0,1.8,0],S:[.15,0,.1*sin(t*6)],N:[-.15,-.75,.1],A0:[1.4,.4,.3,.6],A1:[1.4,.4,.3,.6],F0:[-.5,.5,.9],F1:[.6,.3,.6]}),j)})
 for(let n of[0,1])grab(w,n,m.clone().add(V(n?-.15:.3,n?.35:-.2,n?1.05:-.7)),j);hit(.24*span(),.4);track(-.2,m.z,11.5-3.5*v,-.32+.1*v,4.2-.7*v,2,.04*sin(v*6),11)},
// 22 please don't take him
()=>{nye(.7);let v=u,p=old(1.95,-1.2,0,'sad',{glow:20,pose:stand});p.g.updateMatrixWorld(true);let m=world(p.ankle[0]).lerp(world(p.knee[0]),.5);let w=wren(m.x-1.15,m.z+.85,.75,'cry',{tear:true,talk:true,y:.05,pose:{...standP,S:[.1,0,.06*sin(t*7)],N:[-.38,-.3,.14],A0:[1.4,.4,.3,.6],A1:[1.4,.4,.3,.6]}});for(let n of[0,1])grab(w,n,m.clone().add(V(n?-.1:.4,.3*n,n?1.05:-.6)),1);HL(headPos(w).add(V(-.5,1,3)),6,0xffd9b0);F(WR,3.9-.4*v,{a:-.55,dy:.04,up:.6,d:8,side:.1})},
// 23 the old year stopped
()=>{nye(.7);let v=u,p=old(0,-5,0,v<.5?'shock':'sad',{glow:30,min:1438,blink:v>.5&&v<.58,pose:act({...stand,N:[-.1,0,0]},[.2,{...stand,N:[.05,.1,0],S:[.05,0,0]},1.4],[.5,{...stand,N:[.5,-.12,.1],S:[.22,-.05,0]}])});let H=headPos(p);C(-1.5,H.y-5.5+1.5*v,9,H.x,H.y-.3,H.z,10.5-1.5*v,.04-.04*v,15)},
// 24 knelt, ground shook
()=>{nye();let v=u,k=E(.05,.42,v),p=old(0,-6.2,0,'sad',{glow:32,min:1438,pose:mix(full({...stand,N:[.5,0,0],S:[.2,0,0]}),kneel,k)});hit(.42*span(),1.5);let q=(v-.42)*span();wave(0,.15,-3,q*1.2,11);if(q>0){burst(-2,.1,-3,q,{n:35,sp:7,up:4,k:.35});burst(2.4,.1,-3,q,{n:35,sp:7,up:4,k:.35,from:35})}let bn=.9*boom(.42*span(),1);wren(1.7,2.4,PI-.35,'wide',{y:bn*abs(sin(t*9)),air:bn>.1,pose:mix(standP,full(toss),bn)});A(6,-4.8,1.4,2.4,'shock',{y:bn*.7});A(3,5.2,.8,-2.4,'shock',{y:bn*.6});C(-3+2*v,2.4,13,0,6.6-1.2*v,-4,17.5-2*v,.04,17)},
// 25 opened his coat
()=>{nye();let v=u,o=E(.25,.75,v),p=old(0,-6.2,0,'still',{glow:20+40*o,op:o,day:.35*o,min:1438,col:0xffd27a,pose:mix(kneel,full({...kneel,S:[.08,0,0],N:[.45,0,0],A0:[.9,1,0,.9],A1:[.9,1,0,.9]}),E(.1,.6,v))});for(let j of sides)grab(p,j<0?0:1,oc.f[j<0?0:1].localToWorld(V(-j*.95,.1,.15)),1);wren(-1.6,1.2,PI-.5,'wide',{pose:{...standP,N:[-.25,0,0]}});if(v>.3){motes(0,3,-2,4,0xffd76a,1.6*o,1.2)}fx.bloom.value=.5+.5*o;C(1.5-1.5*v,4,11.5,0,5.6,-5,12.5-2.6*v,.0,16)},
// 26 inside were all the days
()=>{nye(.5);let v=u,p=old(0,-6.2,0,'smile',{glow:46,op:1,day:.35+.65*v,col:0xffd27a,min:1438,pose:{...kneel,S:[.08,0,0],N:[.5,0,0],A0:[.9,1.1,0,.8],A1:[.9,1.1,0,.8]}});motes(0,1.5,.5,5,0xffd76a,2,.8);let w=wren(1.5,1.6,.35-.5*v,'wide',{blink:false,pose:act({...standP,N:[-.1,-.4,0]},[.4,{...standP,N:[-.3,.3,.1],S:[-.05,.2,0],A1:[1.9,.3,.1,.3],A0:[.5,.3,.2,.8]}],[.8,{...standP,N:[-.35,-.1,-.1],S:[-.08,0,0],A1:[2.2,.4,.1,.3],A0:[2,.4,.1,.4]}])});for(let k=0;k<3;k++)light1(k,V(1.5+1.7*sin(t*1.1+k*2.1),3.6+.7*sin(t*1.7+k),1.9+1.1*cos(t*1.1+k*2.1)),1.1,day[k]);HL(headPos(w).add(V(0,.3,2.6)),7,0xffd27a);fx.bloom.value=.8;C(1.8-1.2*v,3.7,11,.7,4.8-.3*v,-2,10.8-1.2*v,.03,13)},
// 27 giant: bad ones
()=>{nye(.5);let v=u,p=old(0,-6.2,.1,'sad',{talk:true,glow:40,op:1,day:.5,min:1439,pose:act({...kneel,N:[.2,.15,0],S:[.12,0,0]},[.4,{...kneel,N:[.12,-.2,.12],S:[.1,-.05,.04],A1:[1.2,.5,.1,1]}],[.75,{...kneel,N:[.3,.1,0],S:[.16,0,0]}])});F(OY,3.7-.35*v,{a:-.1+.15*v,dy:.12,up:-.8,d:4.4})},
// 28 giant: good ones
()=>{nye(.5);let v=u,p=old(0,-6.2,-.1,v<.6?'still':'smile',{talk:true,glow:42,op:1,day:.7,min:1439,pose:act({...kneel,N:[.25,-.3,-.1],S:[.1,0,0]},[.3,{...kneel,N:[.22,.2,.1],S:[.1,.05,0],A0:[1.5,.4,.2,.8]},1.2],[.68,{...kneel,N:[.4,.1,.12],S:[.18,0,0],A0:[1.3,.3,.2,1]}])});p.g.updateMatrixWorld(true);let h=grip(p,0);for(let k=0;k<3;k++)light1(k,h.clone().add(V(.7*sin(t+k*2),1+.4*sin(t*2+k),1+.5*cos(t+k*2))),1.6,day[k]);F(OY,5-.4*v,{a:.18-.15*v,dy:.18,up:-.6,d:4.2})},
// 29 March wobbling, July on fire
()=>{nye(.4);motes(0,3,-3,6,0xffd76a,2,.6);let v=u,f=E(.44,.54,v),A1=V(lerp(0,-7,f),4.3+.15*sin(t*2),0),B=V(lerp(7,0,f),4.3+.15*sin(t*2+1),0),wb=sin(t*5);HL(V(0,5,4.5),14,f<.5?0xdff4ff:0xffb070)
 if(f<1){put(globes[0],...A1.toArray(),0,0,0,2.35);put(bike,A1.x-.25,A1.y-1.45,.35,0,1.15+.2*wb,.16*wb,.78);bike.w.forEach(q=>q.rotation.z=t*5);A(GD,A1.x+.75,-.75,1.0,'laugh',{k:.42,y:A1.y-1.4,air:true,pose:going(GD,'jog',t*4.5,0)});cast[GD].contact.visible=false}
 if(f>0){put(globes[1],...B.toArray(),0,0,0,2.35);put(grill,B.x+.15,B.y-1.6,.75,0,.2,0,.62);fire(B.x+.15,B.y-.1,.7,.75,1.4);if(f>=1||v>.5){let g=A(GD,B.x-.1,-.55,.1,'shock',{k:.46,y:B.y-1.45,air:true,blink:false,pose:addP(full(flail(t,1)),{})});cast[GD].contact.visible=false}}
 C(.6*sin(v*4),4.5,10,0,4.3,0,6.6-.5*v,.02*sin(t),10)},
// 30 I keep them safe
()=>{nye(.6);let v=u,o=1-.75*E(.5,.8,v),p=old(-.6,-6,.12,'smile',{talk:true,glow:40,op:o,day:.5*o,min:1439,pose:act({...kneel,N:[.4,.2,0],S:[.15,0,0]},[.18,{...kneel,N:[.42,.3,.1],S:[.18,.05,0],A1:[1.1,.5,0,.8]}],[.55,{...kneel,N:[.42,.2,-.06],S:[.2,0,0],A0:[1.2,.1,.8,1.6],A1:[1.2,.1,.8,1.6]},1.1])});let w=wren(3,1.1,-.75+.1*sin(v*5),v>.6?'smile':'sad',{tear:true,pose:{...standP,N:[-.3,.12,.08],A0:[.8,.1,.6,1.4],A1:[.8,.1,.6,1.4]}});C(1.2,3.6,12.5,.9,5.8,-3,12.8-1.8*v,.02,14)},
// 31 tiny light in my hand
()=>{nye(.6);let v=u,g=E(.02,.26,v),sn=v>.55,w=wren(0,0,.1,sn?(v>.68?'laugh':'smile'):'wide',{tear:v>.6,blink:sn&&v<.68,pose:act({...standP,N:[-.25,0,0],A0:[1.3,.1,.3,.9],A1:[1.3,.1,.3,.9]},[.28,{...standP,N:[.15,0,.05],S:[.1,0,0],A0:[1.3,.05,.45,1],A1:[1.3,.05,.45,1]}],[.55,{...standP,N:[.28,0,-.08],S:[.2,0,0],A0:[1.35,.05,.5,1.3],A1:[1.35,.05,.5,1.3]},1.3],[.7,{...standP,N:[-.1,.05,.12],S:[-.03,0,.05],A0:[1.2,.05,.5,1.15],A1:[1.2,.05,.5,1.15]},1.4])});let q=here(w,0,1.15,1.35);for(let n of[0,1])grab(w,n,q.clone().add(V((n?1:-1)*.28,-.25,0)),1);let o=V(-1.6,8,1).lerp(q.clone().add(V(0,.2,.15)),g);light1(0,o,1.5);HL(o.clone().add(V(0,.3,1)),7,0xffcf6a);if(sn)breathP(o.x,o.y+.3,o.z);let H=headPos(w);fx.bloom.value=.8;C(.5-.6*v,H.y+.4,9,0,H.y-.75,0,5.3-.6*v,.02,9)},
// 32 gave him back his boot
()=>{nye();let v=u,g=E(.25,.6,v),p=old(-1.4,-6,.2,'joy',{glow:32,min:1439,pose:{...kneel,A1:[1.2,.2,0,.4],N:[.5,.1,.05]}});let w=wren(2.2,1,-2.2+1.4*E(.6,.8,v),'smile',{pose:mix(full({...standP,A0:[2.5,.3,0,.3],A1:[2.5,.3,0,.3],S:[-.1,0,0]}),full({...standP,N:[-.2,0,0],A1:[2.4,.3,0,.4]}),g)});w.g.updateMatrixWorld(true);let h=grip(w,0).lerp(grip(w,1),.5),T1=V(.8,4.4,.0),q=h.clone().lerp(T1,g);grab(p,1,T1.clone().add(V(0,.4,-.6)),E(0,.25,v));put(boot,q.x,q.y-.1+.6*g,q.z,0,.9,.1*sin(t*7),1.4);C(1,3.4,12.5,.2,5.6,-3,13.5-1*v,.02,14)},
// 33 countdown, holding his finger to the gate
()=>{nye(1.2);put(gate,0,0,4.5);let v=u,d=dt*2.1,z=-8+d,p=old(-1.2,z,0,'smile',{glow:32,min:1439+v*.9,pose:addP(full(going(OY,'walk',d*.33,0)),{N:[.42,-.3,.05]})});p.g.updateMatrixWorld(true);let H=V(1.45,4.9+.15*sin(d*2),z+1.7);grab(p,1,H.clone().add(V(-.1,.75,-.1)),1);let w=wren(2.5,z+1.7,-.05,'smile',{tear:true,pose:addP(full(going(WR,'walk',d*1.05,0)),{N:[-.28,.35,.1]})});grab(w,0,H,1);light1(0,here(w,.8,.9,1.0),.9)
 crowdN([[6,-5.8,-1,.9],[3,5.9,-1.4,-.9],[8,-5.2,1.8,1],[12,5.4,1.6,-1],[2,-6.6,-4.5,.8],[10,6.6,-4.5,-.8]],['joy','sad'],wave1);C(2.2-2*v,2.6,14.8,.2,6.6,-1+.4*d,17-2.2*v,.02,16)},
// 34 three two one
()=>{nye(.8);let v=u,p=old(0,-5,0,'smile',{glow:40+120*v*v,min:1439.6+v*.4,col:0xffe2a0,pose:act({...stand,N:[.4,.1,0]},[.3,{...stand,N:[-.1,0,0],S:[-.05,0,0],A0:[1,.9,0,.4],A1:[1,.9,0,.4]},1.4],[.7,{...stand,N:[-.35,0,0],S:[-.18,0,0],A0:[1.7,1.2,0,.1],A1:[1.7,1.2,0,.1]},1.4])});setClk(oc.c,719+v);motes(0,8,-3,4,0xffe08a,3*v,4);fx.bloom.value=.5+1.2*v*v;fx.flash.value=.5*max(0,v-.85)/.15;quake=.12*v;C(0,6,13,0,11.4,-5,12-3.5*v,.03*sin(t*20)*v,16)},
// 35 turned into fireworks
()=>{nye(.5);let v=u,q=dt;for(let k=0;k<5;k++)fw([0,-2,2.4,0,0][k],[11,8,8.5,14,5][k],-6,q/2.4-.02*k,[11,8,8,9,7][k],[0,1,3,2,5][k]);show(1.7,-14,17,q-.7);fx.flash.value=.7*exp(-5*q);fx.bloom.value=.8;hit(.01,1.4)
 crowdN([[6,-3.4,3.2,PI-.3],[3,3.6,3,PI+.3],[8,-1.9,5,PI-.2],[12,2.1,5.2,PI+.2]],'joy',cheer);wren(.1,5.6,PI-.1,'wide',{pose:{...standP,N:[-.6,0,0],S:[-.15,0,0],A0:[.8,.3,0,.4],A1:[.8,.3,0,.4]}});C(0,1.7+.8*v,14,0,9.6,-5,21-2*v,.02,18)},
// 36 the new year, very small
()=>{nye(.7);show(.8,-15,18);let v=u,pk=E(.3,.5,v);put(boot,0,-.1,0,0,.35,.03*sin(t*18)*(v>.12&&v<.3),1.5);let p=baby(.0,-.42,.1,v<.6?'wide':'smile',{y:.4+2.05*pk+.12*sqz(.5*span()),air:true,pose:{...standP,N:[-.1,.45*sin(v*9),.15],A0:[1.5,.45,.2,.9],A1:[1.5,.45,.2,.9]}});HL(V(0,5.4,3),9*pk+2,0xffd27a);C(1.4-1.4*v,2.4,11,0,3.1,0,lerp(10.5,6,E(.2,.8,v)),.02,11)},
// 37 did I miss anything
()=>{nye(.7);show(.8,-15,18);put(boot,0,-.1,0,0,.35,0,1.5);baby(0,-.42,.05,'smile',{talk:true,y:2.45,air:true,blink:false,pose:act({...standP,N:[0,.2,.2],A0:[1.5,.45,.2,.9],A1:[1.5,.45,.2,.9]},[.4,{...standP,N:[-.1,-.1,-.28],A0:[1.1,1,0,1.2],A1:[1.1,1,0,1.2]},1.5])});HL(V(0,5.8,3.2),9,0xffd27a);F(NY,5.6-.5*u,{a:.05,dy:.1,up:.4,d:14})},
// 38 told him all about grandad
()=>{nye(.7);show(.6,-15,18);let v=u;put(crate,.1,0,-.3,0,0,0,1.35);let w=wren(-.95,.15,.42,v<.5?'smile':'laugh',{y:-.25,air:true,sit:[1.45,1.45],knee:[1.45,1.45],talk:true,pose:act({...standP,N:[0,.4,0],A0:[1.2,.4,0,.8],A1:[1.2,.4,0,.8]},[.25,{...standP,S:[-.05,0,.1],N:[-.15,.3,.1],A0:[2.5,.5,0,.4],A1:[2.4,.5,0,.4]},1.4],[.5,{...standP,S:[.12,.1,-.1],N:[.05,.4,-.1],A0:[1.5,.9,0,.4],A1:[1.4,.4,0,.5]},1.4],[.75,{...standP,S:[0,.1,.08],N:[0,.35,.12],A0:[2.2,.3,.2,1],A1:[1.5,.8,0,.3]},1.4])});baby(1.45,.3,-.5,v<.6?'wide':'laugh',{y:1.02,k:.62,air:true,sit:[1.5+.2*sin(t*7),1.5-.2*sin(t*7)],knee:[.8,.8],blink:false,pose:{...standP,N:[-.15,.3,.1*sin(t*5)],A0:[1,.3,.5,1.3],A1:[1,.3,.5,1.3]}});HL(V(.6,4.6,3.6),8,0xffd27a);C(.6-1*v,3.4,11,.1,3,0,7.8-.8*v,.02,11)},
// 39 never really leaves
()=>{nye(.8);show(1.7,-15,17);let v=u;for(let[a,b,x,z,h]of[[6,2,-3.4,-.5,.5],[3,10,3.6,-.8,-.5],[17,16,-2.6,-4.2,.2],[12,8,2.6,-4.4,-.2]]){A(a,x-.95,z,.5,'joy',{pose:{...standP,N:[0,-.1,.18],S:[0,0,-.06*sin(t*4+x)],A1:[1.2,.6,.1,.5]}});A(b,x+.95,z+.1,-.5,'laugh',{pose:{...standP,N:[0,.1,-.18],S:[0,0,-.06*sin(t*4+x)],A0:[1.2,.6,.1,.5]}})}
 wren(-.6,3,.2,'smile',{pose:{...standP,N:[-.1,0,.1],S:[0,0,.05*sin(t*4)]}});baby(1.1,3.2,-.2,'joy',{k:.6,...cheer(NY,2)});C(-2+3*v,3+3*v,14,0,7-.6*v,-2,17+1.5*v,.02,17)},
// 40 carry the best bit
()=>{nye(.5);let v=u,b=E(.42,.7,v);if(v>.3)show(.6,-17,24,dt-.3*span());let w=wren(0,2,.1,v<.5?'smile':'joy',{tear:v>.35,pose:act({...standP,N:[.25,0,.08],A0:[1.2,.05,.6,1.5],A1:[1.2,.05,.6,1.5]},[.35,{...standP,N:[-.12,.12,.1],S:[-.05,0,0],A0:[1.15,.05,.7,1.6],A1:[1.15,.05,.7,1.6]}],[.62,{...standP,N:[-.3,.25,.1],S:[-.1,.1,0],A0:[1.15,.05,.7,1.6],A1:[2.6,.4+.12*sin(t*5),0,.3]},1.1])});let q=here(w,-.05,1.05,1.05);grab(w,0,q.clone().add(V(.05,-.15,.15)),1);if(v<.55)grab(w,1,q.clone().add(V(.2,-.25,.1)),1-E(.45,.55,v));light1(0,q,1.3+.25*beat1());HL(q.clone().add(V(0,.8,1.6)),6,0xffcf6a);if(b>0)skyBike(-.2,12.4,-7,1.55,b);fx.bloom.value=.7;let H=headPos(w);C(.4-.4*v,lerp(H.y,3,b),12.5,0,lerp(H.y-.6,7.6,b),lerp(2,-1,b),lerp(5.2,15.5,b),.0,13)}
