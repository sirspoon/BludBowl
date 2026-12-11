// What Claude reads, and how its answers become the page's plan lines. The page (index.html, DR in the AI module) posts each
// decision with a "rich" snapshot (rich() in index.html): players, ball, score, and on its turn the legal options. Squares are
// y * 26 + x: x 0-25 along the pitch, y 0-14 across. BludBowl's team 1 scores at x 0, team 0 at x 25.
'use strict';

const W = 26, H = 15;
const sqXY = id => [id % W, Math.floor(id / W)];
const sqId = (x, y) => y * W + x;
const nm = p => `p${p.id}_${p.team === 1 ? 'home' : 'away'}`;   // the page's names for players
const goalX = team => (team === 1 ? 0 : W - 1);   // where that team scores

// stable one-letter labels: own team A-P, opponents a-p (by id)
function labels(st) {
  const L = new Map(), byLabel = new Map();
  [0, 1].forEach(t => {
    const ps = st.players.filter(p => p.team === t).sort((a, b) => a.id - b.id);
    ps.forEach((p, i) => {
      const ch = String.fromCharCode((t === st.me ? 65 : 97) + i);
      L.set(p.id, ch); byLabel.set(ch, p);
    });
  });
  return { of: p => L.get(p.id) || '?', get: ch => byLabel.get(String(ch || '').trim()) };
}

const tgt = v => (v == null ? '-' : v + '+');
function statLine(p) {
  const sk = (p.skills || []).length ? ', ' + p.skills.join(', ') : '';
  return `${p.role || 'Player'} ${p.ma}/${p.st}/${tgt(p.ag)}/${tgt(p.pa)}/${tgt(p.av)}${sk}`;
}
const stateWord = s => ({ up: 'standing', prone: 'prone', stunned: 'stunned', ko: 'KO', cas: 'injured', reserve: 'reserve', out: 'sent off' }[s] || s);

function board(st, L) {
  const at = new Map();
  st.players.forEach(p => { if (p.x != null && p.y != null) at.set(sqId(p.x, p.y), p); });
  const ball = st.ball || {};
  const rows = [];
  let head = '   ';
  for (let x = 0; x < W; x++) head += String(x % 10) + ' ';
  rows.push(head);
  for (let y = 0; y < H; y++) {
    let r = String(y).padStart(2, ' ') + ' ';
    for (let x = 0; x < W; x++) {
      const p = at.get(sqId(x, y));
      let c;
      if (p) {
        const mark = ball.carrier === p.id ? '@' : p.state === 'prone' ? '_' : p.state === 'stunned' ? 'z' : ' ';
        c = L.of(p) + mark;
      } else if (ball.carrier == null && ball.x === x && ball.y === y) c = 'o ';
      else c = x === 0 || x === W - 1 ? ': ' : '. ';
      r += c;
    }
    if (y === 3 || y === 11) r += ' <wide zone ' + (y === 3 ? 'ends' : 'starts') + '>';
    rows.push(r);
  }
  return rows.join('\n');
}

// rows of squares as compact ranges: "y3: x10-14, x16"
function ranges(ids) {
  const byY = new Map();
  ids.forEach(id => { const [x, y] = sqXY(id); if (!byY.has(y)) byY.set(y, []); byY.get(y).push(x); });
  return [...byY.keys()].sort((a, b) => a - b).map(y => {
    const xs = byY.get(y).sort((a, b) => a - b), parts = [];
    for (let i = 0; i < xs.length; i++) {
      let j = i; while (j + 1 < xs.length && xs[j + 1] === xs[j] + 1) j++;
      parts.push(i === j ? `${xs[i]}` : `${xs[i]}-${xs[j]}`); i = j;
    }
    return `y${y}: x${parts.join(',')}`;
  }).join('; ');
}

