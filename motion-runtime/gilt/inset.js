const reflectionRT=new T.WebGLRenderTarget(768,768,{samples:4})
const portal=mesh(vial,0,0,.362,new T.CircleGeometry(.312,72),new T.MeshBasicMaterial({map:reflectionRT.texture,transparent:true}),false)
function memory(){
 const v=E(.06,.44)
 C(.46+v*.41,4.88+v*1.58,9.74+v*1.42,0,3.53,0,9.24+1.04*v+35.1*v**4)
 cam.aspect=1;cam.updateProjectionMatrix();r.setRenderTarget(reflectionRT);r.render(s,cam)
 cam.aspect=W/H
 setup(times[33]-.002);plot()
 let p=vial.position
 portal.visible=true;portal.material.opacity=E(0,.162,uMem)
 C(p.x,p.y+.05,p.z+3.32,p.x,p.y,p.z,1.37-1.17*v,-.03*(1-v),2.967)
 jar.glint.material.opacity=.42*(1-v)
 fx.flash.value=.145*E(.88,1,v)
}
let uMem=0
