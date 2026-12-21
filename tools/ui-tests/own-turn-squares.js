// Movement squares only on your own turn (v7.24): the coloured movement squares and the planned route show while a person at this
// device moves their player, never while the computer moves; On the Ball (a move in the opposition's turn) still shows them to its
// coach. The two-device case is checked in net-live.js.
// usage: node tools/ui-tests/own-turn-squares.js [outDir]
const { chromium, check, done, openGame, OUT } = require('./lib');
(async () => {
  const browser = await chromium.launch({ channel: process.platform === 'win32' ? 'chrome' : undefined });
  const { page, errors } = await openGame(browser, { viewport: { width: 412, height: 860 } });
  const wait = ms => page.waitForTimeout(ms);
  await page.evaluate(() => {
    // count the frames with squares, and the frames that had squares to show, by who was moving
    window.SQ = { ai: 0, aiHad: 0, me: 0 };
    const d = MSQ.draw; MSQ.draw = function () { const p = getPlayerById(state.selectedId); SQ[p && AI.isAI(p.team) ? 'ai' : 'me']++; return d.apply(this, arguments); };
    setInterval(() => { const p = state.selectedId != null && getPlayerById(state.selectedId); if (p && AI.isAI(p.team) && state.moves.length && state.mode === MODES.ACTION_MOVE) SQ.aiHad++; }, 10);
    try { localStorage.setItem('bb-replays', '0'); } catch (e) {}
    AI.set(0, true); AI.set(1, true); window.launchMatch('classic:human', 'classic:orc', { replaceOk: true, exhibition: true });
    setInterval(() => { const b = document.getElementById('btn-lineup-confirm'); if (b && b.offsetParent) b.click(); }, 300);
  });
  // a computer match at normal speed: the computer moves players, no squares
  let r; const t0 = Date.now();
  while (Date.now() - t0 < 120000) { await wait(500); r = await page.evaluate(() => ({ ...SQ, turn: state.turn })); if (r.aiHad >= 40) break; }
  check(r.aiHad >= 40, 'the computer had movement squares worked out while moving', r);
  check(r.ai === 0, 'none were drawn while the computer moved', r);
  await page.screenshot({ path: `${OUT}/own-turn-squares-computer.png` });
  // a person's own move, each style; the same position as the computer's draws nothing
  await page.evaluate(() => { AI.set(0, false); AI.set(1, false); });
  for (let k = 0; k < 60; k++) { await wait(300); if (await page.evaluate(() => state.mode === MODES.IDLE && !state.isResolvingKickoff && !isWalking() && !state.pendingRoll)) break; await page.evaluate(() => { const p = getPlayerById(state.selectedId); if (p && !isWalking() && !state.pendingRoll) { p.hasActed = true; state.mode = MODES.IDLE; refreshSelection(null); } }); }
  r = await page.evaluate(() => {
    const A = state.players.find(p => p.team === state.activeTeam && p.x >= 0 && p.x < CFG.cols && !p.isReserve && !p.isDown);
    A.hasActed = false; A.remainingMA = A.ma; A.rushes = 2; A.actionTaken = 'move'; state.mode = MODES.ACTION_MOVE; refreshSelection(A);
    const frame = () => { const a = SQ.me + SQ.ai; drawFrame(); return SQ.me + SQ.ai - a; };
    const out = { moves: state.moves.length, mode: state.mode === MODES.ACTION_MOVE };
    ['tiles', 'zone', 'classic'].forEach(s => { MSQ.set(s); out[s] = frame(); }); MSQ.set('tiles');
    AI.set(A.team, true); out.computer = frame(); AI.set(A.team, false);
    // On the Ball: the other side's coach, during this turn
    const q = state.players.find(p => p.team !== A.team && p.x >= 0 && p.x < CFG.cols && !p.isReserve && !p.isDown);
    const keep = [state.selectedId, state.moves, state.mode];
    state.otb = { team: q.team, id: q.id, finish() {} }; state.selectedId = q.id; state.moves = otbMoves(q); state.mode = MODES.ON_THE_BALL; out.otbMoves = state.moves.length;
    AI.set(A.team, true); out.otbMine = frame(); AI.set(A.team, false);
    AI.set(q.team, true); out.otbComputer = frame(); AI.set(q.team, false);
    state.otb = null; [state.selectedId, state.moves, state.mode] = keep; drawFrame();
    return out;
  });
  check(r.moves > 0 && r.mode && r.tiles && r.zone && r.classic, "a person's move shows the squares in all three styles", r);
  check(r.computer === 0, "the same move by the computer doesn't", r);
  check(r.otbMoves > 0 && r.otbMine > 0 && r.otbComputer === 0, "On the Ball in the computer's turn: shown to its own coach only", r);
  await wait(200); await page.screenshot({ path: `${OUT}/own-turn-squares-mine.png` });
  check(!errors.length, 'no page errors', errors);
  await done(browser);
})();
