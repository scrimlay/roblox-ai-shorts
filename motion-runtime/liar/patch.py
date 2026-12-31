import re
s=open('people.js',encoding='utf8').read()
def arr(name,a,b,c):
    global s
    m=re.search(r"\b"+name+r":?=?\[('#[^\]]*)\]",s);L=m.group(1).split(',');assert len(L)==17
    L[15],L[16]=f"'{a}'",f"'{b}'";L.append(f"'{c}'");s=s[:m.start(1)]+','.join(L)+s[m.end(1):]
arr('skin','#ffd2ad','#f6bd95','#ffc9a8');arr('top','#3f8f6a','#b79ad6','#fbf7ee');arr('leg','#36507e','#5a3f7a','#fbf7ee');arr('boot','#e0382f','#f08aa8','#1a1620')
s=s.replace('0x17131c,0x1d1714]','0xf0661c,0x7b3fc0,0xf4f1ea]').replace(',.76,1.06]',',.76,1.04,1.1]').replace('length:17','length:18')
s=s.replace('if(id==16)for(let y=0;y<390;y+=26)','if(id==99)for(let y=0;y<390;y+=26)')
out=[];skip=False;gi=0
new_cloth=""" if(id==15){for(let y=0;y<390;y+=64)R(0,y,512,30,'#f3e6c4');R(0,470,512,42,'#2f6d50')}
 if(id==16){for(let y=0;y<512;y+=22)L(`M0 ${y}h512`,'#a486c6',4);if(front){R(96,150,320,362,'#17a398');R(110,164,292,340,'#1fb8ab');R(150,60,26,100,'#17a398');R(336,60,26,100,'#17a398');R(176,300,160,120,'#17a398');L('M176 300h160','#ffd45c',7);dot(c,256,226,26,26,'#ffd45c');dot(c,256,226,11,11,'#ff7a5a');R(420,60,70,64,'#e58a5a');L('M424 64h62v56h-62Z','#fff2c8',4)}else{R(120,90,110,96,'#7fb8d8');L('M126 96h98v84h-98Z','#fff2c8',5);R(0,330,512,30,'#17a398')}}
 if(id==17){if(front){fill(c,'M150 0L256 250L362 0Z','#c9252f');fill(c,'M205 0L256 190L307 0Z','#fff');fill(c,'M232 10L256 40L280 10L276 150L256 185L236 150Z','#e0a52c');L('M150 0L256 250L362 0','#d8d0c0',8);buttons(256,[300,380,450],gold);fill(c,'M0 40L90 0L512 420L512 512L440 512Z','#c9252fdd');dot(c,392,350,40,40,'#ffc84f');dot(c,392,350,24,24,'#fff1b0')}else R(0,470,512,42,'#e9e2d2')}
"""
for ln in s.split('\n'):
    if ln.startswith(' if(id==15)') or ln.startswith(' if(id==16)'):
        gi+=1
        if gi==1: out.append(new_cloth.rstrip('\n'))
        skip = gi in(3,4);continue
    if skip and (ln.startswith(' return') ): skip=False;out.append('/*GROOM*/')
    if skip: continue
    out.append(ln)
