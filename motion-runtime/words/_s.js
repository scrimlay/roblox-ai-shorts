const girlW=(x,z,a,e,pose,q={})=>A(KID,x,z,a,e,{pose,blink:false,...q})
const fatherW=(x,z,a,e,pose,q={})=>A(POPPA,x,z,a,e,{pose,blink:false,...q})
const recoilW={...framePose(1.58,-.21,.16),A0:[.62,.89,.1,.75],A1:[.53,1.14,.08,.78]}
const crouchW={...framePose(1.01,.47,-.35),F0:[-.66,0,.57],F1:[.66,0,-.5],A0:[.4,.54,.18,.72],A1:[.72,.42,.28,.66]}
const waitW={...framePose(1.84,.12,-.48),A0:[.26,.16,.32,.61],A1:[.28,.18,.26,.68]}
function birthday(){
 outside('dusk');put(counter,0,0,1.84,0,0,0,.84)
 put(cakeW,0,1.815,1.84);flame(0,2.52,1.84)
}
function toeW(p){
 let v=p.ankle[1].localToWorld(V(0,-.025,.511))
 at(plaster,v);plaster.quaternion.copy(p.ankle[1].getWorldQuaternion(new T.Quaternion()))
}
const S=[
// 0. Start in motion. The second word starts at the actual lower lip.
function hook(){
 outside('morning')
 let jump=tossAt(.055,.279),away=E(.056,.265)
 let p=girlW(-.34-.83*away,-.14-.38*away,.3,u<.17?'joy':'wide',
  act(leanIn,[.026,crouchW,3],[.079,toss,2.65],[.208,crouchW,2.5],[.34,{...waitW,N:[.42,.26,-.12]}],[.68,{...recoilW,N:[.36,.22,.1]}]),{y:jump*.98,talk:true,air:jump>0})
 land('TALK','jam',.5,1.29,.62,.54,2.44,0,0,1.22)
 let a=E(.48,.82),m=p.head.localToWorld(V(0,-.27,.74))
 if(a>0)say('OUT','mint',lerp(m.x,.72,a),lerp(m.y,.01,a*a),lerp(m.z,2.27,a),.43*E(.48,.64),0,.13*sin(a*PI))
 hit(.54,.55);snailAt(1.08,-2.35)
 track(-.08,.47,7.73-.73*E(0,1),-.1+.17*E(0,1),1.28,1.89+.59*u)
},
// 1. A heavy O catches the outstretched shoe.
function toes(){
 outside('morning')
 let a=E(.46,.73),b=E(.77,.92)
 let p=A(4,0,0,0,'shock',{pose:act(standP,[.1,{H:[0,1.54,0],F1:[.64,0,1.08]}],[.732,{H:[-.28,1.55,0],F1:[.76,.55,1.04,-.3]}])})
 let y=p.ankle[1].localToWorld(V(0,.15,.32)).y
 say('OW','gold',.64+1.6*b,lerp(3.8,y,a*a)+.52*tossAt(.73,.89),1.37,.94,0,-.06*a+.78*b,0,0,y,1-.28*pulse(.72,.755,.82))
 hit(.73*span(),.88)
 C(-1.05+1.4*u,3.85-2.64*a,6,.56,1.5-.57*a,1.18,5.9-1.31*a,-.05*b)
},
// 2. Hand follows the raised ankle throughout the hop.
function yelp(){
 outside('morning')
 let p=A(4,0,0,-.22,'wide',{talk:true,y:.62*tossAt(.1,.69),pose:act(
  {...crouchW,F1:[.67,.91,.96,-.6]},[.04,{...framePose(1.83,.22,-.48),F1:[.73,1.28,1,-.66],A0:[.3,1.45,.1,.7]},2.4],[.52,{...framePose(1.34,.4,-.18),F1:[.71,.9,1.21,-.51],A0:[.6,.68,.2,.46]},2.5])})
 reach(p,1,p.ankle[1].localToWorld(V(.46,.51,.14)))
 track(0,0,8.97-.77*u,-.08,2.47,1.6,-.075+.14*u)
},
// 3. Two courses of toast. The pat rides the underside of the baker's hand.
function toast(){
 outside('morning');put(counter,0,0,1.67)
 let p=A(3,0,0,-.08,'joy',{lip:u<.29?4:0,pose:act(waitW,[.07,recoilW],[.31,leanIn],[.7,{...framePose(1.69,.33,.19),A0:[.8,.31,.28,.57]}])})
 for(let n of [0,1]){
  let a=E(.04+.115*n,.48+.105*n)
  if(a>0)say(n?'GOOD':'MORNING','toast',-.25,lerp(4.34,2.17+.53*n,a)+.52*sin(PI*a),lerp(.88,1.74,a),.49*E(0,.45,a),n,.075*sin(TAU*a),0,0,2.16)
 }
 let v=E(.41,.74),h=reach(p,1,V(1.43-.89*E(.64,.95),4.2-.63*v,1.59))
 put(butterW,h.x,h.y-.32,h.z)
 track(0,1.16,8.48-.56*u,.22-.18*u,3.23,4.12)
},
// 4. The wet letters clear her head. Only the spray comes down on her.
function sorry(){
 outside('morning')
 A(7,-1.66,0,.52,'worry',{lip:u<.38?2:0,pose:act(waitW,[.1,leanIn],[.52,recoilW])})
 A(8,1.63,-.17,-.46,u<.48?'smile':'wide',{pose:act(standP,[.31,waitW],[.49,crouchW,2],[.66,recoilW])})
 let v=E(.06,.65),x=-1.26+2.6*v
 if(v>0)say('SORRY','wet',x,4.18+1.99*sin(PI*v)+.66*v,1,.59*E(.04,.32),0,-.09*sin(v*TAU))
 wetDrops.forEach((o,n)=>{
  let q=clamp((u-.34-rnd(n,3)*.3)*2.45)
  if(q>0&&q<1)put(o,x+(rnd(n,6)-.5)*(2.8+q),5.48-5.4*q*q,1.08+.49*sin(n),0,0,.24*sin(n),.97*sin(PI*q))
 })
 wave(1.7,.03,1.24,(u-.78)*3,1.9)
 track(.06,.42,12.72-.83*u,.12,2.61,6.34,-.04)
},
// 5. The speech splits the boards along the centre seam.
function podium(){
 outside('morning');put(rostrum,0,0,0)
 let v=E(.61,.78),fall=E(.72,.98)
 rostrum.halves.forEach((o,k)=>o.rotation.z=sides[k]*1.3*v)
 A(17,0,-.67,.09,u<.62?'smug':'wide',{y:2.55-10*fall*fall,floor:2.55,lip:u<.6?3:0,pose:act(
  {...standP,A0:[1.9,.62,.12,.6]},[.18,{...waitW,A1:[1.76,.87,.1,.43]}],[.42,leanIn],[.61,recoilW,2],[.72,toss])})
 for(let n=0;n<7;n++){
  let a=.1+n*.082,q=E(a-.104,a)
  if(q>0)say(n%2?'ME':'MORE','gold',.82*(n%2?1:-1)+n*.16,2.55+n*.56+(1-q*q)*1.97-8*fall*fall,1.53,.54*q,n,.23*fall*(n-3),0,0,2.55)
 }
 splash(0,1.88,.67,2.6,.8);track(0,0,19-2*u,.17-.25*u,4.31,2.1+.8*v)
},
// 6. A two-handed push broom, with the ferrule pivoting at ground level.
function sweeping(){
 outside('sunset')
 let swing=.5-.5*cos(u*PI*3),x=-1.36+2.72*swing
 let p=fatherW(0,0,0,'worry',full({...framePose(1.54,.31,.12,.1*x,-.065*x),H:[.21*x,1.54,0],S:[.31,.21*x,-.07*x]}),{scarf:1})
 let base=V(x,.67,2.33),end=V(-.24*x,5.23,1.81)
 put(sweepBrush,x,0,2.33)
 link(sweepBrush.pole,V(0,.67,0),end.clone().sub(V(x,0,2.33)),.17)
 for(let n of [0,1]){
  let h=base.clone().lerp(end,n?.6:.81);h.x+=sides[n]*.57;reach(p,n,h)
 }
 for(let n=0;n<3;n++)say(['HI','OK','NO'][n],n%2?'gold':'mint',max(.43+n*1.07,x+1.91+n*1.07),.01,2.32,.42,n,0,0,-1.49)
 track(.64+.28*x,1,12.5-.91*u,.33-.46*u,2.6,4.51)
},
// 7. Across the birthday flame.
function silence(){
 birthday();let h=E(.22,.58)
 fatherW(0,0,.06,'worry',act(leanIn,[.16,{...waitW,N:[.28,-.12,.11]}],[.53,{...framePose(1.65,-.08,.32,.48),A0:[.41,.31,.4,.63]}]),{scarf:.2+.76*h})
 track(0,.63,7.66-.82*u,-.17,4.21,2.62)
},
// 8. Reverse. A birthday wish goes unanswered.
function waiting(){
 birthday();let v=pulse(.12,.45,.82)
 let p=girlW(0,0,-.05,u<.49?'smile':'sad',act(waitW,[.1,{...framePose(1.97,-.07,-.36),U:[.15,.15]}],[.55,{...framePose(1.58,.21,.22),U:[-.12,-.12]}]))
 for(let n of [0,1])grab(p,n,V(sides[n]*1.14,2.25,1.08),v)
 track(0,.53,6.7-1.12*E(0,1),.32-.16*u,2.69,4.1)
},
// 9. Follow the lump down the coat.
function swallow(){
 outside('dusk');let v=E(.49,.81)
 let p=fatherW(0,0,-.12,u<.65?'grit':'worry',act(leanIn,[.12,{...framePose(1.98,-.14,-.28),U:[.16,.16]}],[.51,crouchW,1.55],[.76,{...framePose(1.8,.08,.15),U:[-.1,-.1]}]),{gulp:v,puff:pulse(.24,.45,.61),scarf:.09})
 F(POPPA,3.59+1.19*v,{a:.16,dy:.16+.1*sin(PI*v),up:-.51,push:.23})
},
// 10. Grip the coat hem and pull it out twice.
function question(){
 outside('dusk')
 let tug=pulse(.17,.32,.48)+pulse(.49,.63,.8)
 let p=fatherW(1.14,0,-.32,'sad',act(standP,[.1,{...framePose(1.78,.06,.32,-.45),A0:[-.36,.42,0,.35]}],[.62,{...framePose(1.6,.11,.45,-.55),A0:[-.48,.44,0,.26]}]))
 let g=girlW(-1.78,1.97,1.05,'worry',act(leanIn,[.11,waitW],[.47,{...framePose(1.65,-.15,-.57),A0:[.31,.18,.24,.6]}],[.77,waitW]),{talk:true})
 let h=here(p,-.86,.16,.77+.11*tug);grab(g,1,h,E(.01,.19))
 track(-.1,1.05,12.9-1.5*E(0,1),.14,3.11,6.78)
},
// 11. Cheeks and sleeves inflate at different speeds.
function balloons(){
 outside('dusk')
 let f=E(.24,.68),w=.57*f*sin(28*dt)
 fatherW(0,0,.02,'wide',act(waitW,[.14,recoilW],[.44,{...framePose(1.94,-.09,-.05),U:[.16,.16],A0:[.21,1.1+w,0,.51],A1:[.16,1.1-w,0,.38]}],[.8,{...framePose(1.56,.17,-.17),A0:[.46,.55-w,.1,.51],A1:[.26,.66+w,.2,.42]}]),{red:E(.05,.44),puff:f,scarf:.01})
 F(POPPA,5.66,{a:-.16+.32*u,push:1.4,roll:.08*sin(PI*u),dy:.16})
},
// 12. Plant, gulp, accelerate into a run.
function flee(){
 runStreet('sunset')
 let a=E(.24,.43),d=10.5*max(0,dt-.65)**1.33,x=-2.31+d
 let p=fatherW(x,0,PI/2,'panic',mix(act(recoilW,[.09,crouchW,1.9]),go(POPPA,'run',d),a),{puff:1-E(.04,.23),gulp:E(.03,.26),scarf:.71,speed:a})
 track(x+.69,0,13.59+2*a,.57-.76*E(.2,.97),2.76,2.22)
},

// 13. The barrel hides the child, then one eye comes back into view.
function follow(){
 outside()
 let d=3.82*E(0,.64),v=E(.43,.72)
 put(cask,.84,0,1.64)
 put(lostKey,.42,2.83,1.56,-PI/2,.47,0,.54)
 girlW(-4.16+d,-.16,1.57-1.17*v,'worry',mix(go(KID,'sneak',d),act(leanIn,[.45,crouchW,1.74],[.73,{...framePose(1.57,.22,-.12,.51,.21),H:[-.31,1.57,0]}]),v))
 track(-2.89+.74*d,.44,8.36-1.4*v,-.17,1.77,1.62)
},
// 14. Crane over the rail while following the climb, finishing on the locks.
function climb(){
 outside('night',true);put(bridgeW,0,0,0);shed(-12.5)
 let d=21*E(-.1,1.11),z=11-d,y=slopeY(z)
 let pose=go(KID,'jog',d)
 for(let f of [pose.F0,pose.F1])f[1]+=(slopeY(z-f[2]*sizes[KID])-y)/sizes[KID]
 girlW(0,z,PI,'still',pose,{y,floor:y})
 let a=E(.47,1)
 C(9.4-6.42*u,10+3*sin(PI*u),z+10,0,1.61+y+2.43*a,z-2.65,18-6.6*a,-.06+.06*u)
},
// 15. Breathing planks.
function breathing(){
 outside('night',true)
 let v=sin(u*TAU*1.47-.96)
 shed(0,0,v);put(lostKey,3.4,.11,1.22,-PI/2,.8,0,.65)
 track(.16,0,22.2-3.8*u,.42-.28*u,3.23,1.16,.038*v,15)
},
// 16. Touch the brass lock, then draw the door out on its hinge.
function ninth(){
 outside('night',true)
 let a=E(.55,.94);shed(0,.119*a)
 let p=girlW(2.12,2.05,-2.32,'worry',act(standP,[.1,leanIn],[.56,{...framePose(1.52,-.08,.19),A1:[.41,.34,.17,.51]}]))
 reach(p,0,p.g.localToWorld(V(-1.56,2.12,-.14)))
 let lock=cabin.locks[8].localToWorld(V(.23,-.04,.36))
 grab(p,1,lock,E(0,.35))
 C(-.04+.47*u,3.84-.46*u,6.3,1.29,2.68,.47,6.94-1.21*a,-.04)
},
// 17. The blast throws her diagonally, outside the door arc.
function bang(){
 outside('night',true)
 let v=E(.09,.81)
 shed(0,.119+1.58*E(.09,.5),1-v)
 girlW(2.96+.96*v,2.48+4.62*v,-2.18+2*v,'wide',act(crouchW,[.05,toss,2.6],[.55,recoilW,2.5]),{air:true,y:2.31*tossAt(.1,1),gz:-.44*v})
 splash(.3,2.1,.12,2.34,1.11)
 wave(.25,.1,2,(u-.12)*1.34,9)
 fx.flash.value+=.37*pulse(.09,.18,.48)
 C(3.6-3*v,4.1+2*v,13+9*v,1.67,2.89,1.91+v,11+10*v,.09*sin(PI*v))
},
// 18. Look up the chute from above the tree line.
function breakFree(){
 outside('night',true)
 let z=-29+34*E(-.07,1.12)
 shed(-33,1.67);avalanche(z,.8)
 let b=E(.08,.93)
 C(-11+17*b,21-9*b,z+21,0,slopeY(z)+1.8,z-4,37-10*b,-.12+.21*b)
 hit(.08,.53)
},
// 19. The baker is on the safe side of the shop.
function pancake(){
 outside('night',true)
 let v=E(.35,.53),peek=E(.61,.96)
 put(bakeShop,-.85,0,1);bakeShop.scale.y=1-.9*v
 avalanche(-15+14.96*E(0,.5),.67,-1)
 A(3,3.87,2.61,-.71,'wide',{pose:act(standP,[.19,crouchW,1.83],[.59,{...framePose(1.83,.12,.16,-.36,.14),A0:[.37,.36,.22,.61]}]),y:0})
 splash(-1,1.44,.45,.72,1.01)
 C(7.52+1.22*peek,5.68-3.51*peek,16,1.31*peek,2.6-.88*v,1,20.8-6.2*peek,.07*v)
},
// 20. Separate lanes. The Mayor accelerates through the middle.
function outrun(){
 runStreet('night')
 let d=16*u,z=-7+d
 for(let [n,id] of [4,8,7,3].entries()){
  let x=[-4.68,4.68,-4.4,4.4][n],off=n<2?.2:-4.61
  let p=A(id,x,z+off,0,n%2?'panic':'wide',{pose:go(id,'run',d,n*.23),speed:1})
  if(id===4)toeW(p)
 }
 let pass=E(.04,.84),dist=d+11*pass
 let p=A(17,0,z-7+11*pass,0,'grit',{pose:go(17,'sprint',dist),speed:1})
 p.hair.hat.scale.y=.67
 reach(p,0,p.head.localToWorld(V(-1.25,.24,.03)),V(-1,-.65,0))
 C(1.8-3.2*u,7.32-4.5*pass,z+15.6,0,3.62,z,24.2-3.3*pass,-.05+.08*pass)
},
// 21. Roll the stack toward the lens, edge first.
function oncoming(){
 outside('night',true)
 let z=-28+33*u*u,angle=z*.31
 giantW(0,slopeY(z)+3.77,z,angle)
 avalanche(z-5.6,1)
 C(.88-1.57*u,1.1+1.3*u,12,0,3.42,z,24-14*E(.2,1),.12*u)
},
// 22. A caught toe, knee drop and two frantic shoves.
function scramble(){
 outside('night',true)
 let d=4.9*E(-.13,.32),a=E(.15,.36),back=E(.41,.6)+E(.68,.94)
 let seated={...framePose(.6,-.29,.14),F0:[-.55,.04,1.32,-.35],F1:[.55,.1,1.38,-.31],A0:[-.36,.27,.1,.11],A1:[-.31,.29,.08,.14]}
 let pose=mix(go(KID,'run',d),act(tuck,[.22,seated,2.36],[.4,{...seated,F1:[.58,.27,.8],S:[.14,0,.05]},2],[.56,{...seated,F0:[-.6,.32,.83]},2],[.78,seated,2]),a)
 let x=-3.85+d-.69*back
 let p=girlW(x,2,1.51-.47*a,'wide',pose)
 for(let k of [0,1])grab(p,k,p.g.localToWorld(V(sides[k]*1.59,.29,-.66)),a)
 hit(.34*span(),.49)
 track(x+.31,2,8.74-1.43*a,-.21+.38*u,1.46-.54*a,1.2)
},
// 23. Rack up to the ridge. Scarf slides below the mouth.
function ridge(){
 outside('night',true)
 let a=E(.09,.43),d=6.36*E(.12,.68)
 girlW(-1.52,3,.38-2.4*a,'shock',act(fold,[.03,{...crouchW,N:[-.46,-.54,0]}],[.38,waitW]))
 fatherW(6.86-d,-6,-1.48+1.29*E(.42,.74),'grit',mix(go(POPPA,'run',d),act(recoilW,[.51,crouchW],[.71,{...framePose(1.91,.12,.12),A0:[.61,.58,.16,.3],A1:[.57,.5,.19,.4]}]),E(.41,.72)),{y:2.04,floor:2.04,scarf:1-E(.65,.91)})
 C(-2.51+3.14*a,2.32+1.45*a,9.3-.81*u,-1.54+2*a,2.15+3.86*a,2.7-8.7*a,6.6+6.5*a)
},
// 24. The shout expands below the chin.
function shout(){
 outside('night',true)
 let v=E(.12,.79)
 let p=fatherW(0,0,0,'rage',act(crouchW,[.04,{...framePose(1.98,-.19,-.23),A0:[-.45,.91,0,.32],A1:[-.45,.91,0,.32]},2.9],[.19,{...framePose(1.59,.38,-.26),A0:[.39,1.25,.1,.37],A1:[.39,1.25,.1,.37]},2.66],[.62,leanIn]),{scarf:0,lip:u<.65?5:0})
 let m=p.head.localToWorld(V(0,-.36,.78))
 if(v>0)say('MOVE','stone',m.x,m.y-2.47*v,m.z+4.72*v,1.23*v)
 hit(.23*span(),.93);C(-1.24+1.26*v,3.75,12.86+3*v,0,4.75-1.29*v,.9+3.83*v,7.25+6.28*v,-.065+.079*v)
},
// 25. The impact drives a ring outwards.
function wall(){
 outside('night',true)
 let v=E(.04,.41)
 girlW(3.93,3,-.83,'wide',act(fold,[.22,crouchW],[.39,recoilW,1.8],[.64,fold]))
 land('MOVE','stone',0,1.54,1.55,.41*span(),9)
 wave(0,.1,1.54,(u-.41)*2.12,9);splash(0,1.96,.41,.19,1.38)
 C(6.1-6*u,10.7-6*v,14,1.28,4.32-3.21*v,1.5,19.3-4.08*v,.045-.09*u)
},
// 26. The bevel stops just short of her cheek.
function stop(){
 golden()
 let q=1-(1-clamp(u/.72))**3
 let p=girlW(6.21,1.31,-1.16,'wide',act(crouchW,[.16,waitW],[.44,recoilW],[.64,{...framePose(1.82,.01,.09,-.09),A0:[.19,.19,.21,.52],A1:[.25,.31,.34,.42]}]))
 let nose=p.head.localToWorld(V(0,-.09,.68))
 let x=lerp(nose.x-5.32,.08,E(.54,.72))-12*(1-q)
 giantW(x,3.6,1.02,0)
 HL(V(nose.x-.79,3.7,2.6),2+3*q,0xff6257)
 C(5.87+.06*q,3.92-.33*q,9.3,nose.x-.22,nose.y-.38,1.48,8.83-4.89*E(.01,.86),.043*(1-q))
},

// 27. Let the dust fall out of frame before the cut.
function quiet(){
 golden()
 let step=E(.44,.88)
 girlW(6.16+.94*step,1.67,-1.22,'shock',mix(act(crouchW,[.08,standP],[.32,waitW]),go(KID,'walk',-.94*step),pulse(.36,.63,.98)))
 giantW(0,3.6,1.02)
 for(let [o,a,b,c] of dust){o.position.set(3+6*a,max(.09,5*b-3*u),3+c);o.material.opacity=.39*(1-u)}
 C(9.71,4.29,10.76,5.48+.29*step,2.34,1.5,8.74+.53*step)
},
// 28. Only now show the entire inscription.
function answer(){
 golden()
 let v=E(.05,.78),a=E(.37,.96)
 giantW(0,3.6,1.02)
 girlW(6.58,2.07,-1.1,'shock',act(standP,[.19,waitW],[.51,{...framePose(1.81,-.1,-.39),A0:[.33,.41,.29,.86],A1:[.31,.32,.36,.71]}]))
 C(.34*v,3.75+1.21*v,6.1+20.3*v,.95*v,3.84-1.33*v,1.1,3.08+24.63*v)
 fx.bloom.value=.62+.57*a;HL(V(4.61,3.39,3.14),4+8*a,0xff5366)
},
// 29. Tilt from three rows to the crest.
function hillside(){
 outside('night',true);put(valley,0,0,0)
 let a=E(0,1)
 C(0,2.15+2*a,3,0,1.46+5.2*a,-3-12*a,5.38+16*a)
 valley.field.material.emissiveIntensity=.28+.78*a;fx.bloom.value=.97
},
// 30. Follow a diagonal of repeating letters to the horizon.
function thousands(){
 outside('night',true);put(valley,0,0,0)
 let v=E(-.09,1.09)
 valley.field.material.emissiveIntensity=1.06+.42*v
 C(-13+25*v,11.13+15*v,7+10*v,0,5.54,-13,28.32+21*v,-.07+.09*v)
 fx.bloom.value=.97;s.fog.density=.006;fx.iris.value=.25
},
// 31. Two keepsakes next to their words.
function memories(){
 golden()
 let a=E(.27,.71)
 for(let j of sides)say(loveText,'love',j*3,.02,2,.47,j)
 flame(-3.13,.49,2,.91);put(schoolBag,3,.98,1.93,0,-.18,.06,.64)
 C(-3.86+7.63*a,1.63+.38*sin(PI*u),8.1,-3+6*a,.63,2,8.57+.73*sin(PI*u))
},
// 32. A wisp of warmth under each palm.
function warm(){
 golden()
 let v=E(.08,.49),rise=E(.54,.93)
 let p=girlW(0,.43,0,u<.61?'worry':'smile',act(waitW,[.09,crouchW],[.63,{...framePose(1.31,.32,.19),F0:[-.56,0,.38],F1:[.56,0,-.37]}]))
 for(let k of [0,1])grab(p,k,V(sides[k]*(.75-.14*rise),1.13+.3*rise,1.87),v)
 say(loveText,'love',0,.02,1.94,.38)
 breathP(.09,.41,1.81);HL(V(0,.89,2.61),4.3,0xff774e)
 track(0,1.26,6.97-.61*v,.31-.46*u,1.37,6.3)
},
// 33. He goes down on one knee and takes the scarf end.
function kneel(){
 golden()
 let v=E(.16,.72)
 let p=fatherW(0,.16,-.14,'sad',mix(standP,full(kneelW),v),{talk:true,scarf:0,fidget:true})
 twistW(p,v)
 track(.1,.6,12.52-3.3*v,-.3+.14*u,2.62-.61*v,1.14)
},
// 34. Ashamed, he checks her reaction.
function apology(){
 golden()
 let p=fatherW(0,.16,.19,'worry',act(kneelW,[.09,{N:[.38,-.29,.09],S:[.25,-.04,.04]}],[.54,{N:[-.15,.27,-.09],S:[.05,.03,-.04]}]),{talk:true,scarf:0,fidget:true})
 twistW(p,1)
 F(POPPA,5.58,{a:.16-.25*u,up:.38,dy:.24,push:.71})
},
// 35. A thumb and finger leave a gap the size of a crumb.
function little(){
 golden()
 let v=E(.07,.42),pinch=E(.39,.78)
 let p=girlW(0,1,-.11,'smile',act(waitW,[.14,{...framePose(1.78,.11,-.21),A0:[.29,.24,.31,.51]}],[.53,{...framePose(1.93,.06,.11),N:[.17,-.16,-.08]}],[.75,waitW]),{talk:true})
 let h=grab(p,1,p.g.localToWorld(V(1.23,3.71,1.24)),v)
 put(fingersW,h.x,h.y+.16,h.z+.13,0,-.32,0,max(.001,v))
 fingersW.top.rotation.z=-.61+.58*pinch
 C(.51,3.31,7,.36,2.93,1.53,4.8-.73*v,.025)
},
// 36. Shrink into the scarf before the breath.
function inhale(){
 golden()
 let v=E(.16,.79)
 fatherW(0,0,.09,'worry',act(kneelW,[.06,{S:[.36,0,.06],N:[.24,.03,.06],U:[-.14,-.14]}],[.29,{H:[0,1.29,0],S:[-.12,.09,0],N:[-.14,.12,0],U:[.23,.23],A0:[.1,.51,.13,.47],A1:[.13,.59,.21,.53]}],[.78,{N:[.16,0,0]}]),{scarf:0,sq:.035*v,lip:v>.2?2:0})
 F(POPPA,6.93,{up:-1.61,a:-.32+.13*v,dy:.18,push:1.15})
},
// 37. Bring the camera in gently on the whispered words.
function whisper(){
 golden()
 let p=fatherW(0,.16,-.31,'sad',act(kneelW,[.01,{S:[.19,0,.06],N:[.17,-.11,0]}],[.39,{S:[.29,.05,0],N:[-.03,.16,-.06]}],[.75,{S:[.16,0,0],N:[.12,.04,.03]}]),{talk:true,scarf:0})
 let m=p.head.localToWorld(V(0,-.29,.79)),v=E(.66,.98)
 if(v>0)heldWord(m.x,m.y-.69*v,m.z+.33*v,.146*v)
 HL(m,.16+.42*v,0xff9f76)
 F(POPPA,3.55,{a:.32-.23*u,up:.09,dy:.15,push:.32})
},
// 38. Catch the phrase with both palms.
function catchWord(){
 golden()
 let v=E(.11,.52),sag=pulse(.51,.6,.85),p=palmGirl(2.41-.24*sag,.25*E(.26,.79))
 let y=p.y+1.56*(1-v*v)+.061*tossAt(.52,.63)
 heldWord(p.x,y,p.z);HL(V(p.x,y+.15,p.z+.4),.53,0xff726c)
 C(.51-.47*v,4.26-.56*v,6.2,0,y-.16,1.75,4.65-.75*v,.026*(1-v))
},
// 39. A tiny tilt makes the enamel catch the dawn.
function smallest(){
 golden()
 let v=sin(TAU*E(0,1)),h=palmGirl(2.46+.062*v,.27+.06*v)
 heldWord(h.x,h.y,h.z)
 HL(V(0,h.y+.17,h.z+.31),.46,0xff816c)
 C(.38-.81*u,3.55,4.83,0,h.y-.16,h.z,2.86-.26*sin(PI*u),.023*v)
},
// 40. Support from beneath. Both characters face the same point from opposite sides.
function heaviest(){
 golden()
 let down=E(.02,.32),lift=E(.43,.72),offer=E(.14,.39)
 let h=palmGirl(2.46-.43*down+.62*lift,.17+.18*down-.29*lift)
 let d=fatherW(0,3.48,PI,lift>.43?'smile':'worry',
  full({...kneelW,H:[0,.82+.29*lift,0],S:[.15+.07*down-.16*lift,0,0],N:[.07+.18*down-.26*lift,0,-.05]}),{scarf:0,still:true})
 for(let n of [0,1]){
  let j=sides[n]
  let target=V(-j*(.84+.81*(1-offer)),h.y-1.42-.19*(1-offer),h.z+.09+.38*(1-offer))
  palmW(d,n,target)
 }
 say(loveText,'love',h.x,h.y,h.z,.148,12,0,PI/2)
 HL(V(.5,h.y+.17,h.z),.83,0xff816c)
 let v=E(0,.76)
 C(8.6+5.4*v,3.61+.53*v,1.86-.58*v,0,2.36,1.82,7.15+4.42*v)
 sun.intensity=2.1+1.4*lift
}

