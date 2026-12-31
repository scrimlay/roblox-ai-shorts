// Jointed body: waist, chest, 3-part elbow and knee, wrist, ankle. Same boxes and cloth as before, smoothly skinned.
// k=0 is x<0, k=1 is x>0 (the character's left). Everything is a pure function of time.
const AR=[.56,.22,.22,.66],LR=[.78,.22,.22,.38],MAXB=2.55
function fine(w,h,d,b,n=max(2,Math.ceil(h/.065))){
 let g=new T.BoxGeometry(w,h,d,4,n,4),p=g.attributes.position,q=g.attributes.normal,uv=g.attributes.uv,m=V(w/2,h/2,d/2)
 for(let i=0;i<p.count;i++){
  let v=V(p.getX(i),p.getY(i),p.getZ(i)),N=V(q.getX(i),q.getY(i),q.getZ(i))
  for(let a of ['x','z']){let f=v[a]/m[a];if(abs(abs(f)-.5)<.01)v[a]=Math.sign(f)*(m[a]-b)}
  if(abs(N.x)>.5)uv.setX(i,.5-N.x*v.z/d);else if(abs(N.z)>.5)uv.setX(i,.5+N.z*v.x/w)
  let c=v.clone().clamp(m.clone().multiplyScalar(-1).addScalar(b),m.clone().subScalar(b)),e=v.clone().sub(c)
  if(b&&e.lengthSq()>1e-9){let l=e.length();e.divideScalar(l);v.copy(c).addScaledVector(e,b);if(l>b*1.01||1)N.copy(e)}
  p.setXYZ(i,v.x,v.y,v.z);q.setXYZ(i,N.x,N.y,N.z)
 }
 return g
}
const fineG={},seams={torso:[[.55,.24],[1.15,.24]],arm:[[.56,.11],[.78,.11],[1.0,.11],[1.42,.07]],leg:[[.78,.11],[1,.11],[1.22,.11],[1.58,.06]]}
function skinned(p,geo,m,part,k,cast=true){
 let B=part=='torso'?[0,1,2]:part=='arm'?[3,4,5,6,7].map(b=>b+5*k):[13,14,15,16,17].map(b=>b+5*k),J=seams[part]
 let P=geo.attributes.position,I=new Uint16Array(P.count*4),Wt=new Float32Array(P.count*4)
 for(let i=0;i<P.count;i++){
  let y=P.getY(i),d=part=='torso'?y-2:part=='arm'?3.78-y:2-y,c=0
  for(let [j,h] of J)c+=smooth((d-j+h)/(2*h))
  let n=min(floor(c),B.length-2),f=c-n
  I[i*4]=B[n];I[i*4+1]=B[n+1];Wt[i*4]=1-f;Wt[i*4+1]=f
 }
 geo.setAttribute('skinIndex',new T.BufferAttribute(I,4));geo.setAttribute('skinWeight',new T.BufferAttribute(Wt,4))
 let o=new T.SkinnedMesh(geo,m);o.castShadow=cast;o.receiveShadow=true;o.frustumCulled=false;p.g.add(o);o.bind(p.skel,new T.Matrix4());return o
}
// Bend clothing with the body: every box in `src` (built in slot space) becomes a skinned mesh.
function wear(p,src,part,k=0){
 let out=[],off=part=='torso'?V(0,2,0):part=='arm'?V(1.51*(2*k-1),3.78,0):V(.505*(2*k-1),2,0)
 src.position.set(0,0,0);src.updateMatrixWorld(true);let inv=src.matrixWorld.clone().invert(),L=[]
 src.traverse(o=>{if(o.isMesh)L.push(o)})
 for(let o of L){
  if(o.userData.rigid)continue
  let D=o.geometry.userData.dim,geo=D&&D[1]>.25?fine(...D):o.geometry.clone()
  geo.applyMatrix4(inv.clone().multiply(o.matrixWorld)).translate(off.x,off.y,off.z)
  out.push(skinned(p,geo,o.material,part,k,o.castShadow));o.removeFromParent()
 }
 return out
}
function actor(id){
 const g=G(s),pelvis=G(g,0,2,0),spine=G(pelvis,0,.55,0),chest=G(spine,0,.6,0),body=G(chest,0,-1.15,0),neck=G(body,0,1.995,0),head=G(neck,0,.61,0)
 const arms=[],legs=[],hand=[],elbow=[],knee=[],wrist=[],ankle=[],skin=mat(hues.skin[id],.72),bones=[pelvis,spine,chest]
 mesh(head,0,0,0,headShape,skin)
 let mask=mesh(head,0,-.035,0,decalShape,skin,false)
 mask.material=new T.MeshStandardMaterial({transparent:true,depthWrite:false,roughness:.8,polygonOffset:true,polygonOffsetFactor:-1})
 let hair=groom(head,id),solids=[]
 const chain=(root,L)=>{let a=G(root,0,-L[0],0),b=G(a,0,-L[1],0),c=G(b,0,-L[2],0);return[a,b,c]}
 for(let j of [-1,1]){let a=G(body,1.51*j,1.78,0),e=chain(a,AR),w=G(e[2],0,-.42,0);arms.push(a);elbow.push(e);wrist.push(w);hand.push(G(w,0,-.24,0));bones.push(a,...e,w)}
 for(let j of [-1,1]){let l=G(pelvis,.505*j,0,0),e=chain(l,LR),f=G(e[2],0,-.36,0);legs.push(l);knee.push(e);ankle.push(f);bones.push(l,...e,f)}
 g.updateMatrixWorld(true)
 const p={skin,id,g,pelvis,spine,chest,body,neck,head,mask,hair,arms,legs,hand,elbow,knee,wrist,ankle,size:sizes[id],solids}
 p.skel=new T.Skeleton(bones)
 function suit(part,k,w,y,x,c){
  let side=cloth(id,c,false,k),front=cloth(id,c,true,k),cap=mat(c==2?hues.boot[id]:c?hues.skin[id]:hues.top[id]),up=mat(hues.top[id])
  solids.push(skinned(p,fine(w,2,1,.05).translate(x,y,0),[side,side,up,cap,front,side],part,k))
 }
 suit('torso',0,2,3,0,0)
 for(let k of [0,1]){suit('arm',k,.99,3,1.51*(2*k-1),1);suit('leg',k,.99,1,.505*(2*k-1),2)}
 if(id==POPPA){
  p.wrap=G(body,0,1.9,0)
  for(let n=0;n<2;n++)box(p.wrap,0,n*.23,0,2.17-n*.1,.34,1.63,n?0xa33937:0x7f2936,.155)
  p.end=G(p.wrap,-.64,0,.71)
  box(p.end,0,-.57,0,.55,1.33,.22,0xb34339,.08)
  for(let y of [-.94,-1.09])box(p.end,0,y,.114,.53,.067,.035,0xffbe81,.015)
  p.cheeks=[-1,1].map(j=>ball(head,j*.51,-.23,.38,.61,.56,.56,skin))
  p.gulp=ball(body,0,1.8,.56,.69,.65,.6,0x873635)
 }
 g.scale.setScalar(sizes[id]);p.contact=shadow(s,0,.03,0,4.2,2.6,.6);return p
}
const cast=Array.from({length:sizes.length},(_,j)=>actor(j)),world=o=>o.getWorldPosition(V()),headPos=a=>world(a.head)

