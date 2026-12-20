// BludBowl's own AI as a coach on a test FFB server: it joins a match like robot.js, and for every decision describes the match to
// the AI (tools/bridge-server.js: the game in jsdom, AI.bridge in index.html, the same questions BotBowl's bot asks:
// ai-training/botbowl-bridge.md) and turns its answer into FFB's commands. Test servers only, like everything in this folder.
//   node tools/ffb-test/ai-coach.js <coach> <password> <gameName> <teamId> [logfile]
//   (FFB=ws://host:port/command; needs ws, lz-string and jsdom in tools/ffb-test: npm i jsdom there)
//   AWAY_MIN: see below. AI_PACE: how slowly it plays, so a person can follow (1 = about the normal game's pace, the default; 0 = flat out, for tests)
// It prints a line per plan and, at the end, what it couldn't do (FFB refusals, plans it had to drop) under "fallbacks".
const WebSocket = require('ws'), LZ = require('lz-string'), fs = require('fs'), path = require('path'), { spawn } = require('child_process');
const readline = require('readline');
const [coach, pw, gameName, teamId, logf] = process.argv.slice(2);
const out = logf ? fs.createWriteStream(logf) : null;
const say = (...a) => console.log(`[AI ${coach}]`, ...a);
const fallbacks = {}; const fb = k => { fallbacks[k] = (fallbacks[k] || 0) + 1; };
const stats = { plans: 0, kinds: {}, asks: 0, askMs: 0 };

// ---- the AI (bridge-server.js, one JSON line per question) ----
const br = spawn('node', [path.join(__dirname, '..', 'bridge-server.js')], { env: Object.assign({}, process.env, { NODE_PATH: path.join(__dirname, 'node_modules') }), stdio: ['pipe', 'pipe', 'inherit'] });
let qid = 0; const waiting = new Map(); let ready = null; const readyP = new Promise(r => { ready = r; });
readline.createInterface({ input: br.stdout }).on('line', l => { let j; try { j = JSON.parse(l); } catch (e) { return; }
  if (j.ready) return ready(); const w = waiting.get(j.id); if (w) { waiting.delete(j.id); w(j); } });
function ask(op, desc, arg) {
  const id = ++qid, t0 = Date.now();
  return new Promise(res => { waiting.set(id, j => { stats.asks++; stats.askMs += Date.now() - t0; if (!j.ok) { fb('AI error ' + op + ': ' + String(j.error).slice(0, 60)); res(null); } else res(j.result); });
    br.stdin.write(JSON.stringify({ op, desc, arg, id }) + '\n'); });
}

