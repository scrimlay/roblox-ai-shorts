# proof frames at given times, split over three browsers; contact sheets of 12
rm -rf proof; mkdir proof
node - "$1" "$2" <<'J'
const fs=require('fs'),c=require('./cuts.json');let L=[];const f=eval(process.argv[2]||'[.55]');for(let i of process.argv[3]?process.argv[3].split(','):Array(55).keys())for(let u of f)L.push([i,u,c[i]+(c[+i+1]-c[i])*u]);
fs.writeFileSync('_L.json',JSON.stringify(L));
J
node proof.cjs && cd proof && for k in 0 1 2 3 4 5 6 7 8 9 10 11 12 13 14; do [ -e s$k-00.jpg ] && ffmpeg -v error -y -framerate 1 -i s$k-%02d.jpg -vf "scale=330:-1,tile=6x2" -frames:v 1 sheet$k.jpg; done; ls sheet*
