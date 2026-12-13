// Builds fulltime-demo.html: the end-of-match celebrations on their own page, from index.html's code (sprites, sounds, music,
// scenery, cheerleaders) plus FULLTIME (fulltime.js here, or index.html's once it's in the game). Run: node build-fulltime-demo.js
const fs = require('fs'), path = require('path');
const dir = __dirname, src = fs.readFileSync(path.join(dir, '../../index.html'), 'utf8');
const ht = fs.readFileSync(path.join(dir, 'halftime-demo.html'), 'utf8').split('\n');
const cut = (from, to) => { const a = src.indexOf(from); if (a < 0) throw new Error('not found: ' + from); const b = src.indexOf(to, a + from.length); if (b < 0) throw new Error('not found: ' + to); return src.slice(a, b); };
const fnEnd = (from) => { const a = src.indexOf(from); const b = src.indexOf('\n        }\n', a); return src.slice(a, b + 11); };
const parts = [
    cut('        const SPRITE_FIXED', '        const hexMix') + src.slice(src.indexOf('        const hexMix'), src.indexOf('\n', src.indexOf('        const hexMix')) + 1),
    cut('        const crouchMemo', '        function idleFrame'),
    fnEnd('        function paintSprite('),
    cut('        const SPRITES = {', '        const SPRITES_HD48'),
    cut('        // ---------- Sound effects', '\n        // ') ,
];
// SFX and MUSIC: from the SFX header to the end of MUSIC
const au0 = src.indexOf('        const SFX = (function'), au1 = src.indexOf('_force: k => { if (run) run.el.next = k; } };', au0);
parts.pop(); parts.push(src.slice(au0, src.indexOf('\n', au1 + 10) + 1) + '        })();\n');
parts.push('        let clashBg = { key: \'\', cv: null };\n        const PITCH = { style: \'altdorf\', tex: null, seed: 1 };\n' + fnEnd('        function clashBackdrop('));
let cheer = cut('        const CHEER_SPR = {', '        // ---------- The match intro');
cheer = cheer.replace('return { grids, squad, sprite,', 'return { FACE_AT, grids, squad, sprite,');
parts.push(cheer);
let ft = '';
if (src.includes('const FULLTIME = (function')) ft = cut('        // ---------- End-of-match celebrations', '        })();\n') + '        })();\n';
else ft = fs.readFileSync(path.join(dir, 'fulltime.js'), 'utf8');
parts.push(ft);

