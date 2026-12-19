// Set-up in an FFB match works like the game's own set-up (v6.97): eleven go on by themselves, a tap picks a player and a second
// tap moves or swaps them, reserves come from the dugout, no more than 11, the checks before Done, saved formations, and the
// game's set-up shading. Phone size, against a robot on the test FFB server (see README.md; the server must be running on 22227).
// node tools/ffb-test/setup-test.js [outDir]     (TW_CSS=/path/tailwind.css if cdn.tailwindcss.com is blocked)
const { chromium, openGame, check, done, OUT } = require('../ui-tests/lib');
const fs = require('fs'), path = require('path'), { spawn } = require('child_process');
(async () => {
  const game = 's' + Date.now() % 100000;
  const b = await chromium.launch();
  const { ctx, page, errors } = await openGame(b, { viewport: { width: 412, height: 860 } });
  await ctx.route('https://cdnjs.cloudflare.com/ajax/libs/lz-string/**', r => r.fulfill({ contentType: 'application/javascript', body: fs.readFileSync(require.resolve('lz-string/libs/lz-string.min.js'), 'utf8') }));
  await page.evaluate(() => localStorage.removeItem('bb-formations'));
  if (process.env.DBG) { const LZ = require('lz-string'); page.on('websocket', ws => { ws.on('framesent', f => { try { const j = JSON.parse(LZ.decompressFromUTF16(String(f.payload))); if (j.netCommandId !== 'clientPing') console.log('>>', JSON.stringify(j).slice(0, 160)); } catch (e) {} });
    ws.on('framereceived', f => { try { const t = typeof f.payload === 'string' ? f.payload : f.payload.toString('utf8'); const j = JSON.parse(LZ.decompressFromUTF16(t)); if (/serverModelSync/.test(j.netCommandId)) console.log('<<', JSON.stringify(j.modelChangeList).slice(0, 300)); } catch (e) {} }); }); }
  await page.evaluate(g => { document.getElementById('frep-ask').classList.remove('hidden');
    FLIVE.watch({ server: 'ws://127.0.0.1:22227/command', coach: 'Kalimar', key: 'f14bcf4b9ce4dd76dcc324a034dcabb6', game: g, team: 'teamHumanKalimar' }); }, game);
  await page.waitForTimeout(1500);
  const bot = spawn('node', [path.join(__dirname, 'robot.js'), 'BattleLore', '77acbde639f9676910987a94227d1192', game, 'teamOrcBattleLore', '/tmp/' + game + '-bot.log'],
    { stdio: ['ignore', fs.openSync('/tmp/' + game + '-bot.out', 'w'), 'inherit'], env: Object.assign({}, process.env, { TURN_MS: '2500' }) });
  const st = () => page.evaluate(() => { const fp = document.getElementById('fp'), d = FLIVE.debug(), g = d.S && d.S.cur;
    if (document.body.classList.contains('fp-setup')) { const cb = document.getElementById('btn-confirm-setup'), bk = document.getElementById('fp-setup-back');   // (v7.04: the game's own set-up bar)
      return { msg: 'Set-up: ' + document.getElementById('setup-controls-container').textContent.replace(/\s+/g, ' ').trim() + ' ' + (cb.disabled ? cb.title : ''), btns: [cb.disabled ? '-Done' : 'Done'].concat(bk ? ['Back to reserves'] : []), tm: g && g.turnMode, hp: g && g.homePlaying }; }
    return { msg: fp ? document.getElementById('fp-msg').textContent : '', btns: fp ? [...fp.querySelectorAll('button')].map(b => (b.disabled ? '-' : '') + b.textContent) : [], tm: g && g.turnMode, hp: g && g.homePlaying }; });
  const press = l => page.evaluate(l => { if (l === 'Auto set-up') { const P = FLIVE.debug().P; P.autoSetup(); setTimeout(() => P.think(), 800); return true; } if (document.body.classList.contains('fp-setup')) { const b = document.getElementById(l === 'Done' ? 'btn-confirm-setup' : l === 'Back to reserves' ? 'fp-setup-back' : 'x'); if (!b || b.disabled) return false; b.click(); return true; }
    const b = [...document.querySelectorAll('#fp-btns button')].find(b => !b.disabled && b.textContent === l); if (b) b.click(); return !!b; }, l);
  // ours on the pitch / in the reserves, from BludBowl's own copy of the match
  const mine = () => page.evaluate(() => { const g = FLIVE.debug().S.cur, me = new Set(g.teamHome.playerArray.map(p => p.playerId)), D = g.fieldModel.playerDataArray.filter(d => me.has(d.playerId));
    const on = d => d.playerCoordinate && d.playerCoordinate[0] >= 0 && d.playerCoordinate[0] < 26;
    return { on: D.filter(on).map(d => [d.playerId, d.playerCoordinate]), res: D.filter(d => (d.playerState & 255) === 9).map(d => d.playerId) }; });
  // a tap where a finger would: a pitch square, or a player in the dugout (Stadium & dugouts)
  const tapSq = ([x, y]) => page.evaluate(([x, y]) => { const cv = document.getElementById('gameCanvas'), r = cv.getBoundingClientRect(), z = state.camera.zoom, ts = CFG.tileSize;
    const p = VIEW.out(state.camera.x + (x + 0.5) * ts * z, state.camera.y + (y + 0.5) * ts * z);
    cv.dispatchEvent(new MouseEvent('click', { bubbles: true, cancelable: true, clientX: r.left + p.x, clientY: r.top + p.y })); }, [x, y]);
  const tapDug = fid => page.evaluate(fid => { const p = FREP.live.player(fid); return FLIVE.dugTap(p); }, fid);
  let s = null; const t0 = Date.now();
  // answer the start of the match until it's our set-up
  while (Date.now() - t0 < 60000) {
    await page.waitForTimeout(500); s = await st();
    if (await page.evaluate(() => { const m = document.getElementById('modal-lineup'), b = document.getElementById('btn-lineup-confirm'); if (m.classList.contains('hidden') || b.disabled) return false; window.__lineup = (window.__lineup || 0) + 1; b.click(); return true; })) { await page.waitForTimeout(1200); continue; }   // (v7.04: the game's line-up screen)
    if (s.tm === 'setup' && s.hp && /^Set-up/.test(s.msg)) break;
    if (/^Inducements/.test(s.msg)) await page.evaluate(() => { const b = document.querySelector('#ex-ind [data-fact="buy"]'); if (b) b.click(); });
    else if (/coin toss/.test(s.msg)) await press('Heads');
    else if (/won the toss/.test(s.msg)) await press('Kick');
  }
  await page.waitForTimeout(1500); s = await st(); let m = await mine();
  check(/^Set-up/.test(s.msg), 'our set-up comes', s.msg);
  check(await page.evaluate(() => window.__lineup > 0), 'the line-up screen comes first, as in the game');
  check(m.on.length === 11, 'the eleven picked go on, as in the game', m.on.length);
  check(await page.evaluate(() => { const r = document.getElementById('panel-log-container').getBoundingClientRect(); return innerHeight - r.bottom < 30; }), 'the match log sits at the bottom in set-up');
  check(/Pitch: 11\/11 .*LOS: 3\/3/.test(s.msg) && s.btns.includes('Done'), 'the checks pass and Done is on', s.msg);
  if (process.env.SHOTS) { await page.waitForTimeout(3000); await page.screenshot({ path: process.env.SHOTS + '/ffb-setup-bar.png' }); }
  check(await page.evaluate(() => !document.getElementById('form-slots').classList.contains('hidden')), 'the saved formations box shows');
  await page.screenshot({ path: OUT + '/ffb-setup-1.png' });
  // a tap on empty grass with nobody picked does nothing (it used to bring on a reserve)
  await tapSq([3, 1]); await page.waitForTimeout(800); m = await mine();
  check(m.on.length === 11, 'empty grass does nothing with nobody picked', m.on.length);
  // pick one, tap another: they swap
  const [a, b2] = [m.on[0], m.on[5]];
  await tapSq(a[1]); await page.waitForTimeout(400); const card = await page.evaluate(() => document.body.classList.contains('frep-info') && getComputedStyle(document.getElementById('panel-unit-container')).display !== 'none');
  if (process.env.SHOTS) await page.screenshot({ path: process.env.SHOTS + '/ffb-setup-card.png' });
  check(card, 'tapping a player in set-up shows their card');
  await tapSq(b2[1]); await page.waitForTimeout(1000); m = await mine();
  const pa = m.on.find(q => q[0] === a[0]), pb = m.on.find(q => q[0] === b2[0]);
  check(pa && pb && pa[1] + '' === b2[1] + '' && pb[1] + '' === a[1] + '', 'two players swap places', { a: pa, b: pb });
  // a reserve with eleven on: refused
  if (m.res.length) {
    await tapDug(m.res[0]); await page.waitForTimeout(300); await tapSq([2, 7]); await page.waitForTimeout(800);
    const m2 = await mine(); check(m2.on.length === 11, 'no twelfth player', m2.on.length);
    // the reserve picked and a pitch player tapped: they swap (the pitch player to the reserves)
    const tgt = m2.on[m2.on.length - 1];
    await tapSq(tgt[1]); await page.waitForTimeout(1000);
    const m3 = await mine(); check(m3.on.some(q => q[0] === m.res[0] && q[1] + '' === tgt[1] + '') && m3.res.includes(tgt[0]), 'a reserve swaps with a pitch player', { on: m3.on.length });
    m = m3;
  } else check(false, 'Kalimar has a reserve to test with');
  // Back to reserves: 10 on, Done off with the reason
  await tapSq(m.on[3][1]); await page.waitForTimeout(300); if (process.env.DBG) console.log(m.on[3], await st()); const pr = await press('Back to reserves'); await page.waitForTimeout(1000); if (process.env.DBG) console.log('pressed', pr, JSON.stringify(await mine()));
  s = await st(); m = await mine();
  check(m.on.length === 10 && s.btns.includes('-Done') && /Field 11 players/.test(s.msg), 'back to the reserves: 10 on, Done waits', s.msg);
  // too many in a wide zone: reported
  await tapDug(m.res[0]); await page.waitForTimeout(300); await tapSq([6, 0]); await page.waitForTimeout(900);
  const top = (await mine()).on.filter(q => q[1][1] < 4);
  for (let i = 0, y = 1; top.length + i < 3 && i < 3; i++, y++) { const mm = await mine(); const mover = mm.on.find(q => q[1][1] >= 4 && q[1][0] < 12); if (!mover) break; await tapSq(mover[1]); await page.waitForTimeout(300); await tapSq([5 - i, y]); await page.waitForTimeout(900); }
  s = await st(); check(/Max 2 in the (top|left) wide zone/i.test(s.msg) && s.btns.includes('-Done'), 'three in a wide zone: reported, Done waits', s.msg);
  await page.screenshot({ path: OUT + '/ffb-setup-2.png' });
  // Auto set-up puts it right; save it as formation 1, change it, load it back
  await press('Auto set-up'); await page.waitForTimeout(1500); m = await mine(); s = await st();
  check(m.on.length === 11 && s.btns.includes('Done'), 'Auto set-up: eleven again, valid', s.msg);
  const before = JSON.stringify(m.on.slice().sort());
  await page.evaluate(() => { const box = document.getElementById('form-slots'); box.querySelector('[data-ftoggle]').click(); box.querySelector('[data-fsave]').click(); box.querySelector('[data-fslot="0"]').click(); });
  check(await page.evaluate(() => !!(JSON.parse(localStorage.getItem('bb-formations') || '{}')[Object.keys(JSON.parse(localStorage.getItem('bb-formations') || '{}'))[0]] || [])[0]), 'formation saved in slot 1');
  await tapSq(m.on[4][1]); await page.waitForTimeout(300); await tapSq([2, 7]); await page.waitForTimeout(900);
  check(JSON.stringify((await mine()).on.slice().sort()) !== before, 'moved one');
  await page.evaluate(() => { const box = document.getElementById('form-slots'); box.querySelector('[data-ftoggle]').click(); box.querySelector('[data-fslot="0"]').click(); });
  await page.waitForTimeout(2000);
  check(JSON.stringify((await mine()).on.slice().sort()) === before, 'formation 1 loads back exactly');
  await page.screenshot({ path: OUT + '/ffb-setup-3.png' });
  await press('Done'); await page.waitForTimeout(2500); s = await st();
  check(!(s.tm === 'setup' && s.hp), 'Done hands over to the other coach', s.tm + ' ' + s.hp);
  check(await page.evaluate(() => document.getElementById('form-slots').classList.contains('hidden')), 'the formations box goes once set-up is over');
  // the kick: their half shaded as the game shades it
  const t1 = Date.now(); while (Date.now() - t1 < 30000) { s = await st(); if (/^Kick-off: tap/.test(s.msg)) break; await page.waitForTimeout(500); }
  if (/^Kick-off/.test(s.msg)) await page.screenshot({ path: OUT + '/ffb-setup-kick.png' });
  check(/^Kick-off/.test(s.msg) || /other coach/.test(s.msg), 'then the kick-off (ours, or theirs when we receive: the toss is random)', s.msg);
  check(!errors.length, 'no page errors', errors.slice(0, 3));
  bot.kill(); await done(b);
})();
