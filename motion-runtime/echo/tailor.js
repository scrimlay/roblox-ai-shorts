if(id<3&&!leg){
const brass='#ffd686',deep='#170f24',silk=['#087377','#ba381d','#2b1739'][id]
let bottom=arm?342:512
rect(0,0,256,bottom,silk)
for(let k=0;k<bottom;k+=4)rect(0,k,256,1,'#ffffff10')
for(let x=0;x<256;x+=24)for(let y=0;y<bottom-24;y+=43)path([[x,y],[x+11,y+20],[x,y+40],[x-11,y+20],[x,y]],'#ffe6b817',1.6)
function disk(x,y,r,col){c.fillStyle=col;c.beginPath();c.ellipse(x,y,r,arm?r:r*1.86,0,0,7);c.fill()}
if(arm){
rect(0,236,256,106,deep)
for(let y of [38,51,236,321])rect(0,y,256,6,brass)
for(let x=0;x<256;x+=64)path([[x,282],[x+32,254],[x+64,282],[x+32,310],[x,282]],brass,3)
}else{
rect(0,436,256,57,deep);rect(0,442,256,3,brass)
if(front){
for(let j of [-1,1]){
let x=128+j*115
for(let k=0;k<4;k++)path([[x,202+62*k],[x-j*63,290+k*46],[x,220+k*62]],'#150d2244',6)
path([[128+j*87,0],[128+j*52,120],[128,204]],deep,36)
path([[128+j*87,0],[128+j*52,120],[128,204]],brass,4)
for(let k=0;k<3;k++)disk(128+j*27,255+62*k,5,brass)
}
rect(125,182,5,252,deep)
disk(128,465,17,brass);disk(128,465,11,deep)
if(id==1){rect(0,0,256,90,'#ffc451');path([[0,61],[128,126],[256,63]],'#ffab28',55)}
else{disk(128,171,21,brass);disk(128,171,16,id?'#cf1137':'#17bfab');disk(122,160,5,'#fff')}
if(!id)for(let k=0;k<6;k++)disk(196+13*cos(k*1.047),297+24*sin(k*1.047),7,'#ff7156')
}}
}

