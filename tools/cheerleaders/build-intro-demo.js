// Builds intro-demo.html: the match intro on its own page, from index.html's code (sprites, sounds, scenery, cheerleaders)
// plus VSINTRO from intro.js here (the prototype). Run: node build-intro-demo.js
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
// the new sound (goes into SFX in index.html with the intro): the intro music
const MUS = [
  // the match intro's music: 9 beats at 100 bpm from 0.1 s - a pick-up in the dark, a big hit on beat 2 (the home team lit), drums
  // driving on, beat 4 under VS, a higher hit on beat 6 (the away team), a last chord on beat 8 ringing into the fade
  "    'introMusic': () => { const B = 0.6, d0 = 0.1, at = k => d0 + k * B;\n" +
  "      const kick = (t, v = 0.7) => { tone(120, 38, 0.28, 'sine', v, t); noise(0.02, v * 0.3, t, 3000); };\n" +
  "      const snare = (t, v = 0.32) => { noise(0.16, v, t, 5000, 1400); tone(200, 150, 0.09, 'triangle', v * 0.6, t); };\n" +
  "      const hat = (t, v = 0.05) => noise(0.03, v, t, 11000);\n" +
  "      const chord = (t, fs, dur, v) => { fs.forEach((f, i) => { tone(f, f, dur, 'sawtooth', v, t + i * 0.008); tone(f * 1.007, f * 1.007, dur * 0.9, 'p25', v * 0.55, t + i * 0.008); }); tone(66, 28, 0.7, 'sine', 0.8, t); noise(Math.min(2.2, dur + 0.6), 0.24, t, 9000, 1800); };\n" +
  "      const bass = (t, f) => tone(f, f, B * 0.42, 'sawtooth', 0.11, t);\n" +
  "      kick(at(0), 0.4); hat(at(0.5)); kick(at(1), 0.5); for (let i = 0; i < 6; i++) snare(at(1) + i * B / 6, 0.06 + i * 0.045);   // the pick-up: a roll into ...\n" +
  "      chord(at(2), [82.4, 123.5, 164.8, 246.9, 329.6], 0.75, 0.09);   // ... the home team's hit (E)\n" +
  "      for (let k = 2; k < 8; k++) { kick(at(k)); if (k % 2) snare(at(k)); hat(at(k + 0.5)); bass(at(k), k < 6 ? 41.2 : 55); bass(at(k + 0.5), k < 6 ? 82.4 : 110); }\n" +
  "      snare(at(5.75), 0.22); chord(at(6), [110, 164.8, 220, 329.6, 440], 0.75, 0.09);   // the away team's hit (A)\n" +
  "      snare(at(7.5), 0.2); snare(at(7.75), 0.28); kick(at(8), 0.8); chord(at(8), [123.5, 185, 246.9, 311.1, 370, 493.9], 1.9, 0.075);   // the last chord (B), into the fade\n" +
  "    },\n",
].join('');
const CHING = MUS;
if (!src.includes("'introMusic'")) for (let i = 0; i < parts.length; i++) if (parts[i].includes("    'gong': () =>")) parts[i] = parts[i].replace("    'gong': () =>", CHING + "    'gong': () =>");
if (!parts.some(p => p.includes("'introMusic'"))) throw new Error('intro music not added');
parts.push(fs.readFileSync(path.join(dir, 'intro.js'), 'utf8'));

