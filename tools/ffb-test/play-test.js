// Play a match in BludBowl against a robot coach on the test FFB server (see README.md). Phone size.
// SECS=120 node tools/ffb-test/play-test.js   (the FFB server must be running on port 22227; needs ws + lz-string in tools/ffb-test)
// BludBowl coaches Kalimar's Humans (pressing its own buttons and tapping the pitch the way a person would, with simple choices);
// the robot coaches BattleLore's Orcs.
const { chromium, openGame, check, done, OUT } = require('../ui-tests/lib');
const fs = require('fs'), path = require('path'), { spawn } = require('child_process');
const SECS = +process.env.SECS || 120;
(async () => {
  const game = 'p' + Date.now() % 100000;
  const b = await chromium.launch();
  const { ctx, page, errors } = await openGame(b, { viewport: { width: 412, height: 860 } });
  await ctx.route('https://cdnjs.cloudflare.com/ajax/libs/lz-string/**', r => r.fulfill({ contentType: 'application/javascript', body: fs.readFileSync(require.resolve('lz-string/libs/lz-string.min.js'), 'utf8') }));
  page.on('console', m => { if (m.type() === 'error') console.log('console:', m.text().slice(0, 300)); });
  await page.waitForTimeout(3000);
  await page.evaluate(g => { document.getElementById('frep-ask').classList.remove('hidden');
    FLIVE.watch({ server: 'ws://127.0.0.1:22227/command', coach: 'Kalimar', key: 'f14bcf4b9ce4dd76dcc324a034dcabb6', game: g, team: 'teamHumanKalimar' }); }, game);
  await page.waitForTimeout(1500);
  const bot = spawn('node', [path.join(__dirname, 'robot.js'), 'BattleLore', '77acbde639f9676910987a94227d1192', game, 'teamOrcBattleLore', '/tmp/' + game + '-bot.log'],
    { stdio: ['ignore', fs.openSync('/tmp/' + game + '-bot.out', 'w'), 'inherit'], env: Object.assign({}, process.env, { TURN_MS: '2500' }) });
  const seen = new Set(), stats = { real: 0, covered: 0, setup: 0, kick: 0, moves: 0, blocks: 0, turns: 0, dice: 0, pushes: 0, follow: 0 };
  let last = '', moved = 0, turnKey = '';
  // a tap on a pitch square the way a finger would (on the canvas), unless the panel or the log covers it there
  const tapSq = async sq => { const pt = await page.evaluate(([x, y]) => { const cv = document.getElementById('gameCanvas'), r = cv.getBoundingClientRect(), z = state.camera.zoom, ts = CFG.tileSize;
      const cx = r.left + state.camera.x + (x + 0.5) * ts * z, cy = r.top + state.camera.y + (y + 0.5) * ts * z; return { cx, cy, ok: document.elementFromPoint(cx, cy) === cv }; }, sq);
    if (pt.ok) { await page.mouse.click(pt.cx, pt.cy); stats.real++; } else { await page.evaluate(q => FLIVE.tap(...q), sq); stats.covered++; } };
  const t0 = Date.now();
  while (Date.now() - t0 < SECS * 1000) {
    await page.waitForTimeout(700);
    const st = await page.evaluate(() => { const fp = document.getElementById('fp'), d = FLIVE.debug(), g = d.S && d.S.cur;
      return { msg: fp ? document.getElementById('fp-msg').textContent : (document.getElementById('frep-note') || {}).textContent, btns: fp ? [...fp.querySelectorAll('button')].map(b => (b.disabled ? '-' : '') + b.textContent) : [],
        tm: g && g.turnMode, hp: g && g.homePlaying, turn: g && g.turnDataHome && g.turnDataHome.turnNr, fin: g && g.finished, score: g && g.gameResult ? [g.gameResult.teamResultHome.score, g.gameResult.teamResultAway.score] : null }; });
    if (st.msg !== last) { console.log(`[${((Date.now() - t0) / 1000).toFixed(0)}s] ${st.tm} ${st.hp ? 'US' : 'them'} | ${st.msg} | ${st.btns.join(' / ')}`); last = st.msg; }
    if (st.fin) break;
    const press = async label => { const ok = await page.evaluate(l => { const b = [...document.querySelectorAll('#fp-btns button')].find(b => !b.disabled && b.textContent.replace(/^✓ /, '') === l); if (b) b.click(); return !!b; }, label); return ok; };
    const m = st.msg || '';
    seen.add(m.split(':')[0]);
    if (/Call the coin/.test(m)) await press('Heads');
    else if (/You won the toss/.test(m)) await press('Receive');
    else if (/^Inducements/.test(m)) await press('OK, none');
    else if (/\(tap to choose\)/.test(m)) { if (st.btns.includes('-Done')) { const b = st.btns.find(x => !x.startsWith('✓') && x !== '-Done' && x !== 'Done'); if (b) await press(b.replace(/^-/, '')); } else await press('Done'); }
    else if (/Re-roll\?/.test(m)) await press(st.btns.includes('Team re-roll') ? 'Team re-roll' : 'No re-roll');
    else if (/^Block dice/.test(m) && /pick one/.test(m)) { const best = ['POW!', 'Stumble', 'Push', 'Both Down', 'Skull'].find(f => st.btns.includes(f)); if (best) { await press(best); stats.dice++; } }
    else if (/^Follow up/.test(m)) { await press('Follow up'); stats.follow++; }
    else if (/^Push: tap/.test(m)) { const sq = await page.evaluate(() => { const q = (FLIVE.debug().S.cur.fieldModel.pushbackSquareArray || []).find(q => q.homeChoice && !q.locked); return q && q.coordinate; });
      if (sq) { await page.evaluate(([x, y]) => FLIVE.tap(x, y), sq); stats.pushes++; } }
    else if (/: use .*\?$/.test(m)) await press('Use it');
    else if (/apothecary/.test(m)) await press('Use it');
    else if (/^Set-up/.test(m)) { if (st.btns.includes('Auto set-up')) { await press('Auto set-up'); stats.setup++; await page.waitForTimeout(800); } else if (st.btns.includes('Done')) await press('Done'); }
    else if (/^Kick-off: tap/.test(m)) { await tapSq([19, 7]); stats.kick++; }
    else if (/^Touchback/.test(m)) { await page.evaluate(() => { const g = FLIVE.debug().S.cur, me = g.teamHome.playerArray.map(p => p.playerId); const d = g.fieldModel.playerDataArray.find(d => me.includes(d.playerId) && d.playerCoordinate && d.playerCoordinate[0] >= 0 && d.playerCoordinate[0] < 26 && (d.playerState & 255) === 1); if (d) FLIVE.tap(...d.playerCoordinate); }); }
    else if (/^Your turn/.test(m)) {
      if (turnKey !== st.turn + ':' + st.tm) { turnKey = st.turn + ':' + st.tm; moved = 0; stats.turns++; }
      if (moved >= 2) { await press('End turn'); continue; }
      // pick a player: one next to an opponent blocks; otherwise one moves 2 squares forward
      const plan = await page.evaluate(() => { const g = FLIVE.debug().S.cur, me = new Set(g.teamHome.playerArray.map(p => p.playerId)), D = g.fieldModel.playerDataArray;
        const on = d => d.playerCoordinate && d.playerCoordinate[0] >= 0 && d.playerCoordinate[0] < 26, adj = (a, b) => Math.max(Math.abs(a[0] - b[0]), Math.abs(a[1] - b[1])) === 1;
        const mine = D.filter(d => me.has(d.playerId) && on(d) && (d.playerState & 255) === 1 && (d.playerState & 0x100)), opp = D.filter(d => !me.has(d.playerId) && on(d) && (d.playerState & 255) === 1);
        const occ = (x, y) => D.some(d => on(d) && d.playerCoordinate[0] === x && d.playerCoordinate[1] === y);
        for (const p of mine) { const o = opp.find(o => adj(o.playerCoordinate, p.playerCoordinate)); if (o) return { kind: 'block', p: p.playerCoordinate, o: o.playerCoordinate }; }
        for (const p of mine.sort(() => Math.random() - 0.5)) { const [x, y] = p.playerCoordinate; for (const dx of [2, 1]) { const t = [x + dx, y]; if (t[0] < 26 && !occ(...t) && !occ(x + 1, y)) return { kind: 'move', p: p.playerCoordinate, t }; } }
        return null; });
      if (!plan) { await press('End turn'); continue; }
      await tapSq(plan.p); await page.waitForTimeout(300);
      if (plan.kind === 'block') { await press('Block'); await page.waitForTimeout(500); await tapSq(plan.o); stats.blocks++; }
      else { await press('Move'); await page.waitForTimeout(500); await tapSq(plan.t); await page.waitForTimeout(250); await tapSq(plan.t); stats.moves++; }
      moved++;
      await page.waitForTimeout(1200);
    }
    else if (/what do they do|: tap /.test(m)) { await press('Done with this player'); }
    else if (/carry on when ready/.test(m)) await press('Done');
    else if (/OK$/.test(st.btns.join())) await press('OK');
  }
  const fin = await page.evaluate(() => { const g = FLIVE.debug().S.cur; return { dlg: JSON.stringify(g.dialogParameter), pbs: JSON.stringify(g.fieldModel.pushbackSquareArray), tm: g.turnMode, half: g.half, turn: g.turnDataHome.turnNr, onPitch: state.players.filter(p => p.x >= 0).length, log: document.getElementById('message-log').innerText.slice(-400) }; });
  console.log(stats, fin);
  await page.screenshot({ path: OUT + '/fumbbl-play.png' });
  check(stats.setup > 0, 'set up the team');
  check(stats.turns >= 2, 'played turns', stats.turns);
  check(stats.moves > 0, 'moved players', stats.moves);
  check(stats.real > 0, 'taps on the pitch itself work', stats);
  check(!errors.length, 'no page errors', errors);
  bot.kill();
  await done(b);
})();
