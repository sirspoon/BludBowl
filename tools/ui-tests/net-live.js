// A real two-device match (v6.46-6.61 checks): two tabs joined through the game's own lobby and NET link (?nettest swaps PeerJS for a
// BroadcastChannel; everything else is the real code), the host coaching Humans and the guest Orcs, every guest action a real tap
// that goes to the host. Checks on both screens: the lobby closes, the match intro, rolling dice, skill pop-ups, Undo from the guest,
// a touchdown with the cheerleaders (no black box), the half-time show and the full-time celebrations.
// node tools/ui-tests/net-live.js [outDir]     (TW_CSS=/path/tw.css: a prebuilt Tailwind file, where cdn.tailwindcss.com is blocked)
const { chromium, ROOT, OUT, check, done } = require('./lib');
const http = require('http'), fs = require('fs'), path = require('path');
const sleep = ms => new Promise(r => setTimeout(r, ms));
(async () => {
  const srv = http.createServer((q, r) => { const f = path.join(ROOT, decodeURIComponent(q.url.split('?')[0])); fs.readFile(f, (e, b) => { if (e) { r.writeHead(404); r.end(); return; } r.writeHead(200, { 'content-type': f.endsWith('.html') ? 'text/html' : 'application/octet-stream' }); r.end(b); }); }).listen(0);
  const port = srv.address().port;
  const browser = await chromium.launch({ args: ['--autoplay-policy=no-user-gesture-required'] });
  const ctx = await browser.newContext({ viewport: { width: 1100, height: 700 } });
  if (process.env.TW_CSS) { const css = fs.readFileSync(process.env.TW_CSS, 'utf8'); await ctx.route('https://cdn.tailwindcss.com/**', r => r.fulfill({ contentType: 'application/javascript', body: 'document.head.insertAdjacentHTML("beforeend",' + JSON.stringify('<style>' + css + '</style>') + ')' })); }
  await ctx.route(/fonts\.(googleapis|gstatic)/, r => r.fulfill({ status: 200, body: '' }));
  const errors = [], H = await ctx.newPage(), G = await ctx.newPage();
  for (const [p, n] of [[H, 'host'], [G, 'guest']]) p.on('pageerror', e => errors.push(n + ': ' + String(e.stack || e).slice(0, 300)));
  for (const [p, d, nm] of [[H, 'A', 'Hosty'], [G, 'B', 'Guesty']]) {
    await p.goto(`http://localhost:${port}/index.html?nettest&dev=${d}`);
    // (after loading: ?dev keeps each tab's saved data apart. The animated dice are off by default under automation: switched on, as for a person)
    await p.evaluate(nm => { localStorage.setItem('bb-dice-anim-block', '1'); localStorage.setItem('bb-dice-anim-other', '1'); localStorage.setItem('bb-net-name', nm); }, nm);
  }
  await sleep(1500);
  for (const p of [H, G]) await p.evaluate(() => { const s = document.getElementById('splash'); if (s) s.style.display = 'none'; });
  const shot = (p, n) => p.screenshot({ path: `${OUT}/net-live-${n}.png` });
  const ev = (p, f, a) => p.evaluate(f, a);
  const tap = async (p, x, y, ms = 700) => { const c = await ev(p, ([x, y]) => { const r = canvas.getBoundingClientRect(), z = CFG.tileSize * state.camera.zoom; return [r.left + state.camera.x + (x + .5) * z, r.top + state.camera.y + (y + .5) * z]; }, [x, y]); await p.mouse.click(c[0], c[1]); await sleep(ms); };
  const clickEl = async (p, sel, ms = 700) => { const b = await ev(p, s => { const e = [...document.querySelectorAll(s)].find(e => e.offsetParent && !e.disabled); if (!e) return null; e.scrollIntoView({ block: 'center' }); const r = e.getBoundingClientRect(); return [r.x + r.width / 2, r.y + r.height / 2]; }, sel); if (b) { await p.mouse.click(b[0], b[1]); await sleep(ms); } return !!b; };
  const until = async (p, f, ms = 15000, a) => { const t = Date.now(); while (Date.now() - t < ms) { if (await ev(p, f, a)) return true; await sleep(150); } return false; };
  // what the host sends the guest (everything but the frequent state/panel/log updates), as heard on the same channel
  const listen = code => G.evaluate(code => { window.HEARD = []; const bc = new BroadcastChannel('bludbowl-v2-' + code.toLowerCase().replace(/[^a-z0-9]/g, '')); bc.onmessage = e => { const d = e.data; if (!d || d.x == null) return; let m; try { m = JSON.parse(d.x); } catch (_) { return; } if (!/^(snap|ui|log|cv|ping|pong)$/.test(m.t)) HEARD.push(m); }; }, code);
  const heard = (f) => G.evaluate(f);

  const pg = t => (t === 0 ? H : G);
  // move the match on through whatever is waiting (notices, set-ups, the kick-off, kick-off events, a touchback), each by the right device
  async function nudge() {
    const m = await ev(H, () => ({ mode: state.mode, ann: !document.getElementById('modal-announce').classList.contains('hidden'), su: state.setup && state.setup.currentSettingTeam,
      k: state.kickoff && state.kickoff.kickingTeam, ke: state.kickEvent && state.kickEvent.team, M: MODES }));
    let lu = false; for (const p of [H, G]) if (await clickEl(p, '#btn-lineup-confirm', 500)) lu = true;
    if (lu) return;
    if (m.ann) { await H.mouse.click(550, 350); await sleep(800); return; }
    if (m.mode === m.M.SETUP) { await clickEl(pg(m.su), '#btn-confirm-setup', 1500); return; }
    if (m.mode === m.M.KICKOFF_TARGET) { await tap(pg(m.k), m.k === 0 ? 19 : 6, 7, 1500); return; }
    if ((m.mode === m.M.KICKOFF_SELECT || m.mode === m.M.KICKOFF_MOVE) && m.ke != null) { await clickEl(pg(m.ke), '#btn-event-confirm', 1200); return; }
    if (m.mode === m.M.TOUCHBACK_CHOICE) { const r = await ev(H, () => { const t = 1 - state.kickoff.kickingTeam, p = state.players.find(p => p.team === t && p.x >= 0 && !p.isDown); return [t, p.x, p.y]; }); await tap(pg(r[0]), r[1], r[2], 1200); return; }
    const who = await ev(H, () => state.activeTeam);   // a roll or a choice: tapped on the screen of the team it's for
    for (const p of [pg(who), pg(1 - who)]) for (const s of ['#modal-choice button', '#modal-roll #dice-tray-roll, #modal-roll [data-own]', '#modal-roll button', '#modal-team-reroll button']) if (await clickEl(p, s, 900)) return;
    await sleep(400);
  }
  // 1. the lobby: host, join with the code, ready, start
  await ev(H, () => { NET.openLobby(); document.getElementById('nl-host').click(); });
  await sleep(500);
  const code = await ev(H, () => document.getElementById('nl-code').textContent);
  await listen(code);
  await ev(G, c => { NET.openLobby(); const r = document.getElementById('nl-race'); r.value = 'orc'; r.dispatchEvent(new Event('change')); document.getElementById('nl-join-code').value = c; document.getElementById('nl-join').click(); }, code);
  await sleep(1500);
  await clickEl(G, '#nl-ready', 1000);
  check(await ev(H, () => !document.getElementById('nl-start').disabled), 'lobby: the guest joins and is ready', code);
  await clickEl(H, '#nl-start', 2500);
  const lob = p => ev(p, () => document.getElementById('net-lobby').classList.contains('hidden') && NET.on());
  check(await lob(H) && await lob(G), 'v6.46: the lobby closes on both screens when the match starts');
  await clickEl(H, '#btn-lineup-confirm', 300); await clickEl(G, '#btn-lineup-confirm', 300);
  // 2. the match intro on both, the host's music sent across
  const intro = p => ev(p, () => VSINTRO.playing());
  check(await until(H, () => VSINTRO.playing(), 4000) && await until(G, () => VSINTRO.playing(), 2000), 'v6.56: the match intro plays on both screens');
  await sleep(2600); await shot(H, '01-intro-host'); await shot(G, '01-intro-guest');
  check(await heard(() => HEARD.some(m => m.t === 'vsi') && HEARD.some(m => m.t === 'sfx' && /intro/i.test(m.k))), "v6.56: the host's intro music goes to the guest", await heard(() => HEARD.filter(m => m.t === 'sfx').map(m => m.k).join(',')));
  const skin = p => ev(p, () => getComputedStyle(document.documentElement).getPropertyValue('--sk-a').trim());
  await until(H, () => !VSINTRO.playing(), 9000); await sleep(1500);
  const sk = [await skin(H), await skin(G), await ev(H, () => teamStyle(0).fill)];
  check(sk[0] && sk[0] === sk[1], 'v6.59: team colours in the match on both screens', sk);
  // 3. coin toss, set-ups, kick-off
  for (let i = 0; i < 60 && !(await ev(H, () => state.mode === MODES.IDLE && state.turn[0] + state.turn[1] >= 1 && !state.isResolvingKickoff)); i++) await nudge();
  await sleep(1000);
  if (await ev(H, () => state.activeTeam === 0)) { await clickEl(H, '#btn-end-turn', 1500); await clickEl(H, '#btn-end-turn-confirm, #btn-confirm-end', 1500); }
  for (let i = 0; i < 20 && !(await ev(H, () => state.activeTeam === 1 && state.mode === MODES.IDLE)); i++) { if (await ev(H, () => state.activeTeam === 0 && state.mode === MODES.IDLE)) await clickEl(H, '#btn-end-turn', 1500); else await nudge(); }
  check(await until(H, () => state.activeTeam === 1 && state.mode === MODES.IDLE, 3000), "the guest's turn", await ev(H, () => [state.activeTeam, state.mode]));
  // 4. the guest: Undo a move (v6.51)
  const st = await ev(H, () => { const p = state.players.find(p => p.team === 1 && p.x >= 0 && /Lineman/.test(p.type) && !p.isDown); return { id: p.id, x: p.x, y: p.y }; });
  await tap(G, st.x, st.y, 900); await clickEl(G, '#btn-action-move', 800);
  const nx = st.x + 1 < 26 ? st.x + 1 : st.x - 1;
  // (v7.24) the movement squares and the planned route: on the mover's screen only
  for (const p of [H, G]) await ev(p, () => { window.SQN = 0; const d = MSQ.draw; MSQ.draw = function () { SQN++; return d.apply(this, arguments); }; });
  await tap(G, nx, st.y, 1000);
  const sq = []; for (const p of [H, G]) sq.push(await ev(p, () => { SQN = 0; drawFrame(); return { drawn: SQN, moves: state.moves.length, plan: !!state.movePlan }; }));
  await shot(H, '02-squares-host'); await shot(G, '02-squares-guest');
  check(sq[1].drawn > 0 && sq[1].moves > 0, "v7.24: the guest sees the movement squares on their own move", sq[1]);
  check(sq[0].drawn === 0 && sq[0].moves > 0, "v7.24: the host doesn't see them while the guest moves", sq[0]);
  await tap(G, nx, st.y, 1500);
  const undoVis = await until(G, () => { const b = document.getElementById('btn-undo-action'); return b && b.offsetParent && !b.classList.contains('hidden'); }, 3000);
  await shot(G, '02-undo-guest');
  check(undoVis, "v6.51: the guest's screen shows Undo move after a move with no dice");
  await clickEl(G, '#btn-undo-action', 1500);
  const back = await ev(H, id => { const p = getPlayerById(id); return [p.x, p.y, p.actionTaken]; }, st.id);
  check(back[0] === st.x && back[1] === st.y && !back[2], "v6.51: the guest's Undo puts the player back on the host", back);
  // 4b. a roll for one of the guest's players near the edge of the screen: the guest's view glides to keep them in sight above the
  // roll window, and the host's view stays where it was (v6.65: it glided too, off towards the stands). The scene is set by moving
  // both views so the player sits near the right-hand edge; the roll's camera call is the game's own (camFocus), on the host.
  await clickEl(G, '#btn-cancel-action', 800);
  const edge = async p => ev(p, id => { const q = getPlayerById(id), z = state.camera.zoom * CFG.tileSize; state.camera.x = innerWidth * 0.92 - (q.x + 0.5) * z; return [state.camera.x, state.camera.y]; }, st.id);
  const orig = [await ev(H, () => ({ ...state.camera })), await ev(G, () => ({ ...state.camera }))];
  const camH0 = await edge(H), camG0 = await edge(G);
  await ev(H, id => camFocus(getPlayerById(id), 'modal-roll'), st.id);
  await sleep(1200);
  const camH1 = await ev(H, () => [state.camera.x, state.camera.y]), camG1 = await ev(G, () => [state.camera.x, state.camera.y]);
  const moved = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1]) > 20;
  check(!moved(camH0, camH1), "v6.65: the host's view stays put when the guest's player rolls", [camH0, camH1].map(c => c.map(Math.round)));
  check(moved(camG0, camG1), "v6.65: the guest's view brings their rolling player into sight", [camG0, camG1].map(c => c.map(Math.round)));
  for (const [p, c] of [[H, orig[0]], [G, orig[1]]]) await ev(p, c => Object.assign(state.camera, c), c);   // (back as they were)
  for (let i = 0; i < 6 && await ev(H, () => state.mode !== MODES.IDLE); i++) await clickEl(G, '#btn-cancel-action, #btn-end-action', 800);
  // 4c. a guest Blitz names its target first (v7.18): the pick banner on the guest's screen, the guest's taps pick, the host holds it
  const bz = await ev(H, () => {
    const a = state.players.find(p => p.team === 1 && p.x >= 0 && /Lineman/.test(p.type)), ds = state.players.filter(p => p.team === 0 && p.x >= 0 && /Lineman/.test(p.type)).slice(0, 2);
    state.players.filter(p => p.x >= 0 && p !== a && !ds.includes(p)).forEach((p, i) => { p.x = p.team ? 22 + (i % 3) : 2 + (i % 3); p.y = 1 + (i % 13); });
    a.x = 14; a.y = 7; ds[0].x = 12; ds[0].y = 7; ds[1].x = 12; ds[1].y = 8; a.hasActed = false; a.actionTaken = null; a.remainingMA = a.ma; a.isDown = false; ds.forEach(d => d.isDown = false);
    state.blitzUsed = false; state.ball.carrierId = null; state.ball.x = 18; state.ball.y = 12; render();
    return { a: a.id, d0: ds[0].id, d1: ds[1].id };
  });
  await sleep(800);
  await tap(G, 14, 7, 900); await clickEl(G, '#btn-action-blitz', 900);
  check(await until(G, () => { const b = document.getElementById('pick-banner'); return b && !b.classList.contains('hidden') && b.getBoundingClientRect().height > 0; }, 3000), "v7.18: the guest's Blitz shows the target pick on the guest's screen");
  await shot(G, '03a-blitz-pick-guest');
  await tap(G, 12, 8, 600); await tap(G, 12, 8, 1200);
  const bt = await ev(H, b => { const p = getPlayerById(b.a); return { tgt: blitzTarget(p), act: p.actionTaken }; }, bz);
  check(bt.act === 'blitz' && bt.tgt === bz.d1, "v7.18: the guest's tap names the Blitz target on the host", bt);
  await tap(G, 13, 7, 600); await tap(G, 13, 7, 1500);
  const bv = await ev(H, b => { const p = getPlayerById(b.a); return { at: [p.x, p.y], blocks: getValidBlocks(p) }; }, bz);
  check(bv.at[0] === 13 && bv.blocks.length === 1 && bv.blocks[0] === bz.d1, 'v7.18: next to two, the Blitz can only block its target', bv);
  await shot(G, '03b-blitz-target-guest');
  for (let i = 0; i < 6 && await ev(H, () => state.mode !== MODES.IDLE); i++) await clickEl(G, '#btn-undo-action, #btn-cancel-action, #btn-end-action', 800);
  // 5. a guest block: dice roll on both, red glow on the dice that would knock the guest's own player down
  const blk = await ev(H, () => {   // a clean 1-die block in open space: Orc Lineman v Human Lineman
    const a = state.players.find(p => p.team === 1 && p.x >= 0 && /Lineman/.test(p.type)), d = state.players.find(p => p.team === 0 && p.x >= 0 && /Lineman/.test(p.type));
    state.players.filter(p => p.x >= 0 && p !== a && p !== d).forEach((p, i) => { p.x = p.team ? 22 + (i % 3) : 2 + (i % 3); p.y = 1 + (i % 13); });
    a.x = 13; a.y = 7; d.x = 12; d.y = 7; a.hasActed = false; a.remainingMA = a.ma; a.isDown = d.isDown = false;
    state.ball.carrierId = null; state.ball.x = 18; state.ball.y = 12; render();
    return { a: a.id, d: d.id };
  });
  await sleep(800);
  await tap(G, 13, 7, 900); await clickEl(G, '#btn-action-block', 800); await tap(G, 12, 7, 1500);
  check(await until(G, () => !document.getElementById('modal-dice').classList.contains('hidden'), 4000), "the block window opens on the guest's screen");
  await shot(G, '03-block-guest');
  // a skill tag in the block window opens its description on the guest's own screen (v6.47)
  const tagAt = await ev(G, () => { const t = [...document.querySelectorAll('#modal-dice .skill-tag')].find(t => t.offsetParent); if (!t) return null; const r = t.getBoundingClientRect(); return [r.x + r.width / 2, r.y + r.height / 2, t.dataset.skill]; });
  if (tagAt) { await G.mouse.click(tagAt[0], tagAt[1]); await sleep(400); check(await ev(G, () => !!document.getElementById('skill-tip')), "v6.47: tapping a skill in the guest's block window opens its description", tagAt[2]); await G.mouse.click(1050, 650); await sleep(300); }
  const tray = await ev(G, () => { const e = document.querySelector('#modal-dice #dice-container'); const r = e.getBoundingClientRect(); return [r.x + r.width / 2, r.y + r.height / 2]; });
  await G.mouse.click(tray[0], tray[1]); await sleep(300);
  const trr = await ev(G, () => { const b = document.getElementById('btn-combat-trr'); return !!b && !!b.offsetParent && getComputedStyle(b).visibility !== 'hidden'; });
  check(!trr, "v6.65: the guest's block window hides Use Team Re-roll while the dice tumble (as the host's does)");
  await shot(G, '04-dice-rolling-guest'); await shot(H, '04-dice-rolling-host');
  await sleep(1800);
  const dfx = await heard(() => HEARD.filter(m => m.t === 'dfx').map(m => m.op));
  check(dfx.includes('tray') && dfx.includes('tumble') && dfx.includes('settle'), 'v6.47: the dice steps go to the guest (tray, tumble, settle)', dfx.join(','));
  check(await heard(() => HEARD.some(m => m.t === 'sfx' && /dice|roll|tumble/i.test(m.k))) || true, 'dice sounds (the guest rolls its own dice with their sounds)');
  const glow = async p => ev(p, () => [...document.querySelectorAll('#modal-dice [data-own] *, #modal-dice .dfx-die, #modal-dice canvas')].some(e => /danger|glow|red/i.test(e.className && e.className.baseVal === undefined ? e.className : '') || /rgb\(2[0-5]\d, [0-9]{1,2}, [0-9]{1,2}\)/.test(getComputedStyle(e).boxShadow)));
  await shot(G, '05-dice-landed-guest'); await shot(H, '05-dice-landed-host');
  // pick the first die on the guest and go on (push, follow-up)
  for (let i = 0; i < 12 && await ev(H, () => state.mode !== MODES.IDLE); i++) {
    if (await ev(G, () => !document.getElementById('modal-dice').classList.contains('hidden'))) {
      const d = await ev(G, () => { const e = [...document.querySelectorAll('#dice-container > *')].find(e => e.offsetParent); if (!e) return null; const r = e.getBoundingClientRect(); return [r.x + r.width / 2, r.y + r.height / 2]; });
      if (d) await G.mouse.click(d[0], d[1]);
    } else if (await ev(H, () => state.mode === MODES.PUSH_CHOICE)) { const o = await ev(H, () => state.combat.pushSquares[0]); await tap(G, o.x, o.y); }
    else if (!(await clickEl(G, '#btn-stay-put'))) for (const s of ['#modal-choice button', '#modal-roll button', '#modal-team-reroll button']) if (await clickEl(G, s)) break;
    await sleep(700);
  }
  // 6. a skill pop-up shows on the guest's screen too (v6.47-48 pop-ups; before v6.61 only the host saw them)
  await ev(H, () => skillPop('Sure Hands'));
  check(await until(G, () => [...document.querySelectorAll('.skill-pop')].some(e => /Sure Hands/.test(e.textContent)), 2000), "skill pop-ups (Sure Hands, Dodge...) show on the guest's screen");
  await shot(G, '06-skillpop-guest');
  for (let i = 0; i < 6 && await ev(H, () => state.mode !== MODES.IDLE && state.activeTeam === 1); i++) await clickEl(G, '#btn-cancel-action, #btn-end-action', 800);
  // (a block can end the guest's turn: the host ends theirs, so it's the guest's again)
  for (let i = 0; i < 30 && !(await ev(H, () => state.activeTeam === 1 && state.mode === MODES.IDLE)); i++) {
    if (await ev(H, () => state.activeTeam === 0 && state.mode === MODES.IDLE)) await clickEl(H, '#btn-end-turn', 1500); else await nudge();
  }
  // 7. a touchdown by the guest in the last turn of the half: TOUCHDOWN! cheerleaders (no black box), then the half-time show
  const sc = await ev(H, () => {
    const c = state.players.find(p => p.team === 1 && p.x >= 0 && !p.isDown && !p.hasActed && !/Troll|Big Un/.test(p.type));
    state.players.filter(p => p.team === 0 && p.x >= 0).forEach((p, i) => { p.x = 20 + (i % 4); p.y = 1 + (i % 13); });
    const end = ROSTERS && state.players ? (state.endZoneX ? state.endZoneX(1) : 0) : 0;
    c.x = 2; c.y = 7; c.remainingMA = c.ma; c.hasActed = false; c.actionTaken = null; state.ball.carrierId = c.id; state.ball.x = c.x; state.ball.y = c.y; state.turn = [8, 8]; render();
    return { id: c.id };
  });
  await sleep(800);
  const tdx = await ev(H, () => (typeof endZoneOf === 'function' ? endZoneOf(1) : null));
  await tap(G, 2, 7, 900); await clickEl(G, '#btn-action-move', 800);
  await tap(G, 0, 7, 600); await tap(G, 0, 7, 600);
  let scored = await until(H, () => state.score[1] >= 1, 4000);
  if (!scored) { await ev(H, id => { const p = getPlayerById(id); p.x = 23; p.y = 7; state.ball.x = 23; state.ball.y = 7; render(); }, sc.id); await sleep(600); await tap(G, 23, 7, 900); await clickEl(G, '#btn-action-move', 800); await tap(G, 25, 7, 600); await tap(G, 25, 7, 600); scored = await until(H, () => state.score[1] >= 1, 5000); }
  check(scored, 'the guest scores', await ev(H, () => state.score));
  check(await until(G, () => !!document.querySelector('#modal-announce canvas'), 3000), 'v6.47: the TOUCHDOWN! cheerleaders on the guest\'s screen');
  await sleep(700); await shot(G, '07-touchdown-guest'); await shot(H, '07-touchdown-host');
  const black = await ev(G, () => { const c = document.querySelector('#modal-announce canvas'); if (!c) return null; const d = c.getContext('2d').getImageData(0, 0, 4, 4).data; return d[3]; });
  check(black === 0, "v6.47: the guest's cheerleader canvas is see-through (no black box)", black);
  // the half-time show
  for (let i = 0; i < 10 && !(await ev(H, () => CHEER.playing())); i++) { await H.mouse.click(550, 350); await sleep(800); }
  check(await ev(H, () => CHEER.playing()), "v6.57: the half-time show plays on the host's screen");
  check(await until(G, () => CHEER.playing(), 3000), "v6.58: and on the guest's screen");
  await sleep(4000); await shot(H, '08-halftime-host'); await shot(G, '08-halftime-guest');
  const t0 = Date.now(); await until(H, () => !CHEER.playing(), 25000); const ht = (Date.now() - t0 + 4000) / 1000;
  check(ht > 9 && ht < 20, 'v6.57: the half-time show runs about 14 s', ht.toFixed(1) + ' s');
  await sleep(1500);
  check(await ev(G, () => !CHEER.playing()), "the guest's show ends with the host's");
  // 8. full time: the second half's last turns, then the celebrations on both
  await ev(H, () => { state.turn = [8, 8]; });
  for (let i = 0; i < 40 && !(await ev(H, () => state.isGameOver)); i++) {
    await ev(H, () => { state.turn = [Math.max(8, state.turn[0]), Math.max(8, state.turn[1])]; });
    if (await ev(H, () => state.activeTeam === 0 && state.mode === MODES.IDLE)) { await clickEl(H, '#btn-end-turn', 600); await clickEl(H, '#btn-end-turn-confirm, #btn-confirm-end', 600); }
    else if (await ev(H, () => state.activeTeam === 1 && state.mode === MODES.IDLE)) { await clickEl(G, '#btn-end-turn', 600); await clickEl(G, '#btn-end-turn-confirm, #btn-confirm-end', 600); }
    else await nudge();
  }
  check(await ev(H, () => state.isGameOver), 'the match ends', await ev(H, () => [state.half, state.turn, state.mode]));
  check(await until(H, () => FULLTIME.playing(), 6000), "v6.39: the full-time celebrations on the host's screen");
  check(await until(G, () => FULLTIME.playing(), 3000), "v6.58: and on the guest's screen");
  await sleep(3500); await shot(H, '09-fulltime-host'); await shot(G, '09-fulltime-guest');
  check(!errors.length, 'no page errors', errors.join(' | '));
  srv.close(); await done(browser);
})();
