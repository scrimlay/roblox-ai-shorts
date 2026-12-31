import * as T from 'three'
import {RoundedBoxGeometry} from './RoundedBoxGeometry.js'
const words=await(await fetch('/words.json')).json();const times=await(await fetch('/cuts.json')).json(),speech=await(await fetch('/speech.json')).json()
const {cos,sin,PI,abs,exp,pow,sqrt,max,min,floor}=Math, TAU=PI*2, clamp=v=>max(0,min(1,v)),smooth=v=>clamp(v)**2*(3-2*clamp(v)),lerp=(a,b,t)=>a+(b-a)*t, V=(...a)=>new T.Vector3(...a)
let seed=8245;const rand=()=>((seed=seed*16807%2147483647)/2147483647)
const W=window.w||1080,H=W*16/9, r=new T.WebGLRenderer({preserveDrawingBuffer:true}),s=new T.Scene(),cam=new T.PerspectiveCamera(34,9/16,.09,220)
r.setSize(W,H)
const gl=r.getContext();gl.disable(gl.DITHER);console.log(gl.getParameter(gl.getExtension('WEBGL_debug_renderer_info').UNMASKED_RENDERER_WEBGL))
const add=(p,o,x=0,y=0,z=0)=>{p.add(o);o.position.set(x,y,z);return o},G=(p,x,y,z)=>add(p,new T.Group(),x,y,z)
const mats={},geos={},rgb=c=>new T.Color(c)
function mat(c,roughness=.78,metalness=0,map=null){return new T.MeshStandardMaterial({color:c,roughness,metalness,map})}
function basic(c){return mats['b'+c]??=new T.MeshBasicMaterial({color:c})}
function mesh(p,x,y,z,g,c,shadow=true){
 let a=add(p,new T.Mesh(g,typeof c==='object'?c:mats[c]??=mat(c)),x,y,z)
 a.castShadow=shadow&&!c.isMeshBasicMaterial;a.receiveShadow=!c.isMeshBasicMaterial
 return a
}
function box(p,x,y,z,w,h,d,c,b=0,shadow=true){let k=[w,h,d,b].join();let g=geos[k]??=b?new RoundedBoxGeometry(w,h,d,1,b):new T.BoxGeometry(w,h,d);g.userData.dim=[w,h,d,b];return mesh(p,x,y,z,g,c,shadow)}
function ball(p,x,y,z,w,h,d,c){let o=mesh(p,x,y,z,geos.ball??=new T.SphereGeometry(.5,20,14),c);o.scale.set(w,h,d);return o}
function cyl(p,x,y,z,rad,h,c,top=rad,n=32){return mesh(p,x,y,z,geos['c'+[rad,h,top,n]]??=new T.CylinderGeometry(top,rad,h,n),c)}
function beam(p,a,b,w,c,d=w){let A=V(...a),B=V(...b),P=A.clone().lerp(B,.5),o=box(p,...P.toArray(),w,A.distanceTo(B),d,c);o.quaternion.setFromUnitVectors(V(0,1,0),B.sub(A).normalize());return o}
function paint(w,h,f){let el=document.createElement('canvas');el.width=w;el.height=h;f(el.getContext('2d',{willReadFrequently:true}));let t=new T.CanvasTexture(el);t.colorSpace=T.SRGBColorSpace;t.anisotropy=4;return t}
function dot(c,x,y,w,h,col){c.fillStyle=col;c.beginPath();c.ellipse(x,y,w,h,0,0,TAU);c.fill()}
function stroke(c,path,color,w=4){c.lineCap='round';c.lineJoin='round';c.lineWidth=w;c.strokeStyle=color;c.stroke(new Path2D(path))}
function fill(c,path,color){c.fillStyle=color;c.fill(new Path2D(path))}
function grain(c,w,h,strength=16){let im=c.getImageData(0,0,w,h),d=im.data;for(let i=0;i<d.length;i+=4){let u=(rand()-.5)*strength;for(let j=0;j<3;j++)d[i+j]+=u}c.putImageData(im,0,0)}
function plane(p,x,y,z,w,h,map,alpha=false){let o=add(p,new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({map,transparent:alpha,depthWrite:!alpha})),x,y,z);return o}
const halo=paint(128,128,c=>{let g=c.createRadialGradient(64,64,0,64,64,64);for(let [a,b] of [[0,1],[.11,.56],[.39,.16],[1,0]])g.addColorStop(a,'rgba(255,255,255,'+b+')');c.fillStyle=g;c.fillRect(0,0,128,128)})
function glow(p,x,y,z,w,col,opacity=.65){let o=add(p,new T.Sprite(new T.SpriteMaterial({map:halo,color:col,transparent:true,opacity,depthWrite:false,blending:T.AdditiveBlending})),x,y,z);o.scale.setScalar(w);return o}
function shadow(p,x,y,z,w,d,opacity=.86){let o=plane(p,x,y,z,w,d,halo,true);o.rotation.x=-PI/2;o.material.color.set(0x180b19);o.material.opacity=opacity;return o}
const brass=mat(0xffb942,.34,.28),ivory=0xffebcc,amber=0xffb531,night=0x151528,straw=0xcf1334,forest=0x0b5c55
const hemi=add(s,new T.HemisphereLight(0xdce8ff,0xffd2c8,1.32)),sun=add(s,new T.DirectionalLight(0xffdeb0,2.2),-6,12,7),rim=add(s,new T.DirectionalLight(0xffb680,1.4),2,4,-6)
sun.target=G(s,0,2,0)
const key=add(s,new T.PointLight(0xffb55d,15,18)),bounce=add(s,new T.PointLight(0x82bfff,11,20))
r.shadowMap.enabled=true;r.shadowMap.type=T.PCFShadowMap;sun.castShadow=true
Object.assign(sun.shadow.camera,{left:-11,right:11,top:11,bottom:-11,near:.3,far:45});sun.shadow.mapSize.set(2048,2048);sun.shadow.normalBias=.014;sun.shadow.bias=-.00023;sun.shadow.radius=2
s.background=rgb(0x354b77);s.fog=new T.FogExp2(0x59638c,.031)
const targetRT=new T.WebGLRenderTarget(W,H,{samples:4,depthTexture:new T.DepthTexture(W,H)}),post=new T.Scene(),quad=new T.OrthographicCamera(-1,1,1,-1,0,2)
const fx={};for(let [k,v] of Object.entries({tex:targetRT.texture,dep:targetRT.depthTexture,focus:7,flash:0,iris:1,radial:0,ca:0,bloom:.5,cx:new T.Vector2(.5,.55),size:new T.Vector2(W,H),tint:0}))fx[k]={value:v}
add(post,new T.Mesh(new T.PlaneGeometry(2,2),new T.ShaderMaterial({uniforms:fx,vertexShader:'varying vec2 v; void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}',fragmentShader:`
varying vec2 v; uniform sampler2D tex,dep; uniform float focus,flash,iris,tint,radial,ca,bloom; uniform vec2 cx; uniform vec2 size;
float z(vec2 p){return 19.8/(220.-texture2D(dep,p).x*219.91);}
void main(){
 float d=z(v),r=clamp(abs(1.-focus/d)-.092,0.,.88)*iris*size.x*.010;
 vec3 col=texture2D(tex,v).rgb;
 if(r>.49){float weight=1.;vec2 off=vec2(1.,0.);
 for(int i=0;i<18;i++){off=mat2(-.7374,.6755,-.6755,-.7374)*off;vec2 uv=v+off*sqrt((float(i)+.5)/18.)*r/size;
 float w=1.-.91*step(z(uv)+.47,d);col+=w*texture2D(tex,uv).rgb;weight+=w;}col/=weight;}

 if(radial>.001){vec3 a=vec3(0.);float n=0.;for(int i=0;i<12;i++){float k=float(i)/12.;a+=texture2D(tex,mix(v,cx,k*radial)).rgb;n+=1.;}float m=smoothstep(.08,.42,distance(v,cx));col=mix(col,a/n,m);}
 if(ca>.0001){vec2 d2=(v-.5)*ca;col.r=mix(col.r,texture2D(tex,v+d2).r,.9);col.b=mix(col.b,texture2D(tex,v-d2).b,.9);}
 {vec3 a=vec3(0.);vec2 o=vec2(1.,0.);for(int i=0;i<16;i++){o=mat2(-.7374,.6755,-.6755,-.7374)*o;vec3 c=texture2D(tex,v+o*sqrt((float(i)+.5)/16.)*.045*vec2(1.,.5625)).rgb;a+=max(c-.72,0.);}col+=a/16.*bloom*1.6;}
 vec2 q=v-.5; col*=1.13-.78*dot(q,q);col=mix(vec3(.011,.013,.03),col, .988);
 col=mix(vec3(dot(col,vec3(.23,.67,.1))),col,1.09); col=mix(col,col*vec3(1.04,.86,.64)+.035,tint);
 col+=flash*vec3(1.,.77,.39);gl_FragColor=vec4(clamp(col,0.,1.),1.);
 #include <colorspace_fragment>
}` })))
function render(){r.setRenderTarget(targetRT);r.render(s,cam);r.setRenderTarget(null);r.render(post,quad);return r.domElement.toDataURL('image/jpeg',.96)}
let t=0,i=0,u=0,dt=0,quake=0
function C(x,y,z,a,b,c,h,roll=0,f=0){cam.position.set(x,y,z);let d=cam.position.distanceTo(V(a,b,c));cam.fov=360/PI*Math.atan(h*.5/d);cam.lookAt(a,b,c);cam.rotateZ(roll);cam.updateProjectionMatrix();fx.focus.value=f||d}
function E(a,b,x=u){return smooth((x-a)/(b-a))}
function pulse(a,b,c,x=u){return E(a,b,x)*(1-E(b,c,x))}
function blend(A,B,x=u){C(...A.map((a,k)=>lerp(a,B[k]??a,x)))}
function start(time){t=time;i=times.findIndex(a=>a>time)-1;if(i<0)i=times.length-2;dt=t-times[i];u=dt/(times[i+1]-times[i]);fx.flash.value=0;fx.iris.value=1;fx.tint.value=0;fx.radial.value=0;fx.ca.value=0;fx.bloom.value=.5;quake=0}

