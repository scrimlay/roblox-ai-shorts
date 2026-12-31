from pathlib import Path
import re
p=Path('people.js');s=Path('../glow/people.js').read_text('utf-8-sig')
for k,v in zip(['skin:','top:','leg:','boot:','hairCol=','sizes='],["'#ffb579','#da925f','#f5a367','#844830'","'#108f9b','#59349b','#cc5026','#b63455'","'#197784','#41245e','#263350','#212c43'","'#ffc24a','#917aba','#924427','#29182b'",'0x9b3114,0xe7ded9,0x76240c,0x241621','.76,.95,1,.91']):
 s=re.sub('('+k+r'\[[^\]]+)',r'\g<1>,'+v,s,count=1)
s=s.replace('length:15','length:19').replace('warm[id]);','warm[id]||amber);heart.visible=false;').replace('old=id==1\n','old=id==1||id==16&&!(i>=46&&i<=58)\n').replace('key=[id,','key=[id,i>=46&&i<=58,').replace('if(id==2||id==12','if(id==15||id==17)for(let m of [0,1,2])dot(c,m*8-8,25+m%2*4,2,2,"#a3462b");if(id==2||id==12').replace('let e=shock?1.16','if(shock)dot(c,0,1,19,23,"#fff");let e=shock?1.23')
s=s.replace(' let g=c.createLinearGradient(0,0,0,512)',""" if(id>=15){
 let trim=id==15?'#a6ffeb':id==16?'#f9baff':'#ffcd76'
 if(id==15)for(let y=18;y<(leg?330:arm?355:510);y+=65)R(0,y,w,15,trim)
 if(arm)R(0,345,w,34,trim)
 if(!arm&&!leg&&front){L('M114 0L256 139L398 0M256 139V512',trim,22);buttons(256,[174,272,370,468],gold);pocket(340,209,116,110,trim)
 if(id==15){dot(c,395,233,43,56,'#161835');dot(c,395,248,34,38,'#fff');for(let j of [-1,1])dot(c,395+j*16,208,5,5,'#fff');fill(c,'M378 222h34l-17 14Z',gold)}
 if(id==16){R(0,370,w,47,trim);for(let x of [56,150,383])dot(c,x,144,14,14,gold)}}}
 let g=c.createLinearGradient(0,0,0,512)""")
s=s.replace(' const cap=()=>shell(root,col)',""" const cap=()=>shell(root,col)
 if(id>=15){cap()
 for(let k=0;k<17;k++){let a=1+k*.27;S([[0,.72,0],[sin(a)*.65,.56,cos(a)*.65],[sin(a)*.79,.04,cos(a)*.79],[sin(a)*.76,id==17?-1.18:-.38,cos(a)*.76]],.2)}
 for(let k=-3;k<=3;k++){let x=k*.17;S([[.29,.65,0],[x+.18,.79,.4],[x,.61,.7],[x-.16,.34-.07*cos(k),.69]],.18)}
 if(id==15)for(let j of [-1,1]){ball(root,j*.79,.51,0,.46,.51,.5,0xffbd29);for(let k=-2;k<=2;k++)S([[j*.8,.54,0],[j*1.12,.7,k*.135],[j*1.18,.19,k*.17],[j*1.04,-.23+k*.08,k*.16]],.23)}
 if(id==16){ball(root,0,.89,-.24,1.12,.92,1,col);cyl(root,0,.72,-.24,.55,.12,brass)}
 if(id==18)ball(root,0,.57,0,1.9,1.05,1.76,col)
 }""")
p.write_text(s,encoding='utf8')
