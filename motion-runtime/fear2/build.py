a=open('shots-codex1.js',encoding='utf8').read()
i=a.index('const S=[');j=a.rindex('\n]\nfunction pre')
open('shots.js','w',encoding='utf8').write(a[:i]+open('_head.js',encoding='utf8').read()+a[i:j].rstrip()+'\n'+open('_tail.js',encoding='utf8').read().rstrip()+a[j+2:])
