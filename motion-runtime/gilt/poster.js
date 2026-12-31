window.frame = time=>{
 setup(.32);cast.forEach(a=>a.arms.forEach(o=>o.visible=true))
 booth.visible=mall.visible=true
 let k=Math.round(time)
 let a=A(0,-.37,1.23,.31,'shock',{pitch:.17,turn:.07,tilt:-.14})
 let b=A(2,1.66,-1.53,-.18,'smug',{lean:.08,turn:-.16,tilt:.13,pitch:.23,arm:[1.26,.24],y:.71})
 let p=world(b.hand[0]); p.y+=.81;p.z+=.2
 if(k==2){b.g.visible=false;b=A(1,1.46,1.53,-.29,'worry',{pitch:-.21,turn:-.2,tilt:.11});a.body.rotation.z=.05;a.arms[1].visible=false;b.arms[0].visible=false;put(cake,.06,2.2,2.52,.16,.69);key.position.set(.1,3.74,2.18);key.intensity=6}
 else {
 b.g.position.x+=.08;b.g.position.z+=1.26;b.g.position.y+=.01
 b.arms[0].rotation.x=-.81;b.arms[0].rotation.y=.51;a.arms[1].visible=false
 p=world(b.hand[0]); p.y+=.43;p.z+=1.15
 magic(p,1,1.16)
 key.position.z+=.46; key.intensity=4.32
 burst(p.x,3.25,p.z,.63,2.55,28)
 }
 if(k==1)C(.12,3.13,7.37,.54,4.19,.81,6.17,-.1,6.15)
 if(k==2)C(.36,5.03,7.34,.57,3.44,.91,6.89,.04,5.85)
 if(k==3)C(.68,4.89,7.85,.54,4.13,.94,6.59,.044,6.26)
 if(k==4)C(2.17,3.81,6.65,.54,4.29,.82,6.23,-.087,5.73)
 bounce.position.set(-1.76,5.88,4.4);bounce.intensity=25
 return render()
}


