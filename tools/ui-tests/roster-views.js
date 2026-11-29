// Rosters: the Full / Stats & skills only switch (HUB.roster) wherever a team's roster is shown (Teams screen, a league's Teams tab,
// a tournament's teams), one choice for all of them. And the post-game: a player's advancement window has "Back to players" and
// hides Finish & save; Finish & save with SPP still to spend says who, with a way back, before it finishes.
// usage: node tools/ui-tests/roster-views.js [outDir]
const { chromium, OUT, check, done, openGame } = require('./lib');
(async () => {
  const browser = await chromium.launch({ channel: process.platform === 'win32' ? 'chrome' : undefined });
  for (const [name, opts] of [['phone', { device: 'Pixel 7' }], ['desktop', { viewport: { width: 1280, height: 800 } }]]) {
    const { ctx, page, errors } = await openGame(browser, opts);
    await page.evaluate(() => { try { localStorage.setItem('bb-roster-compact', '0'); } catch (e) {} });
    const wait = ms => page.waitForTimeout(ms);
    const view = sel => page.evaluate(sel => { const w = document.querySelector(sel + ' .rv-wrap'); if (!w) return null;
      const vis = el => !!el && el.getClientRects().length > 0;
      return { compact: w.classList.contains('rv-c'), full: vis(w.querySelector('.rv-full .th-tbl')), comp: vis(w.querySelector('.rv-comp .th-ctbl')), chips: w.querySelectorAll('[data-rv]').length,
        skills: w.querySelectorAll('.rv-comp .skill-tag, .rv-comp .th-cpos').length }; }, sel);

    // a league (computer teams drafted for it), its Teams tab, a team's roster
    await page.evaluate(() => { LEAGUE.open(); document.querySelector('#league-hub [data-act="new"]').click(); }); await wait(300);
    await page.evaluate(() => document.querySelector('#league-hub [data-act="create"]').click()); await wait(500);
    await page.evaluate(() => document.querySelector('#league-hub [data-tab="teams"]').click()); await wait(300);
    await page.evaluate(() => document.querySelector('#league-hub [data-ros]').click()); await wait(300);
    let v = await view('#league-hub');
    check(v && v.chips === 2 && !v.compact && v.full && !v.comp, `${name}: league roster has the Full / Stats & skills only switch, on Full`, v);
    await page.evaluate(() => document.querySelector('#league-hub [data-rv="compact"]').click()); await wait(200);
    v = await view('#league-hub');
    await page.screenshot({ path: `${OUT}/roster-views-${name}-league.png` });
    check(v && v.compact && !v.full && v.comp && v.skills > 0, `${name}: league roster switches to Stats & skills only`, v);
    const lid = await page.evaluate(() => document.querySelector('#league-hub [data-ros]').dataset.ros);
    await page.evaluate(() => LEAGUE.close ? LEAGUE.close() : document.getElementById('league-hub').classList.add('hidden')); await wait(200);

    // a tournament: its teams' rosters, remembering the choice
    await page.evaluate(() => { CUP.open(); document.querySelector('[data-cact="new"]').click(); }); await wait(300);
    await page.evaluate(() => document.querySelector('[data-cact="create"]').click()); await wait(500);
    await page.evaluate(() => document.querySelector('#cup-hub [data-cros]').click()); await wait(300);
    v = await view('#cup-hub');
    await page.screenshot({ path: `${OUT}/roster-views-${name}-cup.png` });
    check(v && v.chips === 2 && v.compact && v.comp, `${name}: tournament roster has the switch, and keeps Stats & skills only`, v);
    await page.evaluate(() => document.querySelector('#cup-hub [data-rv="full"]').click()); await wait(200);
    v = await view('#cup-hub');
    check(v && !v.compact && v.full, `${name}: tournament roster back to Full`, v);
    await page.evaluate(() => document.getElementById('cup-hub').classList.add('hidden'));

    // the Teams screen: the same switch, on Full now
    await page.evaluate(id => { const t = TB.get(id); delete t.cpu; TB.put(t); HUB.open(); const b = document.querySelector(`#teams-hub [data-sel="${id}"]`); if (b) b.click(); }, lid); await wait(400);
    v = await view('#teams-hub');
    check(v && v.chips === 2 && !v.compact && v.full, `${name}: Teams screen roster has the switch (choice shared: Full)`, v);
    await page.evaluate(() => document.getElementById('teams-hub').classList.add('hidden'));

    // the post-game of a league team, two of its players with SPP for an advancement
    const pg = await page.evaluate(id => {
      const t = TB.get(id); t.players.slice(0, 2).forEach(p => { p.spp = 6; }); TB.put(t);
      AI.set(0, false); AI.set(1, true);
      ROSTERS[0].careerTeamId = id; ROSTERS[1].careerTeamId = null; state.careerOn = [true, false];
      state.score = [1, 0]; state.fanFactor = [3, 3]; state.stalled = [false, false];
      state.players = t.players.map((p, i) => ({ team: 0, careerId: p.id, posKey: p.pos, name: p.name, playedMatch: true, mSpp: i < 2 ? 1 : 0, mStats: {} }));
      CAREER.reset(); CAREER.open();
      return { open: !document.getElementById('post-game').classList.contains('hidden'), adv: document.querySelectorAll('#post-game [data-adv]').length };
    }, lid);
    check(pg.open && pg.adv === 0, `${name}: post-game open (advancing waits for the MVP roll)`, pg);
    await page.evaluate(() => { document.querySelector('#post-game [data-nomrand]').click(); }); await wait(100);
    await page.evaluate(() => { const b = document.querySelector('#post-game [data-mvp]'); if (b && !b.disabled) b.click(); }); await wait(200);
    const st = () => page.evaluate(() => { const f = document.getElementById('pg-finish');
      return { adv: document.querySelectorAll('#post-game [data-adv]').length, back: document.querySelectorAll('#post-game .pg-advback [data-advclose]').length, finHidden: f.classList.contains('hidden') || !f.getClientRects().length,
        fin: f.textContent, finDis: f.disabled, note: document.getElementById('pg-note').textContent, finback: !!document.querySelector('#pg-note [data-finback]'), panel: !!document.querySelector('#post-game .pg-adv') }; });
    let s = await st();
    check(s.adv >= 2 && !s.finHidden, `${name}: players who can advance have Advance buttons`, s);
    await page.evaluate(() => document.querySelector('#post-game [data-adv]').click()); await wait(200);
    s = await st();
    await page.screenshot({ path: `${OUT}/roster-views-${name}-advance.png` });
    check(s.panel && s.back === 1 && s.finHidden && /go back to the players/.test(s.note), `${name}: the advancement window has "Back to players" at the top, and no Finish & save`, s);
    await page.evaluate(() => document.querySelector('#post-game .pg-advback [data-advclose]').click()); await wait(200);
    s = await st();
    check(!s.panel && s.adv >= 2 && !s.finHidden && !s.finDis, `${name}: Back to players returns to the list`, s);
    await page.evaluate(() => document.getElementById('pg-finish').click()); await wait(200);
    s = await st();
    await page.screenshot({ path: `${OUT}/roster-views-${name}-finish-ask.png` });
    const fin1 = await page.evaluate(() => document.getElementById('pg-after').classList.contains('hidden'));
    check(fin1 && s.finback && /can still spend SPP/.test(s.note) && s.fin === 'Finish without advancing', `${name}: Finish & save with SPP to spend asks first (who, and a way back)`, s);
    await page.evaluate(() => document.querySelector('#pg-note [data-finback]').click()); await wait(200);
    s = await st();
    check(!s.finback && s.fin === 'Finish & save' && s.adv >= 2, `${name}: its Back button keeps you on the players`, s);
    await page.evaluate(() => document.getElementById('pg-finish').click()); await wait(150);
    await page.evaluate(() => document.getElementById('pg-finish').click()); await wait(300);
    const fin2 = await page.evaluate(() => !document.getElementById('pg-after').classList.contains('hidden'));
    check(fin2, `${name}: a second tap finishes without advancing`);
    check(!errors.length, `${name}: no page errors`, errors);
    await ctx.close();
  }
  await done(browser);
})();
