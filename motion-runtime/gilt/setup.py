from pathlib import Path as P
p=P('run.cjs');s=p.read_text(encoding='utf-8-sig')
s=s[:s.index("let all=")].replace("res.end('<script type=importmap>", "res.end('<script>window.w='+(+process.env.W||540)+'</script><script type=importmap>").replace("timeout:6000","timeout:30000").replace("let f=path.basename(req.url);","let f=path.basename(req.url);if(f==='film.js'){res.setHeader('Content-Type','text/javascript');return res.end((process.env.FILES||'start cast set props edit').split(' ').map(x=>fs.readFileSync(x+'.js','utf8')).join('\\n'))}")
p.write_text(s)
