from pathlib import Path as P
s=P('rig.txt').read_text()
s=s[:s.index(' let x=96')] + """
 c.save();c.translate(96+j*37,56);c.scale(j,1)
 let angry=mode=='angry',shock=['scared','surprised'].includes(mode),smirk=mode=='smug'
 let blush=c.createRadialGradient(4,20,0,4,20,21);blush.addColorStop(0,'#fa4e4466');blush.addColorStop(1,'#ff654500');dot(4,20,21,10,blush)
 let tilt=anxious?.28:angry?-.39:smirk?j*.2:-.09
 c.save();c.translate(0,shock?-32:-25);c.rotate(tilt)
 c.fillStyle='#2a1521';c.fill(new Path2D('M-21 4 Q-25 -5 -12 -5 Q10 -7 24 1 Q12 -1 -21 4'));c.restore()
 if(blink||laugh)line(-19,1,0,laugh?-19:10,20,0,4)
 else{
 c.save();c.rotate(tilt*.58);c.scale(1,shock?1.23:smirk&&j==1?.57:angry?.76:1)
 let lid=new Path2D('M-21 3 Q-6 -25 20 -10 Q21 12 4 14 Q-12 16 -21 3')
 c.fillStyle='#fff9ee';c.fill(lid);c.save();c.clip(lid)
 let iris=c.createLinearGradient(0,-12,0,13);iris.addColorStop(0,'#160f20');iris.addColorStop(.54,'#693020');iris.addColorStop(1,'#ffb03b')
 let r=shock?8:13;dot(-1,0,r+2,17);dot(-1,0,r,15,iris);dot(-1,-1,r*.51,10)
 dot(-1-j*6,-6,3.8,4,'white');dot(-1+j*4,7,1.9,1.9,'#ffe79b');c.restore()
 c.fillStyle='#211627';c.fill(new Path2D('M-22 4 Q-8 -22 17 -15 L25 -18 L20 -8 Q-2 -20 -22 4'))
 line(19,1,17,12,5,14,1.3);c.restore()
 }
 if(mode=='scared'){dot(13,20,4,8,'#89caff');dot(12,18,1,3,'white')}
 c.restore()
 }
""" +s[s.index(' if(mouth||'):]
s=s.replace('1.55,1.06','1.66,1.1').replace('#ea4a34','#b21034').replace('#147ac9','#17264a').replace('#eefaff','#64dbff').replace('if(id%3==1){for(let y of [120,172,224])rect(0,y,256,22,trim)}',"""rect(0,0,256,84,'#110d24aa');rect(0,84,256,6,trim)
 if(arm){rect(0,223,256,137,'#16132c');rect(0,237,256,7,trim)}
 for(let j of [-1,1])for(let y of [111,260,386])path([[128+j*128,y],[128+j*55,y+26],[128+j*128,y+9]],'#130f2733',6)""").replace("rect(178,198,41,36,trim);rect(188,206,21,19,base)","path([[199,166],[224,207],[199,246],[174,207],[199,166]],trim,7);rect(196,190,6,34,trim)").replace('0x54202a','0x622433').replace('0x261929','0x191526')
s=s[:s.index(' ball(hair,0,.14')] + """
 let long=id%4==0, flip=id%2?-1:1
 ball(hair,0,.095,-.125,2.01,1.11,1.76,shade)
 function tuft(a,b,d,w,k=0){
 let curve=new T.QuadraticBezierCurve3(...[a,b,d].map(v=>new T.Vector3(...v))),pos=[],idx=[]
 for(let n=0;n<=9;n++){
 let u=n/9,v=curve.getPoint(u),t=curve.getTangent(u),x=new T.Vector3(-t.y,t.x,0).normalize(),z=new T.Vector3().crossVectors(t,x),r=w*(.005+Math.pow(sin(.38+u*2.76),.8))*(1-u*.4)
 for(let m=0;m<9;m++){
 let a=m*2*PI/9,b=v.clone().addScaledVector(x,r*cos(a)).addScaledVector(z,.69*r*sin(a))
 pos.push(flip*b.x,b.y,b.z)
 let l=n*9+m,h=n*9+(m+1)%9
 if(n)idx.push(l-9,h-9,l,l,h-9,h)
 }}
 let geo=new T.BufferGeometry();geo.setAttribute('position',new T.Float32BufferAttribute(pos,3));geo.setIndex(idx);geo.computeVertexNormals()
 add(hair,new T.Mesh(geo,new T.MeshStandardMaterial({color:new T.Color(shade).multiplyScalar(1+k*.09),side:T.DoubleSide,roughness:.48})),0,0,0)
 }
 for(let j of [-1,1]){
 for(let m=0;m<4;m++)tuft([.39*j,.47,-.48+m*.27],[1.16*j,.24,-.55+m*.38],[(.91+.07*sin(m))*j,long?-1.5+.17*m:-.78+.08*m,-.67+m*.41],.38,m)
 if(long)tuft([.63*j,.31,-.24],[1.36*j,-.68,-.6],[1.31*j,-1.72,-.21],.49)
 }
 for(let m=-3;m<=3;m++){
 let x=m*.245,y=[-.54,-.23,-.09,-.35,-.16,-.26,-.59][m+3]
 tuft([-.25+x*.5,.48,.16],[x-.23,.52+.09*sin(m),.88],[x+.14,y,.81-.018*m*m],.28+.05*cos(m),m+2)
 }
 if(id%4==1)for(let m=-2;m<=2;m++)tuft([m*.3-.18,.14,.15],[m*.33,.76,.42],[m*.35+.42,.8+.17*sin(m*3.8),-.16],.35,m)
 if(id%4==3)ball(hair,0,.52,-.61,1.24,1.23,1.24,shade)
 if(id%4==2)for(let m=-2;m<=2;m++)ball(hair,m*.35,.45,.13,.67,.73,.84,shade)
""" + s[s.index(' g.traverse'):]
P('rig.txt').write_text(s)
