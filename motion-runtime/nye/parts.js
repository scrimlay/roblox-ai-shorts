// Shared garment. Local origin at the waist. Both coats use identical geometry.
const WR=18,DA=19,BO=20, yellow=mat(0xffc400,.39), seam=0xde7904, voidM=basic(0x070415)
function slicker(g){
 box(g,0,.88,0,2.09,2.34,1.1,yellow,.13)
 box(g,0,-.19,0,2.18,.18,1.16,seam,.06)
 box(g,0,1.57,-.551,2,.039,.031,0xfba10b,.012)
 box(g,0,1.53,-.551,2,.022,.031,0xffe380,.01)
 box(g,0,.89,.56,.112,2.19,.07,seam,.03)
 for(let k=0;k<25;k++)box(g,.024*(k%2?1:-1),-.1+k*.082,.601,.084,.046,.03,brass)
 for(let j of [-1,1]){
 box(g,j*.71,.36,.57,.54,.55,.087,yellow,.06)
 box(g,j*.71,.59,.63,.58,.12,.07,seam,.03).rotation.z=j*.14
 }
 for(let y of [.52,1.03,1.54]){
 box(g,0,y,.61,.91,.096,.075,0x873f19,.034)
 box(g,0,y,.687,.54,.146,.148,0xfff8ef,.07).rotation.z=.09
 for(let j of [-1,1])ball(g,j*.39,y,.647,.12,.12,.09,cream)
 }
 let zip=G(g,0,1.92,.632);mesh(zip,0,-.087,.06,new T.TorusGeometry(.085,.028,8,18),brass)
 return {g,zip}
}
function hood(g,empty){
 ball(g,0,.13,-.36,2.14,2.13,1.17,yellow)
 let lip=mesh(g,0,.11,.255,new T.TorusGeometry(.925,.161,12,44),yellow)
 lip.scale.y=1.045
 mesh(g,0,.11,.409,new T.TorusGeometry(.924,.023,8,48),0xffdf50).scale.y=1.045
 if(empty)ball(g,0,.13,-.075,2.13,2.11,.58,yellow)
 if(empty)ball(g,0,.115,.24,1.84,1.92,.28,voidM)
 return {g}
}
function sleeve(g){
 box(g,0,-.544,0,1.03,1.57,1.084,yellow,.138)
 box(g,0,-1.214,0,1.054,.21,1.103,seam,.077)
 box(g,0,-1.304,0,1.044,.087,1.091,yellow,.04)
 box(g,0,-1.35,0,.87,.012,.909,voidM,.006)
 return {g,end:G(g,0,-1.36,0)}
}
const make={
 slicker:p=>{let h=G(p),c=slicker(h),a=actorOf(p);c.zip.children[0].userData.rigid=true;a.body.add(c.zip);c.g.removeFromParent();let w=wear(a,c.g,'torso');return{zip:c.zip,show:v=>{c.zip.visible=v;for(let o of w)o.visible=v},g:G(p)}},
 hood:p=>hood(G(p),false),
 sleeve:(p,n)=>{let a=actorOf(p),h=G(s),c=sleeve(h);h.removeFromParent();let w=wear(a,h,'arm',n);return{show:v=>{for(let o of w)o.visible=v},g:G(p)}}}
const actorOf=o=>cast.find(a=>a.body===o||a.head===o)
const PP={}
// gr(id, kind, slot, on 'body'|'head'|'hat', [x,y,z], [rx,ry,rz], size, options) -> part, already posed
function gr(id,kind,n,on,atW,rot,k=1,o={}){
 let key=id+kind+n,p=cast[id],P=PP[key];if(!P){P=PP[key]=make[kind](on=='head'?p.head:on=='hat'?p.hair.hat:p.body,n,{id,...o});P.ph=n*1.9+id*.7}
 P.g.visible=k>.02;P.show?.(k>.02);if(P.foot)P.foot.visible=k>.02;if(!P.g.visible)return P
 P.g.position.set(...atW);P.g.rotation.set(...rot,'YXZ');P.g.scale.setScalar(k);let ph=P.ph+(o.ph||0),w=o.w||4
 return P}
function wren(x,z,yaw,e,q={}){
 let p=A(WR,x,z,yaw,e,q)
 let on=q.jumper?0:1
 let coat=gr(WR,'slicker',0,'body',[0,0,0],[0,0,0],on)
 coat.zip.position.y=1.92-(q.check||0)*.93
 coat.zip.scale.setScalar(i===11?1.48:1);p.zip=coat.zip
 let hoodUp=gr(WR,'hood',0,'head',[0,0,-.06],[0,0,0],on)
 for(let j of [0,1])gr(WR,'sleeve',j,'body',[0,0,0],[0,0,0],on)
 p.hair.root.rotation.x=q.blow||0
 return p
}
for(let k of [0,1]){let leg=G(s)
 box(leg,0,-1.53,.08,1.02,.91,1.17,0xe61c30,.1)
 box(leg,0,-1.118,.05,1.06,.15,1.15,0xff4430,.055)
 box(leg,0,-1.936,.1,1.06,.14,1.23,night,.05)
 leg.removeFromParent();wear(cast[WR],leg,'leg',k)
}