const kits = ht.find(l => l.startsWith('const KITS ='));
const teamSel = id => ht.find(l => l.includes('<select id="t0">')).replace(/^.*?<select id="t0">/, `<select id="${id}">`).replace(/<\/select>.*$/, '</select>');
const bgSel = ht.find(l => l.includes('<select id="bg">')).replace(/^.*?<select id="bg">/, '<select id="bg">').replace(/<\/select>.*$/, '</select>');
const html = `<!DOCTYPE html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>BludBowl match intro demo</title>
<meta name="claude:search" content="A demo of the match intro for the BludBowl pixel-art fantasy football game: the stadium in the dark with both teams in shadow, each team lighting up with a crowd roar as its name flies in, cheerleaders dancing beside them.">
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Teko:wght@400;600;700&display=swap">
<style>
body{margin:0;background:#0b1a10;color:#f1f5f9;font:16px system-ui,sans-serif;min-height:100vh;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:14px;padding:16px;box-sizing:border-box;text-align:center}
h1{margin:0;font-size:24px} p{margin:0;color:#cbd5e1;max-width:540px;font-size:14px}
.row{display:flex;gap:10px;flex-wrap:wrap;justify-content:center;align-items:center}
label{display:flex;flex-direction:column;gap:4px;font-size:13px;color:#cbd5e1;text-align:left}
select{font-size:16px;padding:8px;border-radius:8px;background:#1e293b;color:#fff;border:1px solid #475569;min-width:170px}
input[type=color]{width:44px;height:36px;border:none;background:none;padding:0}
button.go{font:700 17px system-ui,sans-serif;padding:12px 26px;border-radius:999px;border:none;background:#fde68a;color:#422006;cursor:pointer}
.fantasy-font{font-family:Georgia,'Times New Roman',serif}
</style></head><body>
<h1>Match intro</h1>
<p>Sound on. About 7 seconds, ending in a slow fade; a tap skips it. The stadium starts dark with both teams in shadow; each team lights up as its banner sweeps in, the crowd roars and their cheerleaders dance. Turn your phone to see the portrait layout (one team above the other).</p>
<div class="row"><label>Home team${teamSel('t0')}</label><input type="color" id="k0" aria-label="Home kit"><input type="color" id="r0" aria-label="Home trim"></div>
<div class="row"><label>Away team${teamSel('t1')}</label><input type="color" id="k1" aria-label="Away kit"><input type="color" id="r1" aria-label="Away trim"></div>
<div class="row"><label>Scenery (the home team's pitch)${bgSel}</label></div>
<div class="row"><button class="go" id="go" type="button">▶ Match intro</button></div>
<script>
${kits}
const ROSTERS = [{ key: 'human' }, { key: 'orc' }];
const DICEFX = { live: () => true };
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
const NAMES = { human: 'Altdorf Ironsides', orc: 'Grotgut Smashers', dwarf: 'Karak Hammerers', skaven: 'Under-Rat Rovers', highelf: 'Silverspire Swans', darkelf: 'Shadowtide Reavers', woodelf: 'Thornwood Harriers', undead: 'Grave Street Rattlers', ogre: 'Belly Mountain Boshers', goblin: 'Stabbit Squiggers', halfling: 'Mootfield Pies', nurgle: 'Festering Fen Flies', lizardmen: 'Swamp Temple Snappers', norse: 'Ice Fjord Howlers' };
document.getElementById('go').addEventListener('click', e => {
  e.stopPropagation();
  [0, 1].forEach(n => { const s = document.getElementById('t' + n), nm = s.selectedOptions[0].text.replace(/ \\(.*/, ''); ROSTERS[n] = { key: s.value, name: NAMES[s.value] || nm }; });
  state.players = squadOf(0).concat(squadOf(1)); pcache.clear();
  PITCH.style = document.getElementById('bg').value; clashBg = { key: '', cv: null };
  VSINTRO.show(() => {});
});
const homeBg = { human: 'altdorf', darkelf: 'blackark', orc: 'shanty', blackorc: 'shanty', dwarf: 'dwarfhold', woodelf: 'woodland', nurgle: 'plague', lizardmen: 'jungle', chaoschosen: 'chaos', khorne: 'brimstone', bretonnian: 'bretonnia', highelf: 'elven', elvenunion: 'elven', norse: 'fjord', goblin: 'flagstone', nightgoblin: 'flagstone', tombkings: 'khemri', halfling: 'moot', skaven: 'warpstone', ogre: 'wastes', chaosdwarf: 'ziggurat', undead: 'graveyard', necromantic: 'graveyard', vampire: 'graveyard' };
document.getElementById('t0').addEventListener('change', e => { const v = homeBg[e.target.value]; if (v && [...document.getElementById('bg').options].some(o => o.value === v)) document.getElementById('bg').value = v; });
document.getElementById('bg').value = 'shanty';
</script></body></html>
`;
fs.writeFileSync(path.join(dir, 'intro-demo.html'), html);
console.log('intro-demo.html', Math.round(html.length / 1024) + ' KB');
