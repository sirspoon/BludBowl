// Brain x's last-ditch defence: the other side's carrier is 4 squares from scoring with a free run in, and the computer's players are
// too far off to reach him without a Rush (the owner, 30 Nov: nobody even came next to him). Now it (a) steps an assist in for a
// 2-dice Blitz on him when it can, or (b) at least puts tackle zones on him, dice allowed - but only when no more than two of ours
// can reach him (with more in reach it isn't desperate: the usual careful defence). Each case is set up and the computer's turn
// played; the same board with ldxOn 0 shows what it did before, and a board with four of ours in reach shows it staying off.
// A player already next to him blocks him, even on one die, and follows up to keep him in a tackle zone.
// usage: node tools/ui-tests/last-ditch.js [outDir]
const { chromium, check, done, openGame } = require('./lib');
(async () => {
  const browser = await chromium.launch({ channel: process.platform === 'win32' ? 'chrome' : undefined });
  const run = async (name, ldx, blitzFar, many, adj) => {
    const { ctx, page, errors } = await openGame(browser, { viewport: { width: 1280, height: 800 }, query: '?simtest' });
    const wait = ms => page.waitForTimeout(ms);
    await page.evaluate(() => { try { localStorage.setItem('bb-replays', '0'); } catch (e) {}
      window.AIP = [{ brain: 'x' }, { brain: 'x' }]; AI.set(0, true); AI.set(1, true); window.launchMatch('classic:human', 'classic:human', { replaceOk: true, exhibition: true }); });
    const t0 = Date.now();
    while (Date.now() - t0 < 40000) {
      await wait(300);
      await page.evaluate(() => { const b = document.getElementById('btn-lineup-confirm'); if (b && b.offsetParent) b.click(); });
      if (await page.evaluate(() => state.turn && state.turn[0] + state.turn[1] >= 1 && !state.isResolvingKickoff && ![MODES.LOCKED, MODES.SETUP].includes(state.mode))) break;
    }
    await page.evaluate(() => { AI.set(0, false); AI.set(1, false); });
    for (let k = 0; k < 40; k++) {   // (whatever was under way finished: an action half done, a push choice)
      await wait(300);
      if (await page.evaluate(() => state.mode === MODES.IDLE && !state.isResolvingKickoff && !state.combat)) break;
      await page.evaluate(() => { const t = state.activeTeam; AI.set(t, true); setTimeout(() => AI.set(t, false), 150); });
    }
    const set = await page.evaluate(([ldx, blitzFar, many, adj]) => {
      const me = state.activeTeam, them = 1 - me, ez = them === 0 ? CFG.cols - 1 : 0, dir = them === 0 ? 1 : -1;   // (they run towards ez)
      window.AIP[me] = { brain: 'x', ldxOn: ldx };
      const mine = state.players.filter(p => p.team === me && p.x >= 0 && !p.isReserve), theirs = state.players.filter(p => p.team === them && p.x >= 0 && !p.isReserve);
      mine.forEach(p => { p.isDown = false; p.isStunned = false; p.hasActed = false; p.remainingMA = p.ma; p.rushes = 2; p.actionTaken = null; p.hasBlocked = false; p.usedSkills = []; });
      theirs.forEach(p => { p.isDown = false; p.isStunned = false; });
      const c = theirs.find(p => /Catcher/i.test(p.type)) || theirs[0];
      // their carrier 4 from scoring, middle row; the rest of theirs well back
      c.x = ez - dir * 4; c.y = 7;
      theirs.filter(p => p !== c).forEach((p, i) => { p.x = ez - dir * (20 + (i % 3)); p.y = 1 + (i * 3) % 13; });
      // ours 13 squares behind him (out of reach), but the two Catchers 10 back (a Rush to reach him); (many) the two Blitzers
      // 9 back as well, four in reach; (blitzFar) one Blitzer 5 away. In the marks case the Blitz is already used
      mine.forEach((p, i) => { p.x = c.x - dir * 13; p.y = 1 + (i * 2) % 13; });
      mine.filter(p => /Catcher/i.test(p.type)).forEach((p, i) => { p.x = c.x - dir * 10; p.y = 5 + i * 4; });
      if (many) mine.filter(p => /Blitzer/i.test(p.type)).forEach((p, i) => { p.x = c.x - dir * 9; p.y = 6 + i * 2; });
      if (adj) { const k = mine.find(p => /Catcher/i.test(p.type)); k.x = c.x - dir; k.y = c.y; }   // (adj: one Catcher already next to him - ST 2 v 2, one die)
      if (blitzFar) { const b = mine.find(p => /Blitzer/i.test(p.type)); if (b) { b.x = c.x - dir * 5; b.y = 7; } }
      state.ball.carrierId = c.id; state.ball.x = c.x; state.ball.y = c.y;
      state.blitzUsed = !blitzFar;   // (the marks case: the Blitz already used, as in the owner's game)
      return { me, cid: c.id, cx: c.x, cy: c.y };
    }, [ldx, blitzFar, many, adj]);
    if (process.env.LDX_DEBUG) console.log(name, 'ldx', JSON.stringify(await page.evaluate(() => AI.debugX.ldx())));
    if (process.env.LDX_DEBUG) console.log(name, 'first plan', JSON.stringify(await page.evaluate(() => { const pl = AI.debugX.choose(); return pl && { pid: pl.pid, kind: pl.kind, who: pl.pid != null && getPlayerById(pl.pid).type, mode: state.mode, turn: state.turn, blitz: state.blitzUsed }; })));
    await page.evaluate(me => { AIX.st[me] = {}; AI.reset(); AI.start(); AI.set(me, true); }, set.me);   // (reset: forget the players it had used this turn)
    const t1 = Date.now();
    while (Date.now() - t1 < 30000) { await wait(200); if (await page.evaluate(me => state.activeTeam !== me || state.mode === MODES.LOCKED && false, set.me)) break; }
    const out = await page.evaluate(([me, cid]) => {
      const c = getPlayerById(cid);
      const adj = state.players.filter(p => p.team === me && p.x >= 0 && Math.max(Math.abs(p.x - c.x), Math.abs(p.y - c.y)) === 1);
      const near = state.players.filter(p => p.team === me && p.x >= 0).map(p => p.type[0] + Math.max(Math.abs(p.x - c.x), Math.abs(p.y - c.y)) + (p.isDown ? 'D' : '')).join(' ');
      return { near, adj: adj.length, standing: adj.filter(p => !p.isDown).length, cDown: c.isDown, ball: state.ball.carrierId === cid, st: AIX.st[me], turnOver: state.activeTeam !== me };
    }, [set.me, set.cid]);
    console.log(name, JSON.stringify(out));
    check(!errors.length, `${name}: no page errors`, errors);
    await ctx.close();
    return out;
  };
  const a = await run('marks, ldx on', 1, false);
  const a0 = await run('marks, ldx off', 0, false);
  check(a.adj >= 1 || a.cDown, 'ldx on: at least one of ours ends next to their carrier (or he is down)', a);
  check((a.st['ldx mark'] || 0) + (a.st['ldx sure'] || 0) + (a.st['ldx assist'] || 0) + (a.st['dp1'] || 0) >= 1, 'ldx on: the last-ditch plan (or a sure move, dp1, when one reached him) acted', a.st);
  check(!(a0.st['ldx mark'] || a0.st['ldx sure']), 'ldx off: it never acts', a0.st);
  const m = await run('four in reach, ldx on', 1, false, true);
  check(!(m.st['ldx on'] || m.st['ldx mark'] || m.st['ldx sure'] || m.st['ldx assist']), 'four of ours in reach: not desperate, ldx stays off', m.st);
  const k = await run('one next to him, ldx on', 1, false, false, true);
  check((k.st['ldx block'] || 0) >= 1, 'ldx on, one of ours next to him: he blocks him, even on one die', k.st);
  check(k.cDown || k.adj >= 1, 'after the block: he is down, or still in a tackle zone (the follow-up)', k);
  const b = await run('blitz, ldx on', 1, true);
  check((b.st['ldx assist'] || 0) + (b.st['ldx mark'] || 0) + (b.st['ldx sure'] || 0) + (b.st['ca1 hit'] || 0) >= 1 || b.cDown, 'Blitzer in reach: the Blitz on him (or an assist / marks), or he is down', b);
  await done(browser);
})();