// ---- inverse kinematics on a chain that bends evenly over three joints
function tip(L,b){let y=-L[0],z=0,a=0;for(let n=1;n<4;n++){a+=b/3;y-=L[n]*cos(a);z+=L[n]*sin(a)}return[y,z]}
const _m=new T.Matrix4(),_n=new T.Matrix4()
function solve(root,J,L,sg,Tg,pole){
 let D=Tg.length(),lo=0,hi=MAXB
 for(let n=0;n<18;n++){let m=(lo+hi)/2,e=tip(L,m);Math.hypot(...e)>D?lo=m:hi=m}
 let b=(lo+hi)/2,[y,z]=tip(L,b),d=Math.hypot(y,z),c=V(0,y/d,sg*z/d),q=V(0,c.z,-c.y).multiplyScalar(-sg),X=q.clone().cross(c)
 let c2=Tg.clone().divideScalar(D||1),q2=pole.clone().addScaledVector(c2,-pole.dot(c2)).normalize(),X2=q2.clone().cross(c2)
 _m.makeBasis(X,q,c);_n.makeBasis(X2,q2,c2);root.quaternion.setFromRotationMatrix(_n.multiply(_m.transpose()))
 for(let o of J)o.rotation.set(-sg*b/3,0,0)
 return D/d
}
const quatIn=(o,top)=>{let q=new T.Quaternion();for(let a=o;a!==top;a=a.parent)q.premultiply(a.quaternion);return q}
// hand k to a world point. pole = where the elbow points, in chest space
function reach(p,k,P,pole,{wrist:wr=0}={}){
 let j=2*k-1,a=p.arms[k];a.scale.setScalar(1);p.g.updateMatrixWorld(true)
 let v=p.body.worldToLocal(P.clone()).sub(a.position),over=solve(a,p.elbow[k],AR,1,v,pole||V(j*.8,-.7,-.5))
 if(over>1.02)a.scale.y=min(over,1.25)
 p.wrist[k].rotation.set(-wr,0,0);p.g.updateMatrixWorld(true);return world(p.hand[k])
}
// F=[x,clearance,z,pitch,yaw] of the shoe sole in actor space; toe or heel stays planted when it pitches
function plant(p,k,F){
 let [x,y,z,a,w=0]=F,c=a>=0?1:-1,q=new T.Quaternion().setFromEuler(new T.Euler(a,w,0,'YXZ'))
 let end=V(0,0,.5*c).applyAxisAngle(V(0,1,0),w).add(V(x,y,z)).sub(V(0,-.42,.5*c).applyQuaternion(q))
 let l=p.legs[k],pq=p.pelvis.quaternion.clone(),v=end.sub(p.pelvis.position).applyQuaternion(pq.clone().invert()).sub(l.position)
 let kneeDir=V((2*k-1)*.12,.15,1).applyAxisAngle(V(0,1,0),w).applyQuaternion(pq.invert())
 solve(l,p.knee[k],LR.with(3,.36),-1,v,kneeDir)
 p.ankle[k].quaternion.copy(quatIn(p.knee[k][2],p.g).invert().multiply(q))
}