function situation(st, L) {
  const me = st.me, them = 1 - me, T = st.teams;
  const turn = t => (st.turnNo ? st.turnNo[t] : T[t].turn);
  const out = [];
  out.push(`You coach ${T[me].name} (${T[me].race}), shown as CAPITAL letters. You score by carrying the ball into column x=${goalX(me)}; they score at x=${goalX(them)}.`);
  out.push(`Opponent: ${T[them].name} (${T[them].race}), lower-case letters.`);
  out.push(`Score: you ${T[me].score} - ${T[them].score} them. Half ${st.half}, your turn ${turn(me)}, their turn ${turn(them)} (8 turns a half${st.sevens ? ', Sevens: 6' : ''}). Weather: ${st.weather}.`);
  out.push(`Team re-rolls left: you ${T[me].rrLeft}${st.active === me && T[me].rrUsed ? ' (one already used this turn)' : ''}, them ${T[them].rrLeft}.`);
  if (st.active === me) {
    const u = st.used || {}, left = ['blitz', 'pass', 'handoff', 'foul'].filter(k => !u[k]);
    out.push(`This turn you can still: ${left.length ? left.join(', ') : 'only Move and Block'}${left.length ? ' (one of each a turn)' : ''}.`);
  }
  const ball = st.ball || {};
  if (ball.carrier != null) {
    const c = st.players.find(p => p.id === ball.carrier);
    out.push(`Ball: carried by ${c ? L.of(c) : '?'} (${c && c.team === me ? 'yours' : 'theirs'}).`);
  } else if (ball.x != null && ball.x >= 0) out.push(`Ball: on the ground at (${ball.x},${ball.y}).`);
  out.push('');
  out.push('Board (x 0-25 across, header shows x mod 10; y 0-14 down). After a letter: @ ball, _ prone, z stunned. o loose ball. Halfway line between x12 and x13.');
  out.push(board(st, L));
  out.push('');
  [me, them].forEach(t => {
    out.push(t === me ? 'Your players (MA/ST/AG/PA/AV):' : 'Theirs:');
    const off = [];
    st.players.filter(p => p.team === t).sort((a, b) => a.id - b.id).forEach(p => {
      if (p.x == null) { off.push(`${L.of(p)} ${stateWord(p.state)}`); return; }
      const extra = t === st.active && p.used ? ' acted' : '';
      out.push(` ${L.of(p)} ${statLine(p)} (${p.x},${p.y})${p.state !== 'up' ? ' ' + stateWord(p.state) : ''}${extra}`);
    });
    if (off.length) out.push(` off pitch: ${off.join(', ')}`);
  });
  if (st.active === me) out.push('', read(st, L));
  return out.join('\n');
}

// ---- the Coach's read: a few lines of strategy for this moment (phase, clock, score, re-rolls, races), so the fixed RULES
// stay short. See STRATEGY.md for where the advice comes from.
const STYLE = { dwarf: 'bash', chaosdwarf: 'bash', blackorc: 'bash', khorne: 'bash', orc: 'bash', chaoschosen: 'bash', nurgle: 'bash',
  woodelf: 'agile', highelf: 'agile', darkelf: 'agile', elvenunion: 'agile', skaven: 'agile', amazon: 'agile',
  snotling: 'stunty', halfling: 'stunty', gnome: 'stunty', goblin: 'stunty', nightgoblin: 'stunty', ogre: 'stunty' };
const styleOf = r => STYLE[String(r || '').toLowerCase().replace(/[^a-z]/g, '')] || 'mixed';
const OWN = { bash: 'Your team bashes: hit first every turn, grind them down, cage and march slowly; time is on your side.',
  agile: 'Your team is agile: avoid needless contact (low armour), score fast with runs, hand-offs and passes, and use your speed to go round them.',
  stunty: 'Your team is fragile: only block with 2 dice, stay spread out, and score by running through gaps rather than fighting.',
  mixed: 'Balanced team: block when you have the advantage, cage when you have the ball, and use your fast players to score.' };
const OPP = { bash: 'They bash: don\'t stand next to their big hitters, stay spread 2 apart, make them chase you, and score quickly when you get the ball.',
  agile: 'They are agile: mark their receivers, keep a deep player, cover the passing lanes, and hit their carrier: they fall over and break easily.',
  stunty: 'They are fragile: block them whenever you can (each knock-down may injure) and press them all over the pitch.',
  mixed: 'Balanced opponent: watch their fastest players and their big hitter.' };