const kits = ht.find(l => l.startsWith('const KITS ='));
const teamSel = id => ht.find(l => l.includes('<select id="t0">')).replace(/^.*?<select id="t0">/, `<select id="${id}">`).replace(/<\/select>.*$/, '</select>');
const bgSel = ht.find(l => l.includes('<select id="bg">')).replace(/^.*?<select id="bg">/, '<select id="bg">').replace(/<\/select>.*$/, '</select>');
const html = `<!DOCTYPE html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>BludBowl full-time celebrations demo</title>
<meta name="claude:search" content="A demo of the end-of-match celebrations for the BludBowl pixel-art fantasy football game. Pick two teams, their colours and the result, then play a short animated scene: the winners' players and cheerleaders jump up and down under confetti, beaten opponents lie at the edges, and the cheerleaders build a pyramid, with music and crowd sounds.">
<style>
body{margin:0;background:#0b1a10;color:#f1f5f9;font:16px system-ui,sans-serif;min-height:100vh;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:14px;padding:16px;box-sizing:border-box;text-align:center}
h1{margin:0;font-size:24px} p{margin:0;color:#cbd5e1;max-width:540px;font-size:14px}
.row{display:flex;gap:10px;flex-wrap:wrap;justify-content:center;align-items:center}
label{display:flex;flex-direction:column;gap:4px;font-size:13px;color:#cbd5e1;text-align:left}
label.ck{flex-direction:row;align-items:center;font-size:15px;color:#f1f5f9}
select{font-size:16px;padding:8px;border-radius:8px;background:#1e293b;color:#fff;border:1px solid #475569;min-width:170px}
input[type=color]{width:44px;height:36px;border:none;background:none;padding:0}
input[type=checkbox]{width:20px;height:20px}
button.go{font:700 17px system-ui,sans-serif;padding:12px 26px;border-radius:999px;border:none;background:#fde68a;color:#422006;cursor:pointer}
</style></head><body>
<h1>Full-time celebrations</h1>
<p>Sound on: the pitch's music and the crowd play along. Pick two teams, their colours and the result, then press Play. In a match it plays after the FULL TIME whistle, before the final score; a tap skips it.</p>
<div class="row"><label>Home team${teamSel('t0')}</label><input type="color" id="k0" aria-label="Home kit"><input type="color" id="r0" aria-label="Home trim"></div>
<div class="row"><label>Away team${teamSel('t1')}</label><input type="color" id="k1" aria-label="Away kit"><input type="color" id="r1" aria-label="Away trim"></div>
<div class="row"><label>Result<select id="res"><option value="0">Home win 2–1</option><option value="1">Away win 1–3</option><option value="-1">Draw 1–1</option></select></label><label>Scenery (as in the replays)${bgSel}</label></div>
<div class="row"><label class="ck"><input type="checkbox" id="ref"> The referee joins in (in a match: now and then)</label></div>
<div class="row"><label class="ck"><input type="checkbox" id="foul"> A stamper whatever the team (in a match: 1 or 2 always for Goblins, Night Goblins, Orcs, Black Orcs, Underworld, Snotlings; now and then for others)</label></div>
<div class="row"><button class="go" id="go" type="button">▶ Full-time celebrations</button></div>
<script>
${kits}
const ROSTERS = [{ key: 'human' }, { key: 'orc' }];
const DICEFX = { live: () => true, diceLive: () => true };
const CLOCK = { sim: false };
const hexRgb = h => { const n = parseInt(String(h).replace('#', '').padEnd(6, '0').slice(0, 6), 16); return [n >> 16 & 255, n >> 8 & 255, n & 255]; };
function teamStyle(team) { return { fill: document.getElementById('k' + team).value, text: document.getElementById('r' + team).value }; }
const state = { players: [], score: [2, 1], penalties: null };
${parts.join('\n')}
// the demo's players: each team's positions from the game's sprites, in its colours
const pcache = new Map();
function spriteCanvas(p, dim, frame = 0) {
    const R = ROSTERS[p.team], set = SPRITES[R.key] || SPRITES.human, g0 = set[p.type]; if (!g0) return null;
    const st = teamStyle(p.team), key = [R.key, p.type, st.fill, st.text, dim ? 1 : 0, frame].join('|');
    if (!pcache.has(key)) pcache.set(key, paintSprite(frame ? crouchGrid(g0, frame) : g0, st.fill, st.text, dim, false));
    return pcache.get(key);
}
function squadOf(team) {
    const R = ROSTERS[team], set = SPRITES[R.key] || SPRITES.human, types = Object.keys(set).filter(k => !k.startsWith('_') && Array.isArray(set[k]));
    const line = types.find(k => /line/i.test(k)) || types[0], pos = types.filter(k => k !== line);
    const order = [pos[0], line, pos[1], line, pos[2], line, pos[3] || line, line].map(k => k || line);
    return order.map((type, i) => ({ id: team * 100 + i, team, type, gStats: {} }));
}
const pick = (n, race) => { document.getElementById('t' + n).value = race; document.getElementById('k' + n).value = KITS[race][0]; document.getElementById('r' + n).value = KITS[race][1]; };
pick(0, 'orc'); pick(1, 'human');
[0, 1].forEach(n => document.getElementById('t' + n).addEventListener('change', e => pick(n, e.target.value)));
document.getElementById('go').addEventListener('click', e => {
  e.stopPropagation();
  [0, 1].forEach(n => { const s = document.getElementById('t' + n); ROSTERS[n] = { key: s.value, name: s.selectedOptions[0].text.replace(/ \\(.*/, '') }; });
  const r = +document.getElementById('res').value; state.score = r === 0 ? [2, 1] : r === 1 ? [1, 3] : [1, 1];
  state.players = squadOf(0).concat(squadOf(1)); pcache.clear();
  try { localStorage.removeItem('bb-cheer-show'); } catch (er) {}
  PITCH.style = document.getElementById('bg').value; clashBg = { key: '', cv: null };
  FULLTIME.finish();
  try { MUSIC.stop(0.05); MUSIC.matchStart(); } catch (er) {}
  const opts = { ref: document.getElementById('ref').checked, foul: document.getElementById('foul').checked || undefined };
  setTimeout(() => FULLTIME.show(() => { try { MUSIC.matchEnd(); } catch (er) {} }, opts), 450);
});
</script></body></html>
`;
fs.writeFileSync(path.join(dir, 'fulltime-demo.html'), html);
console.log('fulltime-demo.html', Math.round(html.length / 1024) + ' KB');