// ---- the match as FFB sends it (our team is always "home", on the left: the server mirrors it for the away coach) ----
// AWAY_MIN (minutes): leave the match once the other coach has been gone that long, or hasn't come at all (the helper's computer
// matches: 30; unset = wait for ever, as the always-on match "ai" does)
const AWAY_MS = +process.env.AWAY_MIN * 60e3 || 0; let away = Date.now();
let g = null, kicking = null, lastTm = null;
const P = () => g ? g.fieldModel.playerDataArray : [];
const pd = id => { let d = P().find(d => d.playerId === id); if (!d) { d = { playerId: id }; P().push(d); } return d; };
const mineSet = () => new Set(g.teamHome.playerArray.map(p => p.playerId));
const mine = id => mineSet().has(id);
const info = id => g.teamHome.playerArray.concat(g.teamAway.playerArray).find(p => p.playerId === id) || {};
const coord = id => pd(id).playerCoordinate;
const onPitch = c => Array.isArray(c) && c[0] >= 0 && c[0] < 26 && c[1] >= 0 && c[1] < 15;
const base = id => (pd(id).playerState || 0) & 0xff;
const standing = id => [1, 2, 11, 12].includes(base(id));
const at = (x, y) => P().find(d => d.playerCoordinate && d.playerCoordinate[0] === x && d.playerCoordinate[1] === y && ![5, 6, 7, 8, 9, 10, 13, 14].includes((d.playerState || 0) & 0xff));
const same = (a, b) => a && b && a[0] === b[0] && a[1] === b[1];
const dist = (a, b) => Math.max(Math.abs(a[0] - b[0]), Math.abs(a[1] - b[1]));
function apply(m) {
  const k = m.modelChangeId, key = m.modelChangeKey, v = m.modelChangeValue, td = key === 'away' ? 'turnDataAway' : 'turnDataHome';
  if (k === 'fieldModelSetPlayerCoordinate') pd(key).playerCoordinate = v;
  else if (k === 'fieldModelSetPlayerState') pd(key).playerState = v;
  else if (k === 'fieldModelRemovePlayer') pd(key).playerCoordinate = null;
  else if (k === 'fieldModelSetBallCoordinate') g.fieldModel.ballCoordinate = v;
  else if (k === 'fieldModelSetBallInPlay') g.fieldModel.ballInPlay = v;
  else if (k === 'fieldModelSetBallMoving') g.fieldModel.ballMoving = v;
  else if (k === 'fieldModelSetWeather') g.fieldModel.weather = v;
  else if (k === 'fieldModelAddPushbackSquare') g.fieldModel.pushbackSquareArray = (g.fieldModel.pushbackSquareArray || []).filter(q => !(v && same(q.coordinate, v.coordinate))).concat([v]);
  else if (k === 'fieldModelRemovePushbackSquare') g.fieldModel.pushbackSquareArray = (g.fieldModel.pushbackSquareArray || []).filter(q => !(v && same(q.coordinate, v.coordinate)));
  else if (k === 'gameSetTurnMode') { if (v === 'setup' && lastTm !== 'setup') kicking = null; g.turnMode = lastTm = v; }
  else if (k === 'gameSetHomePlaying') g.homePlaying = v;
  else if (k === 'gameSetDialogParameter') g.dialogParameter = v;
  else if (k === 'gameSetStarted') g.started = v;
  else if (k === 'gameSetFinished') g.finished = v;
  else if (k === 'gameSetHalf') g.half = v;
  else if (k === 'gameSetDefenderId') g.defenderId = key;
  else if (k.startsWith('turnData') && g[td]) { const f = { turnDataSetTurnNr: 'turnNr', turnDataSetReRolls: 'reRolls', turnDataSetBlitzUsed: 'blitzUsed', turnDataSetPassUsed: 'passUsed',
    turnDataSetFoulUsed: 'foulUsed', turnDataSetHandOverUsed: 'handOverUsed', turnDataSetReRollUsed: 'reRollUsed', turnDataSetTtmUsed: 'ttmUsed', turnDataSetBombUsed: 'bombUsed' }[k]; if (f) g[td][f] = v; }
  else if (k.startsWith('actingPlayer')) { const ap = g.actingPlayer = g.actingPlayer || {};
    const f = { actingPlayerSetPlayerId: 'playerId', actingPlayerSetPlayerAction: 'playerAction', actingPlayerSetCurrentMove: 'currentMove', actingPlayerSetLeaping: 'jumping', actingPlayerSetHasBlocked: 'hasBlocked' }[k]; if (f) ap[f] = v; }
  else if (k === 'teamResultSetScore') { // key 'home'/'away' (mirrored for the away coach, like everything else)
    const gr = g.gameResult = g.gameResult || {}; const tr = key === 'home' ? 'teamResultHome' : 'teamResultAway';
    (gr[tr] = gr[tr] || {}).score = v; }
}
// the match in the bridge's words (AI.bridge.load in index.html)
const WEATHER = { nice: 'perfect', verySunny: 'sunny', pouringRain: 'rain', blizzard: 'blizzard', swelteringHeat: 'heat' };
const posOf = (t, p) => ((t.roster || {}).positionArray || []).find(q => q.positionId === p.positionId) || {};
const clean = s => String(s).replace(/\s*\(.*\)$/, '');
let tried = new Set(), turnKey = '';
function describe() {
  const players = [];
  [g.teamHome, g.teamAway].forEach((t, side) => t.playerArray.forEach(p => {
    const d = pd(p.playerId), c = d.playerCoordinate, b = (d.playerState || 0) & 0xff, pos = posOf(t, p);
    const on = onPitch(c) && [1, 2, 3, 4, 11, 12].includes(b);
    const st = !on ? (b === 5 ? 'ko' : [6, 7, 8].includes(b) ? 'cas' : [10, 13, 14, 15].includes(b) ? 'out' : 'reserve') : b === 4 ? 'stunned' : b === 3 ? 'prone' : 'up';
    const skills = [...new Set((pos.skillArray || []).concat(p.skillArray || []).map(clean))];
    const ap = g.actingPlayer || {}, moved = ap.playerId === p.playerId ? (ap.currentMove || 0) : 0, ma = p.movement || pos.movement || 6;
    players.push({ id: p.playerId, team: side, type: pos.positionName || p.positionName || 'Lineman', name: p.playerName, ma, st: p.strength || pos.strength || 3, ag: p.agility || pos.agility || 3,
      pa: p.passing || pos.passing || 0, av: p.armour || pos.armour || 9, skills, x: on ? c[0] : null, y: on ? c[1] : null, state: st,
      used: side === 0 && on && g.homePlaying && !((d.playerState || 0) & 0x100), maLeft: Math.max(0, ma - moved), rushesLeft: Math.max(0, (skills.includes('Sprint') ? 3 : 2) - Math.max(0, moved - ma)),
      rooted: !!((d.playerState || 0) & 0x400), distracted: !!((d.playerState || 0) & 0xa00) });
  }));
  const bc = g.fieldModel.ballCoordinate, holder = bc && g.fieldModel.ballInPlay !== false && !g.fieldModel.ballMoving ? at(bc[0], bc[1]) : null;
  const carrier = holder && standing(holder.playerId) ? holder.playerId : null;
  const th = g.turnDataHome || {}, ta = g.turnDataAway || {}, gr = g.gameResult || {};
  return { races: [g.teamHome.roster && g.teamHome.roster.rosterName || g.teamHome.race, g.teamAway.roster && g.teamAway.roster.rosterName || g.teamAway.race], me: 0,
    active: g.homePlaying ? 0 : 1, half: g.half || 1, turn: [th.turnNr || 1, ta.turnNr || 1], rr: [th.reRolls || 0, ta.reRolls || 0],
    score: [gr.teamResultHome ? gr.teamResultHome.score : 0, gr.teamResultAway ? gr.teamResultAway.score : 0], rrUsed: !!th.reRollUsed,
    used: { blitz: !!th.blitzUsed, pass: !!th.passUsed, handoff: !!th.handOverUsed, foul: !!th.foulUsed, ttm: !!th.ttmUsed },
    weather: WEATHER[g.fieldModel.weather] || 'perfect', ball: { carrier, x: carrier ? null : bc ? bc[0] : null, y: carrier ? null : bc ? bc[1] : null },
    kick: kicking == null ? null : { kicking, receiving: 1 - kicking }, players, tried: [...tried] };
}