function read(st, L) {
  const me = st.me, them = 1 - me, T = st.teams, N = st.sevens ? 6 : 8;
  const turn = t => (st.turnNo ? st.turnNo[t] : T[t].turn) || 1;
  const left = Math.max(1, N - turn(me) + 1), theirLeft = Math.max(0, N - turn(them) + (st.active === me ? 0 : 1));
  const diff = T[me].score - T[them].score, late = st.half >= 2 && left <= 3, rr = T[me].rrLeft || 0;
  const on = st.players.filter(p => p.x != null && p.state === 'up');
  const cheb = (a, b) => Math.max(Math.abs(a.x - b.x), Math.abs(a.y - b.y));
  const out = [`Coach's read: ${left === 1 ? 'your LAST turn of the half' : left + ' turns left for you this half, this one included'}; ` +
    `${diff > 0 ? 'you lead by ' + diff : diff < 0 ? 'you trail by ' + -diff : 'level'}${st.half >= 2 ? ' (second half)' : ''}.`];
  const ball = st.ball || {}, c = ball.carrier != null ? st.players.find(p => p.id === ball.carrier) : null;
  if (c && c.team === me && c.x != null) {
    const d = Math.abs(c.x - goalX(me)), reach = (c.ma || 6) + 2, home = Math.abs(c.x - goalX(them));
    if (home <= 5) out.push(`Your ball is ${home} squares from your own end zone: get it away from there first.`);
    if (d <= reach) out.push(left === 1 || (late && diff <= 0) ? `${L.of(c)} can reach the end zone (${d} squares): score now, use re-rolls and rushes if needed.`
      : theirLeft <= 1 ? `${L.of(c)} can reach the end zone (${d} squares): score now. One turn is rarely enough for them to answer, and waiting risks the ball.`
      : `${L.of(c)} can reach the end zone now (${d} squares). Scoring now leaves them ${theirLeft} turns to answer. Wait only if he is inside a full cage that no opponent can reach; a lone carrier, or one any opponent can get to, scores now${diff < 0 ? ', and so does one you need for another score' : ''}.`);
    else {
      const need = 1 + Math.ceil((d - reach) / 4);
      out.push(need > left ? `${d} squares to go: at a cage's pace that's ~${need} turns but you have ${left}. Go faster: hand-offs, a pass, or break the carrier free.`
        : `${d} squares to go: advance the cage ${Math.min(4, Math.ceil(d / left))}+ squares a turn, keep it safe, and aim to score on your turn ${N}.`);
    }
    const threats = on.filter(p => p.team === them).map(p => ({ p, gap: cheb(p, c) - 1 })).filter(o => o.gap <= (o.p.ma || 6) + 2).sort((a, b) => a.gap - b.gap);
    out.push(threats.length ? `Could reach your carrier next turn (ignoring dodges): ${threats.slice(0, 4).map(o => `${L.of(o.p)} ${o.p.role || ''} MA${o.p.ma} ${o.gap + 1} away`).join(', ')}. Block them, mark them or put players in their way.`
      : 'No opponent can reach your carrier next turn as things stand: keep it that way.');
    if (diff > 0 && late && d > reach) out.push('You\'re ahead late: keep the ball safe above everything; no risky actions.');
  } else if (c && c.team === them && c.x != null) {
    const d = Math.abs(c.x - goalX(them)), reach = (c.ma || 6) + 2;
    if (d <= reach) out.push(`DANGER: their carrier ${L.of(c)} is ${d} squares from scoring and can get there next turn. Knock him down now (Blitz, even 1 die), or at least mark him and stand in his path; then cover the end-zone squares.`);
    else out.push(`They have the ball (${L.of(c)}, ${d} squares from scoring, ${theirLeft} turn(s) left). Screen their route 2 squares apart with a deep player, and Blitz the carrier when you can get 2 dice.`);
    if (late && diff <= 0) out.push('You need the ball back now: go for the carrier whatever the dice, foul or 1-die block his cage if it helps.');
  } else if (ball.x != null && ball.x >= 0) {
    const b = { x: ball.x, y: ball.y }, dz = Math.abs(b.x - goalX(them));
    const near = t => on.filter(p => p.team === t).sort((p, q) => cheb(p, b) - cheb(q, b))[0];
    const m = near(me), o = near(them);
    const who = `nearest: yours ${m ? L.of(m) + ' ' + cheb(m, b) : '-'}, theirs ${o ? L.of(o) + ' ' + cheb(o, b) : '-'}`;
    out.push(dz <= 6 ? `DANGER: the ball is loose at (${b.x},${b.y}), ${dz} squares from your own end zone (${who}). Secure it first: pick it up with your best AG player and cage him, or surround the ball so their pick-up needs dodges. Don't leave it to them.`
      : `The ball is loose at (${b.x},${b.y}) (${who}). Mark their players near it first, then pick it up with a sure-handed or high-AG player and cage him; if the pick-up is risky, do it after your safe actions.`);
  }
  if (late && diff < 0 && !(c && c.team === them)) out.push('Behind late: take risks and spend re-rolls; a careful loss is still a loss.');
  if (rr && (left <= 2 || rr >= left)) out.push(`You have ${rr} re-roll(s) and they're lost at ${st.half >= 2 ? 'full time' : 'half-time'}: use them on anything that matters.`);
  out.push(OWN[styleOf(T[me].race)] + ' ' + OPP[styleOf(T[them].race)]);
  return out.join('\n');
}

