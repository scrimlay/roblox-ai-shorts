from pathlib import Path as P
s='\n'.join(P('../zenith/film.js').read_text().splitlines()[:459])
s=s.replace('gaze=0','gaze=0,tint=0').replace('blink,gaze]','blink,gaze,tint]').replace("'#693020'","['#bb6005','#727c92','#24767b','#377444','#395cca'][tint]").replace("'#ffb03b'","['#fff335','#dae4ef','#75fff7','#85ff61','#80bfff'][tint]").replace('96+j*37','96+j*40').replace('shock?8:13','shock?10:13').replace('1.66,1.1','1.73,1.14').replace("if(mode=='scared')","if(tint<2)for(let [x,y] of [[12,20],[21,17],[18,24],[-17,21]])dot(x,y,1.35,1.3,'#98493399');if(mode=='scared')")
s=s.replace('0x44202a,0x191827,0x80401e','0x371a20,0xa44217,0xccc1bb').replace('#ae0a26','#006b70').replace('#234180','#b13f21').replace('#139860','#311942').replace('let map=paint(256,512,c=>{','let map=paint(512,1024,c=>{c.scale(2,2);')
s=s.replace(' let shade=c.createLinearGradient(0,0,0,512)',P('tailor.js').read_text()+'\n let shade=c.createLinearGradient(0,0,0,512)')
s=s.replace('if(id%4==1)for','''if(id==0){
 for(let j of [-1,1]){
 for(let k=0;k<5;k++)tuft([j*.71,.36,-.35],[j*(1.38+k*.08),.56-k*.12,-.64],[j*(1.27+.21*sin(k)),-1.56-.1*k,-.49+.16*k],.29,k)
 for(let k=0;k<5;k++)ball(hair,j*(.92+.115*cos(k*1.257)),.05+.115*sin(k*1.257),.62,.19,.19,.12,0xff5941)
 ball(hair,j*.92,.05,.71,.14,.14,.1,0xffd26b)
 }}
 if(id==2){for(let j of [-1,1])tuft([0,.3,.1],[j*.92,1.2,.38],[j*1.28,.81,-.4],.47)
 add(h,new T.Mesh(new T.TorusGeometry(.267,.024,8,36),new T.MeshStandardMaterial({color:0xfdd073,metalness:.46})),.36,-.02,.777)
 for(let k=0;k<11;k++)ball(h,.62+.03*sin(k),-.02-.064*k,.78,.04,.063,.04,0xe9b138)}
 if(id%4==1)for''')
P('film.js').write_text(s+'\n'+P('scene.js').read_text())