// ---- FFB ----
const ws = new WebSocket(process.env.FFB || 'ws://127.0.0.1:22227/command'); ws.binaryType = 'arraybuffer';
// pace: after each command, a rest long enough for the other coach's screen to show it (a walk ~0.22 s a square, as in the normal
// game; blocks and passes their dice and what follows), plus a short gap between players
const PACE = process.env.AI_PACE == null ? 1 : +process.env.AI_PACE || 0;
let paceUntil = 0;
const REST = { clientMove: 0, clientBlitzMove: 0, clientBlock: 1600, clientBlockChoice: 1500, clientUseReRoll: 1200, clientFollowupChoice: 900, clientPass: 2200,
  clientHandOver: 1500, clientFoul: 1800, clientGaze: 1300, clientThrowTeamMate: 2200, clientUseSkill: 800, clientUseApothecary: 1000, clientKickoff: 2500 };
function rest(o) {
  let ms = REST[o.netCommandId];
  if (o.netCommandId === 'clientMove' || o.netCommandId === 'clientBlitzMove') ms = 300 + 220 * (o.coordinatesTo || []).length;
  if (o.netCommandId === 'clientActingPlayer') ms = o.playerId ? 500 : 1000;   // (picking a player; done with them)
  if (ms == null) ms = 500;
  paceUntil = Math.max(paceUntil, Date.now() + ms * PACE);
}
const paced = () => new Promise(r => setTimeout(r, Math.max(0, paceUntil - Date.now())));
const send = o => { rest(o); if (out) out.write('>> ' + JSON.stringify(o) + '\n'); ws.send(LZ.compressToUTF16(JSON.stringify(o))); };
let lastMsg = Date.now(), busy = false, steps = [], lastDialog = null, endKey = '', blockFrom = null, asks = 0, pushSent = '', setupTries = 0;
const quiet = (ms = 350) => new Promise(r => { const t0 = Date.now(); const go = () => (Date.now() - lastMsg >= ms || Date.now() - t0 > 4000) ? r() : setTimeout(go, 60); setTimeout(go, ms); });
const myDialog = d => { const o = d.teamId || d.choosingTeamId || (d.playerId ? (mine(d.playerId) ? g.teamHome.teamId : 'them') : null); return o ? o === g.teamHome.teamId : !!g.homePlaying; };
const RR = { Dodge: 'DODGE', 'Go For It': 'RUSH', Rush: 'RUSH', GFI: 'RUSH', 'Pick Up': 'PICKUP', Pickup: 'PICKUP', Catch: 'CATCH', Pass: 'PASS', Jump: 'JUMP', Leap: 'JUMP', 'Throw Team-Mate': 'PASS' };
const rrKind = a => { const s = String(a || '').split('.').pop().replace(/([a-z])([A-Z])/g, '$1 $2'); return RR[s] || RR[Object.keys(RR).find(k => new RegExp(k, 'i').test(s))] || null; };

