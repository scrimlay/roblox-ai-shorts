function extra(base=0){
 for(let k=3;k<10;k++){
 let h=t*(k%2?1.13:.78)+k*17,z=-(6.4+k%3*2.2),x=k==3?-5.42:k==4?5.72:k==5?-3.11:k==6?3:((h*1.36)%21-10.5)
 if(base==1&&k<5)continue
 if(k<7){A(k,x,z,k%2?1.16:-1.21,k%2?'smile':'still',{pitch:.13*sin(h*2.4),turn:.32*sin(h),arm:[.48+.66*cos(h),1.05+.47*sin(h*2.1)],talk:k%2==0})}
 else A(k,x,z,1.57,'smile',{stride:.36,step:h*5.6,turn:.21*sin(h*1.35)})
 }}
function at(a,k,dx,dy,dz){let v=world(a.hand[k]);return [v.x+dx,v.y+dy,v.z+dz]}
function close(a,h,az,high=.2,bias=-.32,roll=0,xoff=0){
 let q=headPos(a),d=4.6+h*.36
 C(q.x+d*sin(az),q.y+high,q.z+d*cos(az),q.x+xoff,q.y+bias,q.z,h,roll,d-.41)
}
function table(){
 let older=i>=61,back=i==33||i==34||i==36
 let a=A(0,-3.1,0,1.28,i==9?'mad':i==36&&u>.68?'worry':i==61?'worry':i==63?'smug':'smile',{turn:-.13+.14*E(.2,.47),pitch:i==63?-.09+.34*E(.33,.66):.12+.075*sin(t*4),arm:[1.28+.07*sin(t*3),1.16],lean:.085+.045*sin(t*4),tilt:.11*sin(t*2),blink:i==8||i==36?double(.28,.47):undefined,tint:older?1:0,talk:i==63})
 let b=A(1,3.11,0,-1.23,i==9&&u<.38?'mad':i==62?'shock':i==64&&u>.46?'laugh':'smile',{turn:.12*sin(t*3),pitch:-.09+.09*sin(t*4)+(i==64?.42*(1-E(.17,.46)):0),arm:[1.36,i==64?1.07+1.03*pulse(.02,.21,.53):1.34],tilt:.105*sin(t*3),lean:i==64?.39*(1-E(.12,.48)):.068,blink:i==9||i==34?double(.43,.67):undefined,talk:i==62||i==61&&u>.63,jam:i==64})
 if(older)put(slice,0,2.54,.38,1.45,.83)
 if(i==7||i==33||i==61||i==64){
 if(i==33){fx.flash.value=.145*pulse(.43,.44,.53);fx.tint.value=.89}
 let d=i==64?10.9:i==61?11.6:12.38
 if(i==64&&u<.34)C(-1.5+u*3,4.3,4.2,0,2.94,.48,3.86-u*1.2,-.045)
 else if(i==64)close(b,4.42-1.1*E(.34,.65),-1.01,.22,-.41,-.05)
 else blend([1.7,7.2,d,.08,3.41,0,15.3,.04],[-1.11,4.85,d-.71,.04,3.37,0,12.75,-.024],smooth(u))
 }else if(i==8||i==36||i==63)close(a,3.6-u*.93,.96,-.21,-.32,.04)
 else close(b,i==9?3.38-.68*u:3.87-.37*u,-.92,.48,-.47,-.04)
}
function bakery(){
 bake.visible=true;bake.position.y=-.43
 let b=A(1,.04,0,.14-.75*E(.26,.54)*(i==13?1:0),i==12?'shock':i==13?'worry':i==14?'smug':'smile',{lean:i==12?-.16*E(.27,.47):.125,pitch:i==13?-.12:i==14?.09:.35-.12*E(.1,.39),turn:i==10?.29*sin(u*6):i==13?-.33:E(.19,.6)*.17,arm:[i==13?.24:1.45+.108*cos(t*8),i==13?1.53*E(.09,.37):1.27],out:i==13?[-.31,.58]:[-.08,.05],tilt:i==13?.24*E(.22,.46):.115*sin(t*4),talk:i==13,jam:i>=11})
 let a=A(0,-3.84,-.61,.97,i==14?'smug':'smile',{pitch:.19,turn:.18*sin(t*3),lean:.19})
 put(cake,0,2.20,1.83,0,.69);put(signs[2],1.98,2.645,2.4,-.21,.96)
 key.position.set(-1.66,5,2.5);key.intensity=14
 if(i==1){if(u<.46)blend([-1.25,3.07,5.5,0,2.84,2.09,4.41,.048],[.6,3.64,4.6,0,2.89,2.06,3.64,0],u*2);else C(.28,4.73,7,.05,3.39,.75,6.98-.48*u)}
 if(i==10)blend([-4.2,5.43,10.7,-1.58,3.51,.3,12.63,.03],[1.46,4.09,9.4,-.68,3.44,.52,9.89,-.03],smooth(u))
 if(i==11)C(-1.5+u,5.67-.45*u,5.33,.03,3.44,1.09,5.72-.48*u,.018,3.7+u*.64)
 if(i==12){if(u<.44)C(2.68,3.19,5.91,1.92,2.6,2.42,3.31-.5*u,.09);else close(b,3.2-.42*E(.4,.58),.41,1.2,-.12,-.06)}
 if(i==13)close(b,4.63-u,-.77,.71,-.36,.04)
 if(i==14){close(b,2.86-.6*E(.02,.3),.21,1.51,-.12,-.07);if(u>.77)close(a,3.11,.72,.02,-.3,.04)}
}
function market(){
 mall.visible=true;extra()
 if(i<=6){
 let a=A(0,-2.24,.41,.38,'smile',{turn:.48*E(.18,.44),pitch:.11,arm:[.2,.18+1.23*pulse(.13,.39,.69)],out:[-.09,-.13],tilt:.154*sin(t*2)})
 let b=A(1,1.83,.12,-.52,'smile',{turn:-.41*E(.45,.73),pitch:-.13,arm:[.29,.09],blink:i==6?double(.53,.76):false})
 if(i==3)blend([.62,9.15,9.3,0,7.62,-1.76,19.45,.052],[3.7,3.41,11.6,0,3.96,0,15.31,0],E(0,.9))
 if(i==4||i==5){
 a.g.visible=b.g.visible=false;cast[3].g.visible=cast[4].g.visible=false
 put(stall,0,0,1.47)
 for(let k of [-1,1]){
 A(k==-1?3:4,k*2.11,-.23,k*-.15,'smile',{y:k>0?.49:0,arm:[1.08,1.27],tint:k<0?3:4,turn:.11*sin(t*4),pitch:.26})
 put(k==-1?green:blue,k*2.12,3.18,1.68,0,1.2);put(signs[k==-1?0:1],k*2.12,2.11,2.73)
 for(let m=0;m<(k==-1?3:6);m++){let o=coins.children[m];o.position.set(k*.65,m*.09+.06,0)}
 }
 let j=i==4?-1:1;put(coins,1.82*j,2.76,2.19);coins.children.forEach((o,k)=>{o.visible=k<(i==4?3:6);o.position.set(.73*j,k*.09,0)})
 C(j*2.36,4.84+u*.52,7.84,2.26*j,3.44-.24*u,1.17,6.53-.94*u,j*.044)
 }
 if(i==6){if(u<.5)C(.97,4.21,9,-.11,3.42,.1,11.71-1.1*u);else close(b,3.58-.46*u,-.77,.63,-.22,.074)}
 }}
