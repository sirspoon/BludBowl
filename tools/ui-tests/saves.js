// Saved matches (v6.68): up to three exhibition saves (a fourth replaces the oldest), a save from before v6.68 still resumes,
// and the in-match Save & exit button opens a menu: Save and exit / Exit without saving (back to how it was when picked up) / Keep playing.
const { chromium, OUT, check, done, openGame } = require('./lib');
const exKeys = page => page.evaluate(() => Object.keys(localStorage).filter(k => k === 'bb-match-save' || k.startsWith('bb-match-save:ex:')).sort());
// start an exhibition match (computer v computer), get to the first turn, pause the computer and save
async function startAndSave(page, a, b) {
  await page.evaluate(([a, b]) => { localStorage.setItem('bb-replays', '0'); AI.set(0, true); AI.set(1, true); window.launchMatch(a, b, {}); }, [a, b]);
  // (the set-up isn't what's tested: once the match is at it, skip to turn 1)
  for (let i = 0; i < 150; i++) { await page.waitForTimeout(100); if (await page.evaluate(() => state.live && state.mode === MODES.SETUP)) break; }
  await page.evaluate(() => { CLOCK.clearTimeouts(); Object.assign(state, { mode: MODES.IDLE, live: true, turn: [1, 0], activeTeam: 0, isResolvingKickoff: false, kickEvent: null, charge: null }); });
  await page.evaluate(() => { CLOCK.set(1); AI.setPaused(true); });
  for (let i = 0; i < 100; i++) {
    const ok = await page.evaluate(() => { ['modal-choice', 'modal-dice', 'modal-roll', 'modal-team-reroll', 'modal-announce', 'modal-lineup'].forEach(id => document.getElementById(id).classList.add('hidden')); try { return state.live && SAVE.save(true); } catch (e) { return false; } });
    if (ok) return true;
    await page.waitForTimeout(100);
  }
  return false;
}
const pick = (page, label) => page.evaluate(l => { const b = [...document.querySelectorAll('#choice-options button')].find(x => x.textContent === l); if (!b) return 'missing'; b.click(); return 'ok'; }, label);
(async () => {
  const browser = await chromium.launch();
  const { page, errors } = await openGame(browser, { viewport: { width: 412, height: 860 }, });
  // a library's heartbeat (PeerJS keeps a 5 s timer going whenever there are online friends) mustn't count as the match playing out
  check(await page.evaluate(() => { const n = CLOCK.pending(); (function hb() { window.__hb = setTimeout(hb, 5000); })(); const ok = CLOCK.pending() === n; clearTimeout(window.__hb); return ok; }), 'a 5 s heartbeat timer is not counted as the match playing out');
  // a save from before v6.68 (the old single slot): made by saving a match, then moving it to the old key
  check(await startAndSave(page, 'orc', 'human'), 'match 1 saved');
  await page.evaluate(() => { const k = Object.keys(localStorage).find(k => k.startsWith('bb-match-save:ex:')); const d = JSON.parse(localStorage.getItem(k)); delete d.state.saveSlot; d.at -= 60000; localStorage.setItem('bb-match-save', JSON.stringify(d)); localStorage.removeItem(k); state.live = false; backToMenu(); });
  check(await startAndSave(page, 'elf', 'dwarf'), 'match 2 saved (no "replace it?" question)');
  await page.evaluate(() => { state.live = false; backToMenu(); });
  await page.waitForTimeout(50);
  check(await startAndSave(page, 'skaven', 'goblin'), 'match 3 saved');
  await page.evaluate(() => { state.live = false; backToMenu(); });
  check((await exKeys(page)).length === 3, 'three exhibition saves', await exKeys(page));
  await page.waitForTimeout(50);
  check(await startAndSave(page, 'nurgle', 'undead'), 'match 4 saved');
  await page.evaluate(() => { state.live = false; backToMenu(); });
  const k4 = await exKeys(page);
  check(k4.length === 3 && !k4.includes('bb-match-save'), 'a fourth replaces the oldest (the pre-v6.68 save)', k4);
  // the main-menu card steps through them
  const card = await page.evaluate(() => { SAVE.paintCard(); return document.querySelector('#save-card .sv-count').textContent; });
  check(card === '1 of 3', 'menu card shows 1 of 3', card);
  await page.evaluate(() => { document.getElementById('start-screen').style.display = ''; document.getElementById('main-menu').classList.remove('hidden'); });
  await page.screenshot({ path: OUT + '/saves-card.png' });
  // a carousel: the matches either side peek out; a swipe left turns to the next, without pressing the button it ends on
  check(await page.evaluate(() => document.getElementById('sv-car').classList.contains('multi') && [...document.querySelectorAll('.sv-ghost')].every(g => g.offsetWidth > 0 && /–/.test(g.textContent))), 'carousel shows the matches either side');
  const first = await page.evaluate(() => document.querySelector('#save-card .sv-info b').textContent);
  const bx = await page.evaluate(() => { const r = document.querySelector('#save-card [data-sv="export"]').getBoundingClientRect(); return { x: r.x + r.width / 2, y: r.y + r.height / 2 }; });
  await page.mouse.move(bx.x + 120, bx.y); await page.mouse.down();
  for (let k = 1; k <= 8; k++) { await page.mouse.move(bx.x + 120 - k * 20, bx.y); await page.waitForTimeout(16); }
  await page.screenshot({ path: OUT + '/saves-swipe.png' });
  await page.mouse.move(bx.x, bx.y); await page.mouse.up();
  await page.waitForTimeout(600);
  const now = await page.evaluate(() => [document.querySelector('#save-card .sv-info b').textContent, document.querySelector('#save-card .sv-count').textContent, document.getElementById('save-card').style.transform]);
  check(now[0] !== first && now[1] === '2 of 3' && !now[2], 'swipe left turns to the next match', now);
  check(await page.evaluate(() => !state.live), 'the swipe did not press a button');
  // every saved match's card is the same height (one with a long note too), so the menu below doesn't jump
  const hs = await page.evaluate(async () => { const k = Object.keys(localStorage).find(k => k.startsWith('bb-match-save:ex:')); const d = JSON.parse(localStorage.getItem(k)); d.over = true; d.card.t[0] = 'A Team With A Really Very Long Name Indeed'; localStorage.setItem(k, JSON.stringify(d)); const out = []; for (let i = 0; i < 3; i++) { SAVE.step(1); out.push(document.getElementById('save-card').offsetHeight); } return out; });
  check(new Set(hs).size === 1, 'every saved match card is the same height', hs);
  await page.evaluate(() => SAVE.spin(-1)); await page.waitForTimeout(600);
  check(await page.evaluate(() => document.querySelector('#save-card .sv-count').textContent) === '1 of 3', 'the ‹ arrow turns back');
  // resume the oldest, play on, exit without saving: its save is as it was before
  const before = await page.evaluate(() => { SAVE.step(-1); const L = SAVE.list(); const x = L[L.length - 1]; return { key: x.key, txt: localStorage.getItem(x.key) }; });
  await page.evaluate(() => SAVE.resumeFromMenu());
  await page.waitForTimeout(500);
  await page.evaluate(() => { AI.setPaused(true); state.score[0] += 3; });
  for (let i = 0; i < 100; i++) { if (await page.evaluate(() => { CLOCK.clearTimeouts(); ['modal-choice', 'modal-announce', 'modal-lineup', 'turn-banner'].forEach(id => document.getElementById(id).classList.add('hidden')); return SAVE.save(true); })) break; await page.waitForTimeout(100); }
  check(await page.evaluate(k => localStorage.getItem(k), before.key) !== before.txt, 'playing on changes the save');
  let shown = false;
  for (let i = 0; i < 200 && !shown; i++) { shown = await page.evaluate(() => { if (!SAVE.quiet()) return false; SAVE.exitAsk(); return !!document.querySelector('#choice-options button'); }); if (!shown) await page.waitForTimeout(50); }
  check(shown, 'Save & exit opens the menu');
  const labels = await page.evaluate(() => [...document.querySelectorAll('#choice-options button')].map(b => b.textContent));
  check(labels.join('|') === 'Save and exit|Exit without saving|Keep playing', 'menu options', labels);
  await page.screenshot({ path: OUT + '/saves-exit-menu.png' });
  check(await pick(page, 'Exit without saving') === 'ok', 'Exit without saving');
  await page.waitForTimeout(300);
  check(await page.evaluate(k => localStorage.getItem(k), before.key) === before.txt, 'the save is back to how it was when picked up');
  check(await page.evaluate(() => !state.live), 'back at the menu');
  // a new match, exit without saving: dropped; keep playing; save and exit: kept
  check(await startAndSave(page, 'orc', 'human'), 'match 5 saved');
  const k5 = (await exKeys(page)).length;
  shown = false;
  for (let i = 0; i < 200 && !shown; i++) { shown = await page.evaluate(() => { if (!SAVE.quiet()) return false; SAVE.exitAsk(); return !!document.querySelector('#choice-options button'); }); if (!shown) await page.waitForTimeout(50); }
  await pick(page, 'Keep playing');
  check(await page.evaluate(() => state.live), 'Keep playing stays in the match');
  shown = false;
  for (let i = 0; i < 200 && !shown; i++) { shown = await page.evaluate(() => { if (!SAVE.quiet()) return false; SAVE.exitAsk(); return !!document.querySelector('#choice-options button'); }); if (!shown) await page.waitForTimeout(50); }
  const slot = await page.evaluate(() => state.saveSlot);
  await pick(page, 'Exit without saving');
  await page.waitForTimeout(300);
  check(await page.evaluate(s => !localStorage.getItem('bb-match-save:' + s), slot) && (await exKeys(page)).length === k5 - 1, 'a new match exited without saving is dropped', await exKeys(page));
  check(await startAndSave(page, 'orc', 'human'), 'match 6 saved');
  shown = false;
  for (let i = 0; i < 200 && !shown; i++) { shown = await page.evaluate(() => { if (!SAVE.quiet()) return false; SAVE.exitAsk(); return !!document.querySelector('#choice-options button'); }); if (!shown) await page.waitForTimeout(50); }
  const slot6 = await page.evaluate(() => state.saveSlot);
  await pick(page, 'Save and exit');
  await page.waitForTimeout(300);
  check(await page.evaluate(s => !!localStorage.getItem('bb-match-save:' + s) && !state.live, slot6), 'Save and exit keeps it');
  // storage full: the oldest other exhibition saves make way; with no room at all the exit question says why
  await page.evaluate(() => { state.live = false; backToMenu(); });
  const nEx = (await exKeys(page)).length;
  await page.evaluate(() => { const big = 'x'.repeat(200000); for (let i = 0; i < 200; i++) { try { localStorage.setItem('junk' + i, big); } catch (e) { break; } } let n = 20000; for (let i = 0; i < 40 && n >= 100; ) { try { localStorage.setItem('junkS' + i, 'x'.repeat(n)); i++; } catch (e) { n = Math.floor(n / 2); } } });
  check(await startAndSave(page, 'orc', 'human'), 'storage full: the new match still saves');
  const after = await exKeys(page);
  check(after.length < nEx + 1, 'storage full: an older exhibition save made way', [nEx, after.length]);
  await page.evaluate(() => { Object.keys(localStorage).filter(k => k.startsWith('bb-match-save:ex:') && k !== 'bb-match-save:' + state.saveSlot).forEach(k => localStorage.removeItem(k)); localStorage.removeItem('bb-match-save:' + state.saveSlot); let j = 0; for (let n = 200000; n >= 50; ) { try { localStorage.setItem('junkT' + j++, 'x'.repeat(n)); } catch (e) { n = Math.floor(n / 2); } } state.score[0] += 1; SAVE.exitAsk(); });
  await page.waitForTimeout(600);
  const txt = await page.evaluate(() => document.getElementById('choice-text').textContent);
  check(/storage for the game is full/.test(txt), 'storage full: the exit question says so', txt);
  await page.evaluate(() => Object.keys(localStorage).filter(k => k.startsWith('junk')).forEach(k => localStorage.removeItem(k)));
  // a phone on its side (the menu in two columns): the Continue match carousel still shows (v6.80 lost it: its grid row shrank to 0)
  { const L = await openGame(browser, { viewport: { width: 800, height: 364 } });
    await L.page.evaluate(() => { const mk = (k, at) => localStorage.setItem(k, JSON.stringify({ v: 1, at, rosters: [], state: {}, card: { t: ['Orcs', 'Humans'], s: [1, 0], half: 1, turn: 4, who: 'Orcs', comp: 'Exhibition' } })); mk('bb-match-save:ex:a', Date.now()); mk('bb-match-save:ex:b', Date.now() - 9000); });
    await L.page.reload(); await L.page.waitForTimeout(1500);
    await L.page.evaluate(() => { const s = document.getElementById('splash'); if (s) s.style.display = 'none'; document.getElementById('btn-play').click(); });
    await L.page.waitForTimeout(800);
    const row = await L.page.evaluate(() => [getComputedStyle(document.getElementById('main-menu')).display, parseFloat(getComputedStyle(document.getElementById('main-menu')).gridTemplateRows), document.getElementById('save-card').offsetHeight]);
    check(row[0] !== 'grid' || (row[1] > 30 && row[1] >= row[2] - 1), 'landscape menu: the saved-match carousel has its own row', row);
    await L.page.screenshot({ path: OUT + '/saves-landscape.png' }); }
  check(!errors.length, 'no page errors', errors);
  await done(browser);
})();