async function dialog(d) {
  const id = d.dialogId;
  switch (id) {
    case 'startGame': return send({ netCommandId: 'clientStartGame' });
    case 'coinChoice': return send({ netCommandId: 'clientCoinChoice', choiceHeads: true });
    case 'receiveChoice': return send({ netCommandId: 'clientReceiveChoice', choiceReceive: true });
    case 'pettyCash': return send({ netCommandId: 'clientPettyCash', pettyCash: 0 });
    case 'reRoll': case 'reRollProperties': case 'reRollModifierChoice': {
      const props = d.reRollProperties || (d.teamReRollOption ? ['TRR'] : []), kind = rrKind(d.reRolledAction);
      const yes = props.includes('TRR') && kind && await ask('reroll', describe(), { type: kind, player: d.playerId, target: d.minimumRoll || 4 });
      if (!kind && props.length) fb('re-roll not asked: ' + String(d.reRolledAction).split('.').pop());
      return send({ netCommandId: 'clientUseReRoll', reRolledAction: d.reRolledAction, reRollSource: yes ? 'Team ReRoll' : null });
    }
    case 'blockRoll': case 'blockRollProperties': {
      const roll = d.blockRoll || [], ap = g.actingPlayer || {}, atk = ap.playerId, def = g.defenderId;
      const chooser = (d.nrOfDice || roll.length) > 0 ? (g.homePlaying ? 'atk' : 'def') : (g.homePlaying ? 'def' : 'atk');
      const canRR = !!((d.reRollProperties || []).includes('TRR') || d.teamReRollOption) && g.homePlaying;
      const r = await ask('dice', describe(), { atk, def, dice: roll, chooser, canReroll: canRR }) || { index: 0 };
      paceUntil = Math.max(paceUntil, Date.now() + 800 * PACE); await paced();   // (a look at the dice first, as in the normal game)
      if (r.reroll && canRR) return send({ netCommandId: 'clientUseReRoll', reRolledAction: 'Block', reRollSource: 'Team ReRoll' });
      if ((d.nrOfDice || roll.length) > 0 || !g.homePlaying) return send({ netCommandId: 'clientBlockChoice', diceIndex: Math.min(roll.length - 1, Math.max(0, r.index || 0)) });
      return send({ netCommandId: 'clientUseReRoll', reRolledAction: 'Block', reRollSource: null });   // (minus dice: the other coach picks)
    }
    case 'followupChoice': {
      const ap = g.actingPlayer || {}, go = blockFrom && await ask('follow', describe(), { atk: ap.playerId, def: g.defenderId, vacated: { x: blockFrom[0], y: blockFrom[1] } });
      return send({ netCommandId: 'clientFollowupChoice', choiceFollowup: !!go });
    }
    case 'skillUse': return send({ netCommandId: 'clientUseSkill', skill: d.skill, skillUsed: true, playerId: d.playerId });
    case 'useApothecary': { const use = await ask('apothecary', describe(), { player: d.playerId, kind: 'cas', roll: 10 });
      // (no apothecaryType at all when it isn't used: FFB's server ignored the answer with "apothecaryType": null)
      return send(use ? { netCommandId: 'clientUseApothecary', playerId: d.playerId, apothecaryUsed: true, apothecaryType: (d.apothecaryTypes || [])[0] || null }
        : { netCommandId: 'clientUseApothecary', playerId: d.playerId, apothecaryUsed: false }); }
    case 'playerChoice': return send({ netCommandId: 'clientPlayerChoice', playerChoiceMode: d.playerChoiceMode, playerIds: (d.playerIds || []).slice(0, d.minSelects || 0) });
    case 'interception': return send({ netCommandId: 'clientInterceptorChoice', interceptorId: null, skill: null });
    case 'selectKeyword': return send({ netCommandId: 'clientKeywordSelection', playerId: d.playerId, keywords: (d.keywords || []).slice(0, d.minSelects || 1) });
    case 'selectPosition': return send({ netCommandId: 'clientPositionSelection', positionIds: (d.positionIds || []).slice(0, 1), teamId: d.teamId || g.teamHome.teamId });
    case 'selectSkill': return send({ netCommandId: 'clientPrayerSelection', playerId: d.playerId, skill: (d.skillArray || [])[0] });
    case 'selectWeather': { const w = Object.keys(d.weatherOptions || {})[0]; return send({ netCommandId: 'clientSelectWeather', modifier: (d.weatherOptions || {})[w], name: w }); }
    case 'argueTheCall': return send({ netCommandId: 'clientArgueTheCall', playerIds: (d.playerIds || []).slice(0, 1) });
    case 'bribes': return send({ netCommandId: 'clientUseInducement', inducementType: 'bribes', playerIds: (d.playerIds || []).slice(0, 1) });
    case 'kickSkill': return send({ netCommandId: 'clientUseSkill', skill: 'Kick', skillUsed: true, playerId: d.playerId });
    case 'pilingOn': return send({ netCommandId: 'clientUseSkill', skill: 'Piling On', skillUsed: false, playerId: d.playerId });
    case 'gameConcession': return send({ netCommandId: 'clientConcedeGame', concedeGameStatus: 'denied' });
    case 'apothecaryChoice': return send({ netCommandId: 'clientApothecaryChoice', playerId: d.playerId, choiceNewInjury: true });
    default:
      if (/buy/i.test(id)) return send({ netCommandId: 'clientBuyInducements', teamId: d.teamId || g.teamHome.teamId, inducementSet: { inducementArray: [] }, starPlayerPositionIds: [], mercenaryPositionIds: [], mercenarySkills: [], staffPositionIds: [], availableGold: d.availableGold || 0 });
      if (/information|okay|confirm/i.test(id)) return send({ netCommandId: 'clientConfirm' });
      if (!/touchback|selectBlitzTarget|selectGazeTarget|defenderAction|passBlock|kickoffReturn|swarming|setupError|invalidSolidDefence|gameStatistics/.test(id)) fb('dialog not handled: ' + id);
  }
}

