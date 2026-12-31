set -eu
cat _head.js _words.js _s.js _tail.js > shots.js
node --check shots.js
