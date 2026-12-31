s=open('shots.js',encoding='utf8').read()
def r(a,c,n=1):
    global s
    assert s.count(a)==n,(s.count(a),a);s=s.replace(a,c)
r("tint(.8);key.position.set(-1,6,3)","tint(1);key.position.set(-1,6,3);bounce3(0xffc890,34,[-2.6,5.4,3.4])")
r("tint(.8);key.position.set(-1,6,4);let k=cut3()","tint(1);key.position.set(-1,6,4);bounce3(0xffc890,46,[-3,5.4,4.4]);let k=cut3()")
r("wait1(0);C(-.1,2.9,8.2,-.1,3.6,-7,11.6,","wait1(0);bounce3(0xffd9a8,70,[1,4,-1.5]);C(.2,2.9,8.2,.2,3.4,-7,13.2,")
r("reach(cast[1],1,P)\n let c=","reach(cast[1],1,P);hung.forEach(g=>g.visible=g.position.z<mz-3||g.position.z>mz+7)\n let c=")
open('shots.js','w',encoding='utf8').write(s)
p=open('people.js',encoding='utf8').read();a="y=mat(0xffc91c,.5),dk=mat(0xe09a0c,.6)";assert a in p
open('people.js','w',encoding='utf8').write(p.replace(a,"y=mat(0xffc91c,.95),dk=mat(0xe09a0c,.95)"))