s='\n'.join(out)
groom=""" const curl=(p,x,y,z,w,k)=>{let o=mesh(p,x,y,z,curlGeo,mat(rgb(col).multiplyScalar(.72+.5*abs(sin(k*7.3))),.85));o.scale.setScalar(w);o.rotation.set(k,k*2,0);return o}
 if(id==15){cap();for(let k=0;k<130;k++){let y=1-2*(k+.5)/130,a=k*2.39996,q=sqrt(1-y*y),x=q*sin(a),z=q*cos(a);if(y<-.8||(z>.05&&y<.4)||(z>-.1&&abs(x)<.5&&y<.2))continue;curl(root,x*1.42,.38+y*1.18,z*1.05-.32,.62+.22*abs(sin(k*3.1)),k)}for(let k=0;k<9;k++){let a=(k-4)*.24;curl(root,sin(a)*.78,.62+.08*(k%2),cos(a)*.74,.4,k)}
 for(let j of [-1,1]){let b=ball(root,j*.95,.95,.55,.5,.36,.2,0x25b8c9);b.rotation.z=j*.5;ball(root,j*.95,.95,.66,.15,.15,.12,0xffe25c)}}
 if(id==16){cap();for(let k=0;k<13;k++){let a=1.0+k*(TAU-2)/12;S([[sin(a)*.6,.5,cos(a)*.6],[sin(a)*.82,.2,cos(a)*.82],[sin(a)*.8,-.3,cos(a)*.8]],.18)}
 for(let k=0;k<7;k++){let R0=[.86,.92,.88,.78,.64,.46,.26][k],o=mesh(root,.03*sin(k),.55+k*.3,-.1-.02*k,new T.TorusGeometry(R0*.62,R0*.42,10,26),mat(rgb(col).multiplyScalar(k%2?1.25:.9),.6));o.rotation.x=PI/2;o.rotation.y=.08*sin(k*2)}
 for(let k=0;k<7;k++){let a=(k-3)*.26;S([[sin(a)*.5,.62,cos(a)*.6],[sin(a)*.75,.5,cos(a)*.78],[sin(a)*.8,.34,cos(a)*.76]],.17)}
 let pn=beam(root,[-1.0,1.5,.1],[.95,1.1,.35],.07,0xffd45c);ball(root,-1.0,1.5,.1,.24,.24,.24,0xff5a7a)}
 if(id==17){for(let j of [-1,1])for(let k=0;k<5;k++){let a=j*(1.4+k*.32);S([[sin(a)*.66,.35,cos(a)*.66],[sin(a)*.8,.1,cos(a)*.8],[sin(a)*.84,-.18,cos(a)*.84]],.18)}
 for(let j of [-1,1])S([[0,-.12,.72],[j*.25,-.17,.82],[j*.55,-.1,.74],[j*.86,.12,.6],[j*.78,.3,.58]],.13)
 hat=G(head,0,.26,-.05);let h=mat(0xfffaf0,.55),tall=cyl(hat,0,1.75,0,.76,3.2,h,.88);cyl(hat,0,.16,0,1.2,.1,h);cyl(hat,0,.42,0,.8,.36,0xc9252f,.81);cyl(hat,0,3.36,0,.9,.1,0xe8b13a,.9);let b=ball(hat,0,.44,.79,.34,.34,.12,brass)}
"""
assert '/*GROOM*/' in s
s=s.replace('/*GROOM*/',groom.rstrip('\n'))
s=s.replace("if(id==13){c.lineWidth=4","if(id==15)for(let[a,b]of[[8,25],[16,29],[23,24],[14,21]])dot(c,a,b,2,2,'#d9763a');if(id==17&&j==1){c.lineWidth=4.5;c.strokeStyle='#d99a2b';c.beginPath();c.ellipse(0,0,21,22,0,0,TAU);c.stroke();stroke(c,'M14 17Q26 40 40 44','#d99a2b',2.4)}\n if(id==13){c.lineWidth=4")
s=s.replace("id==2||id==12||id==14)for","id==2||id==12||id==14||id==16)for")
open('people.js','w',encoding='utf8').write(s);print(gi,s.count('id==15'),s.count('id==16'),s.count('id==17'))
b=open('base.js',encoding='utf8').read();b=b.replace('snowM=mat(0xb8503a,.85)','snowM=mat(0xf2f7ff,.9)');open('base.js','w',encoding='utf8').write(b)
t=open('timeline.py',encoding='utf8').read()
P="0:.3,1:.55,2:.45,3:.5,4:.5,5:.9,6:.35,7:.4,8:.35,9:.3,10:.7,11:.6,12:.35,13:.3,14:.6,15:.6,16:.3,17:.3,18:.1,19:.9,20:.5,21:.7,22:.9,23:.8,24:.6,25:.5,26:.5,27:.6,28:1.0,29:.4,30:.4,31:.6,32:.6,33:.6,34:.7,35:.8,36:.9,37:.7,38:.6,39:.4,40:.9,41:.6,42:.6,43:.8,44:.8,45:.6,46:.4,47:.7,48:1.5,49:1.3,50:.7,51:.9,52:.3,53:.9,54:3.0"
t=re.sub(r'pause=\{.*?\}','pause={'+P+'}',t).replace("if b['who']=='d':x=np.interp(np.arange(0,len(x),.86)","if b['who']=='y':x=np.interp(np.arange(0,len(x),.93)")
open('timeline.py','w',encoding='utf8').write(t)
