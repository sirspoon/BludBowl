// Refreshes halftime-demo.html from index.html: the sound effects and music (between /*AU*/ and /*AU-END*/), the replay scenery
// (/*BD*/ to /*BD-END*/) and the cheerleaders with the half-time show (up to the match intro). Run: node build-halftime-demo.js
const fs = require('fs'), path = require('path');
const dir = __dirname, src = fs.readFileSync(path.join(dir, '../../index.html'), 'utf8'), file = path.join(dir, 'halftime-demo.html');
let ht = fs.readFileSync(file, 'utf8');
const fnEnd = from => { const a = src.indexOf(from); const b = src.indexOf('\n        }\n', a); return src.slice(a, b + 11); };
const au0 = src.indexOf('        // ---------- Sound effects (synth'), au1 = src.indexOf('_force: k => { if (run) run.el.next = k; } };', au0);
const au = src.slice(au0, src.indexOf('\n', au1 + 10) + 1) + '        })();\n';
const bd = "        let clashBg = { key: '', cv: null };\n        const PITCH = { style: 'altdorf', tex: null, seed: 1 };\n" + fnEnd('        function clashBackdrop(');
const c0 = src.indexOf('        // ---------- Cheerleaders and the half-time show'), c1 = src.indexOf('        // ---------- The match intro', c0);
const between = (s, a, b, mid) => { const i = s.indexOf(a), j = s.indexOf(b, i); if (i < 0 || j < 0) throw new Error('marker missing: ' + a); return s.slice(0, i + a.length) + '\n' + mid + '\n' + s.slice(j); };
ht = between(ht, '/*AU*/', '/*AU-END*/', au);
ht = between(ht, '/*BD*/', '/*BD-END*/', bd);
const h0 = ht.indexOf('        // ---------- Cheerleaders and the half-time show'), h1 = ht.indexOf('        // ---------- The match intro', h0);
ht = ht.slice(0, h0) + src.slice(c0, c1) + ht.slice(h1);
const ver = (src.match(/id="app-version"[^>]*>(v[\d.]+)</) || [])[1];
if (ver) ht = ht.replace(/This is the show in v[\d.]+ of the game/, `This is the show in ${ver} of the game`);
fs.writeFileSync(file, ht);
console.log('halftime-demo.html rebuilt', ver || '');
