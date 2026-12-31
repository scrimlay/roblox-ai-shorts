from pathlib import Path
a=Path('revise.py').read_text(encoding='utf-8-sig')
exec(a[:a.index('mod("run.cjs')])
mod('inset.js',('9.24-1.22*v','9.24+1.04*v+35.1*v**4'),('.44*E(.88,1,v)','.145*E(.88,1,v)'),('.46,4.88,9.74','.46+v*.41,4.88+v*1.58,9.74+v*1.42'))
mod('edit.js',('fx.flash.value=.44*pulse(.43,.44,.53)','fx.flash.value=.145*pulse(.43,.44,.53)'))
mod('plot.js',('p.y+=.699;p.z+=.09','p.y+=.699;p.z+=.09+.536*(1-reach)'),
 ("else if(u<.65)C(.32+1.08*hit,6.34,7.91,-1.27+.84*hit,4.05,.72,10.42-1.47*hit,.14-.27*hit+.06*sin(t*66)*pulse(.37,.45,.61))","""else if(u<.267)C(.32+1.08*hit,6.34,7.91,-1.27+.84*hit,4.05,.72,10.42-1.47*hit,.14-.27*hit)
 else if(u<.65)C(.13,9.14,3.04,-.48+.86*back,4.03,.86,6.19+.97*back,.22-.27*hit+.06*sin(t*66)*pulse(.37,.45,.61))"""),
 ("key.intensity=1.34+1.67*e","key.intensity=.65+1.93*e"),
 ("let p=world(b.hand[0]);p.y+=.718","let p=world(b.hand[0]);p.y+=.718;p.z+=.33*(1-reach)"))

