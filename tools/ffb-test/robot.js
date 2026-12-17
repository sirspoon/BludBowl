// A crude robot coach for a test FFB server: just enough to get a match played (it moves one player a turn, declines every
// option, ends its turn), so there is a live match to watch. See README.md.
// node robot.js <coach> <password> <gameName> <teamId> [logfile]   (FFB=ws://host:port/command, TURN_MS=ms a turn)
// It writes the game's id to $OUT/<gameName>.id (OUT defaults to /tmp) once it has joined.
const WebSocket = require('ws'), LZ = require('lz-string'), fs = require('fs'), path = require('path');
const [coach, pw, gameName, teamId, logf] = process.argv.slice(2);
const out = logf ? fs.createWriteStream(logf) : null;
const ws = new WebSocket(process.env.FFB || 'ws://127.0.0.1:22227/command'); ws.binaryType = 'arraybuffer';
const send = o => { if (out) out.write('>> ' + JSON.stringify(o) + '\n'); ws.send(LZ.compressToUTF16(JSON.stringify(o))); };
let endKey = '', g = null, mode = null, acted = false, lastDialog = null, busy = false, moves = 0, setupDone = false;
const say = (...a) => console.log(`[${coach}]`, ...a);
const P = () => g ? g.fieldModel.playerDataArray : [];
const at = (x, y) => P().find(d => d.playerCoordinate && d.playerCoordinate[0] === x && d.playerCoordinate[1] === y);
const mine = () => new Set(g.teamHome.playerArray.map(p => p.playerId));
function apply(m) {
  const k = m.modelChangeId, key = m.modelChangeKey, v = m.modelChangeValue;
  const pd = () => { let d = P().find(d => d.playerId === key); if (!d) { d = { playerId: key }; P().push(d); } return d; };
  if (k === 'fieldModelSetPlayerCoordinate') pd().playerCoordinate = v;
  else if (k === 'fieldModelSetPlayerState') pd().playerState = v;
  else if (k === 'gameSetTurnMode') g.turnMode = v;
  else if (k === 'gameSetHomePlaying') g.homePlaying = v;
  else if (k === 'gameSetDialogParameter') g.dialogParameter = v;
  else if (k === 'gameSetStarted') g.started = v;
  else if (k === 'gameSetFinished') g.finished = v;
  else if (k === 'actingPlayerSetPlayerId') (g.actingPlayer = g.actingPlayer || {}).playerId = v;
  else if (k === 'fieldModelSetBallCoordinate') g.fieldModel.ballCoordinate = v;
  else if (k === 'turnDataSetTurnNr' && key === 'home') { if (v !== g.turnDataHome.turnNr) acted = false; g.turnDataHome.turnNr = v; }
}
function think() {
  if (!g) return;
  if (!g.homePlaying) {   // (the receiving team's touchback: FFB's dialog names nobody)
    if (g.turnMode === 'touchback' && g.dialogParameter) { const me = mine(), p = P().find(d => me.has(d.playerId) && d.playerCoordinate && d.playerCoordinate[0] >= 0 && d.playerCoordinate[0] < 26 && (d.playerState & 0xff) === 1);
      if (p && endKey !== 'tb' + g.dialogParameter.dialogId + JSON.stringify(p.playerCoordinate)) { endKey = 'tb' + g.dialogParameter.dialogId + JSON.stringify(p.playerCoordinate); send({ netCommandId: 'clientTouchback', ballCoordinate: p.playerCoordinate }); } }
  }
  const d = g.dialogParameter;
  if (!d) lastDialog = null;
  if (d && JSON.stringify(d) !== lastDialog) {
    const id = d.dialogId, owner = d.teamId || d.choosingTeamId || (d.playerId ? (mine().has(d.playerId) ? g.teamHome.teamId : 'them') : null);
    if (id !== 'startGame' && (owner ? owner !== g.teamHome.teamId : !g.homePlaying)) return;
    lastDialog = JSON.stringify(d);
    say('dialog', id, JSON.stringify(d).slice(0, 160));
    if (id === 'startGame') return send({ netCommandId: 'clientStartGame' });
    if (id === 'coinChoice') return send({ netCommandId: 'clientCoinChoice', choiceHeads: true });
    if (id === 'receiveChoice') return send({ netCommandId: 'clientReceiveChoice', choiceReceive: true });
    if (id === 'reRoll' || id === 'reRollProperties') return send({ netCommandId: 'clientUseReRoll', reRolledAction: d.reRolledAction, reRollSource: null });
    if (id === 'blockRollProperties' || id === 'blockRoll') return ((d.nrOfDice || 0) > 0 || !g.homePlaying) ? send({ netCommandId: 'clientBlockChoice', diceIndex: Math.max(0, ((d.nrOfDice || 0) > 0 ? [6, 5, 4, 3, 2, 1] : [1, 2, 3, 4, 5, 6]).map(f => d.blockRoll.indexOf(f)).find(i => i >= 0)) }) : send({ netCommandId: 'clientUseReRoll', reRolledAction: 'Block', reRollSource: null });
    if (id === 'followup' || id === 'followupChoice') return send({ netCommandId: 'clientFollowupChoice', choiceFollowup: false });
    if (id === 'skillUse') return send({ netCommandId: 'clientUseSkill', skill: d.skill, skillUsed: false, playerId: d.playerId });
    if (id === 'followupChoice') return send({ netCommandId: 'clientFollowupChoice', choiceFollowup: false });
    if (id === 'useApothecary') return send({ netCommandId: 'clientUseApothecary', playerId: d.playerId, apothecaryUsed: false });
    if (id === 'playerChoice') return send({ netCommandId: 'clientPlayerChoice', playerChoiceMode: d.playerChoiceMode, playerIds: (d.playerIds || []).slice(0, d.minSelects || 0) });
    if (id === 'pettyCash') return send({ netCommandId: 'clientPettyCash', pettyCash: 0 });
    if (/buy/i.test(id)) return send({ netCommandId: 'clientBuyInducements', teamId: d.teamId || g.teamHome.teamId, inducementSet: { inducementArray: [] }, starPlayerPositionIds: [], mercenaryPositionIds: [], mercenarySkills: [], staffPositionIds: [], availableGold: 0 });
    if (id === 'selectKeyword') return send({ netCommandId: 'clientKeywordSelection', playerId: d.playerId, keywords: (d.keywords || []).slice(0, d.minSelects || 1) });
    if (id === 'selectPosition') return send({ netCommandId: 'clientPositionSelection', positionIds: (d.positionIds || []).slice(0, 1), teamId: d.teamId || g.teamHome.teamId });
    if (id === 'selectSkill') return send({ netCommandId: 'clientPrayerSelection', playerId: d.playerId, skill: (d.skillArray || [])[0] });
    if (id === 'selectWeather') { const w = Object.keys(d.weatherOptions || {})[0]; return send({ netCommandId: 'clientSelectWeather', modifier: (d.weatherOptions || {})[w], name: w }); }
    if (id === 'argueTheCall') return send({ netCommandId: 'clientArgueTheCall', playerIds: [] });
    if (id === 'bribes') return send({ netCommandId: 'clientUseInducement', inducementType: 'bribes', playerIds: [] });
    if (id === 'interception') return send({ netCommandId: 'clientInterceptorChoice', interceptorId: null, skill: null });
    if (/information|okay|kickoffReturn|journeymen/i.test(id)) return send({ netCommandId: 'clientConfirm' });
    return;
  }
  if (busy) return;
  if (!g.homePlaying) {   // (the side whose turn it isn't: the receiving team's touchback, an interception)
    if (g.turnMode === 'interception' && endKey !== 'ic' + JSON.stringify(g.fieldModel.ballCoordinate)) endKey = 'ic' + JSON.stringify(g.fieldModel.ballCoordinate), send({ netCommandId: 'clientInterceptorChoice', interceptorId: null, skill: null });
    return;
  }
  const tm = g.turnMode;
  if (tm === 'setup' && !setupDone) {
    const ids = g.teamHome.playerArray.map(p => p.playerId).filter(id => { const x = P().find(d => d.playerId === id); return x && (x.playerState & 0xff) === 9; }).slice(0, 11);
    const sq = [[12, 6], [12, 7], [12, 8], [10, 3], [10, 11], [9, 5], [9, 9], [8, 7], [6, 4], [6, 10], [4, 7]];
    ids.forEach((id, i) => send({ netCommandId: 'clientSetupPlayer', playerId: id, coordinate: sq[i] }));
    setupDone = true; busy = true;
    setTimeout(() => { busy = false; send({ netCommandId: 'clientEndTurn', turnMode: 'setup', playersAtCoordinates: null }); }, 300);
    return;
  }
  if (tm !== 'setup') setupDone = false;
  if (/^bomb(Home|Away)/.test(tm) && endKey !== tm + ':bomb' + JSON.stringify(g.actingPlayer) + JSON.stringify(P().map(d => d.playerCoordinate))) { endKey = tm + ':bomb' + JSON.stringify(g.actingPlayer) + JSON.stringify(P().map(d => d.playerCoordinate)); busy = true;   // (caught a bomb: throw it on, 2 squares ahead; FFB's server ignores End Move here)
    const ap = g.actingPlayer || {}, c = (P().find(d => d.playerId === ap.playerId) || {}).playerCoordinate;
    return setTimeout(() => { busy = false; if (c) send({ netCommandId: 'clientPass', actingPlayerId: ap.playerId, targetCoordinate: [Math.min(25, c[0] + 2), c[1]] }); }, 400); }
  if (tm === 'kickoff') { busy = true; return setTimeout(() => { busy = false; send({ netCommandId: 'clientKickoff', ballCoordinate: [18, 7] }); }, 300); }
  if (!['regular', 'blitz', 'setup', 'kickoff', 'touchback', 'betweenTurns', 'startGame', 'endGame'].includes(tm) && endKey !== tm + ':' + JSON.stringify(g.fieldModel.ballCoordinate)) {
    endKey = tm + ':' + JSON.stringify(g.fieldModel.ballCoordinate); busy = true;   // (quick snap, perfect defence, ... : leave it as it is)
    return setTimeout(() => { busy = false; send({ netCommandId: 'clientEndTurn', turnMode: tm, playersAtCoordinates: null }); }, 500);
  }
  if ((tm === 'regular' || tm === 'blitz') && !acted) {
    acted = true; busy = true;
    const me = mine(), opp = P().filter(d => !me.has(d.playerId) && d.playerCoordinate && d.playerCoordinate[0] >= 0 && d.playerCoordinate[0] < 26);
    const free = (x, y) => x >= 1 && x <= 24 && y >= 0 && y <= 14 && !at(x, y);
    const nearOpp = (x, y) => opp.some(o => Math.abs(o.playerCoordinate[0] - x) <= 1 && Math.abs(o.playerCoordinate[1] - y) <= 1);
    const cand = P().filter(d => me.has(d.playerId) && d.playerCoordinate && (d.playerState & 0xff) === 1 && d.playerCoordinate[0] >= 0 && d.playerCoordinate[0] < 26 && !nearOpp(...d.playerCoordinate));
    const pick = cand[Math.floor(Math.random() * cand.length)];
    if (pick) {
      const [x, y] = pick.playerCoordinate, steps = [[1, 0], [0, 1], [0, -1], [1, 1], [1, -1], [-1, 0]].map(([a, b]) => [x + a, y + b]).filter(([a, b]) => free(a, b) && !nearOpp(a, b));
      if (steps.length) {
        send({ netCommandId: 'clientActingPlayer', playerId: pick.playerId, playerAction: 'move', leaping: false });
        setTimeout(() => send({ netCommandId: 'clientMove', actingPlayerId: pick.playerId, coordinateFrom: [x, y], coordinatesTo: [steps[0]] }), 400);
        moves++;
      }
    }
    setTimeout(() => { busy = false; send({ netCommandId: 'clientEndTurn', turnMode: tm, playersAtCoordinates: null }); }, +(process.env.TURN_MS || 1500));
  }
}
ws.on('open', () => { send({ netCommandId: 'clientRequestVersion' }); send({ netCommandId: 'clientJoin', clientMode: 'player', coach, password: pw, gameId: 0, gameName, teamId, teamName: '', protocolVersion: '3.6.1', clientName: 'BludBowl robot', clientVersion: '0' });
  setInterval(() => send({ netCommandId: 'clientPing', timestamp: Date.now() }), 4000); });
ws.on('message', buf => {
  const t = Buffer.from(buf).toString('utf8'), s = LZ.decompressFromUTF16(t) || t; let j; try { j = JSON.parse(s); } catch (e) { return; }
  if (j.netCommandId === 'serverPong' || j.netCommandId === 'serverGameTime') return;
  if (out) out.write('<< ' + s + '\n');
  if (j.netCommandId === 'serverGameState') { g = j.game; try { fs.writeFileSync(path.join(process.env.OUT || '/tmp', gameName + '.id'), String(g.gameId)); } catch (e) {} say('game state, turnMode', g.turnMode, 'started', g.started); }
  if (j.netCommandId === 'serverStatus') say('STATUS', j.serverStatus, j.message);
  if (j.netCommandId === 'serverModelSync' && g) (j.modelChangeList.modelChangeArray || []).forEach(apply);
  if (g && g.finished) { say('finished'); setTimeout(() => process.exit(0), 2000); }
  setTimeout(think, 50);
});
ws.on('close', (c, r) => { say('closed', c, String(r)); process.exit(0); });