// ---- poses. H hips [x,y,z], P pelvis, S spine (waist+chest), N neck: [pitch,yaw,roll]. U shoulder lift.
// A0/A1 arms [forward,out,inward twist,elbow,wrist]. F0/F1 feet [x,clear,z,pitch,yaw]
const REST={H:[0,1.95,0],P:[0,0,0],S:[0,0,0],N:[0,0,0],U:[0,0],A0:[.05,.09,.15,.28,.05],A1:[.05,.09,.15,.28,.05],F0:[-.53,0,0,0,-.1],F1:[.53,0,0,0,.1]}
const KS=Object.keys(REST),full=P=>{let o={};for(let k of KS){let a=P[k],r=REST[k];o[k]=r.map((v,n)=>a?.[n]??v)}return o}
const mix=(A,B,w)=>{let o={};for(let k of KS)o[k]=A[k].map((v,n)=>v+(B[k][n]-v)*w);return o}
const addP=(A,B,w=1)=>{let o={...A};for(let k in B)o[k]=o[k].map((v,n)=>v+(B[k][n]||0)*w);return o}
const flip=P=>{let m=(a,s)=>a&&a.map((v,n)=>v==null?v:v*(s[n]??1)),o={};let r=[1,-1,-1],f=[-1,1,1,1,-1]
 for(let k in P)o[k]=P[k];if(P.H)o.H=m(P.H,[-1,1,1]);for(let k of ['P','S','N'])if(P[k])o[k]=m(P[k],r);if(P.U)o.U=[P.U[1],P.U[0]]
 delete o.A0;delete o.A1;delete o.F0;delete o.F1;if(P.A0)o.A1=P.A0;if(P.A1)o.A0=P.A1;if(P.F0)o.F1=m(P.F0,f);if(P.F1)o.F0=m(P.F1,f);return o}