// a move along squares, from where the player is now: a route that starts behind them is cut to the part still ahead (a pick-up
// ends FFB's move on the ball's square), one that doesn't join on is dropped
function moveOn(pid, blitz, sq) {
  const c = coord(pid); if (!onPitch(c) || !sq.length) return;
  const k = sq.findIndex(q => same(q, c)); const rest = k >= 0 ? sq.slice(k + 1) : sq;
  if (!rest.length) return;
  if (dist(c, rest[0]) > 2) { fb('route does not start next to the player'); return; }
  for (let i = 1; i < rest.length; i++) if (dist(rest[i - 1], rest[i]) > 2) { fb('route with a gap'); return; }
  send({ netCommandId: blitz ? 'clientBlitzMove' : 'clientMove', actingPlayerId: pid, coordinateFrom: c, coordinatesTo: rest });
}
// the AI's plan for one player, as FFB's commands (each step waits for the server to settle first)
const DECL = { move: 'move', pickup: 'move', secure: 'secureTheBall', block: 'block', blitz: 'blitzMove', foul: 'foulMove', handoff: 'handOverMove', pass: 'passMove',
  ttm: 'throwTeamMateMove', bomb: 'throwBomb', stab: 'stab', chainsaw: 'chainsaw', vomit: 'projectileVomit', gaze: 'gazeMove' };
