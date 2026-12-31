cat _head.js _nye.js _s.js ../stone/_tail.js > shots.js
sed -i 's/setup(time);window.steps={};S\[i\]()/setup(time);window.steps={};fwN=0;OL.intensity=0;slateM.color.set(0xe6eeff);S[i]()/' shots.js
node --check shots.js