// what each block-dice face does to these two players, with their skills (BB2025): 'good' = only the defender falls,
// 'ok' = nobody falls (no turnover), 'bad' = the attacker falls (turnover); Wrestle: both placed prone, no armour, no turnover
const has = (p, s) => !!p && (p.skills || []).some(x => String(x).toLowerCase() === s.toLowerCase());
function faceRead(f, atk, def, blitz) {
  const aB = has(atk, 'Block'), dB = has(def, 'Block');
  switch (f) {
    case 'skull': return { v: 'bad', t: 'attacker down (turnover)' };
    case 'both':
      if (aB && !dB) return { v: 'good', t: 'he falls (you have Block, he has not)' };
      if (blitz && has(atk, 'Juggernaut')) return { v: 'ok', t: 'counts as a push (Juggernaut)' };
      if (has(atk, 'Wrestle') || (has(def, 'Wrestle') && !aB)) return { v: 'ok', t: 'both placed prone by Wrestle, no armour, no turnover' };
      if (aB && dB) return { v: 'ok', t: 'nobody falls (both have Block)' };
      if (dB) return { v: 'bad', t: 'you fall, he stays up (he has Block): turnover' };
      return { v: 'bad', t: 'both fall: turnover' };
    case 'stumble':
      if (has(def, 'Dodge') && !has(atk, 'Tackle')) return { v: 'ok', t: 'a push only (he has Dodge)' };
      return { v: 'good', t: has(def, 'Dodge') ? 'he falls (your Tackle beats his Dodge)' : 'he falls' };
    case 'pow': return { v: 'good', t: 'he falls' };
    default: return { v: 'ok', t: has(def, 'Stand Firm') ? 'nobody moves (Stand Firm)' : 'push back' };
  }
}
const RANK = { good: 2, ok: 1, bad: 0 };
// the faces that knock the target down, for the options list ("down on POW, Stumble, Both")
function downOn(atk, def, blitz) {
  const n = { pow: 'POW', stumble: 'Stumble', both: 'Both Down' };
  return Object.keys(n).filter(f => faceRead(f, atk, def, blitz).v === 'good').map(f => n[f]).join('/');
}
// a rolled set of block dice, read for this block: the face the chooser will take, and whether a re-roll is worth a question at all
function blockRead(st, req) {
  const byName = s => { const m = /^p(\d+)_/.exec(s || ''); return m ? st.players.find(p => p.id === +m[1]) : null; };
  const atk = byName(req.atk), def = byName(req.def), blitz = !!req.blitz;
  const reads = req.faces.map(f => faceRead(f, atk, def, blitz));
  const pick = req.ours ? reads.reduce((a, b) => RANK[b.v] > RANK[a.v] ? b : a) : reads.reduce((a, b) => RANK[b.v] < RANK[a.v] ? b : a);
  return { atk, def, reads, pick, skills: [atk, def].map(p => p && (p.skills || []).length ? p.skills.join(', ') : 'no skills') };
}