function planSteps(pl) {
  const pid = pl.player, kind = DECL[pl.kind] ? pl.kind : (fb('plan kind not mapped: ' + pl.kind), 'move'), a = DECL[kind], S = [];
  S.push(() => send({ netCommandId: 'clientActingPlayer', playerId: pid, playerAction: a, leaping: false }));
  if (kind === 'blitz') S.push(() => { if (g.turnMode !== 'selectBlitzTarget') return;   // (BB2025: the Blitz's target is named first)
    let t = pl.target; if (!t) { const end = (pl.route || []).length ? [pl.route[pl.route.length - 1].x, pl.route[pl.route.length - 1].y] : coord(pid);
      const o = g.teamAway.playerArray.map(p => p.playerId).filter(id => onPitch(coord(id)) && standing(id)).sort((x, y) => dist(coord(x), end) - dist(coord(y), end))[0]; t = o; fb('blitz target picked by nearness'); }
    if (t) send({ netCommandId: 'targetSelected', playerId: t }); });
  // the route, split where it jumps (a square 2 away: the leap flag first)
  const route = (pl.route || []).map(q => [q.x, q.y]);
  let seg = []; const from = coord(pid);
  const flush = () => { if (!seg.length) return; const sq = seg; seg = []; S.push(() => moveOn(pid, kind === 'blitz', sq)); };
  route.forEach((q, i) => { const prev = i ? route[i - 1] : null;
    if (prev && dist(prev, q) === 2 || (!prev && from && dist(from, q) === 2)) { flush(); S.push(() => send({ netCommandId: 'clientActingPlayer', playerId: pid, playerAction: (g.actingPlayer || {}).playerAction || a, leaping: true })); seg.push(q); flush(); }
    else seg.push(q); });
  flush();
  const tgt = pl.target, rcv = pl.receiver;
  const near = id => id && onPitch(coord(id)) && dist(coord(pid), coord(id)) === 1;
  if (['block', 'blitz', 'stab', 'chainsaw', 'vomit'].includes(kind) && tgt) S.push(() => { if (!near(tgt)) return fb(kind + ': not next to the target');
    blockFrom = coord(tgt) && coord(tgt).slice(); send({ netCommandId: 'clientBlock', actingPlayerId: pid, defenderId: tgt, usingStab: kind === 'stab', usingChainsaw: kind === 'chainsaw', usingVomit: kind === 'vomit', usingBreatheFire: false, usingChomp: false }); });
  if (kind === 'foul' && tgt) S.push(() => near(tgt) ? send({ netCommandId: 'clientFoul', actingPlayerId: pid, defenderId: tgt, usingChainsaw: false }) : fb('foul: not next to the target'));
  if (kind === 'handoff' && rcv) S.push(() => near(rcv) ? send({ netCommandId: 'clientHandOver', actingPlayerId: pid, catcherId: rcv }) : fb('hand-off: not next to the catcher'));
  if (kind === 'pass') S.push(() => { const c = rcv ? coord(rcv) : pl.tx != null ? [pl.tx, pl.ty] : null; if (c) send({ netCommandId: 'clientPass', actingPlayerId: pid, targetCoordinate: c }); });
  if (kind === 'gaze' && tgt) S.push(() => near(tgt) ? send({ netCommandId: 'clientGaze', actingPlayerId: pid, victimId: tgt }) : fb('gaze: not next to the target'));
  if (kind === 'ttm' && pl.thrown) { S.push(() => send({ netCommandId: 'clientThrowTeamMate', actingPlayerId: pid, thrownPlayerId: pl.thrown, kicked: false }));
    if (pl.tx != null) S.push(() => send({ netCommandId: 'clientThrowTeamMate', actingPlayerId: pid, targetCoordinate: [pl.tx, pl.ty], kicked: false })); }
  if (kind === 'bomb' && pl.tx != null) S.push(() => send({ netCommandId: 'clientPass', actingPlayerId: pid, targetCoordinate: [pl.tx, pl.ty] }));
  // after it: a Blitz's carry-on, a pick-up carried on
  if (kind === 'blitz') S.push(async () => { if ((g.actingPlayer || {}).playerId !== pid || !standing(pid)) return;
    const ab = await ask('afterBlitz', describe(), { player: pid }) || {}; moveOn(pid, true, (ab.route || []).map(q => [q.x, q.y])); });
  if (kind === 'pickup') S.push(async () => { if ((g.actingPlayer || {}).playerId !== pid || !standing(pid) || !same(coord(pid), g.fieldModel.ballCoordinate)) return;
    moveOn(pid, false, (await ask('carry', describe(), { player: pid }) || []).map(q => [q.x, q.y])); });
  S.push(() => { if ((g.actingPlayer || {}).playerId === pid) send({ netCommandId: 'clientActingPlayer', playerId: null, playerAction: null, leaping: false }); });   // (done with them)
  return S;
}