function run(isHome){
 extra(1);mall.visible=!isHome;for(let k=5;k<10;k++){let p=cast[k].g.position;p.x=(k%2?1:-1)*(6.84+.62*sin(t+k));p.z=-1.08-4.7*(k%3);cast[k].g.rotation.y=k%2?-1.32:1.36}
 let phase=dt*10.6,z=(dt-(times[i+1]-times[i])*.5)*7.85
 let a=A(0,0,z,0,isHome?'smile':'mad',{stride:.65,step:phase,arm:isHome?[1.04,1.04]:undefined,out:isHome?[0,0]:undefined,turn:-.12*cos(t*3),lean:isHome?-.08:.13})
 if(isHome)holdCake(a)
 if(isHome&&u<.41)C(4.17,4.76,z+4.2,.44,2.89,z+.8,8.84,.068)
 else C((isHome?-1:1)*(1.76-u),isHome?5.19:1.25,z+7.45,0,3.14+.23*u,z,7.66-u*2,-.04+.013*cos(phase))
}
function threshold(){
 doorway.visible=true
 let open=i==23?E(.08,.83):i==30?1-E(.14,.54):1
 door.rotation.y=1.63*open
 key.position.set(-1.98,4.04,-.76);key.intensity=12+open*19;bounce.position.set(-3.5,5,2.15);bounce.intensity=9
 let call=i==27?E(.14,.48)-.36*E(.67,.94):0
 let a=A(0,.07,3.16,PI+.028,i==26?'laugh':i==28?'shock':i>=29?'sad':'smile',{arm:[.97,.97],out:[0,0],tilt:i==26?.19*sin(t*8):.055,pitch:i==30?.39*E(.5,.87):.14,turn:.07*sin(t*2),lean:i==26?.082*sin(t*9):.014,blink:i==29?double(.14,.47):false,talk:i==26})
 holdCake(a)
 let b=A(1,.2+(i==23||i==30?.23:0),-1.41-(i==23||i==30?3.94*(1-E(.34,.989,open)):0),-.061-call*1.08,i==25?'smile':i==2?'worry':'still',{pitch:i==24?lerp(.27,-.19,E(.21,.6)):-.15,turn:-call*.63+.12*sin(t*3),tilt:i==25?.22*E(.16,.36):-.05,arm:[i==23||i==30?1.53*pulse(.29,.66,1,open):0,i==27?1.71*call:.127],talk:i==25||i==27,blink:false})
 if(i==2||i==24||i==25){
 if(i==24)blend([.88,4.81,.97,.21,3.7,-1.14,4.92,.031,1.93],[.29,4.37,1.13,.14,3.95,-1.28,3.41,-.025,2.1],smooth(u))
 else C(.37+.21*u,4.33,.91,.14,3.87,-1.31,i==2?4.25-u:3.62-.36*u,.039,1.83)
 }else if(i==23)C(-.43,4.72,1.43,.2,3.68,-1.45,7.23-u*1.47,-.026,3.81-1.38*open)
 else if(i==26||i==28||i==29){C(i==26?-.88:.29,4.99,.15,.07,4.54,3.02,i==29?2.9-.385*u:i==26?4.8-.69*u:4.35-.86*u,i==26?-.05:.032,2.37)}
 else if(i==27)C(-1.66,4.6,.82,.13,3.48,-1.56,5.83,.061)
 else if(i==30){
 if(u<.56)C(.27,4.68,1.05,.03,3.54,-.81,5.23+u*.6,.03)
 else {C(.71,5.11,.21,.12,4.42,3.01,4.38+.56*u,-.02);key.intensity=1.77;sun.intensity=.19}
 }}

