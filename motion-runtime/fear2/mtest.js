// Motion proof. 0-3 sprint tracking, 3-7 panic crowd, 7-13 acting
const keep=new Set(cast.flatMap(a=>[a.g,a.contact]))
const tiles=paint(512,512,c=>{c.fillStyle='#6f7fa8';c.fillRect(0,0,512,512);c.fillStyle='#8494bd';c.fillRect(0,0,256,256);c.fillRect(256,256,256,256)});tiles.wrapS=tiles.wrapT=T.RepeatWrapping;tiles.repeat.set(30,30)
const floorT=add(s,new T.Mesh(new T.PlaneGeometry(240,240),new T.MeshStandardMaterial({map:tiles})),0,0,0);floorT.rotation.x=-PI/2;floorT.receiveShadow=true;keep.add(floorT)
window.slide=(id,kind)=>{let out=[],L=GAIT[kind].L*sizes[id];for(let k=0;k<=400;k++){t=k/400;let p=A(id,0,t*L,0,'still',{pose:loco(kind,t),still:true});let w=p.ankle[1].localToWorld(V(0,-.42,0)),f=((t+.5)%1);if(f>.02&&f<GAIT[kind].d*.55)out.push(w.z)}return (max(...out)-min(...out))/sizes[id]}
window.frame=time=>{
 t=time;i=0;dt=t;u=0;fx.flash.value=0;fx.iris.value=0;fx.radial.value=0;fx.ca.value=0;fx.tint.value=0
 for(let a of cast)a.g.visible=a.contact.visible=false
 for(let o of s.children)if(!o.isLight&&!keep.has(o))o.visible=false
 s.background.set(0x9fc3e8);s.fog.density=.004;hemi.intensity=1.5;sun.intensity=2.4;key.intensity=bounce.intensity=0;let sz=t<3?-20+t*15*sizes[WR]:0;sun.position.set(-6,14,9+sz);sun.target.position.set(0,2,sz);sun.target.updateMatrixWorld()
 if(t<3){
  let d=t*15*sizes[WR],z=-20+d
  wren(-1.6,z,0,'shock',{pose:going(WR,'sprint',d),speed:.7,blink:false})
  let e=t*15*.8;A(9,1.9,-20.4+e*1.0,0,'shock',{pose:over(going(9,'run',e),flail(t,9)),speed:.6,blink:false})
  let k=t<1.5?0:1;C(k?2.5:13,3,k?z+11:z+1,0,2.6,z,8.2,0,12)
 }else if(t<7){
  let x=t-3
  const L=[[4,'run'],[6,'sprint','flail'],[7,'run','head'],[8,'sprint'],[10,'run','flail'],[12,'jog'],[13,'sprint','flail'],[14,'run'],[15,'sprint'],[16,'jog','head'],[0,'sprint','flail'],[3,'jog']]
  L.forEach(([id,kind,lay],n)=>{let K=sizes[id],v=(kind=='sprint'?14:kind=='run'?11.5:8.2)*(.9+.2*rnd(id,1)),d=v*x*K,Q=going(id,kind,d,rnd(id,2))
   if(lay=='flail')Q=over(Q,flail(t*(.8+.3*rnd(id,3)),id));if(lay=='head')Q=over(Q,headGrab(t,id))
   Q.N[1]+=.7*pulse(.3+.4*rnd(id,4),.5+.4*rnd(id,4),1.1,((x+rnd(id,5))%1.6))
   A(id,-5.2+(n%4)*3.4+.8*sin(id+x*1.3),-16+floor(n/4)*4.2+rnd(id,6)*2+d-6*x,.12*cos(id+x*1.3),n%3?'shock':'worry',{pose:Q,speed:.6,blink:false})})
  C(5+x,6.2,17,0,2.4,2,13,0,16)
 }else{
  let x=t-7
  // DA: calm -> hears something -> spins to look -> recoils -> points. WR: tugs, jumps, cowers behind his leg
  const dadK=[[0,{A0:[.1,.55,1.15,1.75],A1:[.1,.55,1.15,1.75],S:[-.1,0,0]}],
   [.45,{H:[.18,1.93,0],S:[-.05,.15,.08],N:[.12,.35,.12]}],
   [1,{H:[0,1.66,-.1],S:[.3,-.2,0],N:[.15,.1,0],U:[.14,.14],A0:[.3,.4,.5,1.2],A1:[.3,.4,.5,1.2]}],
   [1.22,{H:[.25,1.92,0],P:[0,.18,0],S:[-.12,.3,.08],N:[-.1,.55,-.15],A0:[.9,.7,.4,1.5,.3],A1:[.4,1,.2,.9,.2],F1:[.95,0,-.35,0,.5],U:[0,0]}],
   [1.75,{N:[-.05,-.5,.1],S:[0,-.25,-.05],H:[-.2,1.88,0]},1.3],
   [2.3,{H:[-.3,1.6,-.45],S:[-.42,.1,-.12],N:[.28,.25,.1],A0:[1.5,.9,.4,1.9,-.9],A1:[1.4,1,.3,1.7,-.9],U:[.22,.22],F0:[-1.0,0,-.7,0,-.2]},1.4],
   [2.75,{H:[-.4,1.72,-.7],S:[-.3,-.1,.1],N:[.2,-.2,-.1],F1:[.7,0,-1.0,0,.3]},1.4],
   [3.35,{H:[0,1.58,-.5],S:[.2,-.35,0],A1:[-.5,.5,0,2,0],N:[0,.5,0]}],
   [3.6,{H:[.3,1.8,.2],P:[0,.2,0],S:[.12,.4,.05],N:[0,.05,0],A1:[1.62,.35,0,.03,.1],A0:[-.5,.5,0,1.1,0],U:[0,.12],F1:[.8,0,.3,0,.2]},1.5],
   ...[4.2,4.6,5].flatMap((a,n)=>[[a,{A1:[1.2,.35,0,.8,-.3],S:[.02,.25,0],N:[0,n%2?.1:.6,0],H:[.1,1.88,.05]}],[a+.16,{A1:[1.62,.35,0,.03,.15],S:[.16,.42,.05],N:[.05,.05,0],H:[.34,1.78,.25]},1.5]])]
  let D=A(DA,-1.5,0,.25,x<1?'smile':x<2.5?'worry':'shock',{pose:play(dadK,x),blink:false})
  const wK=[[0,{A0:[1.4,.2,0,.6],N:[-.4,-.5,0]}],
   ...[.25,.55,.85].flatMap(a=>[[a,{H:[.1,1.6,0],S:[.1,.2,.1]}],[a+.13,{H:[0,1.97,0],S:[-.05,0,0]}]]),
   [1.35,{H:[0,1.5,0],S:[.4,.3,0],N:[-.3,.6,0],A0:[.6,.6,.3,2,0],A1:[.6,.6,.3,2,0]}],
   [2.55,{H:[0,1.2,-.3],S:[.6,-.2,0],N:[-.3,.2,0],A0:[2.2,.4,.9,2.3,0],A1:[2.2,.4,.9,2.3,0],U:[.25,.25],F0:[-.7,0,.35,0,-.2],F1:[.6,0,-.5,.5,.1]},1.4]]
  let w=wren(1.45,.6,-.35,x<1.3?'smile':'shock',{pose:play(wK,x),blink:false})
  if(x<1.25)reach(w,0,world(D.elbow[1][2]).add(V(.1,-.1,.35)))
  if(x>2.75)addShake(w,x)
  C(.3,3.2,12,0,2.9,0,8.4,0,12)
 }
 return render()
}
function addShake(p,x){p.g.position.x+=.03*sin(x*47);p.g.updateMatrixWorld(true)}
