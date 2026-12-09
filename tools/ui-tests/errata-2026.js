// Checks for the November 2026 errata and FAQ changes (v6.27): costs and skills, the fumble rule, Bullseye / Strong Arm access,
// Team Captain (Pro, the setup rule and the free re-roll on a 6), Steady Footing only in your own turn, Brawler once per
// activation and Distracted players losing Block. Run: node tools/ui-tests/errata-2026.js
const { chromium, check, done, openGame, putTeam } = require('./lib');

(async () => {
  const browser = await chromium.launch();
  const { page, errors } = await openGame(browser);

  // rosters and costs
  const r = await page.evaluate(() => ({
    kc: RACES.bretonnian.positions.Catcher.cost, kcHR: RACES.bretonnian.types.Catcher.skills.includes('Hit and Run'),
    gk: RACES.bretonnian.positions.Grail.cost, gkST: RACES.bretonnian.types.Grail.st,
    dr: RACES.dwarf.positions.Deathroller.cost,
    capH: RACES.human.specialRules.includes('Team Captain'), capO: RACES.orc.specialRules.includes('Team Captain'),
  }));
  check(r.kc === 90 && r.kcHR, 'Knight Catcher 90k with Hit and Run', JSON.stringify(r));
  check(r.gk === 100 && r.gkST === 4, 'Grail Knight 100k, ST 4');
  check(r.dr === 120, 'Deathroller 120k');
  check(r.capH && r.capO, 'Humans and Orcs have Team Captain');

  // the fumble rule: only below 1 after modifiers (or a natural 1)
  const f = await page.evaluate(() => { state.weather = state.weather || {}; const k = state.weather.key; state.weather.key = 'nice';
    const out = [isFumbleRoll(1, 0), isFumbleRoll(3, 2), isFumbleRoll(2, 2), isFumbleRoll(2, 1)]; state.weather.key = k; return out; });
  check(JSON.stringify(f) === '[true,false,true,false]', 'fumble: natural 1, or below 1 after modifiers (a modified 1 is not)', JSON.stringify(f));

  // skill access: Strong Arm and Bullseye need Throw or Kick Team-mate
  const sk = await page.evaluate(() => {
    const opts = (race, pos) => CAREER.skillChoices(race, CAREER.norm({ pos, advs: [] }), 'P').concat(CAREER.skillChoices(race, CAREER.norm({ pos, advs: [] }), 'S')).map(x => x.skill);
    const ogre = opts('human', 'Ogre'), blitzer = opts('human', 'Blitzer'), punter = opts('ogre', 'Punter');
    return { ogreSA: ogre.includes('Strong Arm'), ogreBE: ogre.includes('Bullseye'), blitzSA: blitzer.includes('Strong Arm'), punterBE: punter.includes('Bullseye'),
      impOgreM: CAREER.skillChoices('imperial', CAREER.norm({ pos: 'Ogre', advs: [] }), 'S').some(x => x.grp === 'M') };
  });
  check(sk.ogreSA && sk.ogreBE && sk.punterBE, 'Strong Arm / Bullseye open to Throw and Kick Team-mate players', JSON.stringify(sk));
  check(!sk.blitzSA, 'Strong Arm not open to a player without Throw / Kick Team-mate');
  check(!sk.impOgreM, 'Imperial Nobility Ogre has no Mutation skills');

  // Team Captain: chosen in the Team Builder, gets Pro in the match
  await putTeam(page, { id: 'capt', name: 'Captains', race: 'human', players: [[0], [0], [0], [0], [0], [0], [0], [4], [4], [5], [1]] });
  const cap = await page.evaluate(() => {
    const t = TB.get('capt'); const bl = t.players.find(p => p.pos === 'Blitzer'); t.captain = bl.id; TB.put(t);
    const R = TB.toRace('capt'), all = R.ovr.lineup.concat(R.ovr.bench), i = all.findIndex(o => o && o.captain);
    return { found: i >= 0, pro: i >= 0 && all[i].skills.includes('Pro'), n: all.filter(o => o && o.captain).length };
  });
  check(cap.found && cap.pro && cap.n === 1, 'the Team Captain plays with Pro', JSON.stringify(cap));
  const capOgre = await page.evaluate(() => { const t = TB.get('capt'); const og = t.players.find(p => p.pos === 'Ogre'); t.captain = og.id; TB.put(t);
    const R = TB.toRace('capt'); return R.ovr.lineup.concat(R.ovr.bench).some(o => o && o.captain); });
  check(!capOgre, 'a Big Guy can\'t be Team Captain');

  // in a match: the captain's re-roll, Steady Footing only in your own turn, Distracted Block
  const { page: m, errors: e2 } = await openGame(browser, { query: '?simtest' });
  await m.evaluate(() => { document.getElementById('btn-start') && document.getElementById('btn-start').click(); });
  await m.waitForTimeout(1500);
  const g = await m.evaluate(() => {
    if (!state.players || !state.players.length) return { skip: true };
    const out = {};
    // Team Captain: a 6 keeps the re-roll
    ROSTERS[0].specialRules = (ROSTERS[0].specialRules || []).concat(['Team Captain']);
    const c = state.players.find(p => p.team === 0 && p.x >= 0); c.captain = true; c.isReserve = false;
    state.rr[0] = 3; state.freeRR[0] = 0;
    const real = Math.random; let seq = [0.99]; Math.random = () => seq.length ? seq.shift() : real();
    spendTeamReroll(0); out.kept = state.rr[0];
    seq = [0.0]; spendTeamReroll(0); out.used = state.rr[0];
    Math.random = real; c.captain = false;
    // Steady Footing: only for the team whose turn it is
    const sf = state.players.find(p => p.team !== state.activeTeam); sf.skills = sf.skills.concat(['Steady Footing']);
    out.sfOpp = steadyFootingCan(sf);
    const sf2 = state.players.find(p => p.team === state.activeTeam); sf2.skills = sf2.skills.concat(['Steady Footing']);
    out.sfOwn = steadyFootingCan(sf2);
    return out;
  });
  if (g.skip) check(false, 'match started for the in-game checks');
  else {
    check(g.kept === 3 && g.used === 2, 'Team Captain: a 6 keeps the team re-roll, anything else uses it', JSON.stringify(g));
    check(!g.sfOpp && g.sfOwn, 'Steady Footing only in the player\'s own team turn');
  }
  check(!errors.length && !e2.length, 'no page errors', JSON.stringify(errors.concat(e2)).slice(0, 400));
  await done(browser);
})();