async function think() {
  if (!g || busy || g.finished) return;
  busy = true;
  try {
    await quiet(); await paced();
    if (!g || g.finished) return;
    const d = g.dialogParameter;
    const showOnly = d && /^(touchback|selectBlitzTarget|selectGazeTarget|defenderAction|passBlock|kickoffReturn|swarming|swarmingError|setupError|invalidSolidDefence|gameStatistics)$/.test(d.dialogId);   // (FFB's own client answers nothing to these)
    if (d && !showOnly && (d.dialogId === 'startGame' || myDialog(d))) { const key = JSON.stringify(d); if (key !== lastDialog) { lastDialog = key; await dialog(d); } return; }
    if (!d) lastDialog = null;
    if (d && !showOnly) return;   // (the other coach's question first - argue the call, an apothecary: a set-up sent meanwhile was lost and the match hung)
    const tm = g.turnMode;
    if (!g.homePlaying) {   // (the side whose turn it isn't: a touchback, an interception)
      steps = [];
      if (tm === 'touchback' && endKey !== 'tb' + JSON.stringify(g.fieldModel.ballCoordinate)) { endKey = 'tb' + JSON.stringify(g.fieldModel.ballCoordinate);
        const pid = await ask('touchback', describe()); const c = pid && coord(pid) || (g.teamHome.playerArray.map(p => coord(p.playerId)).find(c => onPitch(c)));
        if (c) send({ netCommandId: 'clientTouchback', ballCoordinate: c }); }
      if (tm === 'interception' && endKey !== 'ic' + JSON.stringify(g.fieldModel.ballCoordinate)) { endKey = 'ic' + JSON.stringify(g.fieldModel.ballCoordinate); send({ netCommandId: 'clientInterceptorChoice', interceptorId: null, skill: null }); }
      return;
    }
    // a push: the AI picks the square
    const pbs = (g.fieldModel.pushbackSquareArray || []).filter(q => q.homeChoice && !q.locked);
    if (pbs.length) { const key = JSON.stringify(pbs.map(q => q.coordinate)); if (key === pushSent) return; pushSent = key;
      const D = { North: [0, 1], South: [0, -1], East: [-1, 0], West: [1, 0], Northeast: [-1, 1], Northwest: [1, 1], Southeast: [-1, -1], Southwest: [1, -1] }, q0 = pbs[0], dd = D[q0.direction] || [0, 0];
      const pushed = (at(q0.coordinate[0] + dd[0], q0.coordinate[1] + dd[1]) || {}).playerId || g.defenderId;
      const i = await ask('push', describe(), { atk: (g.actingPlayer || {}).playerId, def: g.defenderId, pushed, squares: pbs.map(q => ({ x: q.coordinate[0], y: q.coordinate[1] })) });
      const q = pbs[i != null && i < pbs.length ? i : 0]; const dq = D[q.direction] || [0, 0]; const p = (at(q.coordinate[0] + dq[0], q.coordinate[1] + dq[1]) || {}).playerId || pushed;
      send({ netCommandId: 'clientPushback', pushback: { playerId: p, coordinate: q.coordinate } }); return; }
    pushSent = '';
    if (tm === 'setup') {
      // (the key once per drive: it used to take in 'kicking' before working it out, so the set-up went twice and the server, told
      // "set-up done" a second time, waited for good. A set-up the server turns down (setupError) is tried again, up to 3 times.)
      if (d && d.dialogId === 'setupError') { if ((setupTries = (setupTries || 0) + 1) <= 3) { fb('set-up refused by the server: trying again'); endKey = ''; } }
      if (kicking == null) kicking = g.teamAway.playerArray.some(p => onPitch(coord(p.playerId))) ? 1 : 0;   // (the kicking team sets up first)
      const sk = 'setup' + g.half + ':' + JSON.stringify(g.gameResult && g.gameResult.teamResultHome && g.gameResult.teamResultHome.score) + ':' + JSON.stringify(g.gameResult && g.gameResult.teamResultAway && g.gameResult.teamResultAway.score) + ':' + kicking;
      if (endKey === sk) return; endKey = sk; if (!(d && d.dialogId === 'setupError')) setupTries = 0;
      const spots = await ask('setup', describe(), 0) || [];
      g.teamHome.playerArray.forEach(p => { if (onPitch(coord(p.playerId))) send({ netCommandId: 'clientSetupPlayer', playerId: p.playerId, coordinate: [-1, 0] }); });
      spots.forEach(s => send({ netCommandId: 'clientSetupPlayer', playerId: s.id, coordinate: [s.x, s.y] }));
      say('set-up:', spots.length, 'players', kicking === 0 ? '(kicking)' : '(receiving)');
      await quiet(500); send({ netCommandId: 'clientEndTurn', turnMode: 'setup', playersAtCoordinates: null }); return; }
    if (tm === 'kickoff') { kicking = 0; if (endKey === 'ko' + JSON.stringify(g.fieldModel.ballCoordinate) + g.half) return; endKey = 'ko' + JSON.stringify(g.fieldModel.ballCoordinate) + g.half;
      let t = await ask('kick', describe()); if (!t || t.x < 13) { fb('kick target in our own half'); t = { x: 19, y: 7 }; } send({ netCommandId: 'clientKickoff', ballCoordinate: [t.x, t.y] }); return; }
    if (/^bomb(Home|Away)/.test(tm)) { const ap = g.actingPlayer || {}, c = ap.playerId && coord(ap.playerId); if (c && endKey !== 'bomb' + JSON.stringify(c)) { endKey = 'bomb' + JSON.stringify(c); send({ netCommandId: 'clientPass', actingPlayerId: ap.playerId, targetCoordinate: [Math.min(25, c[0] + 3), c[1]] }); } return; }
    if (tm === 'highKick' || tm === 'quickSnap' || tm === 'perfectDefence' || tm === 'solidDefence' || tm === 'kickoffReturn' || tm === 'passBlock' || tm === 'swarming' || tm === 'illegalSubstitution') {
      if (endKey !== tm + (g.turnDataHome || {}).turnNr + g.half) { endKey = tm + (g.turnDataHome || {}).turnNr + g.half; send({ netCommandId: 'clientEndTurn', turnMode: tm, playersAtCoordinates: null }); } return; }
    if (tm === 'selectBlitzTarget' || tm === 'selectGazeTarget') { if (steps.length) { const s = steps.shift(); await s(); } else { fb('target selection with no plan'); send({ netCommandId: 'clientActingPlayer', playerId: null, playerAction: null, leaping: false }); } return; }
    if (tm !== 'regular' && tm !== 'blitz') return;
    const key = g.half + ':' + (g.turnDataHome || {}).turnNr + ':' + (tm === 'blitz' ? 'b' : 'r');
    if (key !== turnKey) { turnKey = key; tried = new Set(); steps = []; asks = 0; }
    if (steps.length) { const s = steps.shift(); await s(); return; }
    const ap = g.actingPlayer || {};
    if (ap.playerId && mine(ap.playerId) && ap.playerAction) { send({ netCommandId: 'clientActingPlayer', playerId: null, playerAction: null, leaping: false }); return; }   // (a player left mid-action)
    if (++asks > 40) { fb('turn ended: too many plans'); send({ netCommandId: 'clientEndTurn', turnMode: tm, playersAtCoordinates: null }); asks = -1000; return; }
    const desc = describe(); if (process.env.DUMP) fs.appendFileSync(process.env.DUMP, JSON.stringify(desc) + '\n');
    const pl = await ask('turn', desc);
    if (!pl || pl.kind === 'end' || !pl.player) { say('turn', (g.turnDataHome || {}).turnNr, 'ends'); send({ netCommandId: 'clientEndTurn', turnMode: tm, playersAtCoordinates: null }); return; }
    tried.add(pl.player); stats.plans++; stats.kinds[pl.kind] = (stats.kinds[pl.kind] || 0) + 1;
    say(`turn ${(g.turnDataHome || {}).turnNr}: ${pl.kind} ${info(pl.player).playerName} [${pl.player}]${pl.target ? ' -> ' + info(pl.target).playerName : ''}${pl.receiver ? ' to ' + info(pl.receiver).playerName : ''} (${(pl.route || []).length} squares)`);
    steps = planSteps(pl);
    const s = steps.shift(); await s();
  } catch (e) { fb('error: ' + e.message.slice(0, 60)); console.error(e); }
  finally { busy = false; setTimeout(think, 80); }
}

