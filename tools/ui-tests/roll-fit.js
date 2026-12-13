// Roll and decision windows on phones held sideways (and portrait): the failed-roll re-roll window (long Throw Team-mate fumble
// text + Loner note), the Roll Dice window, a Yes/No question and a six-option question must keep their buttons on the screen,
// at the normal size and at Aa 150%.  node tools/ui-tests/roll-fit.js [outDir]
const { chromium, check, done, openGame, OUT } = require('./lib');
(async () => {
  const browser = await chromium.launch();
  for (const ui of ['auto', '1.5']) for (const [w, h] of [[880, 400], [740, 340], [400, 860]]) {
    const { page, ctx, errors } = await openGame(browser, { viewport: { width: w, height: h } });
    await page.evaluate(u => { localStorage.setItem('bb-ui-scale', u); localStorage.setItem('bb-replays', '0'); }, ui);
    await page.reload(); await page.waitForTimeout(1300);
    await page.evaluate(() => { document.getElementById('splash').style.display = 'none'; AI.set(0, true); AI.set(1, true); window.launchMatch('human', 'orc', { replaceOk: true }); });
    for (let i = 0; i < 200; i++) { await page.waitForTimeout(250);
      if (await page.evaluate(() => { try { CLOCK.set(16); } catch (e) {} const b = document.getElementById('btn-lineup-confirm'); if (b && b.offsetParent) b.click(); return state.turn[0] >= 1 && [MODES.IDLE, MODES.SELECT].includes(state.mode); })) break; }
    const tag = `${w}x${h} Aa ${ui}`;
    const clear = () => page.evaluate(() => { AI.set(0, false); AI.set(1, false); CLOCK.set(1); ['modal-choice', 'modal-dice', 'modal-roll', 'modal-team-reroll', 'modal-announce', 'turn-banner'].forEach(id => { const e = document.getElementById(id); e && e.classList.add('hidden'); }); });
    const fits = q => page.evaluate(q => { const r = document.querySelector(q).getBoundingClientRect(); return r.height > 0 && r.top >= 0 && r.bottom <= innerHeight; }, q);
    await clear();
    await page.evaluate(() => { const $ = id => document.getElementById(id);
      $('trr-desc').textContent = 'THROW TEAMMATE FAILED!'; $('trr-target').textContent = '6+'; $('trr-roll').textContent = '4'; $('btn-trr-yes').classList.remove('hidden');
      $('trr-odds').textContent = '17% Chance of Success on Re-roll - but Loner (3+): roll a D6 first, if you fail the re-roll is lost!';
      $('trr-meaning-title').textContent = 'FUMBLE!'; $('trr-meaning-text').textContent = 'Ogre fumbles Halfling Hopeful, who tumbles one square in a random direction and must land there (-1). It is only a TURNOVER if they are carrying the ball and fall, crash onto a team-mate, or end up in the crowd.';
      $('trr-meaning-box').classList.remove('hidden'); $('modal-team-reroll').classList.add('roll-sheet'); $('modal-team-reroll').classList.remove('hidden');
      DICEFX.restIn($('trr-dfx'), [4], DICEFX.colFor(0), 'Rolled 4, needed 6+ ✗', 'bad'); });
    await page.waitForTimeout(300); await page.screenshot({ path: `${OUT}/roll-fit-trr-${w}x${h}-${ui}.png` });
    check(await fits('#btn-trr-yes') && await fits('#btn-trr-no'), `${tag}: re-roll window's Use Reroll / Accept Failure on screen`);
    await clear();
    await page.evaluate(() => { const $ = id => document.getElementById(id); $('roll-desc').textContent = 'Dodging out of two tackle zones into a square marked by a Black Orc and a Goblin.'; $('break-tackle-container').classList.remove('hidden'); $('modal-roll').classList.remove('hidden'); DICEFX.restIn($('roll-dfx'), [3], DICEFX.colFor(0), 'Tap to roll', ''); });
    await page.waitForTimeout(200);
    check(await fits('#btn-roll-confirm'), `${tag}: Roll Dice window's buttons on screen`);
    await clear();
    await page.evaluate(() => askChoice('Use Sure Hands?', 'A long question text '.repeat(14), 'Yes', 'No'));
    await page.waitForTimeout(200);
    check(await fits('#btn-choice-yes') && await fits('#btn-choice-no'), `${tag}: Yes/No question's buttons on screen`);
    await clear();
    await page.evaluate(() => askOptions('Apothecary?', 'Seriously Hurt: use your Apothecary to roll again on the casualty table and pick either result, or keep it.', [1, 2, 3, 4, 5, 6].map(i => ({ label: 'Option ' + i }))));
    await page.waitForTimeout(200);
    check(await fits('#choice-opt-0') && await fits('#choice-opt-5'), `${tag}: all six options on screen`);
    check(!errors.length, `${tag}: no page errors`, errors.slice(0, 2));
    await ctx.close();
  }
  await done(browser);
})();
