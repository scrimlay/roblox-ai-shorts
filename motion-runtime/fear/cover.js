// A single unlit silhouette keeps every garment detail out of the cover.
const spectre=paint(1080,1920,c=>{
 let bg=c.createLinearGradient(0,0,1080,440)
 bg.addColorStop(0,'#072955');bg.addColorStop(.5,'#4a1f95');bg.addColorStop(1,'#801263')
 c.fillStyle=bg;c.fillRect(0,0,1080,1920)
 let edge=c.createLinearGradient(170,0,935,0)
 edge.addColorStop(0,'#14eaff');edge.addColorStop(.48,'#acfaff');edge.addColorStop(1,'#ff48d2')
 let shape=new Path2D('M-80 1260 L-60 760 Q-25 592 263 516 Q192 306 399 151 Q507 62 674 44 Q832 151 868 328 Q891 452 854 529 Q1116 602 1150 780 L1190 1530 Z')
 let fold=new Path2D('M320 547 Q281 286 652 146 Q837 279 802 552 L640 707 Z')
 c.lineJoin='round'
 for(let [path,sw,col] of [[shape,12,'#080721'],[fold,4,'#020212']]){
  c.strokeStyle=edge;c.shadowColor='#49ceff'
  for(let b of [65,22,8]){c.shadowBlur=b;c.lineWidth=sw;c.stroke(path)}
  c.shadowBlur=0;c.fillStyle=col;c.fill(path)
 }
})
S[0]=()=>{
 light('night');s.fog.density=0
 plane(s,0,4.67,-5,6.93,12.32,spectre)
 let d=dad(-.78,4.35,.09,'joy',{y:-.98,tilt:.09,pitch:-.035})
 let w=wren(1.01,4.27,-.25,'wide',{y:.69,lip:5,blink:false,pitch:-.24,tilt:-.14,gaze:-1.4})
 rim.color.set(0x33eeff);rim.intensity=11
 sun.intensity=1.43;key.position.set(-3.5,5,4);key.color.set(0x38dcff);key.intensity=24
 HL(V(.52,4.3,8.14),12,0xffe4cf);BL(0xff26b5,25,[3,5,4.15])
 fx.iris.value=.15;fx.bloom.value=.82
 C(0,4.67,13,0,4.67,0,8.9,0,8)
}