function setPose(p,Q){
 p.pelvis.position.set(...Q.H);p.pelvis.rotation.set(...Q.P,'YXZ')
 let [a,b,c]=Q.S;p.spine.rotation.set(a*.5,b*.4,c*.5,'YXZ');p.chest.rotation.set(a*.5,b*.6,c*.5,'YXZ');p.neck.rotation.set(...Q.N,'YXZ')
 for(let k of [0,1]){let [f,o,tw,e,w=0]=Q['A'+k],j=2*k-1;p.arms[k].scale.setScalar(1);p.arms[k].position.set(1.51*j,1.78+Q.U[k],0);p.arms[k].rotation.set(-f,-j*tw,j*o,'XZY')
  for(let n of p.elbow[k])n.rotation.set(-max(0,min(MAXB,e))/3,0,0);p.wrist[k].scale.setScalar(1);p.wrist[k].rotation.set(-w,0,0)
  plant(p,k,Q['F'+k])}
}
// ---- keyed acting. Each key starts a spring toward its pose, so parts overshoot, settle and drag behind one another.
const spring=(q,a,b)=>q<=0?0:1-exp(-a*q)*(cos(b*q)+a/b*sin(b*q))
const LAG={H:[0,11,7],P:[.0,11,7],S:[.03,10,9],N:[.07,9,10],U:[.02,12,9],A0:[.05,9,11],A1:[.07,9,11]}
// keys: [[time,pose,tempo=1],...] poses only name what changes; the rest is held from the key before
function play(keys,x){
 let held=full(keys[0][1]),o=full(held),K=[[keys[0][0],held,1]]
 for(let [a,P,sp=1] of keys.slice(1)){let n={};for(let k of KS)n[k]=held[k].map((v,m)=>P[k]?.[m]??v);K.push([a,n,sp]);held=n}
 for(let i=1;i<K.length;i++){let [a,P,sp]=K[i],B=K[i-1][1];if(x<=a)break
  for(let k in LAG){let [lag,c,d]=LAG[k];o[k]=o[k].map((v,n)=>v+(P[k][n]-B[k][n])*spring((x-a-lag-(k[0]=='A'&&n>2?.035*(n-2):0))*sp,c,d))}
  let hold=min(1.6,max(0,x-a-.3))*(i==K.length-1||x<K[i+1][0]?1:max(0,1-(x-K[i+1][0])/.25))
  for(let k of ['S','N','A0','A1'])o[k]=o[k].map((v,n)=>v+max(-.5,min(.5,P[k][n]-B[k][n]))*.09*hold)
  for(let k of ['F0','F1']){let D=P[k].map((v,n)=>v-B[k][n]),e=smooth((x-a)*sp/.24),far=Math.hypot(D[0],D[2]);o[k]=o[k].map((v,n)=>v+D[n]*e);if(far>.08)o[k][1]+=min(.42,far*.4)*sin(PI*e)}
 }
 return o
}
// ---- locomotion. ph in cycles, planted feet travel back at exactly the ground speed. Move the actor L*K per cycle.
const GAIT={
 run:   {L:6.4,d:.34,H:1.8,b:.17,lean:.34,hip:.24,ch:.62,A:1.15,a0:.1,e:1.75,e1:.45,o:.14,sw:[[.22,-.13,.72,1.45],[.52,.05,.9,.75],[.8,1.1,.52,-.2]],roll:.09},
 sprint:{L:8.4,d:.27,H:1.76,b:.23,lean:.52,hip:.3,ch:.8,A:1.5,a0:.25,e:1.8,e1:.5,o:.12,sw:[[.2,-.2,.95,1.6],[.5,.25,1.05,.7],[.78,1.2,.62,-.3]],roll:.1},
 jog:   {L:4.6,d:.42,H:1.84,b:.11,lean:.2,hip:.17,ch:.4,A:.75,a0:.1,e:1.6,e1:.3,o:.2,sw:[[.22,-.1,.5,1.1],[.55,.1,.55,.5],[.82,1.05,.28,-.1]],roll:.08},
 walk:  {L:3.5,d:.6,H:1.9,b:-.05,lean:.05,hip:.14,ch:.3,A:.62,a0:.05,e:.42,e1:.3,o:.1,sw:[[.2,-.75,.2,.8],[.5,.05,.22,.35],[.8,.9,.16,-.3]],roll:.06},
 strut: {L:3.7,d:.6,H:1.92,b:-.09,lean:-.12,hip:.22,ch:.5,A:.8,a0:0,e:.7,e1:.4,o:.34,sw:[[.2,-.7,.28,.9],[.5,.1,.42,.4],[.8,.95,.3,-.45]],roll:.16},
 sneak: {L:2.9,d:.66,H:1.5,b:-.05,lean:.62,hip:.12,ch:.2,A:.25,a0:.95,e:1.9,e1:.2,o:.15,sw:[[.25,-.4,.55,.9],[.55,.25,.72,.5],[.82,.95,.4,.2]],roll:.07},
 tired: {L:2.4,d:.64,H:1.78,b:-.08,lean:.5,hip:.1,ch:.2,A:.3,a0:.35,e:.25,e1:.1,o:.06,sw:[[.2,-.7,.06,.5],[.5,.05,.08,.25],[.8,.85,.06,0]],roll:.15}}
