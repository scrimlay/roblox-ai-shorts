set -e
mkdir -p proof
node - "$1" "$2" <<'J'
const fs=require('fs'),c=require('./cuts.json');let L=[];const f=eval(process.argv[2]||'[.45]');for(let i of process.argv[3]?process.argv[3].split(','):Array(45).keys())for(let u of f)L.push([i,u,c[i]+(c[+i+1]-c[i])*u]);
fs.writeFileSync('_L.json',JSON.stringify(L));
J
node proof.cjs
python tile.py
