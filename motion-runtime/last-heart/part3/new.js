let dad=actor('Leo')
function age(a){
for(let o of a.h.children)if(o.position.y>.73||Math.abs(o.position.x)>.84)o.visible=false
for(let j of [-1,1]){
shape(a.h,j*.35,.016,.83,.63,.46,.044,0x152443,.09);shape(a.h,j*.35,.016,.86,.54,.37,.04,0xffcb98,.08)
a.eyes[j<0?0:1].position.z=.91
shape(a.h,j*.7,-.4,.56,.23,.77,.33,dark)
}
shape(a.h,0,-.637,.666,1.52,.26,.31,dark)
shape(a.h,0,.024,.821,.21,.054,.06,dark)
for(let i=-2;i<=2;i++)ball(a.h,i*.35,.74-.055*i*i,.37,.63,.61,.95,dark)
}
age(fake);age(dad)
let board=group(s)
shape(board,0,0,0,3.26,1.57,.13,0xffedc1)
for(let j of [-1,1])shape(board,j*1.58,0,.04,.31,.59,.35,0xffba84)
let lamp=light(s,0,3,2,0x82edff,0)
let pane=group(kitchen,0,2,-3.3);shape(pane,0,0,0,5,4,.1,0x161d40);shape(pane,0,0,.09,4.75,3.78,.09,0x063895,0,true)
let orb=ball(pane,0,.41,.18,1.67,1.67,1.67,white,true)
for(let j of [-1,1])shape(pane,1.41*j,0,.2,.09,4,.13,0x425d87)
let ring=add(s,new T.Mesh(new T.TorusGeometry(1.34,.032,8,64),new T.MeshBasicMaterial({color:0x6bfaff})))

