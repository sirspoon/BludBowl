// Brain x's chain finder (ch1; the owner, 1 Dec): a block that frees our Blitzer (D, its only marker, goes down), who then Blitzes the
// player marking our carrier (M), and the carrier moves on. Our carrier C marked by M only; our Blitzer B marked by D only; a free
// team-mate A next to D (2 dice on D with B's assist). Plays the turn with chOn 1 and 0 and records what the AI did.
// usage: node tools/ui-tests/chain-block.js [outDir]
const { chromium, check, done, openGame } = require('./lib');
(async () => {
  const browser = await chromium.launch({ channel: process.platform === 'win32' ? 'chrome' : undefined });
  const run = async ch => {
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
    const set = await page.evaluate(ch => {
      const me = state.activeTeam, them = 1 - me, fwd = me === 0 ? 1 : -1;
      const mine = state.players.filter(p => p.team === me && p.x >= 0 && !p.isReserve), theirs = state.players.filter(p => p.team === them && p.x >= 0 && !p.isReserve);
      mine.forEach(p => { p.isDown = false; p.isStunned = false; p.hasActed = false; p.remainingMA = p.ma; p.rushes = 2; p.actionTaken = null; p.hasBlocked = false; p.usedSkills = []; });
      theirs.forEach(p => { p.isDown = false; p.isStunned = false; });
      mine.forEach((p, i) => { p.x = 13 - fwd * 10; p.y = 1 + (i * 2) % 13; });
      theirs.forEach((p, i) => { p.x = 13 + fwd * 11; p.y = 1 + (i * 2) % 13; });
      const C = mine.find(p => /Catcher/i.test(p.type)), B = mine.find(p => /Blitzer/i.test(p.type)), A = mine.filter(p => /Blitzer/i.test(p.type))[1];
      const lin = theirs.filter(p => /Lineman/i.test(p.type)), M = lin[0], D = lin[1];
      C.x = 13; C.y = 7; M.x = 13 + fwd; M.y = 7;          // carrier marked by M (in front of him)
      B.x = 13; B.y = 3; D.x = 13 + fwd; D.y = 2;          // our Blitzer marked by D only
      A.x = 13 + fwd * 2; A.y = 2;                          // A beside D, free (D's other side)
      state.ball.carrierId = C.id; state.ball.x = C.x; state.ball.y = C.y; state.blitzUsed = false;
      window.AIP[me] = { brain: 'x', chOn: ch }; window.AI_TRACE = [];
      const tz = q => theirs.filter(o => !o.isDown && Math.max(Math.abs(o.x - q.x), Math.abs(o.y - q.y)) === 1).length;
      return { me, C: C.id, B: B.id, A: A.id, M: M.id, D: D.id, tzC: tz(C), tzB: tz(B), tzA: tz(A) };
    }, ch);
    await page.evaluate(me => { AIX.st[me] = {}; AI.reset(); AI.start(); AI.set(me, true); }, set.me);
    const t1 = Date.now();
    while (Date.now() - t1 < 30000) { await wait(300); if (await page.evaluate(me => state.activeTeam !== me, set.me)) break; }
    const out = await page.evaluate(me => ({ trace: (window.AI_TRACE || []).slice(0, 6), st: Object.keys(AIX.st[me]).filter(k => /ch1|ret be1|ret ca1|bpBlk/.test(k)) }), set.me);
    console.log('chOn', ch, JSON.stringify(set), JSON.stringify(out));
    check(!errors.length, `chOn ${ch}: no page errors`, errors);
    await ctx.close();
    return { set, out };
  };
  const on = await run(1), off = await run(0);
  const first = r => r.out.trace[0] || '';
  check(on.set.tzC === 1 && on.set.tzB === 1 && on.set.tzA === 1, 'set-up: carrier and Blitzer each marked once, A next to D', on.set);
  check(/^block /.test(first(on)) && first(on).includes('-> ' + on.set.D), 'chOn 1: the first action is the block on D (the chain starts)', on.out);
  await done(browser);
})();
