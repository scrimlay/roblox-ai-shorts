window.frame=t=>{
 start(t);cast.forEach(a=>a.g.visible=false)
 let id=floor(t)%3,j=t%1
 key.position.set(-3,4,1);bounce.position.set(4,4,2);sun.intensity=1.35
 let a=A(id,0,0,-.57+.94*j,['smile','shock','smug'][id],{tilt:.17*sin(t*6),arm:[.1,.3+.9*j],pitch:.13,turn:.15})
 C(1,3.9,7,0,4.15*a.size,0,4.22)
 return render()
}
