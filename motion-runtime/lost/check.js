// clip hunt: every limb, hair lock, hat, prop and piece of furniture against every body volume
const _m=new T.Matrix4,_v=V(),grid=[];for(let a=0;a<=4;a++)for(let b=0;b<=6;b++)for(let c=0;c<=4;c++)if(a%4==0||b%6==0||c%4==0)grid.push([a/2-1,b/3-1,c/2-1])
const vols=p=>[['torso',p.body,1,1,.5,1],['head',p.head,.676,.625,.676,0],...[0,1].map(k=>['arm'+k,p.arms[k],.495,1,.5,-.78]),...[0,1].map(k=>['leg'+k,p.legs[k],.495,1,.5,-1])].map(([n,o,x,y,z,cy])=>({n,o,x,y,z,cy,id:p.id,k:p.size,inv:o.matrixWorld.clone().invert()}))
const inside=(c,w)=>{_v.copy(w).applyMatrix4(c.inv);let y=c.y-abs(_v.y-c.cy);if(y<0)return 0;return max(0,min(y,c.n=='head'?.676-Math.hypot(_v.x,_v.z):min(c.x-abs(_v.x),c.z-abs(_v.z))))*c.k}
const pts=c=>grid.filter(q=>c.n!='head'||Math.hypot(q[0],q[2])<=1.01).map(q=>V(q[0]*c.x,q[1]*c.y+c.cy,q[2]*c.z).applyMatrix4(c.o.matrixWorld))
const verts=(o,n=90)=>{let r=[];o.traverseVisible(m=>{if(!m.isMesh||m.isInstancedMesh)return;let q=m.geometry.attributes.position,st=max(1,floor(q.count/n));for(let k=0;k<q.count;k+=st)r.push(V().fromBufferAttribute(q,k).applyMatrix4(m.matrixWorld))});return r}
const seen=o=>{for(;o;o=o.parent)if(!o.visible)return false;return true}
window.clips=time=>{window.pose(time);let out={},hit=(n,d)=>{if(d>.1)out[n]=max(out[n]||0,+d.toFixed(2))},live=cast.filter(p=>p.g.visible),vs=live.map(vols),ps=vs.map(l=>l.map(pts))
 let deep=(P,c,n)=>{let d=0;for(let w of P)d=max(d,inside(c,w));hit(n,d)}
 for(let a in live)for(let b in live)for(let i1 in vs[a])for(let j1 in vs[b]){let A1=vs[a][i1],B1=vs[b][j1];if(a==b){let ok=A1.n.startsWith('arm')&&(B1.n!=A1.n);if(!ok)continue}
  deep(ps[a][i1],B1,`${A1.id}.${A1.n} in ${B1.id}.${B1.n}`)}
 for(let a in live){let p=live[a];for(let nm of ['hat','tail','beard']){let o=p.hair[nm];if(!o||!seen(o))continue;let P=verts(o);for(let c of vs.flat()){if(c.id==p.id&&(c.n=='head'))continue;deep(P,c,`${p.id}.${nm} in ${c.id}.${c.n}`)}}
  if(['shop','street','secret'].some(n=>window.ev(n).visible)){let y=min(...ps[a].flat().map(w=>w.y));if(y<-.12&&p.g.position.y>-2)hit(`${p.id} below floor`,-y)}}
 for(let g of items){if(!g.visible)continue;let P=verts(g,60);if(!P.length)continue;let nm=['poster','bigTag','pen','mug','cupcake','keyring','lamp','hatFree'].find(n=>window.ev(n)===g)||(brollies.includes(g)?'brolly':loose.some(l=>l[0]===g)?'loose':tags.some(l=>(l[0]||l)===g)?'tag':'item')
  for(let c of vs.flat()){let Q=c.n.startsWith('arm')?P.filter(w=>_v.copy(w).applyMatrix4(c.inv).y>-1.1):P;deep(Q,c,`${nm} in ${c.id}.${c.n}`)}}
 for(let {set,o} of solid){if(!seen(o)||!o.geometry)continue;o.geometry.computeBoundingBox();let B=o.geometry.boundingBox,inv=o.matrixWorld.clone().invert();for(let a in live)for(let j1 in vs[a]){let d=0;for(let w of ps[a][j1]){_v.copy(w).applyMatrix4(inv);d=max(d,min(_v.x-B.min.x,B.max.x-_v.x,_v.y-B.min.y,B.max.y-_v.y,_v.z-B.min.z,B.max.z-_v.z))}hit(`${live[a].id}.${vs[a][j1].n} in furniture`,d)}}
 return out}
