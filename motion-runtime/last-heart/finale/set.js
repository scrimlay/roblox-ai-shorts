let beach=group(s),water=group(beach),glass=group(s),sky=group(beach),sun=ball(sky,0,7,-27,5,5,5,0xfff7da,true)
glow(sun,0,0,2.6,17,0xff952f)
let grad=paint(64,512,c=>{let g=c.createLinearGradient(0,0,0,512);['#0d1249','#663782','#ff7867','#ffcd82','#493777'].forEach((x,i)=>g.addColorStop(i/4,x));c.fillStyle=g;c.fillRect(0,0,64,512)})
decal(sky,0,11,-35,130,43,grad)
shape(beach,0,-3.34,0,100,.2,90,0xad7266,0)
shape(water,0,-3,0,90,.3,70,0x196295,0)
for(let k=0;k<310;k++){
 let x=rand()*35-17,z=rand()*39-30
 shape(water,x,-2.83+rand()*.05,z,.4+rand()*3,.025,.09+rand()*.23,Math.abs(x)<2?0xffbc89:[0x65bbd6,0x324399,0x6198b8][k%3],0,true)
 ball(beach,x,-3.23,z,.06+rand()*.33,.12,.23,[gold,white,0x483356][k%3])
}
for(let k=0;k<26;k++){
 let x=(k%2?1:-1)*(6+rand()*12),h=2+rand()*9,z=-9-rand()*13
 shape(beach,x,h/2-3,z,2,h,3,0x30274b)
 for(let j=0;j<h-1;j+=1.5)shape(beach,x,j-2,z+1.51,1.1,.51,.1,j%3?gold:rose,0,true)
}
let seapane=shape(glass,0,0,0,14,16,.05,0x67dcff,0,true)
seapane.material=seapane.material.clone();seapane.material.transparent=true;seapane.material.opacity=.15;seapane.material.depthWrite=false
for(let k=0;k<8;k++){
 let a=k*.785,x=0,y=0
 for(let j=0;j<5;j++){let b=a+rand()*.94-.47,dx=sin(b)*1.3,dy=cos(b)*1.3;shape(glass,x+dx/2,y+dy/2,0,.035,1.34,.06,cyan,0,true).rotation.z=-b;x+=dx;y+=dy}
}
let shards=Array.from({length:72},()=>shape(s,0,0,0,.05+rand()*.2,.48,.08,rand()<.5?cyan:white,0,true))
let shine=glow(heart,0,0,.2,4,rose),flash=glow(s,0,0,0,15,white)
let shadows=[mia,leo,mom,dad,twin].map(a=>[a,ball(s,0,0,0,3,.03,1.7,0x40294e)])
let times=await (await fetch('/cuts.json')).json()

for(let o of kitchen.children)if(o.position.z>1.5&&o.position.z<2)o.visible=false
shape(kitchen,0,-3.22,0,42,.2,22,0x743450)
let tide=new T.ShaderMaterial({uniforms:{tick:{value:0}},vertexShader:'varying vec3 v;void main(){v=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:`varying vec3 v;uniform float tick;
void main(){vec2 p=v.xz;float w=sin(p.y*6.+sin(p.x*2.+tick)+tick*3.)*.5+.5;
float f=sin(p.y*17.+sin(p.x*3.+tick)*2.+tick*4.)*.5+.5;
vec3 col=mix(vec3(.07,.18,.39),vec3(.29,.67,.81),w*.58+f*.18);
float g=exp(-abs(p.x)*.57)*(.3+f+w*w);
col=mix(col,vec3(1.,.68,.46),min(g,1.));
if(p.y>34.2-w*.4-f*.4)col=vec3(.87,.95,1.);
gl_FragColor=vec4(col,1.);}`})
water.children[0].material=tide
