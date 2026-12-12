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
// the new sound (goes into SFX in index.html with the intro): a blade-like ching, ringing inharmonic partials over a bright scrape
const MUS = [
  "    'introRoll': () => { let w = 0, gap = 0.11; while (w < 1.25) { const v = 0.05 + 0.3 * (w / 1.25) ** 2; noise(0.07, v, w, 5200, 1500); w += gap; gap = Math.max(0.045, gap * 0.93); } tone(41, 61.7, 1.3, 'sawtooth', 0.08, 0, 1.1); noise(1.3, 0.1, 0, 300, 6000); },   // the match intro: a snare roll and a rising drone in the dark\n",
  "    'introStab': () => { [82.4, 123.5, 164.8, 246.9, 329.6].forEach(f => { tone(f, f, 0.7, 'sawtooth', 0.09); tone(f * 1.006, f * 1.006, 0.6, 'p25', 0.05); }); tone(70, 30, 0.6, 'sine', 0.7); noise(0.5, 0.3, 0, 9000, 800); },   // a brass stab as the home team lands (E)\n",
  "    'introStab2': () => { [110, 164.8, 220, 329.6, 440].forEach(f => { tone(f, f, 0.7, 'sawtooth', 0.09); tone(f * 1.006, f * 1.006, 0.6, 'p25', 0.05); }); tone(70, 30, 0.6, 'sine', 0.7); noise(0.5, 0.3, 0, 9000, 800); },   // ... and the away team (A)\n",
  "    'introEnd': () => { [123.5, 185, 246.9, 311.1, 370, 493.9].forEach((f, i) => { tone(f, f, 1.9, 'sawtooth', 0.075, i * 0.03); tone(f * 1.007, f * 1.007, 1.9, 'p25', 0.04, i * 0.03); }); tone(62, 28, 1.1, 'sine', 0.8); noise(2.2, 0.22, 0, 8000, 2500); },   // the last big chord (B major), a cymbal ringing out\n",
].join('');
const CHING = MUS + "    'ching': () => { noise(0.16, 0.18, 0, 2500, 9000); noise(0.05, 0.35, 0.12, 12000); [[1760, 1.6, 0.2], [2794, 1.2, 0.13], [4186, 0.9, 0.09], [5920, 0.6, 0.06], [8370, 0.35, 0.04]].forEach(([f, d, v]) => tone(f, f * 0.995, d, 'sine', v, 0.12, 0.002)); },   // the match intro: the away name landing\n";
for (let i = 0; i < parts.length; i++) if (parts[i].includes("    'gong': () =>")) parts[i] = parts[i].replace("    'gong': () =>", CHING + "    'gong': () =>");
if (!parts.some(p => p.includes("'introStab2'"))) throw new Error('intro music not added');
if (!parts.some(p => p.includes("'ching'"))) throw new Error('ching not added');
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
