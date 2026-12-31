s=open('shots.js',encoding='utf8').read()
def r(a,b):
    global s
    assert a in s,a
    s=s.replace(a,b)
r("full({...toss,A0:[1.3,.1,.7,1.4]})","full({...toss,A0:[.7,.1,.6,1.2],A1:[2.4,.9,0,.2]})")
r("let g=grip(a,0);put(extras[0],g.x+.3,g.y+.35,g.z+.3,-.6,0,.2,1.6)","let g=here(a,-.3,.1,1.7);put(extras[0],g.x,g.y,g.z,-.9,0,.2,1.5)")
r("gx:-PI/2+.9*h*(n-1||.6)","gx:n==1?-.3+.2*h:-PI/2+.9*h*(n-1||.6)")
r("quake=.05;C(2.4-3*u,8.6,11.4,0,3,-.2,13.6","HL(V(0,6,5),7,0xffd2a0);quake=.05;C(2.4-3*u,8.2,11.4,0,3.5,-.2,11.8")
r("p=nell(-.2,4.1,.9,'grit'","p=nell(-1.7,2.6,.9,'grit'")
r("let P=here(p,.5,1,1.75)","let P=here(p,.4,.1,1.75)")
r("lerp(-2.2,-.1,E(.05,.8))","lerp(-2.2,-.95,E(.05,.8))")
r("cast[MU].contact.visible=u>.6;if(u<.66)C(","cast[MU].contact.visible=false;C(")
r(";else C(5.4,2.2,z+4.6,0,2.2,z+1.6,7.4,-.06)","")
r("P=here(m,1.95,-.3,1.5)","P=here(m,1.95,-.6,1.55)")
r("grab(p,1,here(m,.25,.55,2.35),.9)","grab(p,1,here(m,1.7,.1,2.3),.95)")
r("-2.3,1.2,1.25,","-2.2,1,1.8,");r("2.4,.9,-1.3,","2.2,.8,-1.8,");r("0,-4,1.45,","0,-4,1.8,");r("-3.4,-7,1.2,","-3.4,-7,1.8,");r("3.4,-7,-1.2,","3.4,-7,-1.8,")
r("[a,{...framePose(1.4,1,.2)","[a,{...framePose(1.5,.5,-.2)")
open('shots.js','w',encoding='utf8').write(s)
