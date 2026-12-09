const c = require(__dirname + '/cheer.json'); delete c.PYR;
const used = new Set(); Object.values(c).flat().flat().join('').split('').forEach(ch => used.add(ch));
if (used.has('`') || used.has('-')) throw 'tick used';
const enc = g => g.join('').replace(/(.)\1{3,}/g, m => { let out = ''; let n = m.length; while (n > 0) { const k = Math.min(n, 35); out += k >= 4 ? '`' + m[0] + k.toString(36) : m[0].repeat(k); n -= k; } return out; });
const dec = s => { const o = s.replace(/`(.)(.)/g, (m, ch, n) => ch.repeat(parseInt(n, 36))); const g = []; for (let i = 0; i < 32; i++) g.push(o.slice(i * 32, i * 32 + 32)); return g; };
const out = {};
const diff = (g, b) => g.map((r, y) => [...r].map((ch, x) => ch === b[y][x] ? '-' : ch).join(''));
const undiff = (g, b) => g.map((r, y) => [...r].map((ch, x) => ch === '-' ? b[y][x] : ch).join(''));
for (const [k, v] of Object.entries(c)) { out[k] = v.map((g, i) => enc(i ? diff(g, v[0]) : g)).join(' '); v.forEach((g, i) => { let d = dec(out[k].split(' ')[i]); if (i) d = undiff(d, v[0]); if (d.join('') !== g.join('')) throw 'mismatch ' + k + i; if (/[\\']/.test(out[k])) throw 'bad char ' + k; }); }
const P = require(__dirname + '/gen.js').PYR;
const pyr = Object.fromEntries(Object.entries(P).map(([k, v]) => [k, [v.w, v.sy]]));
let js = '            const CHEER_SPR = {\n' + Object.entries(out).map(([k, v]) => `                ${k}: '${v}',`).join('\n') + '\n            };\n';
js += '            const CHEER_PYR = ' + JSON.stringify(pyr).replace(/"/g, '') + ';\n';
require('fs').writeFileSync(__dirname + '/cheer-data.js', js);
console.log([...used].sort().join(''), js.length);
