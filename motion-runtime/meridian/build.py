from pathlib import Path as P
s=P('../solstice/film.js').read_text()
s=s.replace('window.frame=t=>',P('world.js').read_text()+'\nwindow.frame=t=>').replace('dome.position.copy(cam.position)\n\nr.render(s,cam);',P('acting.js').read_text()+P('direct.js').read_text()+'\n')
s=s.replace('0x622433','0x44202a').replace('0x191526','0x191827').replace('.28+.05*cos(m)','.243+.072*cos(m*3.4)').replace('x-.23,.52+.09*sin(m),.88','x-.24+.12*sin(m*3.4),.54+.16*sin(m*1.7),.87').replace('x+.14,y,.81','x+.07+.11*cos(m*2),y+.052*sin(m),.84').replace('if(id%4==1)for','''for(let j of [-1,1]){
 tuft([.15*j,.41,.31],[.69*j,.82,.39],[j*1.22,.22,.25],.24,4)
 tuft([.43*j,.24,.34],[.94*j,.52,.42],[j*1.12,-.28,.55],.19,1)
 tuft([.42*j,.19,.18],[1.01*j,.25,.37],[j*1.14,-.63,.32],.18,2)
 }
 if(long){for(let k=-2;k<=2;k++)tuft([0,.45,-.45],[k*.47,1.57,-1.26],[k*.38,-1.38,-1.32],.45,k+2)}
 if(id%4==1)for''').replace('m*.35+.42,.8+.17*sin(m*3.8)','m*.35+.48,.85+.29*sin(m*2.5)')
s=s.replace(' let shade=c.createLinearGradient','''
 if(!leg){
 let ink='#14172b',accent=id%2?'#9ae9ff':'#ffd797'
 if(arm){
 rect(0,0,256,219,color);rect(0,184,256,150,ink)
 for(let y of [44,60,189,318])rect(0,y,256,6,accent)
 for(let j=0;j<3;j++)path([[0,85+j*23],[128,120+j*23],[256,85+j*23]],accent,7)
 rect(0,340,256,172,skin)
 }else{
 rect(0,0,256,512,ink)
 for(let j of [-1,1]){
 c.save();c.translate(128,0);c.scale(j,1)
 c.fillStyle=color;c.fill(new Path2D('M128 0L26 0L33 114L12 442L128 493Z'))
 path([[84,0],[41,146],[12,225],[30,96],[8,28]],'#0b0c1e88',27)
 path([[78,0],[38,146],[14,214],[22,420],[128,468]],accent,5)
 for(let y of [244,292,340]){path([[16,y],[95,y-19],[128,y-44]],'#090b2044',16);path([[16,y],[95,y-19],[128,y-44]],'#fffeee55',3)}
 rect(47,420,60,53,'#422531');rect(47,424,60,12,accent)
 c.restore()
 }
 rect(0,457,256,33,'#29182b')
 if(front){rect(99,451,58,46,accent);rect(107,460,42,28,ink)
 c.fillStyle=accent;c.fill(new Path2D('M128 52L156 117L128 182L100 117Z'))
 c.fillStyle=id%2?'#289ce9':'#f81e46';c.fill(new Path2D('M128 66L147 117L128 163L109 117Z'))
 for(let y of [255,303,351])rect(122,y,12,19,accent)}
 }
 }
 let shade=c.createLinearGradient''').replace('#b21034','#ae0a26').replace('#17264a','#234180')
s=s.replace('0xffc287,2.1','0xffc994,3.4').replace('0xc65f3e','0xb68665').replace('0xdceaff,0xe4b29c,.92','0xdbedff,0xf2ced1,1.06')
P('film.js').write_text(s)

s=s.replace('function expression(mode,mouth=0,blink=false)','function expression(mode,mouth=0,blink=false,gaze=0)').replace('id=[mode,mouth,blink]','id=[mode,mouth,blink,gaze]').replace('let r=shock?8:13','c.translate(gaze*4*j,0);let r=shock?8:13').replace("let iris=c.createLinearGradient","let iris=c.createLinearGradient")
s=s.replace("if(!leg){\n let ink","if(!leg&&id<4){\n let ink").replace("let trim=['#ffda62'","let trim=['#ffda62'").replace("let anxious=['sad'","let anxious=['sad'")
s=s.replace("let tilt=anxious?.28:angry?-.39:smirk?j*.2:-.09","let tilt=anxious?.28:angry?-.39:smirk?j*.2:mode=='happy'?.11:-.04")
s=s.replace("a.mask.material.map=expression(mode,mouth,a.eyes[0].scale.y<.3)","a.mask.material.map=expression(mode,mouth,a.eyes[0].scale.y<.3,([6,7,8,16,17,18,28,30,31,44,45,49,50,51,52,55,56,59,62].includes(i)?(f?1:-1):0))")
s=s.replace('sun.position.set(-7,7,5)','sun.position.set(-8,6.2,5)').replace('0xffc994,3.4','0xffd694,3.75').replace('0xffb976,64','0xffb976,31').replace('0xffdfc4','0xffe4cf')
s=s.replace("if(i==8){\n let a=S(.24,.6)","if(i==8){\n let a=S(.24,.6)")
P('film.js').write_text(s)
