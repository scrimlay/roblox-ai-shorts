from pathlib import Path
def mod(name,*pairs):
 p=Path(name)
 s=p.read_text(encoding='utf-8-sig')
 for a,b in pairs:
  assert a in s,a
  s=s.replace(a,b)
 p.write_text(s,encoding="utf-8")
mod("run.cjs",("start cast set props edit'","start cast set props edit plot driver'"))
p=Path('captions.py')
p.write_text(''.join(l.replace('510,1450','512,1360') for l in p.read_text().splitlines(True) if not l.startswith('ass+=line(')))
mod("edit.js",("arm:[1.08,1.27]","y:k>0?.49:0,arm:[1.08,1.27]"),("arm:[.2,1.32]","arm:[.2,.43]"),("arm:[1.51,.09]","arm:[.29,.09]"),("A(1,.2,-1.41","A(1,.2+(i==23||i==30?.23:0),-1.41-(i==23||i==30?3.9*(1-E(.47,.984,open)):0)"),("i==23?1.54*(1-open):i==30?1.5*open:0","i==23||i==30?1.53*pulse(.45,.76,1,open):0"),("1.69,.01,3.59,-1,8.34","1.69,.01,3.59,-1,8.34"))
mod("props.js",("storm.visible=false;","coins.children.forEach((o,k)=>{o.visible=true;o.position.set(k<5?0:k==5?.46:-.32,k<5?.09*k:0,k<5?0:.36)})\n storm.visible=false;"))
