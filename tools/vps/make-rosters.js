// Makes the files the test FFB server needs to play with BludBowl's own teams (BB2025), from index.html itself:
//   tools/vps/ffb/rosters/roster_bludbowl_<race>.xml   every race's roster (positions, stats, skills, skill access, keywords)
//   tools/vps/ffb/teams/team_bludbowl_ai_<race>.xml    a starting team of each race for the computer coach (coach BludBowlAI)
//   tools/vps/ffb/skills.json                          BludBowl skill name -> FFB's, for helper.js (team uploads)
// FFB's own sample rosters are the old LRB6 ones; these replace them for our teams. Run after changing a roster in index.html:
//   node tools/vps/make-rosters.js            (needs Playwright, like tools/ui-tests)
// Skill names are matched to FFB's BB2025 skills (ffb-common .../skill/{bb2025,common,mixed}); a name FFB doesn't know is listed and left out.
const { chromium, openGame } = require('../ui-tests/lib');
const fs = require('fs'), path = require('path');
const OUT = path.join(__dirname, 'ffb');
// FFB's BB2025 skill names (from christerk/ffb, Dec 2026), for matching ours
const FFB = `A Sneaky Pair|Accurate|All You Can Eat|Always Hungry|Animal Savagery|Animosity|Arm Bar|Baleful Hex|Ball and Chain|Beer Barrel Bash!|Big Hand|Black Ink|Blast It!|Blind Rage|Block|Bloodlust|Bombardier|Bone Head|Bounding Leap|Brawler|Break Tackle|Breathe Fire|Bugman's XXXXXX|Bullseye|Cannoneer|Catch|Catch of the Day|Chainsaw|Claws|Cloud Burster|Consummate Professional|Crushing Blow|Dauntless|Decay|Defensive|Dirty Player|Disturbing Presence|Diving Catch|Diving Tackle|Dodge|Drunkard|Dump-Off|Dwarfen Grit|Dwarven Scourge|Extra Arms|Eye Gouge|Fend|Foul Appearance|Frenzied Rush|Frenzy|Fumblerooski|Furious Outburst|Fury of the Blood God|Give and Go|Gored By The Bull|Grab|Guard|Hail Mary Pass|Halfling Luck|Hatred|Hit And Run|Horns|Hypnotic Gaze|I'll Carry You|I'll be back!|Incorporeal|Indomitable|Insignificant|Iron Hard Skin|Juggernaut|Jump Up|Kaboom!|Keen Player|Kick|Kick 'em while they're down!|Kick Team-Mate|Krump and Smash|Leader|Leap|Lethal Flight|Lone Fouler|Loner|Look Into My Eyes|Lord of Chaos|Master Assassin|Maximum Carnage|Mesmerising Dance|Mighty Blow|Monstrous Mouth|Multiple Block|My Ball|Nerves of Steel|No Ball|Old Pro|On The Ball|Pass|Pick-me-up|Pile Driver|Plague Ridden|Pogo|Prehensile Tail|Primal Savagery|Pro|Projectile Vomit|Pump Up The Crowd|Punt|Put the Boot In|Putrid Regurgitation|Quick Bite|Quick Foul|Raiding Party|Ram|Really Stupid|Regeneration|Reliable|Right Stuff|Saboteur|Safe Pair Of Hands|Safe Pass|Savage Blow|Savage Mauling|Secret Weapon|Shadowing|Shot to Nothing|Sidestep|Slashing Nails|Slayer|Sneakiest of the Lot|Sneaky Git|Sprint|Squig Rage|Squig Restraint|Stab|Stand Firm|Star of the Show|Steady Footing|Strip Ball|Strong Arm|Strong Passing Game|Stunty|Sure Feet|Sure Hands|Swift As The Breeze|Swoop|Tackle|Take Root|Tasty Morsel|Taunt|Team Captain|Tentacles|The Ballista|The Flashing Blade|Thick Skull|Thinking Man's Troll|Throw Team-Mate|Timmm-ber!|Titchy|Toxin Connoisseur|Treacherous|Trickster|Two Heads|Unchannelled Fury|Unsteady|Unstoppable Momentum|Very Long Legs|Vicious Vines|Violent Innovator|Watch Out!|Whirling Dervish|Wisdom of the White Dwarf|Woodland Fury|Working in Tandem|Wrestle|Yoink!`.split('|');
const norm = s => s.toLowerCase().replace(/&/g, 'and').replace(/[^a-z]/g, '');
const BYN = new Map(FFB.map(n => [norm(n), n]));
const ALIAS = { throwteammate: 'Throw Team-Mate', kickteammate: 'Kick Team-Mate', ballchain: 'Ball and Chain', timmmber: 'Timmm-ber!', pickmeup: 'Pick-me-up', dumpoff: 'Dump-off' };
const esc = v => String(v).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
// "Loner (4+)" -> { name: 'Loner', value: 4 }; "Animosity (all team-mates)" -> { name: 'Animosity' }
function skill(s, missing) {
  const m = /^(.*?)\s*\(([^)]*)\)\s*$/.exec(s); const base = m ? m[1] : s, arg = m ? m[2] : '';
  const n = BYN.get(norm(base)) || ALIAS[norm(base)];
  if (!n) { missing.add(s); return null; }
  const v = /^\+?(\d+)\+?$/.exec(arg.trim()); return { name: n, value: v ? +v[1] : null };
}
const CAT = { A: 'Agility', D: 'Devious', G: 'General', M: 'Mutation', P: 'Passing', S: 'Strength' };
(async () => {
  const b = await chromium.launch();
  const { page } = await openGame(b);
  const data = await page.evaluate(() => Object.values(RACES).filter(R => R.positions && R.types && !R.sevens).map(R => ({
    key: R.key, name: R.name, rr: R.rerollCost, apo: !!R.apothecary, lineup: R.lineup, bench: R.bench || [], rerolls: R.rerolls, fans: R.fans,
    coaches: R.assistantCoaches || 0, cheer: R.cheerleaders || 0, bigMax: R.bigGuyMax || 0,
    pos: Object.entries(R.positions).filter(([k]) => R.types[k]).map(([k, P]) => { const T = R.types[k]; return { k, max: P.max, cost: P.cost, name: T.type, label: T.label, ma: T.ma, st: T.st, ag: T.ag, pa: T.pa, av: T.av, skills: T.skills,
      acc: CAREER.access(R.key, k), kw: ((KEYWORDS[R.key] || {})[k] || '').split(',').filter(Boolean), big: /Big Guy/.test((KEYWORDS[R.key] || {})[k] || '') }; })
  })));
  await b.close();
  fs.mkdirSync(path.join(OUT, 'rosters'), { recursive: true }); fs.mkdirSync(path.join(OUT, 'teams'), { recursive: true });
  const missing = new Set(), skillMap = {};
  for (const R of data) {
    const x = [`<?xml version="1.0" encoding="UTF-8"?>`, `<!-- made by tools/vps/make-rosters.js from BludBowl's index.html -->`, `<roster id="bludbowl.${R.key}">`,
      `\t<name>${esc(R.name)}</name>`, `\t<type>Regular</type>`, `\t<reRollCost>${R.rr * 1000}</reRollCost>`, `\t<maxReRolls>8</maxReRolls>`,
      `\t<baseIconPath>http://localhost:2224/icons/players/</baseIconPath>`, `\t<apothecary>${R.apo}</apothecary>`];
    if (R.bigMax) x.push(`\t<maxBigGuys>${R.bigMax}</maxBigGuys>`);
    for (const P of R.pos) {
      x.push(`\t<position id="bb.${R.key}.${P.k.toLowerCase()}">`, `\t\t<quantity>${P.max}</quantity>`, `\t\t<name>${esc(P.name)}</name>`, `\t\t<shorthand>${esc(P.label)}</shorthand>`,
        `\t\t<type>${P.big ? 'Big Guy' : 'Regular'}</type>`, `\t\t<cost>${P.cost * 1000}</cost>`, `\t\t<movement>${P.ma}</movement>`, `\t\t<strength>${P.st}</strength>`,
        `\t\t<agility>${P.ag}</agility>`, `\t\t<passing>${P.pa == null ? 0 : P.pa}</passing>`, `\t\t<armour>${P.av}</armour>`, `\t\t<skillList>`);
      for (const s of P.skills) { const k = skill(s, missing); if (k) x.push(`\t\t\t<skill${k.value != null ? ` value="${k.value}"` : ''}>${esc(k.name)}</skill>`); }
      x.push(`\t\t</skillList>`, `\t\t<skillCategoryList>`);
      [...(P.acc[0] || '')].forEach(c => CAT[c] && x.push(`\t\t\t<normal>${CAT[c]}</normal>`));
      [...(P.acc[1] || '')].forEach(c => CAT[c] && x.push(`\t\t\t<double>${CAT[c]}</double>`));
      x.push(`\t\t</skillCategoryList>`);
      if (P.kw.length) { x.push(`\t\t<keywords>`); P.kw.forEach(k => x.push(`\t\t\t<keyword>${esc(k)}</keyword>`)); x.push(`\t\t</keywords>`); }
      x.push(`\t</position>`);
    }
    x.push(`</roster>`, ``);
    fs.writeFileSync(path.join(OUT, 'rosters', `roster_bludbowl_${R.key}.xml`), x.join('\n'));
    // the computer's team: the race's usual starting line-up and bench
    const id = `teamBludBowlAI_${R.key}`, players = R.lineup.concat(R.bench);
    const tv = players.reduce((s, k) => s + ((R.pos.find(p => p.k === k) || {}).cost || 0), 0) + R.rerolls * R.rr + (R.apo ? 50 : 0);
    const t = [`<?xml version="1.0" encoding="UTF-8"?>`, `<!-- made by tools/vps/make-rosters.js: the computer coach's ${esc(R.name)} -->`, `<team id="${id}">`,
      `\t<coach>BludBowlAI</coach>`, `\t<name>BludBowl ${esc(R.name)}</name>`, `\t<race>${esc(R.name)}</race>`, `\t<rosterId>bludbowl.${R.key}</rosterId>`,
      `\t<reRolls>${R.rerolls}</reRolls>`, `\t<fanFactor>${R.fans || 1}</fanFactor>`, `\t<dedicatedFans>${R.fans || 1}</dedicatedFans>`, `\t<apothecaries>${R.apo ? 1 : 0}</apothecaries>`,
      `\t<cheerleaders>${R.cheer}</cheerleaders>`, `\t<assistantCoaches>${R.coaches}</assistantCoaches>`, `\t<currentTeamValue>${tv * 1000}</currentTeamValue>`, `\t<division>[X]</division>`, `\t<treasury>0</treasury>`,
      `\t<baseIconPath>http://localhost:2224/icons/</baseIconPath>`];
    players.forEach((k, i) => { const P = R.pos.find(p => p.k === k); t.push(`\t<player nr="${i + 1}" id="${id}_${i + 1}">`, `\t\t<name>${esc(P.name)} ${i + 1}</name>`, `\t\t<gender>male</gender>`,
      `\t\t<positionId>bb.${R.key}.${k.toLowerCase()}</positionId>`, `\t\t<skillList/>`, `\t\t<injuryList/>`, `\t\t<playerStatistics currentSpps="0"/>`, `\t</player>`); });
    t.push(`</team>`, ``);
    fs.writeFileSync(path.join(OUT, 'teams', `team_bludbowl_ai_${R.key}.xml`), t.join('\n'));
  }
  // every skill a BludBowl player can have or learn, for the uploads
  const all = await (async () => { const b2 = await chromium.launch(); const { page } = await openGame(b2);
    const l = await page.evaluate(() => { const s = new Set(); Object.values(RACES).forEach(R => Object.values(R.types || {}).forEach(T => T.skills.forEach(k => s.add(k)))); Object.values(CAREER.SKILLS || {}).forEach(a => a.forEach(k => s.add(k))); return [...s]; });
    await b2.close(); return l; })();
  for (const s of all) { const k = skill(s, missing); if (k) skillMap[s] = k; }
  fs.writeFileSync(path.join(OUT, 'skills.json'), JSON.stringify({ races: Object.fromEntries(data.map(R => [R.key, { name: R.name, rr: R.rr, apo: R.apo, pos: Object.fromEntries(R.pos.map(P => [P.k, { max: P.max, cost: P.cost }])) }])), skills: skillMap }, null, 1));
  console.log(data.length + ' rosters and computer teams written to ' + OUT);
  if (missing.size) console.log('FFB has no skill called: ' + [...missing].join(', '));
})();