// the legal options on its turn, per player
function options(st, L, full) {
  const out = [], byId = new Map(st.players.map(p => [p.id, p]));
  const lab = id => L.of(byId.get(id) || { id });
  const dice = o => `${o.n}d${o.n > 1 ? (o.mine ? ' you pick' : ' THEY pick') : ''}`;
  const opts = (st.opts || []).filter(o => (st.activePlayer == null || o.id === st.activePlayer) && (!full || o.id === full.id));
  const minP = full ? 1 : 50, groups = full ? 20 : 3;
  if (!opts.length) return 'No player can act any more: end the turn.';
  if (!full) out.push('(Risky moves under 50% and Blitzes under 50% to get there are left out: answer {"action":"show","player":"X"} for all of X\'s squares.)');
  opts.forEach(o => {
    const p = byId.get(o.id);
    out.push(`${L.of(p)} (${p.x},${p.y})${p.state === 'prone' ? ' prone (standing costs 3 MA)' : ''} MA ${p.maLeft}+${p.rushesLeft} rush:`);
    const safe = o.reach.filter(r => r[1] >= 100).map(r => r[0]), risky = o.reach.filter(r => r[1] < 100 && r[1] >= minP);   // (long shots left out unless asked)
    if (safe.length) out.push(`  safe: ${ranges(safe)}`);
    if (risky.length) {
      const g = new Map();
      risky.forEach(r => { const k = `${r[1]}%${r[2] ? ' ' + r[2].replace('d', 'dodge').replace('r', (r[2].includes('d') ? '+' : '') + 'rush') : ''}`; if (!g.has(k)) g.set(k, []); g.get(k).push(r[0]); });
      [...g.entries()].sort((a, b) => parseInt(b[0]) - parseInt(a[0])).slice(0, groups).forEach(([k, ids]) => out.push(`  ${k}: ${ranges(ids)}`));
    }
    const dn = (t, bz) => { const d = downOn(p, byId.get(t), bz); return d ? `, down on ${d}` : ', nothing knocks him down'; };
    if (o.blocks && o.blocks.length) out.push(`  block: ${o.blocks.map(b => `${lab(b.t)} (${dice(b)}${dn(b.t)})`).join('; ')}`);
    const bl = (o.blitz || []).filter(b => b.prob >= minP);
    if (bl.length) out.push(`  blitz: ${bl.map(b => `${lab(b.t)} from (${sqXY(b.sq)}) ${b.prob}% ${dice(b)}${dn(b.t, true)}`).join('; ')}`);
    if (o.fouls && o.fouls.length) out.push(`  foul: ${o.fouls.map(b => `${lab(b.t)} from (${sqXY(b.sq)}) ${b.prob}%`).join('; ')}`);
  });
  return out.join('\n');
}

// the short context for dice and re-rolls
function brief(st, L) {
  const T = st.teams, me = st.me;
  const N = st.sevens ? 6 : 8, turn = (st.turnNo ? st.turnNo[me] : T[me].turn) || 1, left = Math.max(1, N - turn + 1);
  const c = st.ball && st.ball.carrier != null ? st.players.find(p => p.id === st.ball.carrier) : null;
  return `Score you ${T[me].score} - ${T[1 - me].score}, half ${st.half}, your turn ${turn} of ${N} (${left} left, this one included). Team re-rolls left: ${T[me].rrLeft} (unused ones are lost at half-time).` +
    (c ? ` The ball is with ${L.of(c)} (${c.team === me ? 'yours' : 'theirs'}).` : '');
}
function fullOptions(st, L, label) {
  const p = L.get(label);
  return p ? 'All options for ' + label + ':\n' + options(st, L, p) : `No player "${label}".`;
}
const parseJSON = t => { const m = /\{[\s\S]*\}/.exec(t || ''); if (!m) return null; try { return JSON.parse(m[0]); } catch (e) { return null; } };
let COMMENT = false;   // (--commentary: Claude says why, shown in the game's log)
const setCommentary = v => { COMMENT = !!v; };
const SAY = () => (COMMENT ? ', "say": "one or two sentences for the watching coach: what you are doing and why"' : '');

// ---- the questions ----
const FACE = { skull: 'Attacker Down', both: 'Both Down', stumble: 'Stumble (Push + Down unless they have Dodge)', pow: 'POW (defender down)', push: 'Push Back' };