function hermite(K,x){let n=0;while(n<K.length-2&&x>K[n+1][0])n++;let a=K[max(0,n-1)],b=K[n],c=K[n+1],d=K[min(K.length-1,n+2)],h=c[0]-b[0],u=clamp((x-b[0])/h)
 return b.slice(1).map((v,m)=>{m++;let s0=(c[m]-a[m])/(c[0]-a[0]||1)*h,s1=(d[m]-b[m])/(d[0]-b[0]||1)*h,u2=u*u,u3=u2*u;return (2*u3-3*u2+1)*v+(u3-2*u2+u)*s0+(3*u2-2*u3)*c[m]+(u3-u2)*s1})}
function loco(kind,ph,o={}){
 let g={...GAIT[kind],...o},X=g.L*g.d/2,c=g.lean*.35,w=TAU*ph,C1=cos(w),Q=full({}),fw=[cos(w-.35),-cos(w-.35)]
 for(let k of [0,1]){let j=2*k-1,f=((ph+.5*k)%1+1)%1,F
  if(f<g.d){let q=f/g.d;F=[0,X-2*X*q,-.22*(1-smooth(q/.22))+(g.d>.5?.75:.95)*smooth((q-.6)/.4)**1.4]}
  else F=hermite([[0,0,-X,g.d>.5?.75:.95],...g.sw.map(([q,z,y,p])=>[q,y,z*X,p]),[1,0,X,-.22]],(f-g.d)/(1-g.d))
  Q['F'+k]=[j*(g.d>.5?.42:.3)*(g.wide||1),max(0,F[0]),F[1]+c*.55,F[2],j*.08]
  Q['A'+k]=[g.a0-g.A*fw[k],g.o+.08*abs(fw[k]),.3-.35*fw[k],g.e-g.e1*fw[k],.15+.25*sin(w+k*PI-1)]
  Q.U[k]=-.05*fw[k]}
 Q.H=[-.09*cos(TAU*(ph-g.d/2))*(g.d>.5?1:.6),g.H-g.b*cos(2*TAU*(ph-g.d/2)),c*.3]
 Q.P=[g.lean*.45,g.hip*C1,g.roll*sin(w+.5)];Q.S=[g.lean*.55+.05*cos(2*w),-(g.hip+g.ch)*C1,-g.roll*1.5*sin(w+.5)]
 Q.N=[-g.lean*.8+.09*sin(2*w-.6),g.ch*.85*C1,g.roll*.5*sin(w)]
 return Q
}
const rnd=(id,n)=>{let v=sin(id*127.1+n*311.7)*43758.5453;return v-floor(v)}
// upper-body layers for running
const flail=(x,id=0,a=1)=>({A0:[1.2+.5*sin(x*13+id),2.05+.55*sin(x*15.1+id),0,.7+.65*sin(x*17+id*2),.6*sin(x*21)].map((v,n)=>v*(n?1:a)),A1:[1.1+.5*sin(x*14.2+id+2),2.1+.55*sin(x*14.3+id+2.5),0,.75+.65*sin(x*18.3+id),.6*sin(x*20+1)]})
const headGrab=(x,id=0)=>({A0:[2.35+.08*sin(x*19),.5,.95,2.2,.2],A1:[2.35+.08*sin(x*17+1),.5,.95,2.2,.2],U:[.12,.12]})
const over=(Q,L,w=1)=>{let o={...Q};for(let k in L)o[k]=Q[k].map((v,n)=>L[k][n]==null?v:lerp(v,L[k][n],w));return o}
// breathing, weight shifts and tiny head moves so nobody is ever a statue
function alive(Q,id,a=1){let x=t+id*3.7,b=sin(x*2.2);return addP(Q,{H:[.05*sin(x*.83),.012*b,0],S:[-.022*b,.03*sin(x*.7),.02*sin(x*.83)],N:[.03*sin(x*1.3),.05*sin(x*.9+1),.03*sin(x*1.1)],U:[.022*b,.022*b],A0:[.03*sin(x*1.4),.02*b,0,.05*sin(x*1.1)],A1:[.03*sin(x*1.2+1),.02*b,0,.05*sin(x*1.3)]},a)}

