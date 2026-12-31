const target=new T.WebGLRenderTarget(900,1600,{samples:4,type:T.HalfFloatType})
target.depthTexture=new T.DepthTexture(900,1600)
const screen=new T.Scene(),ortho=new T.OrthographicCamera(-1,1,1,-1,0,1)
let lens={value:10}
screen.add(new T.Mesh(new T.PlaneGeometry(2,2),new T.ShaderMaterial({uniforms:{tex:{value:target.texture},depth:{value:target.depthTexture},lens},vertexShader:'varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}',fragmentShader:`
varying vec2 v;
uniform sampler2D tex,depth;
uniform float lens;
float z(vec2 p){return 1.8/(90.-texture2D(depth,p).r*89.98);}
void main(){
 float d=z(v),coc=clamp((d-lens-1.)*.94,0.,8.),occ=0.,edge=0.;
 vec2 px=vec2(1./900.,1./1600.);
 vec3 rgb=texture2D(tex,v).rgb,sum=rgb,glare=vec3(0.);
 for(int k=0;k<16;k++){
 float a=float(k)*2.4;
 vec2 dir=vec2(cos(a),sin(a))*px;
 float rad=sqrt((float(k)+.5)/16.);
 sum+=texture2D(tex,v+dir*coc*rad).rgb;
 float dz=d-z(v+dir*rad*180./max(d,3.));
 occ+=smoothstep(.025,.14,dz)*(1.-smoothstep(.25,1.2,dz));
 edge+=step(.29,z(v+dir*1.65)-d);
 glare+=max(texture2D(tex,v+dir*rad*28.).rgb-1.,vec3(0.));
 }
 rgb=sum/17.*(1.-occ*.052-edge*.052)+glare*.011;
 rgb*=1.08-.66*dot(v-.5,v-.5);
 rgb=rgb*(1.+rgb*.18)/(1.+rgb*.48);
 rgb=pow(rgb,vec3(1.055,1.07,1.055))+vec3(.004,.003,.007);
 gl_FragColor=vec4(rgb,1.);
 #include <colorspace_fragment>
}` })))
for(let block of fair.children.slice(0,15))block.visible=false
function castle(root,x,y,z,w,h){
 let b=group(root,x,y,z),stone=0xdcb698,slate=0x273254
 tile(cyl(b,0,h/2,0,w,h,stone),4,4)
 for(let Y of [h-1,h-1.5,h-6,h-11]){
 cyl(b,0,Y,0,w+.19,.24,0xc39b79)
 for(let k=0;k<12;k++){
 let a=k*PI/6,f=group(b,w*sin(a),Y,w*cos(a));f.rotation.y=a
 if(Y==h-1){shape(f,0,.53,0,1.2,1.5,.89,stone);continue}
 shape(f,0,-1.93,0,1.19,2.54,.31,0xf6dbb5)
 shape(f,0,-1.94,.18,.97,2.26,.14,slate)
 for(let j of [-1,1])shape(f,j*.25,-.61,.13,.74,.15,.28,cream).rotation.z=-j*.81
 shape(f,0,-1.94,.26,.07,2.26,.05,cream)
 shape(f,0,-1.75,.27,.99,.08,.07,cream)
 shape(f,0,-3.21,.18,1.39,.2,.56,stone)
 }}
 add(b,new T.Mesh(new T.ConeGeometry(w+.25,w*2.1,24),new T.MeshStandardMaterial({color:slate})),0,h+w,0)
 cyl(b,0,h+w*2,0,.06,3,gold);shape(b,1,h+w*2+1,0,2,.74,.06,0xb91939)
 b.traverse(o=>{if(o.isMesh){o.receiveShadow=true;o.castShadow=true}})
}
for(let j=-2;j<=2;j++)castle(fair,j*8,-3,-16-Math.abs(j%2)*2,4.1,j%2?21:16)
for(let j of [-1,1]){
 castle(fair,j*13,-3,-4,3.7,17)
 for(let k=-2;k<=2;k++){
 let post=group(fair,j*7,-3,k*4)
 cyl(post,0,3,0,.136,6,navy);cyl(post,0,.5,0,.37,1,gold)
 shape(post,0,6,0,.61,1,.61,0xffefc1,.04,true)
 glow(post,0,6,.31,2.8,0xffac42)
 for(let y of [5.45,6.55])shape(post,0,y,0,.92,.18,.92,navy)
 }
}
for(let k=0;k<60;k++)shape(face,4.72*sin(k*PI/30),4.72*cos(k*PI/30),.48,.07,.26,.06,navy).rotation.z=-k*PI/30
for(let r of [3.48,3.6,4.91])add(face,new T.Mesh(new T.TorusGeometry(r,.051,6,96),new T.MeshStandardMaterial({color:gold})),0,0,.52)
const sparkles=Array.from({length:70},()=>glow(s,R()*20-10,R()*12-5,-9+R()*11,.05+R()*.19,0xffdd95))
const shadePads=cast.map(()=>{let pad=decal(square,0,-3.007,0,5.6,3.6,halo);pad.rotation.x=-PI/2;pad.material.color.set(0x301525);pad.material.depthWrite=false;return pad})
for(let j of [-1,1]){
 for(let y of [-2.42,2.83,4.93])shape(scanner,2.6*j,y,-.56,.98,.29,1,gold)
 shape(scanner,2.6*j,5.42,-.57,.58,.58,.58,gold).rotation.z=.785
 for(let k=0;k<7;k++)shape(scanner,j*2.93,k*.71-1.95,-.65,.23,.23,.33,cream).rotation.z=.785
}
for(let k=0;k<13;k++){let o=cloth[k];o.castShadow=true;o.receiveShadow=true}
let ribbon=add(s,new T.Mesh(new T.PlaneGeometry(1,1,40,10),new T.MeshStandardMaterial({side:T.DoubleSide,map:paint(512,128,c=>{
c.fillStyle='#bd0927';c.fillRect(0,0,512,128)
for(let j of [5,11,116,122]){c.fillStyle='#ffca64';c.fillRect(0,j,512,2)}
c.translate(256,64);c.rotate(.7854);c.strokeStyle='#ffca64';c.lineWidth=6;c.strokeRect(-26,-26,52,52)
}),roughness:.64})))
ribbon.frustumCulled=false;ribbon.castShadow=true
for(let k=0;k<17;k++){
 let a=2.4*k,x=cos(a),z=sin(a),l=1.57+.44*sin(17*k)
 let g=group(cracks);g.rotation.y=-a
 shape(g,l/2,.01,0,l,.02,.084,0x271620)
 shape(g,l+.39,.01,.12,.87,.02,.063,0x271620).rotation.y=-.33
}
const debris=[0x996d53,0xd5a571,0xf3ca9c].map(color=>new T.MeshStandardMaterial({color}))
for(let o of flakes)o.orig=o.material
for(let j of [-1,1])for(let k of [0,1]){
 let x=j*(4.86+6.24*k),flag=group(fair,x,5.5,-11.6)
 let mat=new T.MeshStandardMaterial({map:paint(128,384,c=>{
 c.fillStyle=k?'#233d6b':'#7f122b';c.fillRect(0,0,128,384)
 c.strokeStyle='#ffd877';c.lineWidth=4;c.strokeRect(7,6,114,370)
 c.translate(64,163);c.rotate(.7854);c.strokeRect(-33,-33,66,66);c.fillStyle='#ffdf8a';c.fillRect(-12,-12,24,24)
 }),side:T.DoubleSide})
 let plane=add(flag,new T.Mesh(new T.PlaneGeometry(1.76,6.4,12,24),mat))
 let pos=plane.geometry.attributes.position
 for(let n=0;n<pos.count;n++)pos.setXYZ(n,pos.getX(n),pos.getY(n)+Math.abs(pos.getX(n))*.78*cl(-pos.getY(n)-2),.12*sin(pos.getX(n)*8+pos.getY(n)*.67))
 plane.geometry.computeVertexNormals();plane.castShadow=true;plane.receiveShadow=true
 shape(flag,0,3.25,0,2.3,.14,.24,gold)
}
for(let j=0;j<42;j++){
 let a=j*PI/21
 ball(cake,5.37*cos(a),-2.67,5.37*sin(a),.92,.79,.86,0xfff0db)
 ball(cake,5.39*cos(a),-1.04-.18*sin(j*3),5.39*sin(a),.89,1.27+.47*cos(5*j),.4,0xfff2df)
}
for(let o of cake.children){o.receiveShadow=true;o.castShadow=true}
for(let [k,o] of frosting.entries()){o.scale.x*=1.52;o.scale.y*=.55;o.position.y+=.14*sin(5*k);o.scale.z*=1.44}
let crumbs=Array.from({length:70},(_,k)=>ball(cake,0,0,0,.24,.31,.24,k%4?0xffeed9:0xff88a3))
