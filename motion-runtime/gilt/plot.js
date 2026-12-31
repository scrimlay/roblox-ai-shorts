const liquidGold=jar.fill.material,unfilled=mat(0xc8f5ff,.25,.47)
function magic(p,w=1,sz=1){
 jar.fill.material=liquidGold
 put(vial,p.x,p.y,p.z,0,sz)
 jar.fill.visible=w>.023;jar.glint.material.opacity=.81*w
 jar.fill.scale.set(.68,.75,.68).multiplyScalar(Math.pow(w,.38))
 key.position.copy(p);key.color.set(0xffad2a);key.intensity=3.5*w
}
function sale(){
 let hook=i===0,end=i===21,e=end?1:i===20?E(.08,.45):hook?E(.53,.85):0
 let reach=i===19?E(.08,.8):end?1-E(.05,.46):hook?.7+.3*E(.06,.46):1
 let b=A(2,1.98,.046,-.043,'smug',{arm:[.49+1.082*reach,.27],lean:.062,pitch:.32,turn:-.73,tilt:.11})
 let a=A(0,-.81,.76,.31,hook||end&&u>.36?'shock':e>.35?'panic':'worry',{lean:-.088*e,turn:.18*cos(t*3),pitch:.109-.14*e+(end?.27*E(.55,.82):0),tilt:-.09,arm:[end?1.54*E(.4,.75):0,.146],tint:e>.6?1:0,blink:i===20&&u>.23||end&&u<.21})
 let p=world(b.hand[0]);p.y+=.699;p.z+=.09+.536*(1-reach)
 magic(p,e,.85)
 if(!end){
  key.position.z+=.42;key.position.y+=.11;key.intensity=.65+1.93*e
  bounce.position.set(-3,5.77,3.78);bounce.intensity=16
  if(e<.01){jar.glint.material.opacity=.33;jar.fill.visible=true;jar.fill.scale.set(.49,.5,.49);jar.fill.material=unfilled}
  else jar.fill.material=liquidGold
 }
 if(e>.015&&!end){burst(p.x,p.y-.1,p.z,e,1.54,37);fx.flash.value=(hook?.22:.98)*pulse(.02,.76,1,e)}
 if(i==20)fx.flash.value+=.61*pulse(.41,.46,.92)
 if(hook){
 if(u<.41)blend([1.16,4.7,7.01,-.19,4.35,1.52,5.57,.1],[.36,4.53,5.62,-.15,4.47,1.41,3.94,.009],E(0,.42))
 else C(.79,4.88,5.53,-.144,4.56,1.64,3.95-.32*u,-.052,3.83)
 }else if(i==19)blend([-1.31,3.36,7.65,.42,3.96,.5,8.64,.056],[.77,4.91,5.74,-.088,4.46,1.56,4.31,-.041],E(.02,.9))
 else if(i==20)C(.42,4.97,5.27,-.056,4.53,1.59,3.72-.24*u,-.05+.11*e,3.47)
 else {close(a,2.23+1.39*E(.23,.82),.44,.29,-.163,.035);fx.flash.value=.46*(1-E(0,.22));key.position.set(-2,5,4);key.intensity=16}
}
function bargain(){
 let night=i>30,waiting=i==39?E(.29,.67):0,turning=i==39?E(.18,.75):0
 put(stall,0,0,1.71)
 let arm=i==16?1.35-.49*E(.12,.38):i==38?1.6*E(.13,.42):i==32?.61+1.34*E(.17,.6):1.18
 let b=A(2,.21,-.44,.04,i===38||i===42?'mad':night?'still':'smug',{arm:[arm,i==38?.13:i==42?1.61*E(.47,.78):1.32],lean:.063+.14*pulse(.15,.37,.65)*(i==16||i==18||i==38?1:0),pitch:.175+.075*sin(t*3),turn:i==42?-.65*sin(4*PI*u)*(1-E(.36,.66))-.36:i==32?-.43+.29*sin(t*3):.08*sin(t*4),tilt:i==18?.15*E(.18,.46):-.038,talk:i==18&&u>.28||i==38&&u>.57||i==42&&u>.54})
 let a=A(0,i==15?-1.87:.37,3.91,PI+.06+1.02*turning,i==39?'shock':i==37?'cry':night?'sad':'worry',{pitch:i==35?.42:-.105+.094*sin(t*4),arm:i==37?[1.47+.28*sin(t*6),1.44+.3*cos(t*6)]:[i==35?1.18:.19,.13],lean:i==37?.21*E(.06,.29):.02,turn:.11*sin(t*5)+waiting*.38,tilt:i==17?.124:-.04,swish:turning*.48,talk:i==17||i==37})
 if(i==16){
 let h=1-E(.06,.33)
 put(coins,-1.61,2.806+.535*h,1.83);put(signs[3],-.31,3.16,2.49,-.17)
 }
 if(i===32||i==35||i==37||i==38){
 for(let j of [-1,1])put(j<0?green:blue,j*2.23,3.11,2.01)
 let p=V(-.24,3.108,2.42)
 if(i==32){let r=world(b.hand[0]);r.y+=.78;p.lerp(r,E(.09,.35));a.g.visible=false}
 magic(p,.99)
 }
 if(i==15)blend([-3.12,7.26,11.93,0,4.13,.23,14.24,-.045],[3.63,5.34,7.52,-.13,4.57,.13,7.86,.04],E(.01,.95))
 if(i==16){a.g.visible=false;if(u<.64)C(-2.46,3.74,5.46,-.73,3.23,2.24,4.84-.47*u,-.039);else close(b,4.4,.42,.13,-.53,.037)}
 if(i==17||i==37||i==39){C(i==17?-.71:i==39?1.32-3.76*turning:1.13,5.44,.79,.44,4.34,3.89,(i==37?5.05:i==39?5.79:4.41)-.74*u,-.037,2.73);key.position.set(-1,4,1.88);key.intensity=12}
 if(i==18||i==42){a.g.visible=false;close(b,(i==18?3.91:4.97)-1.19*E(.19,.8),i==18?-.35:.28,-.69,-.36,i==18?.062:-.058)}
 if(i==32){
 if(u<.62)blend([4.76,7.89,6.13,1.04,4.38,-1.9,13.75,.049],[-.71,4.12,7.02,-.18,4.86,-.81,9.08,-.04],E(.03,.62))
 else{let p=vial.position;C(p.x-.72*(1-E(.65,1)),p.y+.25-.2*E(.65,1),p.z+3.32,p.x,p.y,p.z,3.14-1.77*E(.6,1),-.08);fx.flash.value=.056*E(.87,1)}
 }
 if(i==35){C(-1.52,3.88,.57,.01,3.84,3.03,4.37-u*.37,.077,2.5);fx.tint.value=.31;fx.flash.value=.46*(1-E(0,.14))}
 if(i==38){a.g.visible=false;put(signs[4],-.09,2.07,2.97)
 if(u<.45)C(-.76,4.24,5.4,-.26,4.56,-.25,5.84,-.041)
 else C(-.98,2.47,7.19,-.08,2.34,2.95,7.64-.72*u,.056)}
}
function brother(){
 extra();let p=E(.16,.51)
 if(i==41)p=1;let a=A(1,0,1.34,0,i==40?'worry':'mad',{arm:[.44+p*.99,.09],turn:.1*sin(t*3),pitch:-.21+.23*(i==41?pulse(.1,.3,.77):0),tilt:-.083,talk:i==40})
 put(coins,...at(a,0,0,.49,0),0,.79);coins.children.slice(5).forEach(o=>o.visible=false)
 if(i==40)blend([-1.37,6.75,7.72,-.05,2.73,1.52,8.55,.058],[.68,4.96,6.13,-.16,3.71,1.54,4.82,-.052],smooth(u))
 if(i==41){let v=world(a.hand[0]);if(u<.48)C(v.x-.14,v.y+1.09,v.z+2.53,v.x,v.y+.5,v.z,2.22-.42*u,-.08);else C(-1.07,4.31,7.05,-.47,3.77,1.72,5.74-u*.65,.04)}
}
function strike(){
 if(i===45){
 let v=E(.08,.45),h=2.31-2.04*v*v
 if(v<.985){magic(V(.17,h,2.56),1);vial.rotation.z=2.01+v*3.17}
 else {put(fragments,.17,0,2.56);burst(.16,.04,2.55,E(.413,1),3.21);key.position.set(.21,.81,2.61);key.intensity=4.32;fx.flash.value=.48*pulse(.39,.46,.68)}
 A(1,-.56,.53,.17,'panic',{pitch:.7,arm:[.7,1.8]})
 C(-1.76,1.77-u*.65,5.69,.17,.875,2.56,4.41-1.32*u,.069*E(.3,.54)-.04)
 return
 }
 let reach=i==43?E(.11,.84):1,hit=i==44?E(.075,.42):0,back=i==44?E(.412,.74):0
 let b=A(2,1.73,-1.01-.61*back,.016,'mad',{arm:[.82+.586*reach+1.23*back,.17+.73*back],lean:.117*reach-.36*back,roll:-.147*back,turn:-.77+.51*back,pitch:.31-.21*back,out:[-.063,.48*back],lip:back>.3?3:0})
 let f=A(1,-.74,1.65+.38*hit,.78-.48*hit,'panic',{pitch:-.21,lean:-.17*reach,tilt:.29*hit,arm:[.44+.75*hit,.27],blink:hit>.33&&back<.76})
 let a=A(0,-4.68+hit*2.85,-.54,1.53,'mad',{lean:.062*hit,arm:[.97+.87*hit+.93*back,.22],turn:-.47,roll:-.061*pulse(.09,.42,.69)*Number(i==44),foot:[-.62*hit,.67*hit],y:.07*hit*(1-back),swish:.47*hit})
 let p=world(b.hand[0]);p.y+=.718;p.z+=.33*(1-reach)
 if(i==44&&u>.394){
 let v=(u-.394)/.606;p=V(.096+2.82*v,4.23+3.26*v-5.18*v*v,.91+1.6*v)
 magic(p,.94);vial.rotation.z=-v*4.21
 }else magic(p,.89)
 if(i==43)blend([4.4,6.96,6.31,.06,4.08,.26,8.14,.123],[.17,4.27,6.21,-.25,4.14,1.41,4.74,-.055],smooth(u))
 else if(u<.267)C(.32+1.08*hit,6.34,7.91,-1.27+.84*hit,4.05,.72,10.42-1.47*hit,.14-.27*hit)
 else if(u<.65)C(.13,9.14,3.04,-.48+.86*back,4.03,.86,6.19+.97*back,.22-.27*hit+.06*sin(t*66)*pulse(.37,.45,.61))
 else C(p.x+.42,p.y+.5,p.z+3,p.x,p.y,p.z,2.9-u*.47,.36*(u-.71))
}
function crowd(){
 extra(1)
 let v=i==46?E(.14,.51):1,j=i==47?E(.26,.67):i>47?1:0
 let a=A(3,-2.52,.4,.22+.86*v,v>.41?'panic':'worry',{arm:[.38+1.23*v,.33+.89*v],turn:-.16+.37*v,lean:.15*v,tilt:.16,talk:i==46&&u>.63,lip:i==46&&u>.71?4:undefined})
 let b=A(4,3.53,.76,1.74-2.58*j,j>.77?'shock':'still',{pitch:-.21*j,turn:-.57*E(.09,.43)*Number(i===47)-.11*j,tilt:-.17*j,arm:[.32*j,.83*j],talk:i==48})
 if(i==46){if(u<.32)C(.71,4.16,13.45,.18,3.18,0,17.02-3*u,.067);else close(a,5.23-1.27*u,1.17,-.71,-.485,-.07)}
 else if(i===47)blend([5.05,5.12,8.24,3.44,2.69,.29,7.95,.064],[1.39,4.09,5.57,3.48,3.36,.62,5.22,-.048],smooth(u))
 else close(b,3.41-u*.56,-.87,.55,-.2,.042)
}
function chase(){
 if(i===49){
 let a=A(0,-.62,1.42,.046+1.02*E(.41,.76),'shock',{pitch:.43-.92*E(.21,.47),turn:.54*E(.28,.57),arm:[.33,.63],tilt:.136,swish:.38*pulse(.42,.61,.78)})
 put(fragments,0,0,3.5)
 if(u<.64)blend([.81,2.07,6.98,0,1.46,2.26,7.44,.092],[1.34,4.58,6.16,-.66,4.56,1.46,3.37,-.069],E(.016,.56))
 else {a.g.visible=false; C(2.1,3.76,3.64,0,4.23,-3.75,11.32-2.46*E(.62,1),-.092)}
 return
 }
 if(i==50){let a=A(2,1.91,-.33,-.36,u>.35?'mad':'shock',{turn:-.12-.56*pulse(.06,.24,.47),pitch:-.09+.43*E(.38,.66),tilt:-.125,lean:.24*E(.5,.8),arm:[.21,.8]});close(a,4.57-1.76*E(.15,.65),-.62,-.72,-.18,.085);return}
 let v=i===51?E(.12,.92):1,duck=i==51?.24*E(.75,1):.24+.76*E(.02,.23)-.59*E(.27,.46),kick=i==52?pulse(.37,.58,.91):0
 let b=A(2,4.85-5.01*v-(i==52?4.33*E(.01,.56):0),2.18-.43*v,-1.79,'mad',{pitch:-.37*v,lean:.84*v,arm:[1.97*v+.3,2.07*v+.35],y:1.01*sin(v*PI)+.21*v,foot:[-.86*v,.62*v],roll:.14*v,lip:3})
 let a=A(0,.51,-1.16,1.22+1.91*(i==52?E(.09,.45):0),'grit',{pitch:-.42*duck,lean:1.01*duck-.87*kick,roll:.1-.27*kick,arm:[.18+1.51*kick,.29+1.61*duck],out:[-.73*kick,.86*kick],foot:[1.22*kick,-.043],spread:[-.12,0],swish:.26+duck*.72})
 bounce.position.set(.36,6.3,2.3);key.position.set(.8,5.2,-2.23);key.intensity=18;if(i==51){
 if(u<.55){
 a.g.visible=false
 C(-2.21,3.18,-1.16,4.78-5.83*v,4.03+1.33*sin(v*PI),2.18-.86*v,7.61-2*u,.061-.27*v)
 }else C(5.31-v*.43,9.36,1.21,1.94-2.04*v,3.14,.14,12.24-.24*v,.141-.25*v)
 return
 }
 let crash=E(.54,1);bottleRack.rotation.x=.071*crash+.071*pulse(.53,.64,.84)
 for(let [k,[o,p]] of stock.entries()){
 let l=E(.54+.12*(k%6)/6,1)
 o.position.z+=l*(.81+.31*(k%8));o.position.y+=l*(2.31+sin(k*3.41))-1.55*l*l;o.position.x+=l*1.86*sin(5.7*k)
 o.rotation.z=l*(4.1*sin(k*4))
 }
 if(u<.27)C(4.88+u*1.46,9.36-u*3.7,1.21,-.1-2.67*u,3.14,.14,12-.67*u,-.109-.19*u)
 else if(u<.68)C(6.13,1.46,-1.67,.33,1.65,-2.36,7.44-.33*kick,.132+.082*sin(57*t)*pulse(.54,.62,.71))
 else C(-2.64,1.79,3.17,-.46,4.54,-2.71,12.13+crash,.16-.34*crash)
 if(u>.53){burst(.09,.96,-2.92,crash,4.66,133);fx.flash.value=.16*pulse(.57,.62,.75)+.91*E(.84,1)}
}
function together(){
 if(i===53){
 let a=A(0,-1.96,.04,.96,'shock',{arm:[1.96,1.73],pitch:-.74,turn:-.23,tilt:.14})
 let b=A(1,1.72,0,-.48,'shock',{arm:[.76,.33],pitch:-.77,turn:-.31})
 burst(.1,1.05,0,.21+.71*u,12.71,250);fx.flash.value=.79*(1-E(.01,.32))+.081;fx.tint.value=.44
 blend([2.4,.29,7.82,0,4.03,.05,12.3,-.19],[-1.07,.89,9.35,0,8.1,.12,18.6,.21],smooth(u));return
 }
 if(i===54){
 let z=E(.04,.71)
 for(let k=0;k<3;k++)for(let j of [-1,1]){
 let dist=(5.97-4.86*z)*(1+.18*k)
 A(3+2*k+(j==1?1:0),j*dist,-k*4.06+.38*j,-j*1.51,'smile',{stride:.5*(1-z*z),step:t*8.61+k+2*j,arm:[1.64*z+.44*sin(t*8)*(1-z),1.39*z-.44*sin(t*8)*(1-z)],side:[j==1?-.41*z:.04,j==1?.36*z:.03],tilt:j*.18,pitch:-j*.137,lean:.09*z})}
 burst(0,-6,0,.76+.18*u,11.6,147)
 blend([.92,12.54,10.05,0,3.14,-.86,19.81,.067],[-2.11,4.16,6.72,.04,3.3,.14,7.2,-.07],E(.08,.94))
 return
 }
 let a=A(0,-.34,5.21,PI-.048,i==60&&u>.46?'smile':i==57?'sad':'worry',{turn:.12*sin(t*3),pitch:.14-.19*Number(i==60)*E(.51,.82),tilt:.072,arm:[.15,.25],blink:i===60?double(.14,.42):false})
 let b=A(1,0,-.31,-.04,i==59&&u>.54?'smile':'still',{pitch:i==55?.44-.64*E(.38,.77):-.198+.06*cos(t*4),tilt:-.1,turn:-.08+.14*sin(t*2),blink:i==59?double(.22,.48):false})
 key.position.set(1,4.63,2.71);key.intensity=11
 if(i==55){a.g.visible=false;blend([3.82,8.31,13.42,0,2.36,0,15.78,.064],[-1,4.68,7.6,.06,2.79,-.3,7.47,-.031],smooth(u))}
 if(i==56||i==59)C(-.41,4.68,3.11,-.054,3.99,-.27,(i==56?2.83:3.54)-.53*u,.038,2.82)
 if(i==57||i==60)C(-.02,4.39,1.73,-.32,4.54,5.23,(i==57?2.56:3.26)-.35*u,-.034,2.91)
 if(i==58)C(7.41-.56*u,4.99,2.76,-.22,3.51,2.54,15.23-1.21*u,.032)
}
function plot(){
 mall.visible=i<=52;booth.visible=i<=52&&!(i>=46&&i<=48||i==40||i==41)
 if(i===0||i>=19&&i<=21)sale()
 else if(i==40||i==41)brother()
 else if(i<=42)bargain()
 else if(i<=45)strike()
 else if(i<=48)crowd()
 else if(i<=52)chase()
 else together()
}