Promise.all([readyP, new Promise(r => ws.readyState === 1 ? r() : ws.once('open', r))]).then(() => {
  say('AI ready');
  ws.on('message', buf => {
    const t = Buffer.from(buf).toString('utf8'), s = LZ.decompressFromUTF16(t) || t; let j; try { j = JSON.parse(s); } catch (e) { return; }
    if (j.netCommandId === 'serverPong' || j.netCommandId === 'serverGameTime') return;
    lastMsg = Date.now(); if (out) out.write('<< ' + s.slice(0, 2000) + '\n');
    if (j.netCommandId === 'serverGameState') { g = j.game; say('joined, turnMode', g.turnMode); }
    if (j.netCommandId === 'serverStatus') say('STATUS', j.serverStatus, j.message);
    if ((j.netCommandId === 'serverJoin' || j.netCommandId === 'serverLeave') && j.coach && j.coach !== coach && j.clientMode === 'player') {   // (the other coach comes and goes)
      away = j.netCommandId === 'serverLeave' ? Date.now() : 0; say('other coach', j.netCommandId === 'serverJoin' ? 'in' : 'left'); }
    if (j.netCommandId === 'serverModelSync' && g) (j.modelChangeList.modelChangeArray || []).forEach(apply);
    if (g && g.finished) { const gr = g.gameResult || {}; say('finished', gr.teamResultHome && gr.teamResultHome.score, '-', gr.teamResultAway && gr.teamResultAway.score);
      say('plans', JSON.stringify(stats.kinds), 'AI questions', stats.asks, 'avg ms', Math.round(stats.askMs / Math.max(1, stats.asks)), 'fallbacks', JSON.stringify(fallbacks)); setTimeout(() => process.exit(0), 1500); }
    setTimeout(think, 50);
  });
  send({ netCommandId: 'clientRequestVersion' });
  send({ netCommandId: 'clientJoin', clientMode: 'player', coach, password: pw, gameId: 0, gameName, teamId, teamName: '', protocolVersion: '3.6.1', clientName: 'BludBowl AI', clientVersion: '0' });
  setInterval(() => send({ netCommandId: 'clientPing', timestamp: Date.now() }), 4000);
  if (AWAY_MS) setInterval(() => { if (away && Date.now() - away > AWAY_MS) { say('the other coach has been away', Math.round(AWAY_MS / 60e3), 'minutes: leaving'); try { br.kill(); } catch (e) {} process.exit(0); } }, 30e3);
});
ws.on('close', (c, r) => { say('closed', c, String(r)); say('plans', JSON.stringify(stats.kinds), 'fallbacks', JSON.stringify(fallbacks)); try { br.kill(); } catch (e) {} process.exit(0); });
process.on('SIGTERM', () => { say('stopped; plans', JSON.stringify(stats.kinds), 'fallbacks', JSON.stringify(fallbacks)); try { br.kill(); } catch (e) {} process.exit(0); });
