// Undo a move (v6.50): a player who picked Move (or any action) and moved without a single dice roll can be put back on
// their starting square and pick again; once a roll is made (here a Rush) the Undo button goes.
// usage: node tools/ui-tests/undo-move.js [outDir]
const { chromium, check, done, openGame, OUT } = require('./lib');
(async () => {
  const browser = await chromium.launch({ channel: process.platform === 'win32' ? 'chrome' : undefined });
  const { ctx, page, errors } = await openGame(browser, { viewport: { width: 412, height: 860 }, query: '?simtest' });
  const wait = ms => page.waitForTimeout(ms);
  await page.evaluate(() => { try { localStorage.setItem('bb-replays', '0'); } catch (e) {}
    window.AIP = [{ brain: 'x' }, { brain: 'x' }]; AI.set(0, true); AI.set(1, true); window.launchMatch('classic:human', 'classic:orc', { replaceOk: true, exhibition: true }); });
  const t0 = Date.now();
  while (Date.now() - t0 < 60000) {
    await wait(300);
    await page.evaluate(() => { const b = document.getElementById('btn-lineup-confirm'); if (b && b.offsetParent) b.click(); });
    if (await page.evaluate(() => state.turn && state.turn[0] + state.turn[1] >= 1 && !state.isResolvingKickoff && ![MODES.LOCKED, MODES.SETUP].includes(state.mode))) break;
  }
  await page.evaluate(() => { AI.set(0, false); AI.set(1, false); });
  for (let k = 0; k < 40; k++) { await wait(300); if (await page.evaluate(() => state.mode === MODES.IDLE && !state.isResolvingKickoff)) break; }
  const set = await page.evaluate(() => {
    const me = state.activeTeam, them = 1 - me;
    const mine = state.players.filter(p => p.team === me && p.x >= 0 && !p.isReserve), theirs = state.players.filter(p => p.team === them && p.x >= 0 && !p.isReserve);
    mine.forEach((p, i) => { p.isDown = false; p.isStunned = false; p.hasActed = false; p.remainingMA = p.ma; p.rushes = 2; p.actionTaken = null; p.hasBlocked = false; p.usedSkills = []; p.x = 2 + (i % 2); p.y = 1 + (i * 2) % 13; });
    theirs.forEach((p, i) => { p.isDown = false; p.isStunned = false; p.x = 22 + (i % 2); p.y = 1 + (i * 2) % 13; });
    const A = mine.find(p => /Lineman/i.test(p.type) && !p.skills.some(k => /Bone Head|Really Stupid|Animal|Bloodlust|Take Root/.test(k))) || mine[0]; A.x = 10; A.y = 7;
    state.ball.carrierId = A.id; state.ball.x = -1; state.ball.y = -1; state.blitzUsed = state.passUsed = state.handoffUsed = false;
    refreshSelection(A); render();
    return { id: A.id, ma: A.ma };
  });
  const vis = id => page.evaluate(id => { const e = document.getElementById(id); return !!e && !e.classList.contains('hidden'); }, id);
  const walk = async (x, y) => { await page.evaluate(([x, y]) => { const p = getPlayerById(state.selectedId), m = state.moves.find(m => m.x === x && m.y === y); startPath(p, m.path); }, [x, y]);
    for (let k = 0; k < 40; k++) { await wait(150); if (await page.evaluate(() => !isWalking() && !state.pendingRoll)) break; } };
  // 1. Move, walk 3 squares: Undo shows; tap it: back on the start square, no action, Blitz offered again
  await page.evaluate(() => document.querySelector('#btn-action-move').click());
  check(!(await vis('btn-undo-action')), 'no Undo before moving (Cancel does that)');
  await walk(13, 7);
  check(await vis('btn-undo-action'), 'Undo shows after a move with no dice');
  await page.screenshot({ path: OUT + '/undo-move.png' });
  await page.evaluate(() => document.querySelector('#btn-undo-action').click());
  let r = await page.evaluate(id => { const p = getPlayerById(id); return { x: p.x, y: p.y, ma: p.remainingMA, act: p.actionTaken, mode: state.mode, idle: MODES.IDLE, blitz: !document.getElementById('btn-action-blitz').classList.contains('hidden'), ball: state.ball.carrierId === id }; }, set.id);
  check(r.x === 10 && r.y === 7 && r.ma === set.ma && r.act === null && r.mode === r.idle, 'back on the start square with full MA and no action', r);
  check(r.blitz && r.ball, 'Blitz can be picked again, still holding the ball', r);
  // 2. Blitz this time, then walk: Undo frees the Blitz for the turn again
  await page.evaluate(() => { document.querySelector('#btn-action-blitz').click(); const c = state.pitchPick && state.pitchPick.cells[0]; if (c) { pitchPickTap(c.x, c.y); pitchPickTap(c.x, c.y); } });   // (names its target first)
  await walk(12, 7);
  await page.evaluate(() => document.querySelector('#btn-undo-action').click());
  r = await page.evaluate(() => ({ used: state.blitzUsed }));
  check(r.used === false, 'undoing a Blitz frees the team Blitz again', r);
  // 2b. a Prone player who stood up (3 MA) and stepped: Undo lays them back down
  await page.evaluate(id => { const p = getPlayerById(id); p.isDown = true; refreshSelection(p); }, set.id);
  await page.evaluate(() => document.querySelector('#btn-action-move').click());
  await walk(11, 7);
  await page.evaluate(() => document.querySelector('#btn-undo-action').click());
  r = await page.evaluate(id => { const p = getPlayerById(id); p.isDown = false; refreshSelection(p); return { x: p.x, ma: p.remainingMA }; }, set.id);
  check(r.x === 10 && r.ma === set.ma, 'standing up is undone too', r);
  // 3. Move all the way and Rush once: a dice roll, so no Undo
  await page.evaluate(() => document.querySelector('#btn-action-move').click());
  await page.evaluate(id => { const p = getPlayerById(id); p.remainingMA = 1; updateValidActions(p); }, set.id);
  await walk(12, 7);
  for (let k = 0; k < 20 && await vis('btn-roll-confirm'); k++) { await page.evaluate(() => document.querySelector('#btn-roll-confirm').click()); await wait(400); }
  for (let k = 0; k < 20; k++) { await wait(200); if (await page.evaluate(() => !isWalking() && !state.pendingRoll)) break; }
  r = await page.evaluate(id => { const p = getPlayerById(id); return { x: p.x, down: p.isDown, acted: p.hasActed }; }, set.id);
  check(!(await vis('btn-undo-action')), 'no Undo once the Rush has been rolled', r);
  check(!errors.length, 'no page errors', errors);
  await ctx.close();
  await done(browser);
})();