function question(q, st, L, req, mem) {
  const byName = s => { const m = /^p(\d+)_/.exec(s || ''); return m ? st.players.find(p => p.id === +m[1]) : null; };
  const who = s => { const p = byName(s); return p ? L.of(p) : '?'; };
  switch (q) {
    case 'turn': {
      const ap = st.activePlayer != null ? st.players.find(p => p.id === st.activePlayer) : null;
      const head = ap ? `${L.of(ap)} is part-way through a ${st.action} action. Say what ${L.of(ap)} does next, or end_player to finish this player's action.`
        : 'Your turn: choose the next player action, or end_turn.';
      const notes = mem && mem.notes ? `\nYour notes from earlier this turn: ${mem.notes}` : '';
      const done = mem && mem.done && mem.done.length ? `\nDone so far this turn: ${mem.done.join('; ')}` : '';
      return `${head}${done}${notes}\n\nLegal options:\n${options(st, L)}\n\n` +
        `Answer with JSON: {"notes": "short plan for the rest of the turn"${SAY()}, "actions": [ {"action": "move|block|blitz|foul|pass|handoff|end_player|end_turn", "player": "A", "to": [x, y], "target": "b", "continue": false}, ... ]}\n` +
        '- "actions": one or more actions in order (planning the whole turn saves time). They run one by one; if something goes wrong (a fall, a player not where planned) the rest is dropped and you are asked again. Finish with end_turn when you mean to end it.\n' +
        '- move: "to" must be a square listed for that player (the game takes the safest route there). Moving onto a loose ball picks it up. Moving into the end zone with the ball scores.\n' +
        '- block: "target" from that player\'s block list. blitz: "target" from the blitz list ("to" optional: the square to block from).\n' +
        '- pass / handoff: "target" is the catcher (one of yours); "to" optional, where the thrower moves first. Hand-off: catcher must be next to the thrower.\n' +
        '- foul: "target" from the foul list.\n' +
        '- "continue": true keeps the player\'s action open after the move/blitz so you can move him again (e.g. after picking up the ball, or to keep moving after a Blitz block). Without it the player\'s action ends there.\n' +
        'A failed dodge, rush, pick-up, catch or a knock-down of your own player ends your turn (a turnover): do safe actions first.';
    }
    case 'dice': {
      const f = req.faces.map((x, i) => `${i}: ${FACE[x] || x}`).join(', ');
      return `${who(req.atk)} ${req.blitz ? 'blitzes' : 'blocks'} ${who(req.def)}. The dice show: ${f}. You choose. Answer with JSON: {"die": index${SAY()}}`;
    }
    case 'blockReroll': {
      const b = blockRead(st, req), SH = { skull: 'Attacker Down', both: 'Both Down', stumble: 'Stumble', pow: 'POW', push: 'Push' }, f = req.faces.map((x, i) => `${SH[x] || x} = ${b.reads[i].t}`).join('; ');
      const carrier = st.ball && st.ball.carrier != null ? st.players.find(p => p.id === st.ball.carrier) : null;
      const ball = carrier ? ` The ball is with ${L.of(carrier)}.` : '';
      return `${who(req.atk)} (${b.skills[0]}) ${req.blitz ? 'blitzes' : 'blocks'} ${who(req.def)} (${b.skills[1]}).${ball} The dice: ${f}. ${req.ours ? 'You pick' : 'THEY pick'}: ${b.pick.t}. ` +
        `Use a team re-roll on the block dice (a re-roll can come up worse)? Answer with JSON: {"reroll": true|false${SAY()}}`;
    }
    case 'reroll':
      return `${who(req.player)} has just failed a roll (a dodge, rush, pick-up, catch, pass or similar), which will be a turnover. Use a team re-roll? Answer with JSON: {"reroll": true|false${SAY()}}`;
    default: return null;
  }
}