// speech[] holds mouth shapes, not loudness: ease it over 15 frames before it moves a head
const LOUD=[0,.8,.3,.5,1.3],talkV=()=>{let c=t*30,a=0,w=0;for(let k=-7;k<=7;k++){let m=1+cos(k*PI/8);a+=m*(LOUD[speech[floor(c)+k]]||0);w+=m}return a/w}
function A(id,x,z,yaw=0,emotion='still',q={}){
 let p=cast[id],{g,hair,size}=p,ph=q.step||0,st=q.stride||0,Q
 g.visible=true;p.K=size*(q.k||1);{let e=q.sq||0;g.scale.set(p.K*(1-.45*e),p.K*(1+e),p.K*(1-.45*e))}p.skin.color.set(hues.skin[id]).lerp(rgb(0xff2a18),.62*(q.red||0))
 g.position.set(x,q.y||0,z);g.rotation.set(q.gx||0,yaw,q.gz||0,'YXZ')
 if(q.pose)Q=full(q.pose)
 else if(st>0)Q=loco(q.gait||(st>.62?'sprint':st>.5?'run':st>.42?'jog':'walk'),ph/TAU+.25)
 else Q=full({})
 if(id==POPPA){
  g.scale.x*=1.12
  p.wrap.position.y=1.81+.33*(q.scarf??.24)
  p.end.visible=!q.fidget
  p.end.rotation.z=-.08-.35*(q.speed||0)+.08*sin(t*5)
  for(let c of p.cheeks)c.scale.setScalar(.001+.68*(q.puff||0))
  let v=q.gulp||0
  p.gulp.position.set(0,2.2-1.65*v,.7+.18*(1-v))
  p.gulp.scale.setScalar(.001+.84*sin(PI*v))
 }
 if(q.foot)for(let k of [0,1])Q['F'+k][2]=1.9*sin(q.foot[k]||0),Q['F'+k][3]=max(0,-(q.foot[k]||0))*.9
 if(q.spread)for(let k of [0,1])Q['F'+k][0]+=(2*k-1)*1.6*sin(q.spread[k]||0)
 Q=addP(Q,{P:[.3*(q.lean||0),.3*(q.twist||0),.3*(q.roll||0)],S:[.7*(q.lean||0),.7*(q.twist||0),.7*(q.roll||0)],N:[q.pitch||0,q.turn||0,q.tilt||0]})
 if(q.still!==true)Q=alive(Q,id)
 if(q.talk){let v=1.6*talkV();Q=addP(Q,{N:[.09*v*sin(t*7+id),0,.05*v*sin(t*4.1)],S:[.03*v,.04*v*sin(t*3.3),0]})}
 // stretch down: hips never leave the planted feet behind
 if(!q.air)for(let k of [0,1]){let F=Q['F'+k];if(F[1]<.03){let dx=F[0]-(2*k-1)*.5-Q.H[0],dz=F[2]-Q.H[2]-.5*sin(max(0,F[3]))*.3;Q.H[1]=min(Q.H[1],.42+.45*sin(abs(F[3]))+sqrt(max(.2,1.575**2-dx*dx-dz*dz)))}}
 if(q.y===undefined&&!q.air&&!q.pose);setPose(p,Q);p.Q=Q
 if(q.sit||q.air&&q.foot)for(let k of [0,1]){let a=q.foot?.[k]??(q.sit?1.5:0),b=q.knee?.[k]??(q.sit?1.35:.35);p.legs[k].rotation.set(-a,0,(2*k-1)*(q.spread?.[k]||0));for(let n of p.knee[k])n.rotation.set(b/3,0,0);p.ankle[k].rotation.set(q.sit?0:.4,0,0)}
 for(let k of [0,1]){if(q.arm?.[k]!=null){let a=q.arm[k],j=2*k-1;p.arms[k].rotation.set(-a,q.side?.[k]||0,j*max(-1,min(1,(PI/2-a)/.3))*(q.out?.[k]??.05),'YZX');let e=(q.elbow?.[k]??.35)/3;for(let n of p.elbow[k])n.rotation.set(-e,0,0)}else if(q.elbow?.[k]!=null)for(let n of p.elbow[k])n.rotation.set(-q.elbow[k]/3,0,0)}
 let pitch=Q.N[0],sp=st||(q.speed||0)
 hair.root.rotation.z=.012*sin(t*4)-.05*Q.N[2]
 hair.tail.rotation.set(max(0,.07+.05*sin(t*3)+sp*.35*(1+.4*cos(ph*2-.5))+(q.swish||0))-pitch*.95,-.25*Q.N[1],.05*sin(t*2.7)+.3*Q.S[1]*.4)
 if(hair.beard)hair.beard.rotation.set(-max(0,pitch)*1.05-(.03+(q.talk?.1*min(1,talkV()):0))-.05*abs(sin(t*3))-.3*abs(q.turn||0),0,.03*sin(t*2.9))
 if(hair.hat)hair.hat.visible=q.hat!==false;if(hair.hat){let f=q.hatOff||[0,0,0];hair.hat.position.set(f[0],.26+f[1],-.05);hair.hat.rotation.z=f[2]}
 p.contact.visible=q.y===undefined||q.y>-1.9;p.contact.position.set(x,(q.floor||0)+.03,z);p.contact.scale.setScalar(q.k||1);p.contact.material.opacity=.62*max(0,1-(q.y||0)/5)*(q.sit?.6:1)
 let lip=q.lip??(q.talk?speech[floor(t*30)]||0:0)
 p.mask.material.map=face(id,emotion,lip,q.blink??((t+.7*id+.3)%3.7<.12),q.gaze||0,q.tear?1+floor(t*5)%4:0)
 g.updateMatrixWorld(true);return p
}
const stepFor=(dist,st,id)=>dist/(2*st*sizes[id])
// travel along +z of yaw with real footfalls: dist is world distance covered so far
const going=(id,kind,dist,ph=0,o)=>loco(kind,dist/((o?.L||GAIT[kind].L)*sizes[id])+ph,o)
