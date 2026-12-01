// Our carrier marked by two of theirs, a free Catcher next to him with open space behind (the owner, 1 Dec: is a hand-off to a better
// placed neighbour considered?). The hand-off was lined up (switchPlay) but another plan moved the Catcher away first and the carrier
// dodged; with ehHold the receiver waits for the carrier - the turn should end with the ball in the Catcher's hands.
// usage: node tools/ui-tests/escape-handoff.js [outDir]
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
    const me = state.activeTeam, them = 1 - me, fwd = me === 0 ? 1 : -1;
    const mine = state.players.filter(p => p.team === me && p.x >= 0 && !p.isReserve), theirs = state.players.filter(p => p.team === them && p.x >= 0 && !p.isReserve);
    mine.forEach(p => { p.isDown = false; p.isStunned = false; p.hasActed = false; p.remainingMA = p.ma; p.rushes = 2; p.actionTaken = null; p.hasBlocked = false; p.usedSkills = []; });
    theirs.forEach(p => { p.isDown = false; p.isStunned = false; });
    // everyone well away; our carrier (a Lineman) at mid-pitch row 7, two of theirs on his front corners (they mark him, not the team-mate)
    const cx = 13, cy = 7;
    mine.forEach((p, i) => { p.x = cx - fwd * 8; p.y = 1 + (i * 2) % 13; });
    theirs.forEach((p, i) => { p.x = cx + fwd * 9; p.y = 1 + (i * 2) % 13; });
    const c = mine.find(p => /Lineman/i.test(p.type)), r = mine.find(p => /Catcher/i.test(p.type));
    c.x = cx; c.y = cy; r.x = cx - fwd; r.y = cy + 1;   // the Catcher behind him, diagonal
    const m1 = theirs[0], m2 = theirs[1]; m1.x = cx + fwd; m1.y = cy; m2.x = cx; m2.y = cy - 1;   // marking the carrier only
    state.ball.carrierId = c.id; state.ball.x = c.x; state.ball.y = c.y; state.blitzUsed = false; state.handoffUsed = false; state.passUsed = false;
    const tz = (x, y) => state.players.filter(q => q.team === them && q.x >= 0 && !q.isDown && Math.max(Math.abs(q.x - x), Math.abs(q.y - y)) === 1).length;
    return { me, cid: c.id, rid: r.id, cTz: tz(c.x, c.y), rTz: tz(r.x, r.y) };
  });
  console.log('position', JSON.stringify(set));
  const ask = async eh => page.evaluate(([me, eh]) => { window.AIP[me] = { brain: 'x', ehOn: eh }; const pl = AI.debugX.choosePure(); return pl && { pid: pl.pid, kind: pl.kind, receiver: pl.receiver, target: pl.target, sw: AI.debugX.switchPlay && AI.debugX.switchPlay() }; }, [set.me, eh]);
  const on = await ask(1), off = await ask(0);
  console.log('ehOn 1:', JSON.stringify(on)); console.log('ehOn 0:', JSON.stringify(off));
  check(set.cTz >= 2 && set.rTz === 0, 'set-up: carrier marked by two, team-mate free', set);
  // play the turn (ehOn 1) and see what the AI does
  const trace = await page.evaluate(me => { window.AIP[me] = { brain: 'x', ehOn: 1, ehHold: 1 }; window.AI_TRACE = []; AI.reset(); AI.start(); AI.set(me, true); return true; }, set.me);
  const t1 = Date.now();
  while (Date.now() - t1 < 30000) { await wait(300); if (await page.evaluate(me => state.activeTeam !== me, set.me)) break; }
  const out = await page.evaluate(([me, cid, rid]) => ({ trace: (window.AI_TRACE || []).slice(0, 12), carrier: state.ball.carrierId, byReceiver: state.ball.carrierId === rid, byCarrier: state.ball.carrierId === cid }), [set.me, set.cid, set.rid]);
  console.log('turn:', JSON.stringify(out));
  check(out.byReceiver, 'the turn played (ehHold 1): the ball ends with the free team-mate - handed off, not dodged out', out);
  check(!errors.length, 'no page errors', errors);
  await ctx.close();
  await done(browser);
})();
