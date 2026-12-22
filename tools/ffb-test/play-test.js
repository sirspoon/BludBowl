// Play a match in BludBowl against a robot coach on the test FFB server (see README.md). Phone size.
// SECS=120 node tools/ffb-test/play-test.js   (the FFB server must be running on port 22227; needs ws + lz-string in tools/ffb-test)
// BludBowl coaches Kalimar's Humans (pressing its own buttons and tapping the pitch the way a person would, with simple choices);
// the robot coaches BattleLore's Orcs. TEAM=teamGoblinKalimar (or teamDarkElfKalimar) tries the special actions too: bombs,
// Throw Team-mate, Chainsaw / Stab and jumps, and buys an inducement if there's gold. OPP=ai: BludBowl's AI coaches the Orcs.
const { chromium, openGame, check, done, OUT } = require('../ui-tests/lib');
const fs = require('fs'), path = require('path'), { spawn } = require('child_process');
const SECS = +process.env.SECS || 120, TEAM = process.env.TEAM || 'teamHumanKalimar';
(async () => {
  const game = 'p' + Date.now() % 100000;
  const b = await chromium.launch();
  const { ctx, page, errors } = await openGame(b, { viewport: { width: 412, height: 860 } });
  await ctx.route('https://cdnjs.cloudflare.com/ajax/libs/lz-string/**', r => r.fulfill({ contentType: 'application/javascript', body: fs.readFileSync(require.resolve('lz-string/libs/lz-string.min.js'), 'utf8') }));
  const conErr = []; page.on('console', m => { if (m.type() === 'error') { console.log('console:', m.text().slice(0, 300)); if (/FREP|FPLAY|FLIVE/.test(m.text())) conErr.push(m.text().slice(0, 120)); } });
  await page.waitForTimeout(3000);
  await page.evaluate(() => { localStorage.setItem('bb-dice-anim-block', '1'); localStorage.setItem('bb-dice-anim-other', '1'); localStorage.setItem('bb-dice-anim-arm', '1'); });
  await page.evaluate(() => { window.__rw = { open: 0, dice: 0 }; const m = document.getElementById('modal-roll'); new MutationObserver(() => { if (!m.classList.contains('hidden')) { window.__rw.open++; setTimeout(() => { if (document.querySelector('#roll-dfx .dfx-tray')) window.__rw.dice++; }, 100); } }).observe(m, { attributes: true, attributeFilter: ['class'] }); });   // (the rolling block dice, as a person gets them)
  await page.evaluate(() => {   // (v7.01: the dice sounds, and how often a block window opens that isn't your own)
    window.__snd = { rattle: 0, group: 0, hit: 0 }; ['rattle', 'group', 'hit'].forEach(k => { const f = SFX.dice && SFX.dice[k]; if (f) SFX.dice[k] = function () { window.__snd[k]++; return f.apply(this, arguments); }; });
    window.__bw2 = { own: 0, replay: 0, skipped: 0 }; window.__tum = 0; const tu = DICEFX.tumble; DICEFX.tumble = function () { if (document.body.classList.contains('fp-bw')) window.__tum++; return tu.apply(this, arguments); }; const ob = FLIVE.ownBlock; FLIVE.ownBlock = d => { const r = ob(d); if (r) window.__bw2.skipped++; return r; }; const m = document.getElementById('modal-dice'); let vis = false;
    new MutationObserver(() => { const v = !m.classList.contains('hidden'); if (v && !vis) window.__bw2[document.body.classList.contains('fp-bw') ? 'own' : 'replay']++; vis = v; }).observe(m, { attributes: true, attributeFilter: ['class'] }); });
  await page.evaluate(g => { document.getElementById('frep-ask').classList.remove('hidden');
    FLIVE.watch({ server: 'ws://127.0.0.1:22227/command', coach: 'Kalimar', key: 'f14bcf4b9ce4dd76dcc324a034dcabb6', game: g[0], team: g[1] }); }, [game, TEAM]);
  await page.waitForTimeout(1500);
  await page.evaluate(() => {   // (v7.09: the game's notices and sounds, as in a normal match)
    window.__ann = []; const an = window.announce; window.announce = function (t) { window.__ann.push(String(t)); return an.apply(this, arguments); };
    window.__sfx = {}; const sf = SFX.play; SFX.play = function (k) { window.__sfx[k] = (window.__sfx[k] || 0) + 1; return sf.apply(this, arguments); }; const sv = SFX.voice; if (sv) SFX.voice = function (k) { window.__sfx[k] = (window.__sfx[k] || 0) + 1; return sv.apply(this, arguments); }; });
  // OPP=ai: BludBowl's own AI coaches the Orcs instead of the robot (ai-coach.js, through tools/bridge-server.js)
  const bot = spawn('node', [path.join(__dirname, process.env.OPP === 'ai' ? 'ai-coach.js' : 'robot.js'), 'BattleLore', '77acbde639f9676910987a94227d1192', game, 'teamOrcBattleLore', '/tmp/' + game + '-bot.log'],
    { stdio: ['ignore', fs.openSync('/tmp/' + game + '-bot.out', 'w'), 'inherit'], env: Object.assign({ AI_PACE: '0' }, process.env, { TURN_MS: '2500' }) });
  const seen = new Set(), stats = { real: 0, covered: 0, setup: 0, kick: 0, moves: 0, blocks: 0, turns: 0, dice: 0, pushes: 0, follow: 0, shop: 0, bombs: 0, ttm: 0, special: 0, jumps: 0 };
  let last = '', moved = 0, turnKey = '';
  // a tap on a pitch square the way a finger would (on the canvas), unless the panel or the log covers it there
  const tapSq = async sq => { const pt = await page.evaluate(([x, y]) => { const cv = document.getElementById('gameCanvas'), r = cv.getBoundingClientRect(), z = state.camera.zoom, ts = CFG.tileSize;
      const cx = r.left + state.camera.x + (x + 0.5) * ts * z, cy = r.top + state.camera.y + (y + 0.5) * ts * z; const top = document.elementFromPoint(cx, cy); return { cx, cy, ok: top === cv, by: top ? (top.id || top.className || top.tagName) + '<' + ((top.closest('[id]') || {}).id || '') : '' }; }, sq);
    if (!pt.ok && /modal-dice|dice-|die-canvas|dfx-|clash/.test(pt.by) && !(stats.waitBW > 60000)) {   // (the last block window still closing: a person waits for it too)
      const t = Date.now(); while (Date.now() - t < 4000 && await page.evaluate(() => !document.getElementById('modal-dice').classList.contains('hidden'))) await page.waitForTimeout(100);
      stats.waitBW = (stats.waitBW || 0) + Date.now() - t; (stats.bwWaits = stats.bwWaits || []).push(Date.now() - t); return tapSq(sq); }
    if (pt.ok) { await page.mouse.click(pt.cx, pt.cy); stats.real++; } else { await page.evaluate(q => FLIVE.tap(...q), sq); stats.covered++; (stats.coveredBy = stats.coveredBy || []).push(String(pt.by).slice(0, 40));
      if (stats.covered === 3 && process.env.DBG) { await page.screenshot({ path: OUT + '/fumbbl-covered.png' }); console.log('covered:', await page.evaluate(() => JSON.stringify({ bw: document.body.className, md: document.getElementById('modal-dice').className, sub: (document.getElementById('dice-subtitle') || {}).textContent }))); } } };
  const t0 = Date.now();
  while (Date.now() - t0 < SECS * 1000) {
    await page.waitForTimeout(700);
    if (process.env.SHOTS && !global.__ls && await page.evaluate(() => !document.getElementById('modal-lineup').classList.contains('hidden'))) { global.__ls = 1; await page.waitForTimeout(400); await page.screenshot({ path: process.env.SHOTS + '/ffb-lineup.png' }); }
    if (await page.evaluate(() => { const m = document.getElementById('modal-lineup'), b = document.getElementById('btn-lineup-confirm'); if (m.classList.contains('hidden') || b.disabled) return false; window.__lineup = (window.__lineup || 0) + 1; b.click(); return true; })) { await page.waitForTimeout(1200); continue; }   // (v7.04: the game's line-up screen)
    const st = await page.evaluate(() => { const fp = document.getElementById('fp'), d = FLIVE.debug(), g = d.S && d.S.cur;
      if (document.body.classList.contains('fp-setup')) { const cb = document.getElementById('btn-confirm-setup');   // (v7.04: the game's own set-up bar)
        return { msg: 'Set-up: ' + document.getElementById('setup-controls-container').textContent.replace(/\s+/g, ' ').trim(), btns: cb.disabled ? ['-Done'] : ['Done'], tm: g && g.turnMode, hp: g && g.homePlaying, turn: null, fin: g && g.finished, score: null }; }
      { const r0 = document.getElementById('modal-roll'); if (r0.classList.contains('fp-own') && !r0.classList.contains('hidden')) { window.__rolltap = (window.__rolltap || 0) + 1; return { msg: 'Roll Dice window: ' + document.getElementById('roll-title').textContent, btns: ['Roll Dice'], tm: g && g.turnMode, hp: g && g.homePlaying, turn: null, fin: g && g.finished, score: null }; } }   // (v7.07: your own roll waits for the tap)
      { const rm = document.getElementById('modal-team-reroll'); if (rm.classList.contains('fp-own') && !rm.classList.contains('hidden')) { window.__rrw = (window.__rrw || 0) + 1; return { msg: 'Re-roll window: ' + document.getElementById('trr-desc').textContent, btns: ['Accept Failure', 'Use Reroll'], tm: g && g.turnMode, hp: g && g.homePlaying, turn: null, fin: g && g.finished, score: null }; } }   // (v7.06: the game's Roll Failed! window)
      { const fq = FLIVE.debug().P.follow(); if (fq) { window.__fsq = fq; window.__fol = (window.__fol || 0) + 1; return { msg: 'Follow up? (on the pitch)', btns: ['Follow up', 'Stay'], tm: g && g.turnMode, hp: g && g.homePlaying, turn: null, fin: g && g.finished, score: null }; } }   // (v7.06: as in the game)
      { const cm = document.getElementById('modal-choice'); if (cm.dataset.fpPick && !cm.classList.contains('hidden')) {   // (v7.10: a question in the game's own window)
        window.__pickWin = (window.__pickWin || []).concat([document.getElementById('choice-title').textContent]);
        return { msg: 'Question window: ' + document.getElementById('choice-title').textContent, btns: [...cm.querySelectorAll('button')].filter(b => !b.classList.contains('hidden') && b.offsetParent).map(b => b.textContent), tm: g && g.turnMode, hp: g && g.homePlaying, turn: null, fin: g && g.finished, score: null }; } }
      if (document.body.classList.contains('fp-unit') && document.body.dataset.fpTurn) {   // (v7.09: the other side's turn, in the unit panel too)
        window.__their = (window.__their || 0) + 1; const ab = document.getElementById('act-banner'); if (!ab.classList.contains('hidden') && !FREP.live.busy()) { window.__theirBanner = (window.__theirBanner || 0) + 1; window.__tbText = ab.textContent; }
        if (!/Computer|Their turn/.test(document.getElementById('btn-end-turn').textContent)) window.__theirLabel = (window.__theirLabel || 0) + 1;
        return { msg: 'Their turn: ' + document.getElementById('stats-panel').textContent.replace(/\s+/g, ' ').trim().slice(0, 60), btns: [], tm: g && g.turnMode, hp: g && g.homePlaying, turn: null, fin: g && g.finished, score: null }; }
      if (document.body.classList.contains('fp-unit')) {   // (v7.01: your turn in the game's own unit panel; End Turn in the top bar)
        const bs = [...document.querySelectorAll('#action-toolbar .fpa')].map(b => (b.disabled ? '-' : '') + b.textContent), h = (document.querySelector('#action-toolbar .fpa-hint') || {}).textContent || '';
        const inAct = bs.some(b => /^-?(Cancel|End Activation|Go)$/.test(b)), msg = h ? 'Player: tap ' + h : inAct ? 'Player: tap (in an action)' : bs.length && !bs.some(b => /^-?Move$/.test(b)) ? 'Player: what do they do?' : 'Your turn: tap a player.';   // (v7.25: no hint line now; a picked player's own buttons count as your turn)   // (v7.06: an action under way has a hint; picking one has none)
        window.__unit = (window.__unit || 0) + 1;
        return { msg, btns: bs.concat(['End turn']), tm: g && g.turnMode, hp: g && g.homePlaying, turn: g && g.turnDataHome && g.turnDataHome.turnNr, fin: g && g.finished, score: null }; }
      if (document.body.classList.contains('fp-ask')) { const ab = document.body.classList.contains('fp-askbtn');   // (v7.29: the game's banner and event panel)
        return { msg: document.getElementById('kickoff-banner').textContent, btns: ab ? [document.getElementById('btn-event-confirm').textContent] : [], tm: g && g.turnMode, hp: g && g.homePlaying, turn: g && g.turnDataHome && g.turnDataHome.turnNr, fin: g && g.finished, score: null }; }
      return { msg: fp ? document.getElementById('fp-msg').textContent : (document.getElementById('frep-note') || {}).textContent, btns: fp ? [...fp.querySelectorAll('button')].map(b => (b.disabled ? '-' : '') + b.textContent) : [],
        tm: g && g.turnMode, hp: g && g.homePlaying, turn: g && g.turnDataHome && g.turnDataHome.turnNr, fin: g && g.finished, score: g && g.gameResult ? [g.gameResult.teamResultHome.score, g.gameResult.teamResultAway.score] : null }; });
    if (st.msg !== last) { console.log(`[${((Date.now() - t0) / 1000).toFixed(0)}s] ${st.tm} ${st.hp ? 'US' : 'them'} | ${st.msg} | ${st.btns.join(' / ')}`); last = st.msg; }
    if (st.fin) break;
    if (await page.evaluate(() => !!document.querySelector('#modal-roll:not(.hidden) #roll-dfx .dfx-tray'))) { stats.rollDice = (stats.rollDice || 0) + 1; if (stats.rollDice === 1) await page.screenshot({ path: OUT + '/fumbbl-roll-dice.png' }); }
    const press = async label => { const ok = await page.evaluate(l => { if (document.body.classList.contains('fp-askbtn') && document.getElementById('btn-event-confirm').textContent === l) { document.getElementById('btn-event-confirm').click(); return true; }
      if (l === 'End turn' && document.body.classList.contains('fp-unit')) { document.getElementById('btn-end-turn').click(); return true; }
      if (l === 'Done' && document.body.classList.contains('fp-setup')) { const cb = document.getElementById('btn-confirm-setup'); if (cb.disabled) return false; cb.click(); return true; }
      const b = [...document.querySelectorAll('#fp-btns button, #action-toolbar .fpa')].find(b => !b.disabled && b.textContent.replace(/^✓ /, '') === l); if (b) b.click(); return !!b; }, label); return ok; };
    const m = st.msg || '';
    seen.add(m.split(':')[0]);
    if (/^Inducements/.test(m)) {   // (v7.00: the game's own shopping screen, #ex-ind; the coin toss answers itself)
      if (!stats.shop && process.env.SHOTS) await page.screenshot({ path: process.env.SHOTS + "/ffb-shop.png" });
      if (!stats.shop) { const ok = await page.evaluate(() => { const b = [...document.querySelectorAll('#ex-ind [data-find$="|1"]')].find(x => !x.disabled); if (b) b.click(); return !!b; }); if (ok) stats.shop++; await page.waitForTimeout(300); }
      await page.evaluate(() => { const b = document.querySelector('#ex-ind [data-fact="buy"]'); if (b) b.click(); }); }
    else if (/\(tap to choose\)/.test(m)) { if (st.btns.includes('-Done')) { const b = st.btns.find(x => !x.startsWith('✓') && x !== '-Done' && x !== 'Done'); if (b) await press(b.replace(/^-/, '')); } else await press('Done'); }
    else if (/Re-roll\?/.test(m)) await press(st.btns.includes('Team re-roll') ? 'Team re-roll' : 'No re-roll');
    else if (/: pick a skill/.test(m)) await press(st.btns.find(b => !b.startsWith('-')));   // (the test team levels up after many matches)
    else if (/^Question window/.test(m)) { stats.pickWin = (stats.pickWin || 0) + 1; await page.evaluate(() => { const bs = [...document.querySelectorAll('#modal-choice button')].filter(b => !b.classList.contains('hidden') && b.offsetParent), b = bs.find(b => /^Done$/.test(b.textContent)) || bs.find(b => !/^✓/.test(b.textContent)) || bs[0]; if (b) b.click(); }); await page.waitForTimeout(600); }
    else if (/^Roll Dice window/.test(m)) { stats.rollTap = (stats.rollTap || 0) + 1; await page.click('#btn-roll-confirm').catch(() => page.evaluate(() => document.getElementById('btn-roll-confirm').click())); await page.waitForTimeout(2500); }
    else if (/^Re-roll window/.test(m)) { stats.rrWin = (stats.rrWin || 0) + 1; await page.evaluate(() => { const y = document.getElementById('btn-trr-yes'); (y.classList.contains('hidden') ? document.getElementById('btn-trr-no') : y).click(); }); }
    else if (/^Block dice/.test(m) && /pick one/.test(m)) {   // (picked in the block window: a real tap on the die, once it has landed)
      const i = await page.evaluate(() => { const r = FLIVE.debug().S.cur.dialogParameter.blockRoll || []; return r.indexOf(Math.max(...r)); });
      if (!stats.dice) { const t = Date.now(); while (Date.now() - t < 1500) { const r = await page.evaluate(() => { const m = document.querySelector('#dice-container .dfx-tray'); return !!m; }); if (r) break; await page.waitForTimeout(30); } await page.waitForTimeout(150); await page.screenshot({ path: OUT + '/fumbbl-block-rolling.png' }); }
      await page.waitForTimeout(1100); if (!stats.dice) await page.screenshot({ path: OUT + '/fumbbl-block-landed.png' });
      const win = await page.evaluate(() => { const m = document.getElementById('modal-dice'); return !!m && !m.classList.contains('hidden') && document.querySelectorAll('#dice-container .dfx-slot').length; });
      if (win) { const r = await page.locator('#dice-container .dfx-slot').nth(i).boundingBox(); await page.mouse.click(r.x + r.width / 2, r.y + r.height / 2); stats.bwin = (stats.bwin || 0) + 1;
        if (process.env.FRAMES && stats.bwin === 2) for (let f = 0; f < 24; f++) { await page.screenshot({ path: process.env.FRAMES + '/b' + String(f).padStart(2, '0') + '.jpg', type: 'jpeg', quality: 50 }); await page.waitForTimeout(250); }
        await page.waitForTimeout(500); if (await page.evaluate(() => { const c = document.getElementById('clash-wrap'), m = document.getElementById('modal-dice'); return !m.classList.contains('hidden') && c && c.style.display !== 'none'; })) { stats.clash = (stats.clash || 0) + 1; if (stats.clash === 1) await page.screenshot({ path: OUT + '/fumbbl-clash.png' }); } }
      else { const best = ['POW!', 'Stumble', 'Push', 'Both Down', 'Skull'].find(f => st.btns.includes(f)); if (best) await press(best); }
      stats.dice++; }
    else if (/^INTERCEPTION/.test(m)) { await press('Let it go'); stats.intercept = (stats.intercept || 0) + 1; }
    else if (/^Pick a position|^Raise the dead|^Hire /.test(m)) await press(st.btns[0]);
    else if (/^Argue the call|^Use a bribe/.test(m)) { const b = st.btns.find(x => /^(Argue|Bribe) for/.test(x)); await press(b || 'No'); stats.argue = (stats.argue || 0) + 1; }
    else if (/^Follow up\? \(on the pitch\)/.test(m)) { const fq = await page.evaluate(() => window.__fsq); await tapSq(fq); stats.follow++; stats.followPitch = (stats.followPitch || 0) + 1; }
    else if (/^Follow up/.test(m)) { await press('Follow up'); stats.follow++; }
    else if (/^Push: tap/.test(m)) { const sq = await page.evaluate(() => { const q = (FLIVE.debug().S.cur.fieldModel.pushbackSquareArray || []).find(q => q.homeChoice && !q.locked); return q && q.coordinate; });
      if (sq) { await page.evaluate(([x, y]) => FLIVE.tap(x, y), sq); stats.pushes++; } }
    else if (/: use .*\?$/.test(m)) await press('Use it');
    else if (/apothecary/.test(m)) await press('Use it');
    else if (/^Set-up/.test(m)) { if (st.btns.includes('Done')) { if (process.env.SHOTS && !stats.setupShot) { stats.setupShot = 1; await page.screenshot({ path: process.env.SHOTS + '/ffb-setup.png' }); } await press('Done'); stats.setup++; } }   // (eleven go on by themselves, as in the game's own set-up)
    else if (/carry on when ready|^(Quick Snap|Perfect Defence|Solid Defence|Swarming|Too many|High Kick|Kick-off Return|Pass Block|KICK-OFF RETURN|PASS BLOCK|QUICK SNAP|PERFECT DEFENCE|SOLID DEFENCE|SWARMING|TOO MANY|HIGH KICK)/.test(m)) await press('Done');
    else if (/KICKOFF: CLICK OPPONENT HALF/.test(m)) { await tapSq([19, 7]); stats.kick++; }
    else if (/^TOUCHBACK/.test(m)) { await page.evaluate(() => { const g = FLIVE.debug().S.cur, me = g.teamHome.playerArray.map(p => p.playerId); const d = g.fieldModel.playerDataArray.find(d => me.includes(d.playerId) && d.playerCoordinate && d.playerCoordinate[0] >= 0 && d.playerCoordinate[0] < 26 && (d.playerState & 255) === 1); if (d) FLIVE.tap(...d.playerCoordinate); }); }
    else if (/^Your turn/.test(m)) {
      if (turnKey !== st.turn + ':' + st.tm) { turnKey = st.turn + ':' + st.tm; moved = 0; stats.turns++; }
      if (stats.turns === 2 && !stats.dropped) {   // (v7.03: a lost connection mid-match comes back into the same match)
        stats.dropped = await page.evaluate(() => { const d = FLIVE.debug(); const id = d.S.cur.gameId; d.ws.close(); return id; });
        await page.waitForTimeout(6000);
        stats.rejoined = await page.evaluate(() => { const d = FLIVE.debug(); return d.S && d.S.cur && d.ws && d.ws.readyState === 1 ? d.S.cur.gameId : null; });
        await page.waitForTimeout(2500); stats.backUi = await page.evaluate(() => ({ fpOn: document.body.classList.contains('fp-on'), bar: getComputedStyle(document.getElementById('frep-bar')).display }));   // (v7.05: no replay controls after a rejoin)
        continue; }
      if (st.tm === 'regular' && st.hp && !stats.exitMenu) { stats.exitMenu = await page.evaluate(async () => { const b = document.getElementById('btn-saveexit'); if (!b || getComputedStyle(b).display === 'none') return 'hidden';   // (v7.06: the game's exit button)
          b.click(); await new Promise(r => setTimeout(r, 300)); const m = document.getElementById('modal-choice'), o = [...document.querySelectorAll('#choice-options button')].map(x => x.textContent);
          const k = [...document.querySelectorAll('#choice-options button')].find(x => x.textContent === 'Keep playing'); if (k) k.click(); await new Promise(r => setTimeout(r, 300));
          return { open: o, closed: m.classList.contains('hidden') }; }); }
      if (st.tm === 'regular' && st.hp && !stats.timer) { stats.timer = await page.evaluate(() => { const P = FLIVE.debug().P; P.clock(200000); const el = document.getElementById('fp-timer'), r = { shown: !!el && getComputedStyle(el).display !== 'none', text: el && el.textContent, fl: !!el && el.classList.contains('fl') }; return r; });   // (v7.16: the turn timer's last minute)
        if (process.env.SHOTS) await page.screenshot({ path: '/tmp/fp-timer.png' });
        stats.timer.after = await page.evaluate(() => { FLIVE.debug().P.clock(1000); const el = document.getElementById('fp-timer'); return getComputedStyle(el).display === 'none'; }); }
      if (st.tm === 'regular' && st.hp && !stats.callTime) { stats.callTime = await page.evaluate(async () => { const d = FLIVE.debug(), g = d.S.cur, w = ms => new Promise(r => setTimeout(r, ms));   // (v7.17: calling time on the other coach)
          g.homePlaying = false; g.timeoutPossible = true; d.P.clock(250000); const b = document.getElementById('fp-callTime'), r = { shown: !!b && getComputedStyle(b).display !== 'none', text: b && b.textContent };
          if (r.shown) { b.click(); await w(300); r.opts = [...document.querySelectorAll('#choice-options button')].map(x => x.textContent); const k = [...document.querySelectorAll('#choice-options button')].find(x => /carry on/.test(x.textContent)); if (k) k.click(); await w(300); r.closed = document.getElementById('modal-choice').classList.contains('hidden'); }
          g.homePlaying = true; g.timeoutPossible = false; d.P.clock(1000); d.P.think(); r.gone = getComputedStyle(b).display === 'none'; return r; }); }
      if (st.tm === 'regular' && st.hp && (!stats.chat || (!stats.chat.open && (stats.chatTries = (stats.chatTries || 0) + 1) < 4))) { const b = await page.evaluate(() => { const r = document.getElementById('message-log').getBoundingClientRect(); return { x: r.left + r.width / 2, y: r.top + Math.min(20, r.height / 2) }; });   // (v7.16: chat by double-tapping the log)
        await page.mouse.click(b.x, b.y); await page.waitForTimeout(120); await page.mouse.click(b.x, b.y); await page.waitForTimeout(300);
        const open = await page.evaluate(() => { const c = document.getElementById('fp-chat'); return !!c && !c.classList.contains('hidden'); });
        if (open) { await page.keyboard.type('Good luck, have fun'); await page.keyboard.press('Enter'); await page.waitForTimeout(2500); }
        stats.chat = { open, back: await page.evaluate(() => /Good luck, have fun/.test(document.getElementById('message-log').textContent)) }; }
      if (st.tm === 'regular' && st.hp && !stats.blitz) {   // (v7.19: the Blitz target is picked with the game's own pick banner, then it glows red)
        const bp = await page.evaluate(() => { const g = FLIVE.debug().S.cur, me = new Set(g.teamHome.playerArray.map(p => p.playerId)), D = g.fieldModel.playerDataArray;
          const on = d => d.playerCoordinate && d.playerCoordinate[0] >= 0 && d.playerCoordinate[0] < 26, adj = (a, b) => Math.max(Math.abs(a[0] - b[0]), Math.abs(a[1] - b[1])) === 1;
          if (g.turnDataHome.blitzUsed) return null;
          const opp = D.filter(d => !me.has(d.playerId) && on(d) && (d.playerState & 255) === 1), p = D.find(d => me.has(d.playerId) && on(d) && (d.playerState & 255) === 1 && (d.playerState & 0x100) && !opp.some(o => adj(o.playerCoordinate, d.playerCoordinate)));
          return p ? { p: p.playerCoordinate, n: opp.length } : null; });
        if (bp) {
          const pickNow = () => page.evaluate(() => { const pp = state.pitchPick, b = document.getElementById('pick-banner'); return { open: !!pp && pp.ffb != null, n: pp ? pp.cells.length : 0, glow: pp ? pp.cells.filter(c => c.hint).length : 0, banner: !!b && !b.classList.contains('hidden'), tm: FLIVE.debug().S.cur.turnMode }; });
          await tapSq(bp.p); await page.waitForTimeout(600);
          const menuB = await page.evaluate(() => [...document.querySelectorAll('#fp-btns button, #action-toolbar .fpa')].filter(b => !b.disabled).map(b => b.textContent));
          const pressed = await press('Blitz');
          if (!pressed) { stats.blitzTries = (stats.blitzTries || 0) + 1; if (stats.blitzTries > 4) stats.blitz = { gaveUp: menuB }; else { await tapSq(bp.p); await page.waitForTimeout(300); } }
          if (pressed) {
          for (let i = 0; i < 20 && !(await pickNow()).open; i++) await page.waitForTimeout(250);
          stats.blitz = { first: await pickNow(), standing: bp.n, menuB, pressed };
          if (process.env.DEBUG) console.log('blitz', JSON.stringify(stats.blitz), JSON.stringify(bp));
          if (process.env.SHOTS) await page.screenshot({ path: process.env.SHOTS + '/ffb-blitz-pick.png' });
          await page.evaluate(() => document.querySelector('#pick-banner .pb-cancel').click()); await page.waitForTimeout(1500);
          stats.blitz.cancel = await pickNow(); stats.blitz.cancelAct = await page.evaluate(() => { const g = FLIVE.debug().S.cur; return g.actingPlayer && g.actingPlayer.playerId || null; });
          await tapSq(bp.p); await page.waitForTimeout(400); await press('Blitz');
          for (let i = 0; i < 20 && !(await pickNow()).open; i++) await page.waitForTimeout(250);
          const t = await page.evaluate(() => { const c = state.pitchPick && state.pitchPick.cells.find(c => c.hint) || (state.pitchPick && state.pitchPick.cells[0]); return c ? { x: c.x, y: c.y, id: c.data } : null; });
          if (t) await page.evaluate(t => { handleGridClick(t.x, t.y); }, t);   // (v7.22: one tap picks)
          for (let i = 0; i < 20 && (await pickNow()).tm === 'selectBlitzTarget'; i++) await page.waitForTimeout(250);
          await page.waitForTimeout(800);
          stats.blitz.after = await pickNow(); stats.blitz.glow = await page.evaluate(id => { const m = markNow(); return { q: m && m.q ? m.q.id : null, want: id, who: m && m.q ? (FREP.live.who && FREP.live.who(id)) : null }; }, t && t.id);
          if (process.env.SHOTS) await page.screenshot({ path: process.env.SHOTS + '/ffb-blitz-target.png' });
          // (v7.22) a tap on another opponent before the first step switches the target (FFB: called off and declared again)
          const t2 = await page.evaluate(id => { const g = FLIVE.debug().S.cur, me = new Set(g.teamHome.playerArray.map(p => p.playerId)); const d = g.fieldModel.playerDataArray.find(d => !me.has(d.playerId) && d.playerId !== id && d.playerCoordinate && d.playerCoordinate[0] >= 0 && d.playerCoordinate[0] < 26 && (d.playerState & 255) === 1); return d ? { x: d.playerCoordinate[0], y: d.playerCoordinate[1], id: d.playerId } : null; }, t && t.id);
          if (t2) { await page.evaluate(t => { handleGridClick(t.x, t.y); }, t2);
            for (let i = 0; i < 40; i++) { await page.waitForTimeout(250); const ok = await page.evaluate(id => { const m = markNow(); return !!(m && m.q && FREP.live.who && m.q.name === undefined ? FREP.live.who(id) && document.getElementById('message-log').textContent.includes('blitz target: ' + FREP.live.who(id)) : false); }, t2.id); if (ok) break; }
            stats.blitz.sw = await page.evaluate(([id, pid]) => { const g = FLIVE.debug().S.cur, ap = g.actingPlayer || {}; return { tm: g.turnMode, acting: ap.playerId, logged: document.getElementById('message-log').textContent.includes('BLITZ! Target: ' + FREP.live.who(id)), pickOpen: !!state.pitchPick, mark: (m => m && m.q ? m.q.id : null)(markNow()) }; }, [t2.id]);
            stats.blitz.swWant = t2.id; }
          if (!(await press('End Activation'))) await press('Cancel');
          await page.waitForTimeout(1200); if (process.env.BLITZONLY) break; continue;
          }
        }
      }
      if (moved >= 2) { await press('End turn'); continue; }
      // pick a player: one next to an opponent blocks; otherwise one moves 2 squares forward
      const plan = await page.evaluate(() => { const g = FLIVE.debug().S.cur, me = new Set(g.teamHome.playerArray.map(p => p.playerId)), D = g.fieldModel.playerDataArray;
        const on = d => d.playerCoordinate && d.playerCoordinate[0] >= 0 && d.playerCoordinate[0] < 26, adj = (a, b) => Math.max(Math.abs(a[0] - b[0]), Math.abs(a[1] - b[1])) === 1;
        const mine = D.filter(d => me.has(d.playerId) && on(d) && (d.playerState & 255) === 1 && (d.playerState & 0x100)), opp = D.filter(d => !me.has(d.playerId) && on(d) && (d.playerState & 255) === 1);
        const occ = (x, y) => D.some(d => on(d) && d.playerCoordinate[0] === x && d.playerCoordinate[1] === y);
        const sk = d => { const p = g.teamHome.playerArray.find(q => q.playerId === d.playerId) || {}, pos = (g.teamHome.roster.positionArray || []).find(q => q.positionId === p.positionId) || {}; return (p.skillArray || []).concat(pos.skillArray || []).some(k => k === 'Stab' || k === 'Chainsaw'); };
        if (!window.__dodgeTry) for (const p of mine) { const [x, y] = p.playerCoordinate; if (!opp.some(o => adj(o.playerCoordinate, p.playerCoordinate))) continue;   // (v7.07: once, a dodge out of a tackle zone, to try Roll Dice)
          const cv = document.getElementById('gameCanvas'), r = cv.getBoundingClientRect(), z = state.camera.zoom, ts = CFG.tileSize, seen = ([a, b]) => document.elementFromPoint(r.left + state.camera.x + (a + 0.5) * ts * z, r.top + state.camera.y + (b + 0.5) * ts * z) === cv;
          const t = [[-1, 0], [-1, -1], [-1, 1], [0, -1], [0, 1]].map(([dx, dy]) => [x + dx, y + dy]).find(([a, b]) => a >= 0 && b >= 0 && b < 15 && !occ(a, b) && seen([a, b])); if (t) { window.__dodgeTry = 1; return { kind: 'move', p: p.playerCoordinate, t, plain: true }; } }
        for (const p of mine.slice().sort((a, b) => sk(b) - sk(a))) { const o = opp.find(o => adj(o.playerCoordinate, p.playerCoordinate)); if (o) return { kind: 'block', p: p.playerCoordinate, o: o.playerCoordinate }; }
        const skl = d => { const p = g.teamHome.playerArray.find(q => q.playerId === d.playerId) || {}, pos = (g.teamHome.roster.positionArray || []).find(q => q.positionId === p.positionId) || {}; return (p.skillArray || []).concat(pos.skillArray || []); };
        const thrower = mine.find(p => skl(p).includes('Bombardier') || (skl(p).includes('Throw Team-Mate') && D.filter(d => me.has(d.playerId) && on(d) && (d.playerState & 255) === 1).some(q => q !== p && adj(q.playerCoordinate, p.playerCoordinate) && skl(q).includes('Right Stuff'))));
        const troll = mine.find(p => skl(p).includes('Throw Team-Mate')), gob = troll && mine.find(q => skl(q).includes('Right Stuff') && Math.max(Math.abs(q.playerCoordinate[0] - troll.playerCoordinate[0]), Math.abs(q.playerCoordinate[1] - troll.playerCoordinate[1])) <= 4);
        if (troll && gob && !adj(troll.playerCoordinate, gob.playerCoordinate) && !g.turnDataHome.passUsed) { const [tx, ty] = troll.playerCoordinate;   // (bring a goblin next to the troll, to be thrown)
          const sq = [[-1, 0], [-1, -1], [-1, 1], [0, -1], [0, 1], [1, 0], [1, -1], [1, 1]].map(([dx, dy]) => [tx + dx, ty + dy]).find(([x, y]) => x >= 0 && x < 26 && y >= 0 && y < 15 && !occ(x, y));
          if (sq) return { kind: 'move', p: gob.playerCoordinate, t: sq, plain: true }; }
        if (thrower && !g.turnDataHome.passUsed) return { kind: 'move', p: thrower.playerCoordinate, t: [thrower.playerCoordinate[0] + 1, thrower.playerCoordinate[1]] };
        for (const p of mine.sort(() => Math.random() - 0.5)) { const [x, y] = p.playerCoordinate; for (const dx of [2, 1]) { const t = [x + dx, y]; if (t[0] < 26 && !occ(...t) && !occ(x + 1, y)) return { kind: 'move', p: p.playerCoordinate, t }; } }
        return null; });
      if (!plan) { await press('End turn'); continue; }
      if (st.tm === 'regular' && st.hp && stats.undo && !stats.drag) {   // (v7.27: drag the route's middle dot through another square, as in the game)
        const pl = await page.evaluate(() => { const g = FLIVE.debug().S.cur, D = g.fieldModel.playerDataArray, mine = new Set(g.teamHome.playerArray.map(p => p.playerId));
          const on = d => d.playerCoordinate && d.playerCoordinate[0] >= 0 && d.playerCoordinate[0] < 26, occ = (x, y) => D.some(d => on(d) && d.playerCoordinate[0] === x && d.playerCoordinate[1] === y);
          const opp = D.filter(d => on(d) && !mine.has(d.playerId) && [1, 2].includes(d.playerState & 255)).map(d => d.playerCoordinate), near = (x, y) => opp.some(c => Math.max(Math.abs(c[0] - x), Math.abs(c[1] - y)) <= 2);
          for (const d of D) { if (!on(d) || !mine.has(d.playerId) || (d.playerState & 255) !== 1 || !(d.playerState & 0x100)) continue; const [x, y] = d.playerCoordinate; if (near(x, y)) continue;
            for (const s of [1, -1]) { const t = [x, y + 2 * s], v = [x + 1, y + s]; if (t[1] >= 0 && t[1] < 15 && x + 1 < 25 && !occ(...t) && !occ(x, y + s) && !occ(...v) && !near(...t)) return { p: [x, y], t, v }; } }
          return null; });
        if (pl) { const scr = sq => page.evaluate(([x, y]) => { const cv = document.getElementById('gameCanvas'), r = cv.getBoundingClientRect(), z = state.camera.zoom, ts = CFG.tileSize; return { x: r.left + state.camera.x + (x + 0.5) * ts * z, y: r.top + state.camera.y + (y + 0.5) * ts * z }; }, sq);
          await tapSq(pl.p); await page.waitForTimeout(700); await press('Move'); await page.waitForTimeout(900); await tapSq(pl.t); await page.waitForTimeout(600);
          const r0 = await page.evaluate(() => FLIVE.debug().P.routeNow());
          const mid = r0 && r0.length === 2 ? r0[0] : null; let r1 = null;
          if (mid) { const a = await scr(mid), b = await scr(pl.v); await page.mouse.move(a.x, a.y); await page.mouse.down(); await page.mouse.move((a.x + b.x) / 2, (a.y + b.y) / 2, { steps: 4 }); await page.mouse.move(b.x, b.y, { steps: 4 }); await page.mouse.up(); await page.waitForTimeout(600);
            r1 = await page.evaluate(() => FLIVE.debug().P.routeNow()); }
          stats.drag = { pl, r0, r1, ok: !!r1 && r1.some(q => q[0] === pl.v[0] && q[1] === pl.v[1]) && String(r1[r1.length - 1]) === String(pl.t) };
          await press('Cancel'); await page.waitForTimeout(600); await tapSq(pl.p); await page.waitForTimeout(400); continue; } }
      if (st.tm === 'regular' && st.hp && stats.cancel && stats.cancel.done && !stats.undo) {   // (v7.26: a move with no dice waits on this screen: Undo takes it back; End Activation sends it)
        const pl = await page.evaluate(() => { const g = FLIVE.debug().S.cur, D = g.fieldModel.playerDataArray, mine = new Set(g.teamHome.playerArray.map(p => p.playerId));
          const on = d => d.playerCoordinate && d.playerCoordinate[0] >= 0 && d.playerCoordinate[0] < 26, occ = (x, y) => D.some(d => on(d) && d.playerCoordinate[0] === x && d.playerCoordinate[1] === y);
          const opp = D.filter(d => on(d) && !mine.has(d.playerId) && [1, 2].includes(d.playerState & 255)).map(d => d.playerCoordinate), tz = (x, y) => opp.some(c => Math.max(Math.abs(c[0] - x), Math.abs(c[1] - y)) === 1);
          const bc = g.fieldModel.ballCoordinate;
          for (const d of D) { if (!on(d) || !mine.has(d.playerId) || (d.playerState & 255) !== 1 || !(d.playerState & 0x100)) continue; const [x, y] = d.playerCoordinate; if (tz(x, y) || (bc && bc[0] === x && bc[1] === y)) continue;
            for (const [dx, dy] of [[0, 1], [0, -1], [-1, 0], [1, 0]]) { const t = [x + dx, y + dy]; if (t[0] > 0 && t[0] < 25 && t[1] >= 0 && t[1] < 15 && !occ(...t) && !(bc && bc[0] === t[0] && bc[1] === t[1])) return { id: d.playerId, p: [x, y], t }; } }
          return null; });
        if (pl) { const srv = () => page.evaluate(id => { const g = FLIVE.debug().S.cur, d = g.fieldModel.playerDataArray.find(d => d.playerId === id); return { c: d.playerCoordinate, cm: (g.actingPlayer || {}).currentMove || 0 }; }, pl.id);
          const menu = () => page.evaluate(() => [...document.querySelectorAll('#action-toolbar .fpa')].filter(b => !b.disabled).map(b => b.textContent));
          let m0 = []; for (let i = 0; i < 8 && !m0.includes('Move'); i++) { if (i % 3 === 0) await tapSq(pl.p); await page.waitForTimeout(600); m0 = await menu(); }
          if (!m0.includes('Move')) { stats.undoTries = (stats.undoTries || 0) + 1; if (stats.undoTries < 4) continue; }
          await press('Move'); await page.waitForTimeout(900); await tapSq(pl.t); await page.waitForTimeout(300); await tapSq(pl.t); await page.waitForTimeout(1500);
          const m1 = await menu(), s1 = await srv(), drawn = await page.evaluate(id => { const p = FREP.live.player(id); return p && [p.x, p.y]; }, pl.id);
          const okU = m1.includes('↶ Undo move') && await press('↶ Undo move'); await page.waitForTimeout(900); const m2 = await menu(), drawn2 = await page.evaluate(id => { const p = FREP.live.player(id); return p && [p.x, p.y]; }, pl.id);
          if (m2.includes('Move')) { await press('Move'); await page.waitForTimeout(900); }   // (v7.30: back on the player's action buttons, as in the game)
          await tapSq(pl.t); await page.waitForTimeout(300); await tapSq(pl.t); await page.waitForTimeout(1200); await press('End Activation'); await page.waitForTimeout(2500); const s3 = await srv();
          stats.undo = { pl, m1, s1, drawn, okU: !!okU, m2, drawn2, s3, ok: !!okU && String(s1.c) === String(pl.p) && String(drawn) === String(pl.t) && m2.includes('Move') && m2.includes('Blitz') && String(drawn2) === String(pl.p) && String(s3.c) === String(pl.t) };
          stats.moves++; continue; } }
      if (st.tm === 'regular' && st.hp && (!stats.cancel || (!stats.cancel.done && stats.cancel.tries < 4))) {   // (v7.25: Cancel goes back to the player's buttons; the game's keys)
        const pr = await page.evaluate(() => { const g = FLIVE.debug().S.cur, mine = new Set(g.teamHome.playerArray.map(p => p.playerId));
          const d = g.fieldModel.playerDataArray.find(d => mine.has(d.playerId) && d.playerCoordinate && d.playerCoordinate[0] >= 0 && d.playerCoordinate[0] < 26 && (d.playerState & 255) === 1 && (d.playerState & 0x100)); return d ? d.playerCoordinate : null; });
        if (pr) { const menu = () => page.evaluate(() => [...document.querySelectorAll('#action-toolbar .fpa')].filter(b => !b.disabled).map(b => b.textContent));
          let m0 = []; for (let i = 0; i < 8 && !m0.length; i++) { await page.waitForTimeout(500); if (i % 3 === 0) await tapSq(pr); await page.waitForTimeout(300); m0 = await menu(); }
          await page.keyboard.press('m'); await page.waitForTimeout(900); const m1 = await menu();
          const okC = m1.includes('Cancel') && await press('Cancel'); await page.waitForTimeout(900); const m2 = await menu();
          const card = await page.evaluate(() => document.getElementById('stats-panel').textContent.replace(/\s+/g, ' ').trim().slice(0, 80));
          stats.cancel = { tries: ((stats.cancel || {}).tries || 0) + 1, m0, m1, m2, card, done: !!m0.length, ok: m0[0] === 'Move' && m1.includes('Cancel') && !!okC && m2[0] === 'Move' };
          if (m2[0] === 'Move') { const t = await page.evaluate(p => { const D = FLIVE.debug().S.cur.fieldModel.playerDataArray, occ = (x, y) => D.some(d => d.playerCoordinate && d.playerCoordinate[0] === x && d.playerCoordinate[1] === y);
              return [[1, 0], [0, 1], [0, -1], [-1, 0]].map(([dx, dy]) => [p[0] + dx, p[1] + dy]).find(([x, y]) => x >= 0 && x < 26 && y >= 0 && y < 15 && !occ(x, y)) || null; }, pr);
            if (t) { await press('Move'); await page.waitForTimeout(600); await tapSq(t); await page.waitForTimeout(300); await tapSq(t); stats.moves++; await page.waitForTimeout(1500); } else { await tapSq(pr); await page.waitForTimeout(400); } }   // (one plain move each match, for the moves check)
          continue; } }
      if (st.tm === 'regular' && st.hp && (!stats.standUp || !stats.standUp.done)) {   // (v7.23: a prone player can stand up and end there, as in the game)
        const pr = await page.evaluate(() => { const g = FLIVE.debug().S.cur, mine = new Set(g.teamHome.playerArray.map(p => p.playerId));
          const d = g.fieldModel.playerDataArray.find(d => mine.has(d.playerId) && d.playerCoordinate && d.playerCoordinate[0] >= 0 && d.playerCoordinate[0] < 26 && (d.playerState & 255) === 3 && (d.playerState & 0x100)); return d ? { id: d.playerId, c: d.playerCoordinate } : null; });
        if (pr) { await tapSq(pr.c); await page.waitForTimeout(400);
          const ok1 = await press('Move'); await page.waitForTimeout(900);
          const menu2 = await page.evaluate(() => [...document.querySelectorAll('#fp-btns button, #action-toolbar .fpa')].filter(b => !b.disabled).map(b => b.textContent));
          const ok2 = menu2.includes('End Activation') && await press('End Activation'); await page.waitForTimeout(1800);
          const after = await page.evaluate(id => { const d = FLIVE.debug().S.cur.fieldModel.playerDataArray.find(d => d.playerId === id); return d ? d.playerState & 0x1ff : null; }, pr.id);
          stats.standUp = { done: !!ok1, tries: ((stats.standUp || {}).tries || 0) + 1, ok1, menu2, after, up: after != null && (after & 255) === 1 }; continue; } }
      await tapSq(plan.p); await page.waitForTimeout(300);
      if (process.env.SHOTS && !stats.unitShot) { stats.unitShot = 1; await page.screenshot({ path: process.env.SHOTS + '/ffb-unit.png' }); }
      if (process.env.DEBUG) console.log('plan', JSON.stringify(plan), await page.evaluate(() => [...document.querySelectorAll('#action-toolbar .fpa')].map(b => b.textContent + (b.disabled ? '!' : '')).join('/')));
      const menu = await page.evaluate(() => [...document.querySelectorAll('#fp-btns button, #action-toolbar .fpa')].filter(b => !b.disabled).map(b => b.textContent));
      const me = await page.evaluate(q => { const g = FLIVE.debug().S.cur; return g.actingPlayer && g.actingPlayer.playerId; }, null);
      const sp = TEAM !== 'teamHumanKalimar' ? await page.evaluate(p => { const g = FLIVE.debug().S.cur, D = g.fieldModel.playerDataArray, mine = new Set(g.teamHome.playerArray.map(p => p.playerId));
          const at = (x, y) => D.find(d => d.playerCoordinate && d.playerCoordinate[0] === x && d.playerCoordinate[1] === y && [1, 2].includes(d.playerState & 255));
          const rs = [[-1, -1], [-1, 0], [-1, 1], [0, -1], [0, 1], [1, -1], [1, 0], [1, 1]].map(([dx, dy]) => at(p[0] + dx, p[1] + dy)).find(d => d && mine.has(d.playerId) && (() => { const q = g.teamHome.playerArray.find(q => q.playerId === d.playerId), pos = (g.teamHome.roster.positionArray || []).find(r => r.positionId === q.positionId) || {}; return (q.skillArray || []).concat(pos.skillArray || []).includes('Right Stuff'); })());
          const opp = D.filter(d => !mine.has(d.playerId) && d.playerCoordinate && d.playerCoordinate[0] >= 0 && d.playerCoordinate[0] < 26).map(d => d.playerCoordinate).sort((a, b) => Math.hypot(a[0] - p[0], a[1] - p[1]) - Math.hypot(b[0] - p[0], b[1] - p[1]))[0];
          const free = [[3, 0], [3, 1], [3, -1], [2, 0], [2, 2], [2, -2]].map(([dx, dy]) => [p[0] + dx, p[1] + dy]).find(([x, y]) => x >= 0 && x < 26 && y >= 0 && y < 15 && !at(x, y));
          return { rs: rs && rs.playerCoordinate, opp, free }; }, plan.p) : {};
      if (menu.includes('Throw Bomb') && sp.opp && Math.max(Math.abs(sp.opp[0] - plan.p[0]), Math.abs(sp.opp[1] - plan.p[1])) <= 6) { await press('Throw Bomb'); await page.waitForTimeout(500); await tapSq(sp.opp); stats.bombs++; }
      else if (menu.includes('Throw Teammate') && sp.rs && sp.free) { await press('Throw Teammate'); await page.waitForTimeout(500); await tapSq(sp.rs); await page.waitForTimeout(1200); await tapSq(sp.free); stats.ttm++; }
      else if (plan.kind === 'block' && (menu.includes('Chainsaw Attack') || menu.includes('Stab'))) { await press(menu.includes('Chainsaw Attack') ? 'Chainsaw Attack' : 'Stab'); await page.waitForTimeout(500); await tapSq(plan.o); stats.special++; }
      else if (plan.kind === 'move' && !plan.plain && TEAM !== 'teamHumanKalimar' && sp.free && menu.includes('Move')) { await press('Move'); await page.waitForTimeout(500);
        const jb = await page.evaluate(() => { const b = [...document.querySelectorAll('#fp-btns button, #action-toolbar .fpa')].find(b => ['Leap', 'Pogo Stick', 'Jump over fallen player'].includes(b.textContent)); return b ? b.textContent : null; });
        if (jb) { await press(jb); await page.waitForTimeout(500); const t = [plan.p[0] + 2, plan.p[1]]; await tapSq(t); await page.waitForTimeout(250); await tapSq(t); stats.jumps++; }
        else { await tapSq(plan.t); await page.waitForTimeout(250); await tapSq(plan.t); stats.moves++; } }
      else if (plan.kind === 'block') { await press('Block'); await page.waitForTimeout(500); await tapSq(plan.o); stats.blocks++; }
      else { await press('Move'); await page.waitForTimeout(500); await tapSq(plan.t); await page.waitForTimeout(250); await tapSq(plan.t); stats.moves++; }
      moved++;
      await page.waitForTimeout(1200);
    }
    else if (/what do they do/.test(m)) { await press('End turn'); }
    else if (/: tap /.test(m)) { if (!(await press('End Activation'))) await press('Cancel'); }
    else if (/OK$/.test(st.btns.join())) await press('OK');
  }
  const fin = await page.evaluate(() => { const g = FLIVE.debug().S.cur; return { body: document.body.className, dlg: JSON.stringify(g.dialogParameter), pbs: JSON.stringify(g.fieldModel.pushbackSquareArray), tm: g.turnMode, half: g.half, turn: g.turnDataHome.turnNr, onPitch: state.players.filter(p => p.x >= 0).length, log: document.getElementById('message-log').innerText.slice(-400) }; });
  stats.rollWin = await page.evaluate(() => window.__rw); const fr = await page.evaluate(() => { const D = FREP.debug().D; return D ? JSON.stringify(D.frames.flatMap(f => (f.fx || []).filter(e => e.t === 'roll')).slice(0, 4)) : -1; }); console.log('frames with rolls', fr);
  console.log(stats, fin);
  await page.screenshot({ path: OUT + '/fumbbl-play.png' });
  check(stats.setup > 0, 'set up the team');
  check(stats.turns >= 2, 'played turns', stats.turns);
  check(stats.moves > 0, 'moved players', stats.moves);
  check(stats.real > 0, 'taps on the pitch itself work', stats);
  if (TEAM !== 'teamHumanKalimar') check(stats.bombs + stats.ttm + stats.special + stats.jumps > 0, 'tried special actions', stats);
  check(!stats.dice || stats.bwin === stats.dice, 'block dice picked in the block window', stats);
  check(!stats.bwin || stats.clash > 0, 'the block animation plays after your pick', stats);
  if (process.env.SETUPDBG) fs.writeFileSync(process.env.SETUPDBG, JSON.stringify(await page.evaluate(() => { const S = FLIVE.debug().S, out = [];
    [...S.cmds.values()].sort((a, b) => a.commandNr - b.commandNr).forEach(c => { const ch = ((c.modelChangeList || {}).modelChangeArray || []).filter(m => /gameSetTurnMode|gameSetHomePlaying|gameSetHalf/.test(m.modelChangeId)).map(m => m.modelChangeId.replace('gameSet', '') + '=' + m.modelChangeValue);
      const R = ((c.reportList || {}).reports || []).map(r => r.reportId).filter(r => /turnEnd|kickoff|startHalf/.test(r)); if (ch.length || R.length) out.push([c.commandNr, ch, R]); });
    const D = FREP.debug().D; return { cmds: out, setups: D.frames.map((F, i) => [i, (F.fx || []).filter(x => x.t === 'setup')]).filter(x => x[1].length) }; })));
  const ex = await page.evaluate(() => ({ tumbles: window.__tum, unit: window.__unit || 0, snd: window.__snd, bw2: window.__bw2, their: window.__their || 0, theirBanner: window.__theirBanner || 0, theirLabel: window.__theirLabel || 0, ann: window.__ann, sfx: window.__sfx }));
  console.log('notices:', JSON.stringify(ex.ann)); console.log('sounds:', JSON.stringify(ex.sfx)); check((ex.sfx.step || 0) > 0, 'footsteps as players move', ex.sfx.step);
  check(ex.their > 0 && ex.theirLabel <= 2, "the other side's turn uses the unit panel, End Turn reads Computer…", [ex.their, ex.theirLabel]);
  check(!ex.ann.some((t, i) => t === 'KO RECOVERY' && ['TOUCHDOWN!', 'HALF TIME'].includes(ex.ann[i + 1])), 'KO recovery comes after the touchdown or half time', ex.ann);
  check(!ex.theirBanner, "no action banner on the other side's turn", [ex.theirBanner, await page.evaluate(() => window.__tbText)]);
  check((L => new Set(L).size === 2 && L.length >= 2 * (ex.ann.filter(t => t === 'TOUCHDOWN!' || t === 'HALF TIME').length) && L.every((t, i) => i < 2 || t !== L[i - 1] || t !== L[i - 2]))(ex.ann.filter(t => / SETUP$/.test(t))), 'the set-up notices show for both teams, once each', ex.ann.filter(t => / SETUP$/.test(t)));
  check(!ex.ann.some(t => t === 'TURNOVER!') || (ex.sfx.turnover > 0), 'a turnover makes its sound', ex.sfx.turnover);
  console.log('unit panel / dice sounds / block windows:', JSON.stringify(ex));
  check(ex.unit > 0, 'your turn uses the unit panel', ex.unit);
  check(await page.evaluate(() => window.__lineup > 0), 'the line-up screen opens at set-up');
  console.log('roll taps', stats.rollTap || 0, 're-roll windows', stats.rrWin || 0, 'follow-ups on the pitch', stats.followPitch || 0);
  check((await page.evaluate(() => [...document.querySelectorAll('#modal-roll')].every(m => m.classList.contains('hidden')))), 'no roll window left open at the end');
  check(!stats.follow || stats.followPitch === stats.follow, 'follow-ups are asked on the pitch (FOLLOW UP square), as in the game', stats.followPitch + '/' + stats.follow);
  check(stats.timer && stats.timer.shown && /40s left/.test(stats.timer.text) && stats.timer.fl && stats.timer.after, 'the turn timer shows and flashes in the last minute, then goes', stats.timer);
  check(stats.callTime && stats.callTime.shown && (stats.callTime.opts || []).includes('End their turn') && stats.callTime.closed && stats.callTime.gone, 'when their time runs out, a small button lets you end their turn (with a question first)', stats.callTime);
  if (stats.standUp) check(stats.standUp.up, 'a prone player can stand up and end their activation standing, as in the game', stats.standUp); else console.log('stand-up: no prone player came up');
  check(stats.cancel && stats.cancel.ok, 'M picks Move; Cancel before moving goes back to their action buttons, as in the game', stats.cancel);
  check(stats.undo && stats.undo.ok, 'a move with no dice waits on your screen: Undo takes it back, End Activation sends it', stats.undo);
  check(stats.drag && stats.drag.ok, "dragging the route's dot makes it go through that square, as in the game", stats.drag);
  check(stats.chat && stats.chat.open && stats.chat.back, 'a double-tap on the log sends the other coach a message, and it shows in the log', stats.chat);
  check(stats.exitMenu && stats.exitMenu.open && stats.exitMenu.open.includes('Leave for now') && stats.exitMenu.open.includes('Keep playing') && stats.exitMenu.closed, 'the top bar exit button opens Leave / Keep playing', JSON.stringify(stats.exitMenu));
  check(stats.backUi && stats.backUi.fpOn && stats.backUi.bar === 'none', 'after a rejoin: still playing, no replay controls', JSON.stringify(stats.backUi));
  check(!stats.dropped || stats.rejoined === stats.dropped, 'a lost connection rejoins the same match', [stats.dropped, stats.rejoined]);
  check(!stats.dice || (ex.snd && ex.snd.group + ex.snd.rattle > 0), 'the dice make their sounds', ex.snd);
  const bz = stats.blitz || {};
  check(bz.first && bz.first.open && bz.first.banner && bz.first.n === bz.standing && bz.first.tm === 'selectBlitzTarget', "Blitz: the game's target pick banner over every standing opponent", bz.first);
  check(bz.cancel && !bz.cancel.open && !bz.cancelAct, 'Blitz: Cancel closes the pick and takes the declaration back', [bz.cancel, bz.cancelAct]);
  check(bz.after && !bz.after.open && bz.after.tm !== 'selectBlitzTarget', 'Blitz: picking a target sends it to FFB and closes the pick', bz.after);
  check(bz.glow && bz.glow.q != null && bz.glow.who, 'Blitz: the picked target glows red', bz.glow);
  check(bz.sw && bz.sw.logged && bz.sw.acting && !bz.sw.pickOpen && bz.sw.tm !== 'selectBlitzTarget', 'Blitz: a tap on another opponent before moving switches the target', bz.sw);
  check(!errors.length, 'no page errors', errors);
  check(!conErr.length, 'no errors from the FUMBBL play code', conErr.slice(0, 3));
  if (process.env.LOGDUMP) require("fs").writeFileSync(process.env.LOGDUMP, await page.evaluate(() => [...document.querySelectorAll("#message-log > *")].map(e => e.textContent).join("\n")));
  bot.kill();
  await done(b);
})();