// ---- the answer, checked against the options, as the page's plan lines; { plan } or { retry: why } ----
function toPlan(ans, st, L) {
  const a = ans || {}, act = String(a.action || '').toLowerCase();
  const ap = st.activePlayer != null ? st.players.find(p => p.id === st.activePlayer) : null;
  if (act === 'end_turn') return { plan: 'END_TURN', said: 'ended the turn' };
  if (act === 'end_player') return ap ? { plan: `END_PLAYER_TURN;${nm(ap)}`, said: `${L.of(ap)} stopped` } : { retry: 'No player is part-way through an action: give the next action, or end_turn.' };
  const p = ap || L.get(a.player);
  if (!p || p.team !== st.me) return { retry: `"${a.player}" isn't one of your players.` };
  if (ap && a.player && L.get(a.player) !== ap) return { retry: `${L.of(ap)} is part-way through an action: say what he does next, or end_player.` };
  const o = (st.opts || []).find(x => x.id === p.id);
  if (!o) return { retry: `${L.of(p)} can't act now.` };
  const n = nm(p), start = k => (ap ? '' : `START_${k};${n}\n`), close = a.continue ? '' : `\nEND_PLAYER_TURN;${n}`;
  const to = Array.isArray(a.to) && a.to.length === 2 ? sqId(+a.to[0], +a.to[1]) : null;
  const reach = id => id === sqId(p.x, p.y) || o.reach.some(r => r[0] === id);
  const moveTo = id => (id != null && id !== sqId(p.x, p.y) ? `MOVETO;${id};${n}\n` : '');
  const T = L.get(a.target), tsq = T && T.x != null ? sqId(T.x, T.y) : null;
  switch (act) {
    case 'move':
      if (to == null || !reach(to)) return { retry: `(${a.to}) isn't a square ${L.of(p)} can reach: pick one from his list.` };
      return { plan: (start('MOVE') + moveTo(to)).trim() + close, said: `${L.of(p)} moved to (${a.to})`, expect: { pid: p.id, who: L.of(p), to } };
    case 'block': {
      const b = (o.blocks || []).find(b => T && b.t === T.id);
      if (!b) return { retry: `${L.of(p)} can't block "${a.target}": pick from his block list.` };
      return { plan: `${start('BLOCK')}BLOCK;${tsq};${n}`, said: `${L.of(p)} blocked ${a.target}`, expect: { pid: p.id, who: L.of(p) }, close: p.id };
    }
    case 'blitz': {
      if (ap && st.action === 'blitz') {   // (the Blitz's move is done: the block, if next to him)
        if (!T || Math.max(Math.abs(T.x - p.x), Math.abs(T.y - p.y)) !== 1) return { retry: `${L.of(p)} isn't next to "${a.target}".` };
        return { plan: `BLOCK;${tsq};${n}`, said: `${L.of(p)} blitzed ${a.target}`, expect: { pid: p.id, who: L.of(p) }, close: a.continue ? null : p.id };
      }
      const b = (o.blitz || []).find(b => T && b.t === T.id);
      if (!b) return { retry: `${L.of(p)} can't blitz "${a.target}" (or the Blitz is used): pick from his blitz list.` };
      let from = b.sq;
      if (to != null) {
        const [x, y] = sqXY(to);
        if (!reach(to) || Math.max(Math.abs(T.x - x), Math.abs(T.y - y)) !== 1) return { retry: `(${a.to}) isn't a square next to ${a.target} that ${L.of(p)} can reach.` };
        from = to;
      }
      return { plan: `${start('BLITZ')}${moveTo(from)}BLOCK;${tsq};${n}`, said: `${L.of(p)} blitzed ${a.target}`, expect: { pid: p.id, who: L.of(p) }, close: a.continue ? null : p.id };
    }
    case 'foul': {
      const f = (o.fouls || []).find(b => T && b.t === T.id);
      if (!f) return { retry: `${L.of(p)} can't foul "${a.target}": pick from his foul list.` };
      return { plan: `${start('FOUL')}${moveTo(f.sq)}FOUL;${tsq};${n}`, said: `${L.of(p)} fouled ${a.target}`, expect: { pid: p.id, who: L.of(p) } };
    }
    case 'pass': case 'handoff': {
      if (!T || T.team !== st.me || T.x == null) return { retry: `"${a.target}" isn't one of your players on the pitch.` };
      if (to != null && !reach(to)) return { retry: `(${a.to}) isn't a square ${L.of(p)} can reach.` };
      const K = act === 'pass' ? 'PASS' : 'HANDOFF';
      return { plan: `${start(K)}${moveTo(to)}${K};${tsq};${n}`, said: `${L.of(p)} ${act === 'pass' ? 'passed' : 'handed off'} to ${a.target}`, expect: { pid: T.id, who: a.target, ball: true } };
    }
  }
  return { retry: `Unknown action "${a.action}".` };
}

