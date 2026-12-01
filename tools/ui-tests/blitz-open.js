// Brain x's Blitz valued by what it opens (bzOpen): one of our players marked by a lone opponent (M), another opponent (O) in the open
// worth about the same to knock down; our Blitzer can reach either on 2 dice. With bzOpen the early Blitz (bePlan) should go for M -
// knocking him down frees our player to move without a dodge.
// usage: node tools/ui-tests/blitz-open.js [outDir]
const { chromium, check, done, openGame } = require('./lib');
(async () => {
  const browser = await chromium.launch({ channel: process.platform === 'win32' ? 'chrome' : undefined });
  const { ctx, page, errors } = await openGame(browser, { viewport: { width: 1280, height: 800 }, query: '?simtest' });
  const wait = ms => page.waitForTimeout(ms);
  await page.evaluate(() => { try { localStorage.setItem('bb-replays', '0'); } catch (e) {}
    window.AIP = [{ brain: 'x' }, { brain: 'x' }]; AI.set(0, true); AI.set(1, true); window.launchMatch('classic:human', 'classic:human', { replaceOk: true, exhibition: true }); });
  const t0 = Date.now();
  while (Date.now() - t0 < 60000) {
    await wait(300);
    await page.evaluate(() => { const b = document.getElementById('btn-lineup-confirm'); if (b && b.offsetParent) b.click(); });
    if (await page.evaluate(() => state.turn && state.turn[0] + state.turn[1] >= 1 && !state.isResolvingKickoff && ![MODES.LOCKED, MODES.SETUP].includes(state.mode))) break;
  }
  await page.evaluate(() => { AI.set(0, false); AI.set(1, false); });
  for (let k = 0; k < 40; k++) {
    await wait(300);
    if (await page.evaluate(() => state.mode === MODES.IDLE && !state.isResolvingKickoff)) break;
    await page.evaluate(() => { const t = state.activeTeam; AI.set(t, true); setTimeout(() => AI.set(t, false), 150); });
  }
  const set = await page.evaluate(() => {
    const me = state.activeTeam, them = 1 - me;
    const mine = state.players.filter(p => p.team === me && p.x >= 0 && !p.isReserve), theirs = state.players.filter(p => p.team === them && p.x >= 0 && !p.isReserve);
    mine.forEach(p => { p.isDown = false; p.isStunned = false; p.hasActed = false; p.remainingMA = p.ma; p.rushes = 2; p.actionTaken = null; p.hasBlocked = false; p.usedSkills = []; });
    theirs.forEach(p => { p.isDown = false; p.isStunned = false; });
    // everyone far apart (no other contact); the ball loose far away in a corner
    mine.forEach((p, i) => { p.x = 2 + (i % 2); p.y = 1 + (i * 2) % 13; });
    theirs.forEach((p, i) => { p.x = 22 + (i % 2); p.y = 1 + (i * 2) % 13; });
    const B = mine.find(p => /Blitzer/i.test(p.type)), A = mine.find(p => /Lineman/i.test(p.type));
    const lin = theirs.filter(p => /Lineman/i.test(p.type)), M = lin[0], O = lin[1];
    B.x = 12; B.y = 7;                 // our Blitzer in the middle
    A.x = 14; A.y = 4; M.x = 15; M.y = 4;   // our Lineman marked by their Lineman M (only him)
    O.x = 15; O.y = 10;                // their other Lineman in the open, the same distance from our Blitzer
    state.ball.carrierId = null; state.ball.x = 25; state.ball.y = 0; state.blitzUsed = false;
    return { me, M: M.id, O: O.id, A: A.id };
  });
  const ask = async v => page.evaluate(([me, v]) => { window.AIP[me] = { brain: 'x', bzOpen: v }; return AI.debugX.bePlan(); }, [set.me, v]);
  const on = await ask(1), off = await ask(0);
  console.log('position', JSON.stringify(set), 'bzOpen 1:', JSON.stringify(on), 'bzOpen 0:', JSON.stringify(off));
  check(on && on.target === set.M, 'bzOpen 1: the early Blitz goes for the player marking ours (frees him)', { on, set });
  check(!errors.length, 'no page errors', errors);
  await ctx.close();
  await done(browser);
})();