const RULES = `You are coaching a Blood Bowl team (Blood Bowl 2025 rules) in BludBowl, a browser game. You make your team's decisions one at a time; the game rolls the dice and applies the rules.

Key rules to keep in mind:
- A turn: each of your players may take one action (Move, Block; and once per turn each: Blitz, Pass, Hand-off, Foul). Then the turn ends.
- Turnover: if one of your players falls over (failed dodge or rush, Attacker Down, Both Down without Block), fails to pick up or catch the ball, or a pass is fumbled or caught by them, your turn ends at once. So do the safe actions first and the risky ones last.
- Tackle zones: a standing player marks the 8 squares around him. Leaving a marked square needs a dodge (AG roll, -1 per marker on the square you move to).
- Rushes: up to 2 extra squares beyond MA, each needs 2+ on a d6.
- Blocks: your ST v theirs, +1 per assisting team-mate who marks the target and isn't marked by anyone else; equal: 1 die; stronger: 2 dice (you pick); more than twice as strong: 3 dice. Weaker: they pick. Results: Attacker Down (turnover), Both Down (both fall unless they have Block; Wrestle: both prone, no turnover), Push, Stumble (down unless defender has Dodge and the attacker lacks Tackle), POW (down). The game picks the best die for you by these rules; each block option says which faces knock that target down.
- A Blitz is a move with one block during it (costs 1 square of movement).
- Knocked-down players roll armour; they may be injured. Prone players stand up next turn (3 MA). Stunned players stay down a turn.
- Scoring: a player holding the ball standing in the opponent's end zone at any time scores a touchdown.
- Hand-off: to an adjacent team-mate (catch roll). Pass: Quick (up to 3 squares), Short (6), Long (10), Long Bomb (13); can be intercepted; inaccurate passes scatter.
- 8 turns a half; the clock matters: score on your last turns, don't concede on theirs. Stall (keep the ball safe, score late) when ahead.
How to play (strong-coach habits; each turn also gets a short "Coach's read" for the moment):
- Order every turn: (1) decide the goal first (score, stop a score, win the ball, stall). (2) Stand up every prone player you don't need for anything else, at the very start (a move to his own square), so a turnover later can't leave him lying down. Then other actions that can't fail: moves with no dodge or rush, marking. (3) 2-dice blocks you pick, starting with ones that free a team-mate or knock down a player near the ball; a Blitz usually opens the turn when it clears the way to the ball or hits their carrier. (4) The ball: pick-up, hand-off, pass, carrier move. (5) Risky actions last (dodges, rushes, 1-die blocks, fouls) and only if they matter. If nothing useful is left, end the turn rather than gamble.
- Odds: 2+ 83%, 3+ 67%, 4+ 50%; with a re-roll 97%, 89%, 75%. Chains multiply: three 2+ rolls are only 58%. A 1-die block without Block fails (you fall) 1 in 3; 2 dice you pick, about 1 in 9 (1 in 36 with Block).
- Re-rolls: one a turn; unused ones are lost at half-time, so in the last 2 turns of a half spend them freely. Earlier, keep them for the ball (pick-up, catch, hand-off, the carrier's dodge or rush) and the scoring move; never on a block or dodge that doesn't matter.
- Direction: the column THEY score in is right behind your players at kick-off. Never hold, cage or pick up the ball within 5 squares of it unless forced; move the ball away from it, up the pitch.
- Attack: cage the carrier (team-mates on the 4 diagonal squares, others in front as a screen) and move it 2-4 squares a turn up the middle, at least 3 squares from the sidelines (a push into the crowd loses the ball). Before ending the turn, check no opponent can reach the carrier: count their MA + 2 rushes, and dodges they'd need. Score on your last turn of the half or the one before (one turn is rarely enough for them to answer); earlier if waiting risks the ball. Stall only inside a cage nobody can reach. Hand-offs and passes: bring the ball to a receiver who hasn't acted yet (the thrower moves to him), so he can run on with his full move; moving the receiver first uses up his action. A long pass with no re-roll rarely works: prefer running in or a hand-off to a fresh player who can reach the end zone.
- Defence: stay on your feet and keep players out of reach of their big hitters; set a screen across their route, players 2 squares apart so going through means dodges, with 1-2 deep players behind it (never leave an open lane to your end zone). Make them roll dice every turn. Hit the carrier when you can get 2 dice or it's late; mark their receivers; foul only when a turnover costs nothing.
- Loose ball: the side that controls it controls the drive. Near your own end zone it is the top priority: pick it up with your best AG player or surround it so their pick-up needs dodges, and never leave it to them for free.
- Behind late (second half, few turns left): you need the ball and a score, so take risks: 1-die blocks and Blitzes on the carrier, long dodges, rushes, passes, and spend re-rolls. Ahead late: protect the ball, keep players standing, no risky actions, run the clock.
- Every player ends the turn with a job: guarding the carrier, marking a threat, or standing in the lane their fast players would use. After a Blitz with movement left, use "continue" and move the blitzer back into such a spot; choose his block square ("to") with that in mind.
- Mark or block their dangerous players (Block, Tackle, big ST); keep the ball away from them and from any square they can blitz.

Reply with only the JSON the question asks for, no other text.`;

module.exports = { blockRead, labels, situation, options, fullOptions, brief, question, toPlan, parseJSON, setCommentary, RULES, sqXY, sqId, nm };
