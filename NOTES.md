# BludBowl: shared notes

What's going on now, across all the sessions working on BludBowl (the owner's control-room chat, job sessions it starts, and
"BludBowl local" on the owner's PC, which does the AI work). **Read this first; before you finish, update it** (move your job
from "In progress" to "Recently done", note anything left open, drop entries that have gone stale). Keep it short: the
changelogs record every game change, `ai-training/README.md` holds the AI research in detail, and CLAUDE.md the standing rules.

## In progress
- **FUMBBL play kept apart from the main game (18 Dec, v6.98-6.99).** Settings tabs (Graphics / Sound & game / FUMBBL login),
  Online > FUMBBL (test server) with the coach's server teams, Play the computer (any race) or a friend, Copy a BludBowl team
  onto the server (one way for now: Ivan doesn't want copies back yet). Live now uses the Settings login. Server side: rosters
  and computer teams from `tools/vps/make-rosters.js`, `tools/vps/helper.js` (/bb/ on the VPS), FFB built with
  `tools/vps/ffb/TeamCache.java`. Checks: `tools/ffb-test/hub-test.js` (needs the local server + helper, see its top).
  VPS is on v6.99. Demo: https://claude.ai/artifact/8AvxikwKtz4BkSLfQsAae2
  19 Dec (v7.00): FFB matches use the exhibition inducements screen (#ex-ind, FLIVE `inducements`/`shopClose`) and an automatic
  coin toss (winner receives); the AI coach on the server is paced (AI_PACE). Ivan wants FFB play as close to the normal game as possible.
  v7.01: your turn in an FFB match uses the game's unit panel (FLIVE `unit()`: .fpa buttons appended to #action-toolbar, body.fp-unit;
  End Turn captured from #btn-end-turn). Not done yet: the camera (FFB matches show the whole pitch, zoomed out).
  v7.02-7.03: no double block dice (BW.gone), rejoin by gameId (bb-ffb-last, hub "Rejoin match N"), Target Pass shading.
  v7.04: set-up uses the game's set-up bar (FLIVE `setupBar`/`setupOff`, body.fp-setup, Confirm captured from #btn-confirm-setup;
  no Auto set-up) and #modal-lineup (`lineup()`, `squad`; between drives only when >11 fit). Leave is #gs-ffb-leave in the cog sheet.
  Tests: tools/ffb-test/setup-test.js and play-test.js both confirm the line-up screen. Not done: the AI coach doesn't reconnect itself.
  Ivan's golden rule (19 Dec): "everything in a fumbbl game to work as it does in a normal game": reuse the game's own screens/code,
  and tell him where FFB can't match (e.g. no undo after a move). v7.05: fp-on now set by unit()/setupBar too (a rejoin on your own
  turn skipped show()); roll windows catch taps in FFB matches; Abandon (#gs-ffb-abandon, hub) -> helper POST /stop; helper ends a
  coach's old computer matches on a new start; ai-coach AWAY_MIN (helper sets 30). Server part needs helper.js redeployed + restarted.
  v7.06: actingPlayerSetPlayerId resets the acting player's fields (FFB clients must; the server doesn't send them). follow-up
  (P `follow`, FOLLOW UP square), rrWin (#modal-team-reroll .fp-own), exitMenu on #btn-saveexit (askOptions), body.fp-bw hides #fp.
  Next ideas from the RC review: audit the remaining yesNo/show() prompts in ask() against the game's own windows.
  v7.07: own rolls wait for Roll Dice (FREP runWindows `wait`, body.fp-wait holds tick/catchUp/think), acted players greyed
  (FLIVE actedKey -> FREP.live.acted). v7.08: live jump() appends to the log (no rebuild), FREP.live.busy() holds the line-up
  screen until the TD banner is done, KO/CAS fade (STADIUM.removal), own dodge/rush mover held on the old square (`lv.held`)
  until the dice land, DISTRACTED notice, reach() tie-break (fewest turns, then straightest). Own Roll Dice still not seen in a
  real dodge in tests (play-test's dodge plan gets no roll window). (Seen in v7.09's test: rollTap 1.)
  v7.09: FREP `playing_()` (lv + fp-on) gates the shows: `showWin` (a wait window: VSINTRO before the first weather, CHEER.show
  after HALF TIME), TD notice with CHEER.td, `fullTime()` (lv.played from FLIVE done(): FULLTIME.show then the board, body.fp-over
  hides #frep-bar), 'korec' fx from turnEnd knockoutRecoveryArray. FLIVE `theirTurn()` (unit panel, body.dataset.fpTurn read by
  AI paintTurnButton; End Turn capture ignores it) and `setupAnn()` (once per half:score:side, after FREP.live.busy()).
  v7.10: audit round 2 done except 37 (move shading/Go buttons), 39 (pick a skill in #fp). FREP `later` timers now drop off winT when
  they run (busy() was stuck true once the live feed paused: the cause of set-up hangs). Close-ups keyed in lv.reps, played after
  fp-wait. askWin returns null in playing_() except receive and the computer's apo. ai-coach waits while any dialog is open.
  v7.11: FLIVE `ffbAsk(title, text, opts)` puts a server question in #modal-choice (askChoice/askOptions, .fp-own, data-fp-pick);
  `yesNo` goes through it (titles from TITLES / the skill); think() closes it when the dialog changes (pickFor). Still in #fp: petty
  cash, inducement use, pick a skill / keyword / position, interception, touchback, kick-off aim, Solid Defence/Quick Snap lists.
  v7.12: set-up notices are FREP fx 't:setup' (parser: tmode/homePlaying, once per side per drive: driveOver on TD/startHalf,
  driveKicked after the kick; FFB hands back to the kicker before the kick), shown last in a frame, keyed in lv.suShown, re-shown
  from jump(). FLIVE setupAnn only gates your set-up. Injury reports deduped per command (FFB sends each twice).
  v7.33: FREP pushW (push/follow lines from coordinate changes after a block), settle() logs 'stays put', rrName/re-roll lines.
  v7.32: FREP log lines in the game's words (injKey dedupe, actor() from lastAct, BRES, apo window text); play-test LOGDUMP=file dumps the log.
  v7.31: FREP injury log in the game's words (Armor broken/held, Injury Roll: N. ... KO'd/CASUALTY, leaves the pitch), FREP.live.declared/actingNow
    (act banner shows your declaration at once), selectSkill titled by skillChoiceMode (Intensive Training / White Dwarf).
  v7.30: FLIVE win() = every server question in ffbAsk (#modal-choice); SETUPISH modes and Kick-off Return/Pass Block use pitchAsk (top-bar
    #kickoff-banner + #event-panel, body.fp-ask/fp-askbtn/fp-askbtn2); full undo -> cancelAct. v7.29 pitchAsk for touchback/kick/intercept
    (tap elsewhere lets an interception go). v7.28 no Go button; FREP focusFrame uses cameraFocus/cameraToLOS in fp-on (their side only).
  v7.27: FFB route dragging: planDragStart/Move/End hand off to FLIVE P.dragStart/dragMove/dragEnd (vias, routeVia, reachFrom with a small cache).
  v7.26: FLIVE `hm` holds dice-free moves (coord/at/ballHeld/cmv patched; cmd() flushes it first; FREP.live.pin/pinSent/unpin draw it).
  v7.25: FFB own-turn controls (audit 61-70): draw() marks targets, hoArm (Target Handoff), cancelAct keeps sel, fpa-hint gone (hints via
  FREP.live.say), keydown map in P, #btn-rosters shown in fp-on, paintInfo header. Next: undo move by holding dice-free steps, route dragging.
  v7.23: FFB: prone player on a Move, nothing done: End Activation declares 'standUp' (FFB stands them up and ends).
  v7.16: FFB: no CHEER.show at half time (Ivan), chat (clientTalk; FLIVE chatBox/#fp-chat, server echoes to both), turn timer #fp-timer
  (gameOptions turntime, default 240) in P.clock. v7.17: #fp-callTime (their turn, g.timeoutPossible) sends clientIllegalProcedure = FFB's timeout. Not done: markers.
  v7.14: FLIVE nameOf uses FREP.live.who (pos #nr); follow-up square fallback from attacker/defender coords; Roll Failed! target clamped 2-6.
  v7.13: FREP `GM()` keeps per-match memory (set-up notices shown, close-ups played, intro, full time) across reconnects (a
  rejoin makes a new lv). quickNotes `once()` dedupes removal notices / pop-ups. play-test now fails on FREP/FLIVE console errors.
  19 Dec audit (v7.07): a recorder logged every banner/window/sound/skill pop in a whole FFB match v a normal match; 28 differences
  (no VS intro, set-up notices, TD/half-time/full-time cheerleader shows, full-time board, KO recovery, skill pops, footsteps,
  turnover sound; #fp panel on the opponent's turn; many prompts still in #fp...). List + recorder: project files ffb-audit/
  (differences-v7.07.md, instr.js, shots.js). Sent to the thread fixing FFB play. Local FFB server in a cloud session: apt-get update first,
  then tools/ffb-test/setup.sh; Tailwind's CDN is blocked here, so pass TW_CSS (npx tailwindcss@3 -i in.css --content index.html).
  19 Dec: logins failed after a quiet night (FFB's DB connection hit MariaDB's 8 h idle cut-off; FFB never reconnects).
  Fixed with wait_timeout = 1 year (60-bludbowl.cnf, now in setup.sh). If "server didn't answer" comes back: restart ffb.
- **The VPS (18 Dec).** glitchservers, 82.22.20.226, Ubuntu 24.04. Cloud sessions can't reach it over SSH (outbound port 22 refused),
  so it's set up by `tools/vps/setup.sh` (README there), which Ivan runs from Termius: hardening, user `bb`, test FFB server + MariaDB,
  Caddy wss at `82-22-20-226.sslip.io`, our AI coach waiting in match `ai`. Keys in `/root/bludbowl-keys.txt` on the server.
  Claude Code is installed there (user `claude`, sudo) and runs Remote Control in tmux (`claude-rc.service` restarts it on boot):
  the VPS is a Remote Control device "vps-14be28f5" (folder /home/claude). Ivan's PC can also SSH in (key ~/.ssh/bludbowl_vps).
  Later: Claude coach and the AI projects from his PC.
- **Manager (career) mode: planning only, no code (17 Dec).** Owner wants a separate management-sim mode (own save and teams,
  never mixed with normal ones; bigger, more skilled teams up the divisions). Plan: https://claude.ai/artifact/Q65fowcevt29vJgf6V2Tdm
  (4 divisions of 8, cup, wages/contracts, transfers, staff, stadium, sponsors, scandals, betting/fixing, potions; `manager.js` loaded
  on demand to keep index.html small). Waiting on his answers, then a clickable demo first. FUMBBL work is paused until he has a VPS.
- **Claude as a computer coach (v6.42, `tools/claude-coach/`, README there).** The owner wants Claude to play v him or v our AI
  (botbowlbench-style). Built on the drefsante hook: `server.js` (port 8777, serves the game too) answers the page's questions;
  `--brain mcp` (default) hands them to a Claude Code session through `mcp.js` (owner's Pro plan, no API bill), `--brain api`
  calls the API, `--brain random` tests the plumbing. Claude plans whole turns (queued, dropped if something goes wrong), decides
  block dice and re-rolls; set-ups, kicks, pushes, follow-ups stay with the game's AI. `--commentary` puts its reasons in the
  match log. Logs in `tools/claude-coach/logs/` (gitignored). Waiting on the owner's first real match: check usage per match
  (he's wary of a match using a whole 5-hour window). Next maybe: Claude v our AI batches; set-ups by Claude.
  First real match (10 Dec, mcp mode, Opus 5.5): lost 0-2, 44 min, ~14.8M tokens (98.6% cache reads: Claude Code re-reads the whole
  match every call). v6.43: `--brain cli` (fresh `claude -p` per decision) is the recommended way now; lessons from the match are in
  render.js RULES. Review copies on the owner's PC: BludBowl/tools/claude-coach/logs/review/.
  v6.44: the commentary is saved in "My matches" (`bludbowlNote` reports via `REC.note`) and shown in the replay viewer's log.
  Owner's PC now runs `--brain cli --commentary --host 192.168.50.215` (start-claude-coach.cmd; he plays from his phone).
  Match 2 (cli, Opus): lost 1-3, ~634k tokens v 14.8M, but CLI cost-equivalent $4.86 (fresh 1-hour cache writes + thinking).
  After it (owner's asks): block dice are no longer asked (the game's skill-aware pick); block options say which faces knock the
  target down; a block re-roll is only asked when the dice don't already give the best result (render.js blockRead). Next: Sonnet/lower effort.
  11 Dec: strategy guide (`tools/claude-coach/STRATEGY.md`): RULES rewritten (turn order, odds, re-rolls, cage, screen, loose ball,
  clock) + a per-turn "Coach's read" (`read()` in render.js: phase, distance, turns left, score, re-rolls, race styles). Watch Claude v
  brain x: the server's page with `?vs=x`, both teams Computer (Team 2 = Claude). Owner chose Sonnet (`--model sonnet` in his cmd).
  Ideas for our AI from it are at the end of STRATEGY.md.
  Match 3 (11 Dec, Sonnet cli v brain x, Humans mirror): WON 1-0, 40 min, 52 calls, ~638k tokens, $2.97 (v $4.86 Opus). One mistake: waited
  to score with a lone carrier (guide said score last turn) -> f216483 says score now with one turn left for them / no full cage.
  Next to try: --effort low, prompt caching off for the CLI. v6.45: a player part-way through an action (Claude's "continue", e.g. move on
  after a Blitz or after a pick-up) was missing from the options, so Claude ended the turn; fixed. Read now lists who can reach our carrier.
  Testing note: `--brain random` with `?simtest` in Playwright works (set AIX.drefOK/drefName/drefRich by hand: the hello probe's
  1.5 s timeout fires at once in simtest).
- **Evaluator, take 2 (owner, 11 Dec: "Long shot.. need to do something drastic"; "make it so if I ask you to pause it, that can be done").**
  Why the earlier evaluators failed: bb_v3c was 80% simple facts; ev1 (370k positions, 6,000 matches) no better than simple facts and memorised
  matches after one epoch (the match result too noisy for that data); picking the better of two near-identical choices tracked the truth at only
  +0.17 - the skill look-ahead needs. Plan: (1) ~50,000 matches in the game itself (`nn/look/evalcollect2.js`, today's index.html, all races,
  sides brain x / bolder / safer / Classic) -> ~2M positions in `nn/look/evaldata2/`; (2) a value trained by bootstrapping (each turn start's
  value = what happened before the next + that one's value, TD-style) plus short-horizon heads, streamed from disk (too big for RAM); (3) GATE:
  it must pick the better of two near-identical choices (checked by many play-outs) at clearly more than +0.17 - aim +0.5 - or we stop; (4) only
  then let it choose among brain x's own top candidates at the big decisions (Blitz target, carrier end square, cage), and test v drefsante on
  fresh seeds. Collector: ~2,200 matches an hour (12 at a time), ~23 hours for 50,000; resumable. PAUSE: create `nn/look/evaldata2/PAUSE` -
  each worker finishes its match, saves and stops ("PAUSED" in collect.log); to go on delete PAUSE and run
  `node look/evalcollect2.js --n 50000 --par 12 --out look/evaldata2` (from nn/, NODE_PATH = npm root -g) - done matches are skipped.
  RESULT (11 Dec): data run done - 50,000 matches, 2,057,637 positions (1,005 matches lost to a recorder bug in the 2% "play facts"
  matches: AI.debugFacts no longer exists), 259 MB gzipped. `nn/look/evaltrain2.py` (TD(lambda 0.7) value as one sigmoid, first epoch
  on the real result, + the ev1 short-term heads; split by match 90/5/5; ~8 min an epoch on the RX 9070 XT, all in RAM ~3.5 GB) ->
  `nn/models/ev2.pt` (epoch 4 of 7 by the stop-check's real-result loss, 0.4605; test 0.4556, squared 0.0866). GATE PASSED
  (`nn/look/pairgate.py`, reproduces ev1's +.17 / +.60 exactly): default v defensive, 578 positions - per-position B-A correlation
  +0.40 (+0.55 allowing for play-out noise; epochs 1-7 ranged +0.38..+0.53), value head +0.27 (ev1 +.17); its pick concedes
  -0.011 +- 0.009 a decision v always A (-0.003 v always B). Default v idling, 600: +0.82 (ev1 +.60), and it now rates idling
  +4.6 points riskier where it is +5.0 (ev1 +1.7) - its pick no longer costs anything (+0.0002, ev1 +0.015). Already +0.42 after
  one epoch: the data, not the TD, made the difference (TD epochs level). Next: brain x plays its turn out with each of its top
  candidates (own dice only - ev2 reads the board the opponent starts its turn on, so no opponent is needed in the play-outs)
  and picks by ev2; first a BludBowl paired test v brain x without it, then v drefsante.
  Look-ahead test (started 11 Dec 20:45): `nn/look/lookmatch2.js` (from the 17 Nov lookmatch.js) on `nn/look/site2` (index.html v6.45 +
  AI.debugX.snap0/wipe so reused play-out pages start each play-out with a fresh planner memory) with `nn/look/ev2_server.py` (port
  8766): Humans v Humans, brain x v brain x; at each of its turn starts the look side plays styles x / xdef (defN 2, dsN 1, fwD 0,
  bpProg .02) / xbold (blkTurn .3 ...) out 6 times each to the opponent's first decision and plays the one ev2 rates best. 400 matches,
  ~1 min each (4 at a time) -> `nn/look/look2/match.jsonl`, SUMMARY lines in match.log. Smoke: 1.7 min a match at k 2, no errors.
  PAUSE: create `nn/look/look2/PAUSE`; go on: delete it, `python look/ev2_server.py` running, then
  `node look/lookmatch2.js --n 400 --k 6 --mpar 4 --ppar 12 --out look/look2/match.jsonl` (from nn/, NODE_PATH = npm root -g).
  RESULT (12 Dec 03:25): LEVEL. 400 matches, look side won 144, drew 116, lost 140 (.505), touchdowns 487-457 (+0.075 +- 0.139 a
  match), casualties 1.53 v 1.47, Turnovers 4.76 v 4.88 a match; styles picked x 37% / xdef 32% / xbold 32%. As the gate said: its
  pick between near-identical styles is worth ~0.01 a decision, ~0.1 a match - too small to see in 400 (~2,500 matches for 2 se).
  The judge isn't the limit any more; the choices are (three styles that rarely play a turn very differently). Next, if any: let
  ev2 choose where the choices differ a lot (brain x's top candidates for the turn's first big action - Blitz target, carrier end
  square, go for the score or not), or stop the look-ahead line.
  Bigger choices (owner, 12 Dec: "Bigger choices"): `nn/look/lookmatch3.js` on `nn/look/site3` (v6.45 + AI.debugX snap0 / wipe /
  blitzCands (roBlitzCands) / blitzLater (as roBlitz)). When the look side is about to Blitz: brain x's own Blitz, its 3 best other
  Blitzes and the best non-Blitz action (Blitz kept) are each played out 5 times to the opponent's first decision and rated by ev2;
  the best is played if it beats brain x's own by > 0.01. Each choice logged to match.choices.jsonl. Smoke (1 match, k 2): 13 Blitz
  choices a match, own kept 69%, candidates' ev2 means 0.04-0.09 apart (the styles' were far closer). 400 matches started 12 Dec
  18:10 -> `nn/look/look3/`. PAUSE: create `nn/look/look3/PAUSE`; go on: delete it, `python look/ev2_server.py` running, then
  `node look/lookmatch3.js --n 400 --k 5 --mpar 4 --ppar 12 --out look/look3/match.jsonl` (from nn/, NODE_PATH = npm root -g).
- **Play against drefsante in BludBowl (v5.74; v5.75: the setting shows only when the server answers - looked for only on local pages, never from the public site; `--host 192.168.50.215` lets the owner's phone play at http://192.168.50.215:8777/; the in-game notes don't name the bot, the owner's wish).** Settings > Computer coach > drefsante, with
  `python tools/drefsante-server.py` running on the same computer (it finds `../drefsante` and `../java` next to the repo by
  default; `--dref`, `--java`, `--port 8777`, `--verbose`). The page posts each question to http://127.0.0.1:8777 (localStorage
  `bb-dref-url` to change it): `turn` (FFAIProxy.playTurn: one player action, START_x / MOVE square / BLOCK square / ...),
  `setup` (its players must be sent as reserves, or it places nothing), `kick`, `touchback`, `dice`, `blockReroll`, `push`,
  `follow`, `reroll`. The server writes the two team files the Java side reads (the format of drefsante_bot.py's convertTeam /
  convertPlayer), calls updateModel, then the question. Names p<id>_home (BludBowl team 1, scores at x 0) / p<id>_away;
  squares y*26+x. Tested in the browser (simtest, brain x v drefsante both ways round): set-ups, routes, blocks, Blitzes,
  passes, dice, re-rolls, pushes and follow-ups all from drefsante, no fallbacks (two full matches: brain x won 2-0 v it as
  home, it won 1-0 as away); the server answers in ~0.1 s. The server also serves this repo's files, so http://127.0.0.1:8777/
  is the sure way to play (own saved teams/settings, apart from the live site's). From the live https site: the in-app browser
  pane blocks it (ERR_BLOCKED_BY_CLIENT); real Chrome should ask to allow the site to reach this computer - untested. Desktop
  only (a phone can't reach the PC's 127.0.0.1). Not done: interceptions, skill choices, apothecary, kick-off events (brain x).
- **Brain x (v5.18, the owner's plan, 18 Nov): make the AI a real challenge for drefsante, Humans v Humans.** Work goes into the
  experimental brain (`'{"brain":"x"}'`; code behind `AIX.x(team)`, its own tuning values in `AIX.X`), not the game's AI, so it may
  test worse for a while. Measure each step v drefsante (`nn/evaluate.py --model bludbowl --opponent drefsante --rules season3
  --teams human --aip '{"brain":"x"}'`, seeds 900000 x100 + 901000 x200; ~1,000 games for small effects) against the game's AI or
  the frozen v5.17 (`--html ../baseline-v5.17.html`, made with `git show 9e05816:index.html`). Make x the default when it clearly
  beats the current AI v drefsante and isn't clearly worse in the all-races mirror guard (`tools/ai-match.js --newp '{"brain":"x"}'`).
  Leave helpers the game's AI uses unchanged (fork them for x) so the default doesn't drift.
  Brain x so far: v5.19 `fr1` (Blitz their free receivers, `frW`) left at 0 - free receivers didn't fall, frW 3 did worse.
  v5.20 `cd1` (close free receivers down, `cdN`): free receivers halved but drefsante scored as much and we scored less (1,000
  games: 159-232-609 v 185-247-568); `tg1` (Catchers worth more to hit, `tgW`): hardly more hits, 164-251-585. 1,000-game
  baseline for today's AI v drefsante (seeds 910000+): won 185 drew 247 lost 568, touchdowns 655-1393 (`nn/look/dbg/k_base.txt`).
  Lesson: its scoring adapts - cutting one route doesn't cut its touchdowns. The bigger gap is our attack: from 11+ squares out
  drefsante scores in 14% of its turns with the ball, we in 1%.
  v5.21 `qb1` (Thrower as quarterback, `qbN`): off - our Thrower carried twice as often but had nobody ready to throw to (ready
  receivers 11+ out 2-6% of turns even with deep1 forced: drefsante's defence keeps them covered) and we scored less (147-168 v
  201-216 touchdowns in 300). The far-out gap is mostly its defence covering deep and ours not: both lose the ball about as often
  (ours 9% in our turn + 33% in theirs, its 14% + 32%). Scripts: `nn/look/drives_report.py`, `nn/look/dbg/far_scores.py`.
  Noise check (same AI, same 300 seeds 750000+, `nn/look/drefstudy.py --positions`): drefsante won 167 v 177, touchdowns 425-201 v
  447-216 - differences of ~10 wins in 300 are luck.
  Shadow study (18 Nov, `nn/look/dref_shadow.py` + `dref_shadow_report.py`, 300 games, report `nn/look/dref/rep_shadow.txt`): at
  each of our AI's 39,000 player choices a second copy of drefsante's brain said what it would do. It picks the same player only
  22-43% of the time (order differs a lot). Clearest differences: (1) we end the turn with players unused where it would still
  throw a block - 35% of our defence turns, 28% loose-ball, 22% attack - nearly all 1-die blocks (it throws 1-die blocks 3x as
  often on defence); (2) on defence it sends a deep safety: 23% of its moves end 8+ squares goal-side of their carrier, ours 5%,
  and 88% of its moves end marking someone (ours 72%); (3) its Blitz goes at the carrier more (36% of its block targets v 26%);
  (4) in attack it moves before it blocks (we start 44% of turns with a Blitzer block/Blitz, it 7%), gets more players ahead of
  the carrier (77% v 56%) and cages less; (5) with the ball loose it sends receivers upfield first, then picks up.
  Tried (1), no code change: `blk1`'s end-of-turn block limits loosened (`lateTurn` 0.4, `lateDown` 0.3, so any player, not
  just Blitzers with Block). Unthrown blocks fell (defence 399 -> 41 turns) and our 1-die blocks doubled (3.7 -> 7.6 a game,
  drefsante's level), but over 1,000 games (seeds 910000+, `nn/look/dbg/k_lb1.txt`) we did worse: 159-219-622 v 185-247-568,
  touchdowns 613-1449 v 655-1393. Kept at 0.2 / 0.4 - our players lying down at the end of the turn seem to cost more than the
  knock-downs gain.
  v5.22 `ds1` (deep safety, `dsN`, `dsAt` 5, `dsFrom` 11): off. drefsante's "deep" defenders turned out to be mostly marking its
  receivers 5 squares out (98% next to one), and whole-team setups are closer than the per-move figures suggest: at the attacker's
  turn start it has 1.28 players 8+ goal-side of the carrier v our 0.78, and marks the carrier 66% v 47%. After the screen `ds1`
  was hardly reached (`formationPlan` stops at the first target with no mover), so it goes before it. 1,000 games: 165-242-593,
  touchdowns 603-1361 v 185-247-568, 655-1393 (`nn/look/dbg/k_ds2.txt`): 32 fewer conceded, 52 fewer scored. As with `cd1` and
  `def2`, players sent back cost more in attack than they save.
  Openings study (owner's question: can the AI plan a turn around key moves? `nn/look/dbg/openings.py`, `openings2.py`, on
  `study_pos.jsonl`, 300 games): "open" = at the start of a turn with the ball, a score is on for 0-1 dice rolls (dodges + Rushes,
  +1 for a hand-off or pass to a team-mate who runs it in; generous: any player may throw, catches not counted). Open by the carrier
  running: drefsante 9%, ours 9%. Open only through a team-mate: drefsante 29%, ours 1% - that is the gap. Carrier 11-15 squares
  out: open 44% v 1%, scored 17% v 1%. One knock-down that opens a score that same turn is rare (ours 3.7% of turns, its 2.7%), so
  a game is opened the turn before: a receiver in place, surviving their turn. Part of the gap is each side's defence (ours leaves
  receivers free, its covers them). drefsante is rule-based too, no search, but its rules are built round the ball and its
  receivers. Proposed for brain x: one all-routes "rolls to score next turn" measure, used to choose a two-turn plan and to name
  the defenders worth hitting (those covering or able to reach the carrier/receiver).
  v5.23 `tp1` (`turnPlan`), the first such plan, is ON in brain x (`AIX.X`: `tpN` 1, `tpRoute` 0): one finisher placed for a score next
  turn, before any dice. With the carrier 9-16 out drefsante had someone within a run of the end zone in 78% of turns, we 18%
  (`nn/look/dbg/open_funnel.py`). Score on from 11-15 out 1% -> 7%; touchdowns from 11+ out 2-10 -> 39 (300 games), with a hand-off 13-14
  -> 53, but from 0-6 out 100-105 -> 73: the total didn't rise. 1,000 games (`k_tp3.txt`): 173-221-606, 665-1454 v 185-247-568, 655-1393.
  Two finishers, or ones sent forward early, did clearly worse (31-63-206, 42-56-202: stranded upfield when the ball changes hands;
  variants via `nn/look/dbg/tp_runs.sh`). So scoring sooner isn't scoring more, and the cost is on defence.
  v5.24 `dp1` (`dpThreat`), the plan in defence, ON in brain x (`dpN` 3): their chance of scoring next turn over all routes; sure moves
  that cut it most, and their finishers worth more to hit. Its turns with a score on through a team-mate 30% -> 10%, from 11-15 out 48% ->
  8% (300 games, `study_dp3.jsonl`). 1,000 games (`k_dp3.txt`): 188-241-571, 646-1382 - level with today's AI (185-247-568, 655-1393), up from
  `tp1` alone (173-221-606, 665-1454). `dpN` 1: 183-239-578, 618-1358. It still scores from closer in: it advances instead.
  v5.25 `bp1` (`bpEnd`), protecting the ball, ON in brain x (`bpN` 4). Lost in the opponent's turn 41% of the time, by how many can reach the
  carrier with no dodge: 0 -> 10%, 1 -> 21%, 2+ -> 54-67% (`nn/look/dbg/ball_loss.py`). Carrier's stopping square chosen for that, up to 4 sure
  moves before any dice to shut the ways to him, whoever could reach him worth more to hit. Reach 2.30 -> 1.40, lost in our turn 9% -> 6%, in
  theirs 41% -> 35%. 1,000 games (`k_bp4.txt`): 207-245-548, 697-1337 v today's AI 185-247-568, 655-1393 - the first brain x ahead, by about
  1.2 standard errors (promising, not proven; not yet tried in the all-races guard).
  v5.26 `lb1` (loose ball, `lbOn`): OFF. drefsante, receiving a kick-off, has the ball at turn end 86% with few Turnovers: it throws 2.3 very safe
  blocks and picks up last (5% of those turns end in a Turnover before the pick-up, ours 17%; `nn/look/dbg/loose_ball.py`, `kick_follow.py`). `lb1`
  (plan's sure moves, very safe blocks, pick-up): ball at turn end 66% -> 77%, at our next turn 60% -> 70%, gone within two turns. 1,000 games
  (`k_lb2.txt`): 194-261-545, 627-1268 v 207-245-548, 697-1337 - same margin, lower scoring. Worth a look next: loose balls in our own half
  mid-drive (we concede within 3 turns 27-31% of the time; drefsante gets 583 loose-ball turns near our end zone per 300 games and scores within 3
  turns in 43%), and blocks (the plan's moves cut ours: 42 -> 40 a game, knock-downs 27 -> 26, while drefsante's rise to 49).
  v5.31 `cb1` (loose ball in our half, `cbN`): OFF. Its players who can reach the ball with no dodge: 0 -> it gets the ball 26%, 1+ -> 53-74%; ours next to the
  ball: 0 -> it scores within 3 turns 43%, 3 -> 4% (`nn/look/dbg/loose_ours.py`). Sure moves to cut that, hits on those who could reach it: it got the ball 48% ->
  40%. 300 games looked great (73-71-156, 209-348) but 1,000 (`k_cb2.txt`): 202-245-553, 643-1268 v 207-245-548, 697-1337. `lb1` and `cb1` both took ~70 touchdowns
  off each side: more care around the ball slows our attack as much as theirs. Trust 1,000 games, not 300. `cbKeep` (hold players back for a Blitz) was no help.
  v5.33 blocks: all OFF. `nn/look/dbg/block_gap.py` (per turn, drefsante | ours): on defence 3.15 | 2.29 block rolls, ball loose Blitzes .89 | .38; about 4.4 of the
  ~10 blocks-a-game gap is 1-die blocks. 1,000 games v 207-245-548, 697-1337 (.330, margin -.640): `bk1` (`bkD` 1, 1-die blocks on defence at turn end, `lateWorth`)
  205-247-548, 679-1350 (.329, -.671; 1-die 4.4 -> 5.7, knock-downs 25.7 -> 26.0); `bzMin` 1.5 + `bzDef` 1 181-234-585, 674-1415 (.298, -.741); both 175-256-569,
  668-1383 (.303, -.715). `k_bk1-3.txt`. Throwing more blocks doesn't close the gap: the count is a symptom, not the cause. Don't lower the Blitz bar.
  v5.34 block targets and order (`nn/look/dref/study_blk.jsonl`, made with `drefstudy.py --blocks`: the board at every block; `look/dbg/block_order.py`,
  `block_sources.py`, `blitz_look.py`): freeing assists with an earlier block, level (8.0 v 7.8 blocks a game helped); other 2-dice blocks level; the gap is
  the Blitz (drefsante 82% of turns, 92% on 2 dice, as its 2nd-5th action; ours 60%, 77%, 57% as the 6th+; 13.0 v 8.9 Blitz blocks a game). On defence we
  make 4.3 moves before the first block, it 2.3. Targets: it hits whoever's there (Linemen); we pick Blitzers, pass up Catchers (8% of picks, 28% on offer).
  `be1` (early Blitz, `beAt`): OFF - Blitzed early in 87% of turns, but 1,000 games 192-272-536 676-1294 / 189-256-555 646-1310 / 199-250-551 683-1319 v
  207-245-548 697-1337; blocks fell to ~37.7, knock-downs 25.3. `k_be1-3.txt`. Counting and timing blocks like drefsante doesn't move the score.
  How drefsante scores v brain x (19 Nov, `study_blk.jsonl`, 300 games; `nn/look/dbg/score_paths.py`, `carrier_half.py`, `carrier_hits.py`, `carrier_dice.py`, outputs `.txt`):
  63% of its touchdowns come right after taking the ball off us (0.85 a game; 35% of all after Blitzing our carrier), 75% of those within 2 of its turns;
  ours 44% (0.29 a game). Spells with the ball: 3.8 a game each; it scores in 36%, we 17%. 80% of the touchdown gap is spells starting within 12 squares
  of scoring: it gets 1.52 a game and scores 50%, we 0.58 and 34%; from further out 0.59 v 0.45 touchdowns a game. Why: our carrier spends 5.4 of its
  turns a game in our half (its carrier 2.8 in its half) and is lost 36% v 25% a turn there. Not the setup: by the best dice a hit could have once
  their free players step in to assist (`carrier_dice.py`), both carriers in their own half are as exposed (2 dice 25-26% of turns, 1 die 22%, none
  45-47%), but at each level we lose it more (72 v 51%, 41 v 30%). (Human Catchers are ST3 in season3: carrying with a Catcher costs nothing.) It's the
  hit on the carrier: once it can reach ours it hits him ~64% of turns, mostly on 2 dice; we hit its carrier in its half ~47%, after 5 moves first
  (it: 2), and when we don't, our Blitz went at someone else 55%. Next: hit their carrier first when he's reachable (assists stepped in first).
  v5.37 `ca1` (`caPlan`: assists stepped in first, then the Blitz on their carrier at once; `caAt` 1, `caGain` 0.04, `caN` 3) ON in brain x. 1,000 games
  (`k_ca1-3.txt`): 210-269-521, 790-1362 (.345) v 207-245-548, 697-1337 (.330); caAt 2 (Blitz after the screen) 203-267-530, 706-1332. 300 games
  (`study_ca3.jsonl`, 282 done - the run stalled at the end): 1-die hit open on their carrier in its half, hit 47 -> 55%, on 2+ dice 55 -> 76%, after
  5.3 -> 1.7 moves, ball lost 35 -> 44%. Brain x's 1,000-game baseline is now 210-269-521, 790-1362. Not yet in the all-races guard.
  Tried after it, not kept: `kh1`, blocking the carrier's helpers away before the Blitz (one of ours already next to a helper, no move). In 5 mirror
  matches it never paid: usually none of ours stands next to a helper (only a Blitz could get there), and when one does the assist gained is worth
  less than the Turnover risk and that player's own hit. drefsante hardly does it either (0.19 blocks before its hit on our carrier; ours 0.57).
  All-races mirror guard, v5.37 brain x v the game's AI (`tools/ai-match.js`, 31 races x 20, `nn/look/dbg/guard_v537.txt/.jsonl`): won 212 drew 192
  lost 216, touchdowns 562-568 (margin -0.01 a match, se 0.05): level; no race clearly off (worst khorne/orc/renegades -0.35, se 0.25). v drefsante it is
  ahead of the game's AI by 0.17 touchdowns a game of margin (.345 v .308 score share, ~2 se, same seeds). Making x the default is the owner's call.
  v5.38: `bpProg` 0.1 in brain x (was 0.025; what a square of carrier progress is worth against safety in `bpEnd`). Why: in `study_v537.jsonl`
  (300 games, seeds 760000) our carrier 13-18 out gains nothing in 51% of own turns (drefsante 28%), avg gain 2.5 v 2.9; our spells score 18.9% v its
  35.3%, and 26.9% end at half time. 1,000 games v drefsante (`k_pg2.txt`, `k_b930.txt`, `k_pg2s.txt`): seeds 910000+ 229-261-510, 807-1348 v
  210-269-521, 790-1362; seeds 930000+ 229-241-530, 798-1365 v 204-249-547, 748-1425 (score share .355 v .337 over 2,000, ~1.4 se). Not kept:
  bpProg 0.06 (.330), 0.15 (.332), bpGive 1 (.336). Brain x's baseline is now 229-261-510, 807-1348 (seeds 910000+). Not in the all-races guard.
  Tried after v5.38, not kept: `eh1`, the turn before the last with the ball: the carrier ends on the square worth most by (not stripped, bpLoss) x
  (scores next turn: within MA 85%, +1 Rush 72%, +2 60%, else 10%) less their chance of scoring if they get the ball there (drefsante, by squares to go
  and own turns left: 0-6 63%, 7-10 53/40%, 11-14 44/33%, 15-18 21/32%, 19+ 17%), dodges and Rushes down to 50%; bp1's step back skipped when it picked.
  Why: `nn/look/dbg/late_half.py` (study_v537): our turn 7 with the ball 13-18 out, at turn 8 still ours 53% but within MA+2 only 16% (from there
  we score 69%, from further 11%). 1,000 games v drefsante (seeds 910000+, v5.38 229-261-510, 807-1348): as built 215-262-523, 808-1382; sure moves
  only 211-245-544, 776-1365; a first version that also dropped bp1's step back on every turn 7: 211-220-569, 741-1386 (and 218-244-538 v 229-241-530
  on seeds 930000+), with their scoring chance x1.5 212-244-544. None better: code removed (the patch is described here if it's wanted again).
  Losing the ball early (19+ out; study_v537, `score_paths.py`, `nn/look/dbg/marked_carrier.py`): we lose it there 0.67 a game v drefsante's 0.36,
  but mostly because we start more drives deep (1.72 v 1.13 a game: we receive more kicks, it scores more); per drive starting 19+ out, 39% v 32%
  lost before 19. Ours more often: pushed into the crowd 0.087 v 0.007, knocked over by a plain Block 0.083 v 0.003 (carrier left marked). Our carrier
  marked at the start of our turn (13+ out) stayed and ended it still marked 127 times in 300 games (drefsante 24); ball gone by our next turn 75%
  (moved clear: 37%); 65 of those after a Turnover ended our turn before he moved (31 from blocks away from him). Tried, not kept: `mk1`, with our
  carrier marked and still to move only blocks on his markers or near-safe (pTurn < mkTurn 0.05) ones before him, the rest after. Stranded after
  a Turnover 65 -> 56 (`study_mk1.jsonl`); 1,000 games v drefsante: seeds 910000+ 242-245-513, 833-1361 (v5.38 229-261-510, 807-1348), seeds
  930000+ 214-221-565, 747-1415 (v5.38 229-241-530, 798-1365); mkTurn 0.1 228-226-546, 769-1375. Not better; too small a lever (~0.1 balls a game).
  v5.40: `bpEdge` 0.15 in brain x (edgeRisk counts against the carrier's stopping square in `bpEnd`; bpCount alone favoured the sideline). Study
  (study_v537): our carrier on the sideline at drefsante's turn start 0.96 a game v 0.37 (moved there 0.34 v 0.08), but not lost more there (26% v
  33% in the middle; 48% when he stayed there). 1,000 games (`k_ed1.txt`, `k_ed1s.txt`): 226-277-497, 817-1357 and 216-256-528, 790-1388 v
  229-261-510, 807-1348 and 229-241-530, 798-1365 - level (.354 v .355), kept as coach-like. Not in the all-races guard.
  v5.41 (20 Nov): BotBowl bridge fix. A player who picked the ball up on the move stopped on the ball's square in BotBowl (the bridge sent only
  the route to the ball; in the game `runPlan` carries on with `carrierPick`); a pick-up on the way to a hand-off or pass threw from the ball's
  square (`leg2` dropped). Now the bot asks the bridge's `carry()` after the pick-up (shared `carryOn`) and the route includes `leg2`. Every
  drefsante result before v5.41 had this handicap (ideas that pay off after a pick-up - lb1, cb1, pus1 - may have been undersold; worth
  re-trying). Brain x v drefsante, 1,000 games (seeds 910000+, `k_fb0.txt`): 269-250-481, 951-1363 (.394) - the new baseline - v 226-277-497,
  817-1357 (.364) with the old bridge. Don't run two `evaluate.py` at once: drefsante's Java side throws errors (~5% of games, counted as 0-0
  draws in its totals; `look/dbg/k_tally.py` leaves them out). `look/dbg/k_chunks.sh` alternates runs in 250-game blocks for early reads.
  Tried on the fixed bridge, not kept (code removed): `ps1` (`psMin` 0.55), after a pick-up running in at the odds choose0's step 1 uses (55%
  with a re-roll, not carrierPick's 75% and never into a tackle zone): 235-239-471, 883-1333 (.375) v 250-238-466, 915-1301 (.387) (both
  side by side, errored games left out). Why it looked worth it (study_v540, `look/dbg/loose_score.py`): turns starting with the ball loose 0-7
  out, we scored that turn 0-1% (0.45 a game), drefsante 13-28% (1.22) - largely the bridge bug. `e2` (`e2N` 2), on the turn before the last
  up to 2 finishers (tp1's rules), the rest going as deep as they can, in reach of a move and a pass: 253-245-502, 958-1411 (.376) v the same
  seeds' 269-250-481, 951-1363 (.394) - it conceded more. Why it looked worth it (`look/dbg/last_far.py`): the last turn with the ball 13+
  out, we had an unmarked team-mate within MA+2 of scoring 12% of the time (drefsante 48-57%), threw 10-14% (56-66%), scored 6-8% (19-27%).
  Re-tried on the fixed bridge (same seeds, run one at a time): `lb1` (`lbOn` 1) 284-244-472, 979-1300 (.406; 21 games lost to errors and a
  hang replayed on their own seeds with evaluate.py's new `--only`) and `cb1` (`cbN` 4) 275-268-457, 977-1318 (.409) v .394 - both a little
  better (each about 1 standard error). Both together (`k_lbcb.txt`): 279-238-483, 906-1269 (.398) - no better, fewer scored.
  v5.42: cb1 (`cbN` 4) switched on in brain x (`AIX.X`) as not worse and coach-like; lb1 stays off. Not in the all-races guard.
  Tried after v5.42, not kept (code removed), 1,000 games each v v5.42's .409 (seeds 910000+): `pusBar` 0.45 (pus1 at the usual hand-off bar
  now the pick-up-then-hand-off works in BotBowl) 274-255-471, 916-1244 (.402). Secure the Ball rated with the team re-roll, as pPlan rates the
  normal pick-up (2+ twice 97%, so a Lineman's 3+ with a re-roll, 89%, no longer always wins), chosen with <= 2 squares left on the ball if as
  safe, else if 15 points safer: 262-254-484, 898-1312 (.389); only with no squares left (but this also dropped v5.42's own rule - secure when
  the normal pick-up is <= 75% - so it secured in 2% of pick-ups, not 7%): 263-239-498, 884-1307 (.383). Not tried: v5.42's rule plus
  "secure when out of movement and safer". `mc1`, marking their carrier (up to 2 free players a turn step with no dice next to him when he is
  7+ out; drefsante, when 2+ of its free players could, ends with 2+ next to our carrier 55% of the time, we 24% - `look/dbg/mark_def.py`):
  only did anything placed before the Blitz on him (36%), and then drefsante lost the ball no more often (in its own turn 7% -> 6%) and we
  scored less (300-game study, seeds 760000+, `study_mc2b`: 78-79-143, 266-389 v `study_v542` 93-76-131, 305-390). drefsante's marked
  carrier copes; ours doesn't (`look/dbg/marked_carrier.py`: still marked when drefsante's turn began 118 times in 300 games v 21).
  How drefsante frees its marked carrier (`look/dbg/marked_free.py`, 7+ out): it blocks his markers before he acts in 91% of those turns (1.2
  blocks, after 3.8 other actions; we 65%, 0.8, after 5.3, with a Turnover first 16% v 10%); then he walks off without a dodge 49% (we 21%),
  dodges 9% (24%), stays 12% (23%). `fc1` (not kept, code removed): with our carrier marked and still to act, the best block on a marker
  first (up to fcTurn 0.25 risk), else a Blitz on one, else he blocks the marker himself if safer than the dodge: marker blocks 65% -> 74% of
  those turns but nothing else moved, and 300 games (seeds 760000+) 73-64-163, 262-426 v 93-76-131, 305-390. Milder (fcTurn 0.12, blocks
  only): 1,000 games 268-249-483, 928-1317 (.393) v .409. Note: v5.42's .409 (k_cb3) was the best of several runs of nearly the same AI
  (fb0 .394, lbcb .398, pub45 .402) - picked because it scored best, so it likely flatters v5.42 by ~.01.
  v5.43: a person playing the game faces brain x by default (Settings -> Computer coach: Experimental / Classic, localStorage
  `bb-brain`; `AIX.person` is false in test runs - ?simtest, Playwright, jsdom - so the bridge, ai-match and headless runs still get Classic
  unless they ask for `{"brain":"x"}`). The owner wanted to play against it; Classic stays for comparisons.
  v5.44: the targeted Blitz, mid-turn, ON in brain x (`btOn` 1 + `beAt` 1; owner's targets - carrier, threat (dpHits, free receivers,
  deep runners, escorts), in our carrier's way, positional - on 2+ dice we choose; `btWorth`). Why: we Blitz in 61% of turns (drefsante 85%,
  mostly as its 3rd-5th action); 24% of ours had no Blitz and no Turnover - at the end of the turn no 2-dice target was left (`look/dbg/
  blitz_targets.py`). bt1 alone (late): Blitzes 8.8 -> 9.3 a game, study 79-79-142, 282-396 v 93-76-131, 305-390. With be1: 1,000 games v drefsante (seeds 910000+): 271-263-466, touchdowns 907-1264 (.403) v v5.42's 275-268-457, 977-1318 (.409) - level (fewer conceded, fewer scored).
  v5.45: `cbThreat` 0.4 ON in brain x (cb1 covers a loose ball only if one of theirs could get to it with no dodge - cbFree >= 0.4; the owner
  saw 4-5 run back after a kick-off). Receiving turns (`look/dbg/recv_retreat.py`): 3+ squares back 2.1 -> 1.8 (drefsante 1.9), ground given
  up 12.7 -> 11.0, ball held 73% either way; 1,000 games 261-268-471, 911-1308 (.395) v v5.44 (`k_bebt`) .403. Tried, not kept: `bpAlone`
  (bpEnd: a cost for finishing with nobody of ours next to the carrier and 2+ of theirs able to get at him - the owner's game, a run through
  the gap; `look/dbg/lone_run.py`: such runs 0.26 a game, ball gone 59%, drefsante 0.54): counting team-mates who could still get there as
  support changed nothing; strict (0.5) cut them to 0.16 but 750 games .374 v .409 - he held back and we scored less.
  v5.46: `bpDodge` 1 ON in brain x (bpEnd weighs dodges away for a marked carrier: success -> that square's bpLoss, failure -> bpFail 0.85;
  before, only staying and sure moves were weighed). `look/dbg/marked_opts.py` (marked at own turn start, 7+ out): we did nothing 23% (ball
  kept 31%), drefsante 11%; a 4+ dodge to a free square was there 95%. With it: nothing 17%, hand-offs 19 -> 25%, kept ~50% either way;
  1,000 games 270-244-486, 930-1306 (.392) v v5.45 (`k_cbt`) .395. Still open: with 3+ markers we do nothing 25% (drefsante blocks a marker
  with the carrier 30%, dodges 29%); and we are marked 2.8 times a game v 1.7-2.2 (prevention: where the carrier ends).
  v5.47: `bpBlk` 1 ON in brain x (bpEnd: a marked carrier weighs blocking a marker himself - fall -> bpFail, marker moved -> one fewer).
  Study: kept/scored 49 -> 56%; 1,000 games (seeds 910000+) 258-250-492, 929-1321 (.383) v v5.46 .392. Drift check (seeds 930000+, `k_d542`,
  `k_d546`, `look/dbg/k_chunks.sh` now takes SEED=): v5.42's settings (btOn/beAt/cbThreat/bpDodge 0) 263-284-453, 927-1288 (.405) v v5.46
  275-274-451, 924-1260 (.412) - the slide on seeds 910000+ (.409 -> .392 over v5.42-v5.46) was luck; over both seed sets level.
  Scoring from deep (21 Nov, after v5.47; `look/dbg/deep_ready.py`, `look/dbg/fwd_recv.py`): with the ball 11+ out we score that turn 3.3%
  (drefsante 8.6%); with an unmarked receiver in reach (within MA+2 of the end zone, within the carrier's MA+10) we score as often (23% v 20%)
  but have one at 11% of turn starts (31%) - at the end of our turn a receiver forward at 36% (drefsante 89-92%; still free at its next turn
  ~40% either side). drefsante carries with its Thrower 31% of those turns (ours: Catchers 50%) and scores 61 of 98 such touchdowns by a
  pass (ours 7-9). Tried, not kept (1,000 games each v v5.47 .383, seeds 910000+): `tpN` 2 .388 (receivers forward unchanged at 36%: nobody
  can reach a ready square with a sure move, so the cap isn't the limit); `tpRoute` 1 (everyone not yet ready steps towards it) .372, 64 more
  conceded; `tpRouteC` (Catchers only; code removed) .363, with tpN 2 .361 - forward 36 -> 43%, scored from 11+ 3.3 -> 4.3%, but more
  conceded; `qbN` 1 (Thrower as quarterback) stopped at 500 games .345 v .385, with tpRouteC .370. Players sent upfield cost the defence more
  than the scores they set up; drefsante's 89% must come with a sounder defence elsewhere. Reading (21 Nov): drefsante's blog
  (drefsante.blogspot.com, 2019-2025) - per-action success / Turnover chances, a priority order (safe first, ball actions first), TD search
  over run / hand-off / pass combinations; nothing on formations or weights. GrodBot's source is no longer in njustesen/botbowl.
  Testing (21 Nov): `nn/look/dbg/k_seq.py NAME 'AIP' --mode gain|notworse` - an early-stopping test (Wald's SPRT, blocks of 125, at most
  1,500 games) against a stored run of the release, not re-played each time. Default baseline v5.47 = `k_blk` + `k_b547` (3,000 games,
  .392; the 2,000 new games .396, k_blk's .383 was the low one). `gain` answers better / no gain, `notworse` not worse / worse, about 0.04
  apart; simulated (`--simulate`): an idea 0.04 worse is called in ~240 games, a level one ~650 (5% wrongly 'better'), a real +0.04 is found
  83%. Replayed over the deep-scoring runs it threw out each loser after 250-625 games (tpN 2, level, no verdict in 1,000). After a release:
  `--fixed 2000` builds the new baseline. Our tweaks' real differences are only ~0.01 (`look/dbg/metric_power.py`: true spread .011 v luck
  .014 per 1,000 games), so small gains stay out of reach - the test finds big wins and drops losers cheaply. `--metric td2` (TD difference
  capped at 2): ranks runs as score share does (correlation .99), ~20% fewer games; same verdicts on the replay, usually sooner. Repeatable
  games: the bridge seeds Math.random from each question and `evaluate.py` gives players fixed ids and seeds drefsante's dice and (patched
  jar, `drefsante/seeded/`) its player/team ids - our side now repeats exactly; drefsante still varies a little (thread timing?), and one
  difference shifts every later roll, so same-seed pairing gains nothing for now. `evaluate.py` prints each game's seed; `BB_ACTLOG=file`
  logs every action of both sides.
  Influence map (21 Nov, after v5.47; `nn/look/dbg/influence.py`): for each square, how soon each side gets a player there (moves, +3 a dodge,
  +3 to stand, over MA+2) and so who controls it. At the end of its own turns drefsante controls 54% of the pitch with as many players
  standing as us, we 44% (gap the same attacking, defending, loose ball); it stands ~1.2 squares further up in every phase, 43% of its
  standing players in contact v our 46%, and with the ball is spread wider (lengthwise sd 3.2 v 2.4). Tried in brain x (code in index.html,
  `imTimes`/`imValue`/`imPick`, switch `imW`, not released): formation moves count the control a square adds (imW per square) and players
  left over go where they add most. imW 0.5: our control 47 -> 56% (120-game study), but v the 3,000-game v5.47 baseline (.392) .288 after
  125 games (`k_seq`, no gain), 193 conceded; imW 0.1 .383 after 375 (no gain); imW 0.5 only without the ball (`imDef` 1) .320 after 125.
  Raw space control is a side effect of drefsante's shape, not what wins: chasing it pulls players off the screen and the carrier's paths.
  Next ideas: weight squares by relevance (their scoring routes - dpThreat's hot squares - in defence), or just stand further up.
  v5.48: `fwD` 2 ON in brain x (defending, screen / second line / deep / safeties two squares nearer their carrier; `look/dbg/depth.py`):
  players 3+ behind the ball 3.05 -> 2.49 (dref 2.40), mean place v ball -1.49 -> -1.38 (dref -0.7), deepest still 7.3 from our line
  (dref 9.0). `k_seq` (v v5.47 .392): fwD 2 .399 over 1,000 (no gain, level - released as asked, not worse); fwD 1 .363 after 375; fwD 2 +
  dpBack 0.02 .391 after 625. Baseline for v5.48: `k_fw2` + `k_b548` (3,000 games, .396; `k_seq.py`'s default).
  Scoring-route map (21 Nov, after v5.48; `influence.py` 'def_route'): their carrier's squares nearer our line within two turns, weighted
  by progress; we reach 91% (weighted) first, drefsante's defence 86%; less covered than usual -> conceded that turn 28% v 14% (dref 35% v
  7%). Tried as `imR` (formation squares and spare players by route value, defending only; code removed): route value 193 -> 227 in a
  120-game study, but `k_seq` v v5.48 .396: imW 0.1 .366 after 250, imW 0.3 .332 after 125 (no gain) - scored fewer, conceded the same.
  The one-turn route-cutting (dp1) already covers it; two turns ahead only pulls players off the counter-attack.
  Overnight auto-tuning (21-22 Nov; `nn/look/dbg/spsa.py`, SPSA over 18 weights/thresholds, 97 rounds of 72+72 games, ~14,000
  games, frozen v5.48): no gain. The rounds' own score share didn't rise (quarters .403 .409 .395 .399); the second-half average
  (dangerW 1.3->1.95, bpGain .03->.046, dpMin .1->.14, supW .5->.64, caGain .04->.056, btW 2->1.23, blkMin 1.5->1.24, blkTurn .17->.15,
  bkTurn .4->.46, bpEdge .15->.11; the rest within half a step) gave .390 after 625 in `k_seq` v .396 (`k_n1v`; NO GAIN). Most drift
  is the size of the noise (~0.5-1 step); dangerW (+2 steps, steadily) was the only one worth a test of its own: dangerW 1.95 alone
  (the carrier's fear of squares opponents can really reach, carrierScore) .388 after 375 in `k_seq` (`k_dw195`; NO GAIN). These
  values are flat near v5.48: the gains left aren't in re-weighting what brain x already does.
  drefsante's weaknesses (22 Nov; the owner: exploit it rather than copy it). Its rules, read from the jar's bytecode (`javap -c -p`
  on `be.drefsante.bloodbowl.ai.DrefsanteAI` / `UtilitiesAI`; no source in the zip): a fixed priority list per ball state, each step
  with a threshold. Defending: Blitz/block our carrier if P(no turnover) >= .88 (best knock-down chance among those) -> players next
  to the carrier by 99%-sure moves -> blocks next to the ball at .88 -> carrier Blitz at .65 -> mark our runners (only players within
  MA+2 of its end zone, not by the ball, by 95%-sure moves, its best blockers) -> emergency (.4/.3 carrier hits, throw team-mate) ONLY
  if our carrier can reach the end zone this turn -> its receivers forward to squares we can't reach -> cover the squares in front of
  our carrier -> carrier at .5. Every branch ends moving players away from stronger ones, then fouls. Set-ups nearly fixed
  (`FixedSetupTeam`): kicking, 3 on the line incl. a Catcher, the rest 2-3 back; receiving, 9 on the line, only Thrower + a
  Lineman ~6 from its end zone. Kick placement random. Games (study_fw2, 120, v5.48; `nn/look/dbg/td_how.py`, `td_drive.py`,
  `drives.py`, `strips.py`, `ready_cmp.py`): touchdowns 164-108; we receive -> we score 27%, it 26%; it receives -> it 45%, we 17%.
  Both lose a held ball in ~31% of the other's turns and block carriers equally (400 v 374); after a loss it scores 28%, we 17%.
  Per own turn with the ball we score 17%, it 19%. Our kicks: touchback 21% (46 of 214; it then scores 46%) - we aim at y 3-4 / 10-11,
  and land 6-7 from its end zone, where its two deep players stand; landing 4+ from its nearest player (28 drives) it scored 29%, we 32%.
  v5.49 (the owner: no touchbacks, and hit its line-of-scrimmage Catcher): `kkOn` 1 (`kickPick`: each target square over the 48
  deviations + the bounce, BotBowl's LandKick/Bounce; touchback cost `kkTb` 3, else worse the nearer its players; at cost 1 it aimed
  at the square before its end zone and 33% went out, `nn/look/dbg/kick_model.py`) -> the middle of its half, touchbacks 21% -> 8%,
  it scores on its receiving drives 45% -> 40%, we 17% -> 20% (study_kk2, `nn/look/dbg/kick_cmp.py`). `losHit` 1 (`losHit`, receiving,
  after its set-up: our best hitter swapped onto our line next to its softest line player). BotBowl's Human Catcher is ST 3, so the 2
  dice come from our line's assist (we already blocked it on 2 dice on our first turn 156/170, mostly a Blitzer brought in by the
  Blitz, 76% down); now a Blitzer stands by it 149 times, 81% down, our Blitz free. Our receiving drives unchanged (25% v 24%).
  `k_seq` v .396: .398 over 1,000 (`k_kk1`; NO GAIN, then NOT WORSE) - released, as asked. 12 all-races jsdom matches: no page errors.
  v5.50 (the owner: our own take on dodging its carrier Blitz, not its rules): `sp1` 1 + `spW` 2 (`spRisk`, used through `bpRisk` by
  bpEnd, bpDodge, bpBlk, bpFindHits, bpMovePlan in place of bpLoss(bpCount)): the chance our carrier goes down next turn - each of its
  players' best route to a free square next to him (dodges/Rushes in the odds), his dice there (free helpers next to the carrier + its
  free players able to step in with sure moves, v our helpers by that square), skills, one Blitz + plain blocks (spL 0.6), spBase 0.05.
  Why: by the dice once its helpers step in (carrier_dice.py, study_kk2) our carrier in our half is lost 62% at 2 dice, 42% 1 die, 17%
  dice against, 10% no hit - and only 10% of turns were dice against. Studies on study_kk2's seeds (120 games): spW 1 (study_sp1)
  dice against 10% -> 26% but no hit 47% -> 36%, ball kept through its turn 67% (v 68%), .362; spW 2 (study_sp2) 70%, our receiving
  drives score 32% (24%), .438. `k_seq` (`k_sp2`): NO GAIN after 375 (.381), NOT WORSE after 1,000 (.390 v .396) - released, as asked.
  Calibration (23 Nov, not kept): spRisk ported to Python (`nn/look/dbg/sp_calib.py`, 2,276 drefsante turns with our carrier standing,
  study_kk2/sp1/sp2) is already about right from .5 up (.53 -> lost .52, .74 -> .75; both halves), too high below (.14 -> .08, .25 -> .15,
  .34 -> .27) and on the sideline (.73 -> .42, 45 turns; a push off the pitch counted as sure). The "19% v 10%" above was carrier_dice's
  cruder tiers, not the model. `spCal` (a table to the real rates + sideline pushes at 0.3) only nudged the Brier score (.143 -> .140) and
  in the 120-game study on the same seeds (study_cal) kept the ball 68% (v5.50 70%), .346 (v5.50 .438, v5.49 .383): lower mid-range risk
  lets the carrier swap safety for ground again. Code removed. The lever left is the safety-v-ground weight (spW: only 1 and 2 tried).
  spW 3 (23 Nov, study_w3, same seeds): ball kept 68%, touchdowns 88-159, .342 - no safer and scoring less; spW 2 stays. (v5.50's own
  study, .438, was a lucky run: k_seq gave .390.) spRisk looks done: right numbers, weight tried at 1/2/3.
  Receiving drives in stages (23 Nov, `nn/look/dbg/drive_funnel.py`, 480 games study_kk2/sp2/cal/w3; us v drefsante receiving):
  scored 25% v 39%; kickers scored 27% v 19%; half ended with the receivers holding it 22% v 14% of drives (13 squares out); Turnover in
  own 1st turn 27% v 18%; ball lost in the kickers' turn 25% v 29% (we keep it as well - we just face more turns); gain per own turn with
  the ball 2.6 v 3.2 squares, none at all in 48% v 30% (53% v 25% with 4+ turns left - we stall early). Last turn of a half, carrier
  within his Move: scored 81% (55/68; the misses all marked). `bpEsc` (not kept; code in `nn/look/dbg/esc_code.js`): bpEnd weighs the
  squares ahead with up to 2 free team-mates first stepping (sure moves) to where they cut spRisk most, so the escort goes up first.
  Study (study_esc, same seeds): gain per turn 2.4 -> 3.1, stalls 50% -> 43%, model risk at its turn start .313 -> .318, but scored
  27% of drives (v5.50 study 32%), .396. `k_seq` (`k_esc1`): NO GAIN after 375 (.373). Faster alone doesn't score more.
  First turn after receiving: Turnover 27% v 18%, the difference mostly pup1 throws after the pick-up (fumbles 3.7%, failed catches 1.7%,
  other 2.1%; drefsante ~0) and blocks before it (8.3% v 6.1%). Our Thrower set up ON our line (11.9 from our end line; drefsante 6.0),
  Catchers took the deep spots (same agility, more Move): pick-ups Catcher 344 / Thrower 285 of 1,008; 209 first-turn passes, 38% of
  those turns a Turnover (`nn/look/dbg/recv_first.py`). drefsante's kicks come to rest nearest, on average, to 6 from our end line,
  middle row (3.7 away, 96% within 6). v5.70 (the owner: the Thrower should fetch the ball and do the throwing, near where it lands):
  `thDeep` 1 (`thDeep`, after losHit: best ball handler to that square; off the line first, the sturdiest off-line player taking his
  line spot - the first version looked only off the line and did nothing) + `pupKick` 1 (no pup1 on the turn after their kick-off: ball
  loose in our half, at most one of theirs over halfway). study_th2: Thrower 6.0 out, 140 of 164 pick-ups, no first-turn throws, ball
  ours after our 1st turn 77% -> 81%, Turnover 24% -> 22%, drives scored 26%. `k_seq` (`k_th1`): NO GAIN after 500 (.380), NOT WORSE
  after 1,125 (.393 v .396) - released, as asked. Drives still run out: 53% of our non-scoring drives end with the ball ours.
  Why drives stall (23 Nov, after v5.70; `nn/look/dbg/score_chance.py`, `mark_how.py`): a ready runner for a hand-off as often as
  drefsante (10% of turns with the ball, scored 28% v 33%), but our carrier (7+ out, held through its turn) is marked at our next turn
  72% (drefsante's 46%), by 1.36 markers (0.72): 0.54 a turn had blocked a guard next to him and followed up into the gap (2 dice 95%,
  ~3 a game, guard down 59%, follow-up 79%), 0.80 walked in (hardly any dodges). We hit its carrier's guards 1.2 a game and follow up 7%
  (`followUp`: only into a square with no more tackle zones than his own). By cage size, marked next turn / ball kept, us v drefsante:
  0 next to him 30%/47% v 23%/56%; 2: 55%/71% v 44%/75%; 4+: 76%/93% v 43%/99%. `spMk` (not kept): spRisk + the chance he's marked
  next turn (a sure walk-in, or a 2-dice block moving a guard): 0.2 marked 72% (no change), .404; 0.6 69%, .338, its drives 48%.
  Shielding the guards costs more than it saves. Next idea: do it to drefsante - follow up next to its carrier (its drives 39%).
  `fuCar` (not kept, the owner asked to try it): `followUp` steps into a vacated square next to their standing carrier (unless onto
  the sideline). study_fu: our follow-ups by its carrier 3% -> 74%, its carrier marked after our turn 46% -> 52%, but we hit its
  guards only ~1.2 a game (it hits ours ~3) and its drives still scored 41% (39%); .421. `k_seq` (`k_fu1`): NO GAIN after 500 (.385),
  WORSE after 875 (.361) - the follower is left in among its players. Both marking-war ideas (spMk, fuCar) failed.
  After the ball changes hands (23 Nov, `nn/look/dbg/turnover_spell.py`, 720 games): scored within the next 2 turns us 12% v drefsante
  19%; ball 7-12 out 24% v 35% (secured that turn 37% v 58%), 13-18 10% v 17%, 19+ 9% v 14%. A ready runner (unmarked, within Move + 2)
  at the moment: us 8% v 28%, players behind all of theirs 0.08 v 0.34; drefsante scores 32% with 2+ ready, 11% with none (its rule:
  receivers forward to squares we can't reach while defending). `olN` 1 (not kept; patch in `nn/look/dbg/patch_outlet.py`): while
  they hold the ball 10+ from scoring, our quickest free player steps (sure move) to within his Move + 2 of their end zone, fewest of
  theirs able to reach him, before the formation. study_ol: ready runner at our defensive turn starts 26%, but our counters scored
  10% (9%), its receiving drives 39% -> 49%, .304 - one defender fewer costs far more. No full test.
  Who carries (v5.70 study): Linemen 22% of turns with the ball for both sides. Ours by position: Thrower 39% (in our half 77%, kept
  57%), Catcher 30%, Blitzer 9%, Lineman 22% (kept 49%); drefsante's Thrower 45% (in its half 52%, kept 63%), Lineman kept 60%. Our
  Thrower in our half already hands off 27% of turns (drefsante 7%), passes 22% (21%), gains 4.1 v 3.2 - but starts marked 65% v 32%.
  Where the ball slows (360 games): 14-18 out is 47% of our turns with it (drefsante 34%), marked there 72%; free there we gain 2.9 v
  4.0; free 9-13 out 4% of our turns v 16%. `bpProg` 0.2 (study_pg2, v5.50's risk model): gain 3.0 -> 3.3, drives scored 28% (26%),
  marked still 72%, .367 (v5.70 .388). Not kept. Speed-ups tried so far (escort, bpProg, spW 1) all fail to turn into wins.
  Ideas from CLAW Blood Bowl's articles (clawbloodbowl.uk, 25 Nov; the owner found it): based cage corners - ours as often as
  drefsante's (31% v 33% of end-of-turn positions; it reaches our guards by Blitz 739 v Block 339). Gates (`nn/look/dbg/gates.py`):
  our screens leave more (one unmodified dodge gives its free carrier 0.41-0.46 extra squares, 3+ in 5-8% of turns; its screens give
  ours 0.17-0.27, 1-2%) but drefsante doesn't take them (only 99%-sure moves). Deeper kicks (`kick_deep.py`): our aim is already 6
  from its end line, the limit - one square deeper triples touchbacks (2.5% -> 8.6%), and it keeps its Thrower and a Lineman there.
  Secure the Ball: used when it beats a pick-up (rarely, with the Sure Hands Thrower); pick-ups fail ~44% of attempts (it ~40%).
  `recOn` (recovery player, not kept; patch `nn/look/dbg/patch_recover.py`): carrier exposed (spRisk >= 0.35, < 2 team-mates within 2)
  -> a free player 2 from him covering the bounce squares. study_rec .392 (.388); its scoring after taking the ball 19% (15%). No gain.
  New baseline (25 Nov): v5.70 = `k_th1` + `k_b570` (3,000 games, ~.386; k_b570 alone 1,875 games .382) - pass `--base k_th1 k_b570`.
  Re-rolls (`nn/look/dbg/rr_use.py`): we use 4.6 of 6 a game, 2.5 on block dice; drefsante 5.7, 4.3. Blocks: 36.8 v 44.5 a game, the
  extra mostly 1-die blocks (6.3 v 2.9). `rrKd` (not kept; `nn/look/dbg/rrkd.diff`): re-roll a no-knock-down block near the ball (or
  next to our carrier) when re-rolls are spare (rr - 1 > turns left / rrKdD). rrKdD 2: barely fires (4.62 -> 4.69). rrKdD 6, radius 4:
  5.25 a game, 3.2 on blocks, study .388 (.412), k_seq .372 after 375 games: no gain. More re-rolls on blocks isn't the lever.
  1-die block targets (`nn/look/dbg/block_targets.py`, 600 games; the owner asked): drefsante 6.8 a game v our 2.7. Its extra is mostly
  "elsewhere" (2.9 v 0.8; 55% its last action of the turn), near a loose ball (0.64 v 0.10) and players ahead of its own carrier (0.92 v
  0.38, no Blitz, half its last action). It re-rolls ~20% of every kind (even "elsewhere"), falls 18% (us 12%). Ours are about the
  carrier: 0.73 a game, 90% Blitz, re-rolled 53% (its 1.00, 68% Blitz, 36%). Plain end-of-turn volume was tried twice (lateTurn, bk1): worse/level.
  `tg1` (not kept; `nn/look/dbg/tg1.diff`): end-of-turn 1-die blocks allowed (looser lateWorth bars, counted double) on a target by a loose
  ball or in front of our carrier: in-front 0.38 -> 1.25 a game, loose ball 0.10 -> 0.25 (rare at our turn's end); study .413 (.412),
  k_seq .364 after 250 games: no gain. Third end-of-turn 1-die block idea to fail - leave that area alone.
  Last turns of a half (`nn/look/dbg/last_turns.py`, `last_how.py`, 720 games): in its last turn with the ball but no walk-in (a quarter
  of half-ends) drefsante scored 26%, we 12%; from 14+ out it threw in 71% of them (24% scored), we 17% (8%). Our throws only went to
  team-mates who could already run in. v5.73 `lr1` (ON): the turn before the last, up to 2 (`lrN`) quick receivers go where they can
  reach the end zone next turn (deep1, looser: any carrier threat, any distance from him); the last turn, `lastRunPlan` sends one into
  the end zone and the carrier throws to him (lrMove 50, lrBar 0.08). Last-turn too-far scoring 12% -> 18% (study_lr2), turn 7 too-far
  scored by half time 25% -> 32%; k_seq gain: no gain (.382/500), notworse: NOT WORSE .385 over 750 (k_lr1). The first try, the
  last-turn run alone, did nothing: no receiver could reach the end zone (counters in a jsdom debug copy).
  Going for it earlier (owner: score as many as possible, don't stall; not kept, `nn/look/dbg/gofrom.diff`): `goFrom` T = the scoring
  step plays as on the last turn from turn T (low run/throw/chain bars, no holding back, egclear, lr1's run-in; lr1's receivers the
  turn before). Studies (120 games, v5.73 .405, TDs 106-156): goFrom 6 .412 (107-153); goFrom 1 .374 (104-174 - no more scored,
  ~18 more conceded: failed tries hand dref the ball). k_seq goFrom 6: .377 after 500, no gain (lr1 alone was .382 at 500).
  Defending their last turn (`nn/look/dbg/last_def.py`, 960 games): what decides drefsante's last turn with the ball too far is a free
  receiver (standing, unmarked, within Move + 2 of the end zone): it starts with none 46% of the time (scores 11%), with one 47% (34%).
  drefsante leaves us none 79% of the time (we score 5%; with one 41%) and marks our carrier 74% (we its 50%); our turn before cuts
  its free receivers 0.97 -> 0.63, its turn before ours 0.50 -> 0.23. `ld1` (not kept, `nn/look/dbg/ld1.diff`): the turn before their
  last, dp1's sure threat-cutting moves unlimited (ldN 8, ldMin 0.03, ldGain 0.02) and their carrier allowed 3 squares' move before
  the throw. Free receivers left unchanged (0.60); study .460 (luck: conceded 156 -> 128), k_seq .350 after 250: no gain, maybe worse.
  `lm1` (not kept, `nn/look/dbg/lm1.diff`): def2's marking (lmN 3, any distance) + cd1's lane-closing (lmCd 2) only on our turn before
  their last. It works on the board - its free receivers after our turn 0.60 -> 0.31, none at its last-turn start 46% -> 76%, its
  scoring there 26% -> 18% (study_lm, .405 level) - but k_seq: no gain (.372/500), notworse TOO CLOSE after 1,500 (.362, -1.8 SE, likely
  worse). lmOwn (only when ours is our last turn too) study .365 (100-174). Covering receivers keeps failing to win games (def2, cd1, lm1).
  Crowd pushes (25 Nov, the owner asked; `nn/look/dbg/crowd.py`): ours go into the crowd 0.38 a game, drefsante's 0.05. Not because
  we stand on the edge more (ours on the sideline rows at its turn start 0.13 a turn, its at ours 0.10) but because it goes for them:
  it blocks 0.93 of ours there a game, 40% go in; we block 0.22 of its. The victims: 124 of 137 already on the edge when its turn
  starts, nearly all marked there (free ones 0.006 a game) - and 105 of 134 already marked on the edge at the START of our turn
  (65 standing, 40 down - we stood them up in place). `sl1` (not kept, `nn/look/dbg/sl1.diff`): slDown (a marked player down on
  the sideline stays down: can't be blocked), slBlk (a marked one standing there blocks his marker at the end of the turn if we
  choose the dice, pTurn <= .12), slFree (free ones step off; off by default - they hardly ever get pushed). Note: in BotBowl the
  bridge calls `choose()` per decision, so hooks in the game's turn loop (`turnKey` driver) never run there - put them in choose().
  slDown worked (stood-up-then-pushed 13 -> 7 in 120 games) but crowd pushes didn't fall (0.31 v5.73 study, 0.37-0.50 the tries)
  and the studies were level to worse (.410, .376 v .405). Small stakes (~0.3 players a game for one drive): leave it.
  Team play within a turn (25 Nov, the owner asked: does drefsante play to a shared plan?). `nn/look/drefstudy.py --acts` now keeps the
  board before and after every player action; `nn/look/dbg/team_plan.py` links each action to an earlier team-mate's this turn (assist:
  a block helped by someone who moved next to the defender first; freed: marked at the turn start, free after a block on the marker;
  lane: ends free on a square a block cleared; ball: hand-off/pass chains; escort: follows the carrier; gang: second block on a
  defender). 120 games v5.73 (study_acts): linked 30% of drefsante's actions, 28% of ours - no overall gap. The gap is in defence:
  drefsante's turns without the ball 28% linked v ours 21%; it moves a player in and then blocks with his help 10.1 a game v our
  7.1 (1.5 v 1.1 a turn), blocks 2.8 a turn there v 2.2; and it frees a player with a block and then Blitzes with him 2.9 a game v 1.3.
  With the ball we're level (36% v 32%; we clear lanes more, 2.0 v 1.1, it escorts the carrier more, 1.6 v 0.7).
  `da1` (not kept, `nn/look/dbg/da1.diff`): defending, a free player makes a sure move next to an opponent one of ours already marks
  when that gives us the block dice (gain in knock-down chance >= daGain, x3 their carrier, x1.5 within 2 of him), the block straight
  after (daNext), daN 2 a turn. jsdom: ~3 a match at daGain 0.08 (0.2: almost never - most helps add ~0.1). BotBowl studies (--acts):
  set-up blocks on defence unchanged (7.1 -> 7.0 a game: the follow-up block mostly doesn't happen through the bridge - not traced),
  score .365 (daGain 0.2) and .333 (0.08) v .419 on the same seeds. Dropped.
  Bridge audit (20 Nov, after v5.46; the owner asked after the pick-up bug): the bot's `BB_PLANLOG=file` logs each plan and what BotBowl then
  did with that player; `nn/look/dbg/plan_check.py` compares. 60 games (6,683 plans): every move not stopped by a failed roll ended on the
  planned square (4,196), every block hit its target (1,272), blitzes blocked (769 of 770: one stood up and had too little MA), hand-offs,
  passes and fouls were made, pick-ups carried on (85; 25 stopped on the ball - 17 with no MA left). Fallbacks over 3,000 games: 54 blitz
  targets, 4 passes. runPlan's extras the bridge lacks only touch Bloodlust (feedPick/feedMove) and Squig Herders (herdPick). Kick-off Charge
  and Quick Snap: the bot ends them at once, but BotBowl's ProcBot answers the kick-off player selection with SELECT_NONE for drefsante too, so
  in BotBowl neither side gets them (the game's AI does play a Charge; using them in BotBowl would be a small edge, not a fix).
  Fresh study of v5.42: `look/dref/study_v542.jsonl` (300 games, seeds 760000+), report `rep_study_v542.txt`.
  Bridge plumbing (tools only, 20 Nov): one question went unanswered and hung a run for 5 hours (Node idle), and ~20 games ended "bad JSON".
  `bludbowl_bot.py` now sends UTF-8 with plain newlines (text mode on Windows sent CR LF and read answers as cp1252), numbers each question
  (Node echoes `id`; stray or late lines are skipped and printed), gives up after `BB_BRIDGE_TIMEOUT` (120 s) and asks once more on a fresh
  Node (counted in `fallbacks` as "bridge restarted"); `bridge-server.js` prints any line it can't read to stderr. The cause of the hang is
  not known - if "bridge restarted" or "could not read question" shows up, those lines are the clue.
  Study files: `nn/look/dref/study_{pos,aa,x1,x1b}.jsonl`, reports `rep_*.txt`. Not doing for now: the special-action
  skills (Stab, Gaze, Breathe Fire) for other races.

## Recently done (newest first)
- **v7.24 (21 Dec): movement squares only on your own moves** (owner's ask, all modes). `ownMover()` (next to MSQ) gates MSQ.draw and drawPlan by
  the selected player's team (not whose turn it is: On the Ball). Pass range shading isn't gated. Tests: own-turn-squares.js, net-live.js.
- **Softer Zones squares + red Blitz box (v7.21, 20 Dec).** MSQ `zone()`: no ink/colour border lines, a soft 3-pass fade per edge
  (one path per colour); `blitzBox` draws a red box on the Blitz target in every style (zone skips edges round it).
- **v7.22: Blitz target is one tap; switch until the first step.** pitchPick `instant`; `blitzRetarget` in handleGridClick (blitzTgt.from =
  where the Blitz was declared). FLIVE: `blitzTo` / `reBlitz` / `blitzSwitch` / `reBlitzGo` (call off with declare(null), declare again, send the new target).
- **v7.20: pitch taps during any pitchPick were dropped** (canvas click returned on MODES.LOCKED, which pitchPick sets); fixed. Tests that
  call handleGridClick directly miss this kind of bug: tap the canvas for real (VIEW.out + camera, as blitz-target.js does).
- **v7.19: FFB matches use the same Blitz target pick** (FLIVE `blitzPick`: pitchPick tagged `.ffb`, closed by `blitzPickOff` when the
  turn mode moves on; handleGridClick checks pitchPickTap before FLIVE.tap). FFB cancels a target pick by `targetSelected` with the
  acting player's own id. Gaze target still uses the old unit-panel Cancel (doneWithPlayer), which likely leaves FFB waiting too.
- **v7.18: a Blitz names its target first in normal games** (Ivan's ask; FUMBBL matches already did). `pickBlitzTarget` (pitchPick
  banner) runs before the declaration; `p.blitzTgt = { id, at: actStamp() }`, read by `blitzTarget(p)`; `getValidBlocks` keeps only
  that target in a Blitz; `aiMark` gives a coach's own Blitz target the red glow. The computer: runPlan sets `state.aiBlitzTgt` from
  plan.target (drefsante's later target choice in drOn2 overrides it: its bots don't name one first). Tests: blitz-target.js, net-live.js 4c.
- **v6.97: set-up in FFB matches (Live now > Play) works like the game's own** (owner's ask after his first match on the VPS):
  eleven placed to start, tap to move / swap, reserves from the dugout, max 11, the checks before Done, the Formations box (FORMS
  `setExt`), the game's set-up and kick-off shading, movement squares via `MSQ` and drawPlan-style routes (`reach` in FLIVE).
  Gotcha: benching must use a free box square (`[-1, y]`), FFB refuses a taken one. Test: `tools/ffb-test/setup-test.js`.
  In a cloud session cdn.tailwindcss.com is blocked: build a Tailwind file (`npx tailwindcss@3 --content index.html`) for `TW_CSS=`.
- **v6.90: Pitch direction (Across / Up and down / Auto) in Settings, and half time no longer says the teams swap ends.** `VIEW` in
  index.html; check `tools/ui-tests/pitch-vert.js`. v6.91: labelled squares, cheerleaders, medics/fans, end boards fixed; setting is a
  cycling button. Replay close-ups keep their own across stage (owner: fine). Small dugout labels read along the strip.
- **17 Dec: BludBowl's AI coaches on the FFB test server** (`tools/ffb-test/ai-coach.js`, no game change: it runs `AI.bridge`
  through `tools/bridge-server.js` and translates FFB's model, dialogs and turn modes). Beat the robot 4-0 and BludBowl's own play
  screen (`OPP=ai node tools/ffb-test/play-test.js`) 3-0 and 4-0; ~22-40 ms an AI question, a match ~5-9 min at the test's pace.
  Gotchas: `clientUseApothecary` with `apothecaryType: null` is silently ignored (leave it out); score is `teamResultSetScore`
  (key home/away). Not tried: the AI on special actions (Stab etc.), which it chooses only if the bridge offers them.
- **v6.89: FFB matches: dice as in our own matches + the block clash** (`FP_WIN` in FREP's `rollWin`; hurt fx carry `ar`/`ir`
  for `DICEFX.toast`; `FREP.live.player(ffbId)` gives the viewer's player for `clashSetup`/`clashPlay`; FREP's `tick` waits while
  `body.fp-bw`). DICEFX.diceLive allows `frep-on` when `fp-on`.
- **v6.87: FFB matches: your block dice in the game's block window** (`P.bwShow` / `bwClose` in FLIVE; `body.fp-on` turns the
  window's taps and the dice sound back on inside the replay viewer). The clash picture stays hidden there (it needs the game's own
  players). v6.88 did the rest of his 17 Dec asks: rolling dice in FREP's roll windows while coaching (`rollWin`, `body.fp-on`),
  `FREP.live.catchUp` waits for a playing close-up, `body.fp-bw` keeps FREP from clearing your block window.
- **v6.86: FFB test-server play covers the missing actions** (inducements, Star Players, jumps, special actions, bombs, Throw
  Team-mate, passes to a square, Hail Mary, rarer turn modes and dialogs). `TEAM=teamGoblinKalimar node tools/ffb-test/play-test.js`.
  Not exercised live yet: Stab (the Dark Elf assassins never got next to anyone), Vomit / Breathe Fire / Gaze / Punt (no test team
  has them), wizards, multiple block, Star Player pairs. Owner's next asks (17 Dec): our block window with the rolling dice and
  sound for your own blocks in FFB matches, animated dice for other rolls, let pass close-ups finish before your move. He also
  asked about hosting the FFB server: told him a phone (Termux) is possible but fiddly, a small VPS with Caddy for wss is neatest;
  waiting for him to pick a provider before writing a setup script.
- **v6.85: play a match on an FFB server (Live now > Play a match; `FLIVE` player mode, its `P` module).** Stage 2 of the
  owner's FUMBBL idea. Test servers only (fumbbl.com refused until the admins agree; the note to them is in the write-up, not sent).
  Whole matches v a robot run in `tools/ffb-test/play-test.js`; protocol notes and what's missing in `tools/ffb-test/README.md`.
  Next ideas: our own AI as the other coach on the test server (a proper opponent), inducements, leaps and special actions.
- **v6.84: menus fit more screens** (a player reported "some issues on the menu", no details). Checked every main-menu screen at
  20+ sizes. Fixed: main menu's last buttons below the fold on laptops / 1024x768 / 360x640 (two columns now for landscape up to
  820px tall, slimmer buttons on short portrait phones); header full-screen button pinned top-right (`.pg-head > .fsc-btn`);
  Classic title cut off on the menu. `tools/ui-tests/menu-fit.js`. Not checked: Android's own system text size (can't emulate here),
  in-match menus. If the player reports more, ask for device + screenshot.
- **v6.83: watch a match live from an FFB server (I Like to Watch > Live now; `FLIVE`, `FREP.live`).** Stage 1 of the owner's
  "play FUMBBL games in our app" idea (research write-up: Claude Doc "Playing FUMBBL matches in BludBowl"). Watching only; built and
  tested on our own FFB server in standalone mode with two robot coaches (`tools/ffb-test/`, README there). FUMBBL's own server waits
  for its admins' OK (a draft note to them is in the doc; the owner hasn't sent it yet). Open: FUMBBL's wss address (22224 in 2019,
  unconfirmed), whether their API gives a web page a login key (Get a key is untested). Next stage: playing (setup, turns, dialogs)
  against the test server; the robots in tools/ffb-test show the commands needed.
- 13 Dec, v6.82: roll/re-roll/question pop-ups fit landscape phones (two-column re-roll window, capped zoom, pinned buttons;
  `tools/ui-tests/roll-fit.js`). Note: `dice.js` has one stale check (in-match Settings expects 14 rows, now 19).
- 13 Dec, v6.73: jump over a fallen player in a planned route now arcs over him with a green J, drawn over the players (it went
  under his sprite with a D before); the Jump button leaves out squares the jump doesn't help with. Leap and Pogo checked too
  (odds, routes, arc). v6.74: the owner picked Painted tiles + Zones (setting, Classic kept) + a Square strength slider, now live (`MSQ`). Demo
  https://claude.ai/artifact/HMMyf5Q7EeJ6VVQwaC35CE (Current, Painted tiles, Zone outline, Studs, Team glow, Odds heat; source in
  project files move-squares/). Open question: Very Long Legs gives +1 to every jump even with nobody
  marking (BB2020 wording was "reduce negative modifiers by 1, to a minimum of -1"); left as is.
- 13 Dec, v6.68: three exhibition saves (oldest replaced; `SAVE.ensureSlot`, `state.saveSlot`) and a Save & exit menu
  (Save and exit / Exit without saving / Keep playing). v6.69: the Continue match card is a swipeable carousel. v6.70-6.71: "Nothing is saved yet" mid-match was the dice sound's 6 s tidy-up timer counting in CLOCK.pending() (fixed: CLOCK.bg for timers that aren't the match's); v6.72: also PeerJS's 5 s presence heartbeat (anyone with online friends) - CLOCK.pending() now ignores timers of 4 s+. Headless tests have no sound: test saving with audio on (`--autoplay-policy=no-user-gesture-required`). Check: `tools/ui-tests/saves.js`.
- 13 Dec, v6.62: two real online games (two tabs through the lobby + NET link) to check v6.46-6.60. Everything worked on both
  screens except skill pop-ups on the guest (fixed). Check: `tools/ui-tests/net-live.js`. The two small things seen (host's camera
  sliding during the guest's rolls; Use Team Re-roll showing on the guest while dice tumble) fixed in v6.65.
- **Menu colours (v6.59, 13 Dec).** The owner picked "Red v Blue" from five menu-theme prototypes (demo:
  https://claude.ai/artifact/EoEr3n3kp5Xv8R9eosYtbn; other themes there: Leather Trim, Face Mask, Pitch & Chalk, Painted,
  Matchday Programme). In the game: `SKIN` (Settings > Menu colours: Random default, five pairs, own pair, Classic; Team colours
  in a match). Random must stay fixed while the game is open (owner's ask). Covered so far: title, main menu, Settings,
  Exhibition, save pop-ups, What's new, in-match top bar/unit panel/End Turn/roll dialog. v6.60 extended it to every other screen and pop-up
  (pages, hubs, Team Builder, Help, modals, drop-downs). New screens should get `[data-skin=rivals]` rules too.
  v6.63/6.64: Exhibition options wrapped in `#ex-box` and Settings rows joined (a dark see-through framed card of label/choice rows; owner found the screen busy).
  v6.66: all main-menu screens are full pages with a sticky header (.mp-head/.pg-head), menu without descriptions, only the buttons scroll.
  v6.67: in-match look live (scoreboard slabs, charcoal panels, --u/--tm, log data-tm stripes, sweep banner, SVG-mask top-bar icons), slim saved-match strip.
- **Match intro (v6.56, 13 Dec).** Lit-up VSINTRO with banners and `introMusic`, also in two-device play; signed off from the demo
  (tools/cheerleaders/intro.js + build-intro-demo.js). Check: tools/ui-tests/match-intro.js.
- v6.55: painted target squares (block/pass/hand-off with range tabs, Hit and Run, spell blast). Checks: player-marks fixed (test bug);
  chain-block and leap-route are timing-flaky (pass on re-run); replays.js fixed 13 Dec (it pressed Start Match every second, which
  restarted the match, so the throw was staged before kick-off; now presses it once and waits for team 0's first turn). Passes.
- v6.54: Human second kit (`AWAY_KIT.human`, also used by Humans (classic)) is now red with white lettering, not white/blue.
- v6.58: half-time show + full-time celebrations in two-device play (NET 'show', guest quiet, full time seeded).
- v6.57: half-time show 9 bars (~14 s): one-bar shots, 3-bar pyramid fading to black. v6.53: cut from 16 to 11 bars (~18 s; shots wide 2 / close 1 / pan 2 / tilt 2 bars, `SHOTS` [name, bars]); music
  ~8 dB louder (it measured ~10 dB under the effects); Music / Effects volume sliders in Settings (0-150%). Demo page refreshed by
  `tools/cheerleaders/build-halftime-demo.js`. The match intro (lit-up players, cheerleaders) is another job.
- v6.52: painted pitch marks (`paintArrow`, `paintSquare`, `paintBadge`, labels over players via `markQ`) for scatters, routes,
  interception, pushes, push/follow-up squares, Ball & Chain, kick-off landing, replay target. Prototype (owner's pick: Painted):
  https://claude.ai/artifact/9Sk6rke1cMwP8yRdmxynnJ. Not done: thin outlines on block/pass/hand-off targets and the spell blast box.

- v6.51: "Undo move" (owner asked): while no dice have been rolled in the action, a player who moved / stood up goes back to
  their start square and can pick another action (`UNDO`, snapshot taken as a moving action is picked; `rollsMade` counts every
  d6; `starSpend`/`dmUse` end it). Not offered to the computer. `tools/ui-tests/undo-move.js`. Not yet tried on two devices.
- v6.50: PASSFX ball lands in the catcher's / interceptor's hands (owner asked): flights take `hand: [[player, t0, t1]]` and
  `drawBall` slides the ball on screen to `handAt(p)` (the same spot as a held ball); `tools/ui-tests/pass-catch.js` checks it.
- v6.49: scatter marks now include the ball's final bounce (`scatterBall` adds a "B" hop when it carries on from the last mark),
  so they end where the ball stops; before, the ball always finished one square from the last mark.
- 12 Dec, v6.48: Sure Hands / Sure Feet re-roll pops too (owner asked), own pop colours for the five.
- 12 Dec, v6.47 (owner's batch): two-device dice animation (DICEFX tray steps go host -> guest as 'dfx' messages; anything marked
  `data-own` in a mirrored panel is sent empty and the guest puts its own copy back: NET `plainHtml`/`ownPlace`; also the TD cheer
  canvas, which went as a JPEG = black box). DICEFX.live() still blocks the shows online; dice use diceLive(). Dodge/Catch/Pass pops on
  a working skill re-roll; block window skill tags tappable, ST shown as base+assists, red glow on dice that knock the chooser's own
  player down (`dieHurts`, Wrestle's both down excluded); bottom dugout cheerleaders drawn in STADIUM.drawFront. Tested with ?nettest two
  tabs (tailwind CDN is blocked in the cloud: route cdn.tailwindcss.com to `npm pack @tailwindcss/browser` for screenshots).
- 12 Dec, v6.46: two-device match, the joiner landed back on the Online screen when the host started (the Online hub, opened under the
  lobby, has the same z-index as #ex-ind and comes later in the page, so it covered the inducements and the pitch). NET now calls
  ONLINE.close() when the shopping or the match starts (host start(), guest 'shop'/'start'). Checked with ?nettest two tabs.
- 11 Dec, cc1 confirmed on fresh seeds (owner: "let's confirm the cage change with new seeds"). Seeds 930000+ (unused by tests), frozen_v640.html:
  without cc1 (k_x7cc0n, cc1 0): won 270 drew 185 lost 295, touchdowns 851-872, .483; with it, paired (k_x7cc1n): won 276 drew 178 lost 296,
  843-872, .487, +0.003 +- 0.018. So the first test's +0.023 (.523, seeds 910000+) was mostly luck; both runs together about +0.013 +- 0.012 -
  level, kept (coach-like, not worse). On these seeds brain x is a little under drefsante (.483-.487): seed sets differ (930000+ ran low for
  v5.38 too). For new paired tests on 930000+: `--seed 930000 --pair k_x7cc0n k_x7cc1n`.
- 10-11 Dec, middle grounds on v6.40 (owner: a lighter screen; "move one player at least to where [the receiver] will end up"; and a variant with
  one guard on the thrower's spot, the rest round the receiver). Judged v k_x7cc1 (v6.40's own run, same seeds), older baselines in brackets.
  - sc2 (sc1 at scW 0.005, on v6.40): won 250 drew 211 lost 289, .474, -0.049 +- 0.020 - WORSE (-0.027 v older). The screen is done (sc1, sc2, cv1-3).
  - swg2 (`swg2` 1: switch offered with no supporters of its own -> one bp1 move round the receiver's landing square, the rest for the carrier):
    won 273 drew 223 lost 254, .513, -0.011 +- 0.017 (+0.012 v older) - too close, not kept.
  - swg3 (`swg3` 1: one guard round the thrower's hand-off spot, the rest round the landing square, then the switch at once): 984 switches
    played (~640 without), won 277 drew 176 lost 297, .487, -0.037 +- 0.019 (-0.014 v older) - leaning worse: committing early plays switches
    other plans would have beaten. Code in `nn/look/dbg/swg_patch.py` / `sc_patch.py`, not in the game.
- v6.41 (10 Dec): unbothered Ogre cheerleaders (low pompoms, planted feet, a foot-off-the-ground kick with a lean, long pigtails). gen.js `lazy` + pose `lean`; demo https://claude.ai/artifact/UEPvJGbvjrQYnHXPmPQNAT. The half-time demo (halftime-demo.html) still has the old Ogre until it's rebuilt.
- 10 Dec, after v6.40 (cc1): sc1 and swg1 not kept, GrodBot wired up, fresh receivers measured.
  - sc1 (screen; `nn/look/dbg/sc_patch.py`, scW 0.015): bp1 guard moves also worth scW per square within scR 2 of the carrier's end square that no
    opponent reaches without a dodge (BFS round every player, stopping on entering our tackle zones; squares ahead x1.5). Picked by the screen in
    10,800 of ~15,000 bp1 moves; 750 paired: won 257 drew 190 lost 303, .469, -0.031 +- 0.018 - leaning worse. Walling off the area round him costs
    (as cv1, cv2); facing the cage to the threat (cc1) helped.
  - swg1 (`swg_patch.py`, swgOn 1): with a switch offered (switchPlay with a landing square), bp1 guards the receiver's landing square instead. Fired
    875 times v ~640 switches that happened; 750 paired: won 276 drew 172 lost 302, .483, -0.018 +- 0.016 - not kept (guards went to switches that
    then didn't happen). study_v622 (`switch_guard.py`): after our 159 switches the new carrier had nobody within 2 squares 16% (kept the ball 65%),
    with support 72-74%; drefsante switches mid-drive ~never.
  - Fresh receivers (owner's question; `recv_fresh.py` on study_v622): scoring hand-offs and passes 100% to a receiver who hadn't acted, both sides.
    Mid-drive hand-offs: ours 78% fresh (144), drefsante 100% (32). Mid-drive passes: ours 6% fresh (33 - sw4 passes "to a safer square"),
    drefsante 94% (18), its receiver then runs on. Idea not yet tested: mid-drive throws only (or preferably) to fresh receivers.
  - GrodBot (owner's `grodbot.txt` on the Desktop, Peter Moore's FFAI scripted bot) ported to `nn/grodbot_bot.py`: ffai -> botbowl imports, steps
    tuple -> list, routes ending on a player filtered (`_free_paths`), BLOCK / PASS / HANDOFF actions instead of moves onto the target, the Season 3
    Blitz target named from its planned block (`blitz_target`), a real validity check with an END_PLAYER_TURN fallback (the FFAI one compared the
    enum's class), no agi_rolls. `evaluate.py --opponent grodbot` / `--model grodbot`. Smoke (48 games, 0 errors): v BotBowl's scripted bot 9-6-9,
    26-21; v drefsante 2-1-21, 2-49.
    Full runs (0 errors): brain x v6.40 v GrodBot 240 (`look/dbg/grod_x.txt`): won 174 drew 43 lost 23, touchdowns 417-123 (.815; blocks 35.7 v
    41.6); drefsante v GrodBot 120 (`grod_dref.txt`): won 98 drew 15 lost 7, 230-34 (.879). As v Classic, drefsante beats the weaker bot a little
    more convincingly than brain x (concedes 0.28 a game v our 0.51). Owner: keep pushing v drefsante; other bots as checks, not targets.
- v6.40 (10 Dec): cc1, threat-facing cage corners (owner's question about caging by the sideline; `nn/look/dbg/cc_patch.py`). formationTargets'
  cage corners (cageN 2 in brain x) sorted by reachers (theirs within Move + 2), most first; ccSkip drops corners nobody can reach (rare: 6 in
  48 games; it mostly reorders). 750 paired v k_x7un2 + k_x7un2b + k_x7fs2 + k_x7gf5 + k_x7fo2 + k_x7fo6: won 289 drew 207 lost 254, touchdowns
  872-829, .523, +0.023 +- 0.015 (evidence +7.8) - released; best full test. Queued after it: sc1 (screen: guard moves also worth scW per square
  within 2 of the carrier that no opponent reaches without a dodge, ahead x1.5; owner's follow-up idea) and swg1 (owner: carriers who run on
  alone after a hand-off - guard moves protect the receiver's landing square when a switch is coming; study_v622 switch_guard.py: after 159
  switches the new carrier was alone 16% (kept 65%), with support kept 72-74%; switches keep the ball better than no switch, 72% v 66%).
  Tests from now: `--html look/dbg/frozen_v640.html`, pair also with k_x7cc1.
- 10 Dec, lighter zone cover (owner: "let's try the lighter zone cover"; not kept; `nn/look/dbg/cv2_patch.py` -> frozen_cv2.html on v6.39; cv1 on
  4 Dec was WORSE -0.043). cv2 = cv1 limited to squares within cvR 2 of the carrier's end square: 750 paired v the six level runs: won 244 drew 188
  lost 318, touchdowns 774-899, .451, -0.050 +- 0.017 - WORSE (evidence -4.0). cv3 = cvR 3 but only when cvGate 1+ of theirs could reach him with
  no dodge (cbFree with the carrier lifted off; ~7 a game of the 15 bp1 moves): won 263 drew 210 lost 277, .491, -0.010 +- 0.016 - too close.
  Pulling guards in next to the carrier costs (as v6.17 found the other way: a ring further out was better); zone cover round him is done.
- 10 Dec, fp1 (not kept; owner: "back to drefsante"; `nn/look/dbg/fp_patch.py` -> frozen_fp.html on v6.39): after lb1 plans our pick-up, the rest of
  that turn keeps the near-safe block bar (`fpTurn` 0.05; blocks with a higher Turnover chance dropped - 'fp1 dropped' 4,312 times in 750 games).
  Aimed at study_v622's receivers' first turn: Turnovers 30% v drefsante's 21%, 39 v 5 of them from blocks after we held the ball. 750 paired v
  k_x7un2 + k_x7un2b + k_x7fs2 + k_x7gf5 + k_x7fo2 + k_x7fo6: won 276 drew 185 lost 289, touchdowns 870-886, .491, -0.009 +- 0.016 - too close, no
  verdict; not kept. As with lb1 / cb1 / fc1, more care round the ball isn't more wins.
- v6.39 (10 Dec): end-of-match celebrations (`FULLTIME.show(done)`, after CHEER; called in `triggerGameOver` before `fullTimeBoard`; the 500 ms
  music interval skips `MUSIC.matchEnd()` while `FULLTIME.playing()`). Source copy and demo builder: tools/cheerleaders/fulltime.js,
  build-fulltime-demo.js (demo https://claude.ai/artifact/4npfh5qBPUpzzaeMVfqFtW). Dirty teams (`DIRTY`) always 1-2 stampers, others 15%; ref 30%.
  Setting renamed "Cheerleader shows" (still bb-cheer-show). Check: tools/ui-tests/full-time.js. Next stage of Ivan's plan: the trophy ceremony.
- v6.35 (9 Dec): cheerleaders in the match: sideline squads beside each dugout (STADIUM drawCheerleaders / clSpot), cheerleaders do the
  crowd-surf beating (removal: a.cl; fans only when that squad is busy), TOUCHDOWN! notice jumpers (CHEER.td / tdHide), the show's
  backdrop anchored to their feet, and MUSIC's show crowd is one steady noise bed (bed()) instead of a roar() burst every bar.
  v6.36: MUSIC lite() during the show (cached drive curves, no 2x oversample, horns 2 voices); Ivan confirmed it fixed. v6.37: crowd-surf mostly fans; cheerleaders 1 in 6, 1 in 2 when within 5 squares of them. v6.38: crowd attack 1.5x longer (F_IN/F_BEAT/F_OUT/F_LATE).
  Next stage of Ivan's plan: end-of-match celebrations, then the trophy ceremony.
- v6.32-6.33 (9 Dec): match intro (`VSINTRO.show(done)`, in `beginMatch` after the line-ups, before the coin toss; sounds `swoosh`, `bosh`).
- v6.31 (9 Dec): half-time show reworked (spotlit walk-on, camera cuts in front of the clashBackdrop scenery, timed to the pitch music via
  `MUSIC.show(parts)`/`showEnd`, which also stops ducking; shots in `SHOTS`, two bars each; `FACE_AT` per race). Demo page:
  tools/cheerleaders/halftime-demo.html (rebuilt from index.html's SFX/MUSIC/clashBackdrop/CHEER code). Ogre pigtails.
- v6.30 (9 Dec): cheerleaders + half-time show (`CHEER`, `CHEER_SPR`, `CHEER_PYR` next to paintSprite; hooked into the HALF TIME announce;
  setting `bb-cheer-show`). Sprites come from `tools/cheerleaders/gen.js` (`node gen.js` -> cheer.json; re-pack into CHEER_SPR with
  `tools/cheerleaders/pack.js`). Owner's next stages: end-of-match celebrations, then a trophy ceremony (referees hand over the trophy,
  team-colour confetti and fireworks, a team photo by the trophy cabinet, clickable players with silly "what they did next" bios).
- v6.29 (9 Dec): big guys guard the carrier and hit the cage (owner: "big guys guard carrier"; `nn/look/dbg/bg2_patch.py`, run_bg2.sh, style/bgg*,
  bgc). bgG 0.05: bp1's guard moves always shortlist a big guy's move next to the carrier's end square and add bgG (counter 'bg2 guard', ~1.1 a
  match); bgC 1.5: a big guy's hit on a player next to their carrier worth bgC x pDown more (bgCageW, with bgPosW in bzExtra and blockOK). Brain x +
  rule v brain x, 18 big-guy races x 20: bgG -0.08 +- 0.07, bgC +0.02 +- 0.06, both +0.06 +- 0.07, both again +0.07 -> 720: +0.064 +- 0.047 -
  released in XS for bash / agile / stunty (Human-like teams unchanged, so the drefsante result can't move). Built on other sessions' v6.27-v6.28
  (errata). All-races check of v6.29 v Classic (`guard_v629.jsonl`): won 469 drew 399 lost 372, touchdowns 1257-1022, +0.19 +- 0.04 a match (v6.26
  +0.25, v6.24 +0.21). By style v6.26 -> v6.29: agile +0.55 -> +0.68, bash +0.20 -> +0.09, stunty +0.00 -> -0.02, human +0.26 -> +0.10 (-0.16 +- 0.09).
  Human-like teams' brain x settings didn't change in v6.29 (XS is style-only), so their drop is either luck or the v6.27 errata (Team Captain,
  fumbles below 1, Bullseye, Steady Footing; 261 lines) / v6.28 foul assists, which play for both sides. To check: re-run the Human-like group on
  v6.29 (480 matches); if it stays ~+0.10, compare brain x's play before and after the errata. High Elf +1.20, Elven Union +0.82, Dark Elf +0.70;
  leaning worse Ogre -0.25, Chaos Dwarf -0.17, Human -0.30 +- 0.25.
  Followed up (owner: "run more humanlike teams through"; 12 Human-like races x 40 each run, `guard_v6xx_hum.jsonl`): v6.29 again (the game was
  v6.35 by then: v6.30-6.35 only visuals, no AI or rules lines) +0.175 +- 0.059; frozen v6.26 today +0.260 +- 0.059 (same as its first runs);
  v6.27 +0.217 +- 0.060. v6.28 (foul-assist question, human coaches only) and v6.29 (style-only settings) don't change these matches, so pooled:
  v6.26 +0.26 +- 0.035 (1,440) v v6.27+ +0.17 +- 0.035 (1,440) - the v6.27 errata cost brain x ~0.09 v Classic. Stats (per team per match, brain x /
  Classic): Turnovers 4.64 / 5.16 -> 4.83 / 5.05, touchdowns 1.08 / 0.82 -> 1.01 / 0.85, hand-offs 0.60 -> 0.54; blocks, casualties, re-rolls level.
  Suspects: fumbles only below 1 (passOdds and pass choices still price the old rule?), Distracted can't use Block/Dodge/Wrestle, Steady Footing
  own turn only, Prone players may declare Throw Team-mate, Multiple Block assists, Team Captain (Humans/Orcs). Next: test copies of v6.35 with one
  errata item undone at a time to find it, then adapt brain x (not the rules).
  Done (owner: "let's see if we can work out which it is"; `nn/look/dbg/errata_undo.py` -> frozen_unA/B/C, run_errata.sh, guard_unX.jsonl, 480 each):
  undo A (fumble = a 1 or <= 1 after modifiers again, + the AI's team-mate-throw fumble odds) +0.271 +- 0.059, brain x Turnovers back to 4.62;
  undo B (Distracted keeps Block/Dodge/Wrestle, + the AI's hasSk) +0.215 +- 0.062; undo C (Steady Footing in either turn) +0.385 +- 0.061. But
  Steady Footing is only on the Bretonnian Grail Knight among these 12 races, so C plays as the current game for 11 of them - an accidental
  placebo that scored +0.39 (vampire +1.00, necromantic +0.47). Counting it with the current-game runs: v6.26 +0.26 +- 0.035 v v6.27+ +0.22 +- 0.03,
  -0.04 +- 0.05 - nothing. CONCLUSION: the "Human-like drop" was run-to-run luck; brain x not changed. LESSON: one 480-match ai-match run can be
  off by ~0.2 (3 nominal se) - the per-match se understates it (matches within a run aren't independent enough, or runs differ); compare
  versions over 1,000+ matches, ideally interleaved, before believing a 0.1 change.
- **v6.27: the Nov 2026 errata and FAQ (9 Dec).** All the audit's fixes (CHANGELOG-FULL v6.27). The owner confirmed Grail Knight ST 4,
  Deathroller 120k, and Steady Footing only in your own turn. Team Captain teams: Humans and Orcs (from team lists online; the errata
  doesn't say). Left: Distracted still clears at the start of the team turn, not on activation (AI skips Distracted players); a bomb
  blast's Steady Footing roll can't be re-rolled; the computer never takes a Team Captain or uses Multiple Block.
  v6.28: foul assists always all added, no question (owner's decision, keep it).
- v6.26 (6 Dec): brain x team styles (`AIX.STYLE` race -> bash / agile / stunty / human, `AIX.XS` per-style settings between AIP and X).
  Owner: which rules suit bashy v agile (thrown) teams; how big guys are used, maybe rules of their own; big guys should value positional targets
  (Mighty Blow); Ogre / stunty teams should throw team-mates more ("fun normally beats winning"): a ball carrier who hasn't moved, so he can run
  in, or into the cage round their carrier. Tools: `tools/ai-match.js --html` (a test copy) and res.big / res.ax in --out; `nn/look/dbg/style/`
  (run_style.sh, run_bg.sh, run_tt*.sh, run_conf.sh), `style_report.py`, `big_report.py`, patches `bg_patch.py`, `tt_patch.py`.
  Rules by style (brain x + rule v brain x, 240 each; groups bash = dwarf chaosdwarf blackorc khorne orc chaoschosen, agile = woodelf highelf darkelf
  elvenunion skaven amazon, stunty = snotling halfling gnome goblin nightgoblin ogre): nothing |z| >= 2; leans bz bash +0.12 / agile -0.13, ds1 bash
  +0.10, bk1 agile +0.18, late stunty -0.15. Confirmed to 480: bk1 agile +0.10 +- 0.08, ds1 bash +0.06 +- 0.05, bz bash +0.03 (dropped) - every
  first-240 lean shrank. Big guys (360 v Classic): brain x's block 41% of their turns (Classic 52%), Blitz 19% (12%), down 12% (9%), within 3 of
  the ball 11%; Treemen idle 23-27%. bgBz 3 (Blitz penalty) barely moved it (18 -> 16%), level; bgPos 1.5 hits on positionals 43 -> 48%, level.
  Throw team-mate: all bars lower (ttmBar 0.2, ktmBar 0.5, ttmHold 0.4 + tt1) 2.7x throws, WORSE -0.25 +- 0.08; tt1 alone (ttRun: a landing from
  which the not-yet-acted carrier runs in counts; ttScore 0.15) +0.17 at 240, +0.08 +- 0.06 at 480; + ttCage 0.15 (cage throws) level, off.
  Candidate with bgPos + tt1 for every team v drefsante (Humans): TOO CLOSE -0.011 +- 0.014 / 750 - so v6.26 puts bgPos and tt1 only in the three
  styles; Human-like teams play as v6.24. Released on top of another session's v6.25 (pixel football). Not run: an all-races check of v6.26 v
  Classic (the per-style mirrors stand in for it). Next ideas: big guys guarding the carrier / hitting his cage, Treemen idle turns, the
  first-turn blocks v drefsante (39 v 5 Turnovers).
  All-races check of v6.26 v Classic (owner: "all team check"; 31 x 40, `guard_v626.jsonl`, `guard_cmp.py` v guard_v624): won 533 drew 361 lost 346,
  touchdowns 1307-992, .576, +0.25 +- 0.04 a match (v6.24 +0.21). By style, before -> after: agile +0.55 -> +0.55, bash +0.09 -> +0.20, stunty -0.10
  (-0.03 with the 160-a-race runs) -> +0.00, human +0.26 -> +0.26 (unchanged code: the same level both runs). The style changes move bash and stunty
  the right way, each +0.10 +- 0.10 - within luck. No race clearly worse; goblin -0.25 +- 0.17 and ogre -0.20 +- 0.19 lean worse (stunty).
- v6.25: the ball is a pixel-art brown football (`BALL_SPRITE`), on the pitch, close-ups, replays and coach pictures.
- 5 Dec, brain x v the Classic coach, all races (owner, via the Mini Painter chat: "a test of brainx against our current standard AI" and
  mirror matches per team, to see which do better / same / worse before tailoring parameters per team). v6.24, `tools/ai-match.js --races
  <31> --n 40 --par 12 --newp '{"brain":"x"}'` (`nn/look/dbg/guard_v624.txt/.jsonl`, sorter `guard_sort.py`): won 497 drew 390 lost 353,
  touchdowns 1287-1030, .558, margin +0.21 +- 0.04 a match - clearly ahead (v5.37 was level; a cloud v6.15 run of 31 x 4 was level, 48-28-48).
  Humans 200 more (`guard_v624_human`): won 104 drew 45 lost 51, 281-186, .632, +0.47 +- 0.10. Per race (40 each, margin +- ~0.2; with 31
  races one or two |z| >= 2 by luck): better (z >= 2) woodelf +0.95, elvenunion +0.85, highelf +0.70, darkelf +0.62, vampire +0.50,
  bretonnian +0.45, human +0.42, renegades +0.40; leaning better necromantic, chaosdwarf, imperial, nurgle, orc; level the rest; none clearly
  worse; leaning worse ogre -0.23 (z -1.2), snotling -0.15, dwarf -0.12 (share .388), nightgoblin -0.10, halfling, gnome (-1.77 casualties a
  match). Brain x throws fewer blocks (36.9 v 41.9 a team a match) and causes fewer casualties (2216 v 2583). Per-team tuning candidates: the
  stunty / slow bash group (ogre, snotling, dwarf, night goblin, halfling, gnome) - likely blocks and caution (bash teams want more hits),
  first with a bigger run of those 6 (100+ each) to confirm before tuning; then a race-profile layer in AIX.p (see Ideas: "Brain x beyond Humans").
  Confirmed (owner: "confirm the weaker teams first"; 120 more each, `guard_v624_weak`, 160 a race with the first 40): none worse - all six
  level with Classic, -0.017 +- 0.036 a match together: gnome -0.13 +- 0.09 (46-53-61), snotling -0.09 +- 0.09, halfling -0.01, ogre -0.01,
  dwarf +0.04, nightgoblin +0.11. So the first run's "leaning worse" was mostly luck; what's real is that brain x gains nothing for these teams
  while the Human-like and agile ones gain +0.4 to +0.95. Owner's reading: teams like Humans (Blitzers, Catchers, similar Move/ST) do well,
  teams of weak players relying on a few strong or special players do worse. In the code: brain x's newer plans pick players by Move (deepMa 7,
  qs1 MA 7+, gfPreMa 6) and assume Human-style cages; it blocks less (37.3 v 39.0 a team a match here); team rules and weapons have no brain x
  plans. Proposed groups for a race-profile layer: Human-like (leave), slow bash (Move relative to the team, more blocks), stunty + big guys /
  weapons (plans round the strong few, fragile players out of risky squares).
- v6.24 (5 Dec): fo3 on with foBar 0.45 (owner: "try both rules at the same time"). 750 paired v k_x7un2 + k_x7un2b + k_x7fs2 + k_x7gf5 +
  k_x7fo2 (x7fo6): won 286 drew 190 lost 274, touchdowns 888-839, .508, +0.009 +- 0.016 - released, best full test so far. foBar 0.5 alone (x7fo5):
  .488, -0.011 +- 0.015 - not kept. Tests from now: `--html look/dbg/frozen_v624.html`, AIP '{"brain":"x","ldxOn":0}', `--pair k_x7un2 k_x7un2b
  k_x7fs2 k_x7gf5 k_x7fo2 k_x7fo6`. Next lever from study_v622: blocks after we hold the ball in the receivers' first turn (39 v 5 Turnovers).
- v6.23 (5 Dec): brain x fouls less (`foBar` 0.45). Where v6.22 still loses (study_v622, 300 games seeds 770000 v study_qs1; drive_funnel,
  first_turn, losses): receiving drives score 33% (v6.19 30%, drefsante 34%), kickers steal 23% (25%, 23%), half ends with us holding it 39% of
  no-score drives (46%, 32%). Turnover in the receivers' 1st turn still 30% v 21%: failed pick-ups level (62 v 61) but fouls (32 v 6) and blocks
  after we have the ball (39 v 5). Whole games: we foul 545 (1.8 a game) v 97, players sent off 97 v 11, coach 22 v 5 (coach sent off = no
  more Argue the Call). Quick tests v k_x7un2 + k_x7un2b + k_x7fs2 + k_x7gf5 (`fo_patch.py`, `fo3_patch.py`): foOff WORSE -0.061 +- 0.031 / 250;
  foBar 0.45 .616 after 125 (luck), 750: won 280 drew 195 lost 275, .503, +0.005 +- 0.015 - released; fo3 (owner: Lineman fouler, positional
  victim incl. Blitzers, 1+ assists, more per assist; `fo3On`, off) 750: .494, -0.004 +- 0.016. Early stops at 125 games mislead (+0.09 -> +0.005):
  top up to 750 before trusting a quick win. Next: fo3 + foBar together; the post-pick-up blocks in the receivers' first turn (39 v 5 Turnovers).
  Tests from now: `--html look/dbg/frozen_v623.html`, AIP '{"brain":"x","ldxOn":0}', `--pair k_x7un2 k_x7un2b k_x7fs2 k_x7gf5` (+ k_x7fo2).
- v6.22 (5 Dec): gf2 on, two turns early (`gfPre` 1, `gfPreT` 2, `gfPreM` 2; `nn/look/dbg/gf3_patch.py` -> frozen_gf3.html, run_gf3.sh).
  **First full test level with drefsante: 750 paired, won 282 drew 186 lost 282, touchdowns 865-852, .500, +0.003 +- 0.015.** Owner: try gf2 a
  turn earlier and with risky moves, and spend re-rolls at the end of a half. Quick tests v k_x7un2 + k_x7un2b + k_x7fs2: `gfRR` alone (rrWorth
  yes to any team re-roll in our last two turns, so pPlan counts it then) TOO CLOSE after 750, -0.021 +- 0.014; gfRR + gf2 from 2 turns out
  (x7gf3) +0.008 +- 0.021 / 375; gfRR + gf2 risky (`gfPreP` 67, pPlan odds; x7gf4) WORSE -0.038 +- 0.020 / 375; gf2 from 2 turns out alone
  (x7gf5) +0.005 / 375, topped up to 750 -> released. Owner's check: re-rolls on the last turn were already always used on a failure
  (rrWorth: turn >= TURNS -> yes; block dice re-rolled when the face is bad for us; the BotBowl bridge asks the same rrWorth).
  Counters (gf moved / prep / noprep, 144-game smoke): of 11 far last turns with no chance, 7 had nobody able to reach range with a sure move
  the turn before (marked or too far back), 3 had no ball the turn before, 1 had a gf2 move - when gf2 moves someone he's still there.
  Tests from now: `--html look/dbg/frozen_v622.html`, AIP '{"brain":"x","ldxOn":0}', `--pair k_x7un2 k_x7un2b k_x7fs2` (or add k_x7gf5).
- v6.21 (5 Dec): brain x goes for it on its last turn (gf1, `gfOn` 1; owner: "going for it no matter the odds as nothing to lose";
  `nn/look/dbg/gf_patch.py` -> frozen_gf.html, `gfcount.py`). Last turn: the scoring step's bars 0.5% (`gfBar`), its planned moves any odds
  (`gfMove` 1). Quick paired test (v k_x7un2 + k_x7un2b + k_x7fs2): 375 games .516, +0.002 +- 0.019 - NOT WORSE, released. Counters
  (counts_gf1): ball 14+ out at our last turn: a chance 30/74 (8 below the old bars), none 44 - and in 39 of those no team-mate within Move + 2
  of the end zone at all, the nearest usually 3-5 squares short. Owner: "if we don't have someone in range then that's an important
  consideration for the previous turn". gf2 (`gfPre`, off; gfPreN 3, gfPreMa 6, gfPreP 100, gfPreM 2 squares to spare, before tp1/bp1):
  276 moves in 625 games, but none-at-last-turn 59% -> 56% and -0.013 +- 0.014 (quick NOT WORSE at 625, below gf1 alone) - not kept.
  At our turn 7 with the carrier out of range nobody could reach range with a sure move 184 of 320 times (ready0 can0): the team is too
  far back by then - next tries: start a turn earlier (turn 6), or allow risky moves (gfPreP 67, 48-game smoke only).
  Tests from now: `--html look/dbg/frozen_v621.html`, AIP '{"brain":"x","ldxOn":0}', `--pair k_x7un2 k_x7un2b k_x7fs2` (v6.21 is level
  with them; k_x7gf1 375 games). The score-share plot (artifact 8MfWzwJheSLEPyPGEU2pFt, page in the session scratchpad) runs to v6.20.
- v6.20 (4 Dec): brain x's far-side runner back on (`fsOn` 1). Owner: "start with 1 (retest ldx and fs), quickly so we can move on".
  Quick sequential tests on v6.19 play (`frozen_qs.html` + qsOn 1; `--alpha 0.2 --beta 0.2`, stops at +-1.39; `look/dbg/run_lf.sh`), paired
  v k_x7un2 + k_x7un2b. `ldxOn` 1 (x7ldx2): 125 -0.016, 250 -0.011, 375 -0.023 +- 0.021 (won 132 drew 104 lost 139) - stopped by hand, no
  gain; the game keeps ldx on (tests run it off; three runs now -0.009 / +0.005 / -0.023, level-ish). `fsOn` 1 (x7fs2): quick verdict NOT
  WORSE at 250 (+0.013), topped up to 750: won 289 drew 169 lost 292, touchdowns 852-859, .498, +0.001 +- 0.014 - released as coach-like,
  no gain. Note: a 125-game block now takes ~5 min (was ~20). Tests from now: AIP '{"brain":"x","ldxOn":0}' with `--html
  look/dbg/frozen_v620.html` (v6.20 has qsOn and fsOn on), and `--pair k_x7un2 k_x7un2b k_x7fs2` (k_x7fs2 = v6.20 play, 750 seeds).
  Still open to break even: the last-turn attack (14+ out on the last turn drefsante throws 70% / scores 24%, we 22% / 7%), blocks round a
  stuck carrier (2.74 v 1.45 a turn), a lighter cv1.
- 4 Dec, tackle-zone cover round the carrier (owner: "move players around the carrier to cover as many zones round him as possible";
  cv1, `nn/look/dbg/cv_patch.py`, `cover.py`, `cover2.py`; NOT KEPT - k_x7cv1 WORSE). Cover at their turn start, ball 14+ out (1,200
  games): we already cover more of the free squares next to our carrier than drefsante (3.74 v 3.15; two away level, open 5.50 v 5.16).
  But with every free square next to a free carrier covered it loses the ball 1.4% (a tight cage: 3.55 guards next to him, 0.75 of ours
  able to reach him without a dodge), we 9.3% (2.67 guards, 1.22). bp1 only weighed its first bpLook+6 = 36 player/square pairs, sorted
  ring-2-first since v6.17 (bpAdj), so the squares next to him were hardly tried. cv1: every free square within 3 of his end square once
  (nearest player), no cost next to him (cvAdj 0), cvW 0.01 per square within 2 newly in our tackle zones. Study (300 games, seeds
  770000 v study_qs1): bp1 451 -> 4,979 moves (d1 2,623, d2 1,432, d3 924), guards next to a deep carrier 1.70 -> 1.92, open next to him
  2.07 -> 1.85, two away 5.61 -> 5.20 - but the deep ball lost no less (25.4% -> 27.3%). Paired 750 games v k_x7un2 + k_x7un2b: won 243
  drew 195 lost 312, touchdowns 790-882, .454, difference -0.043 +- 0.018, evidence -2.76: WORSE. Those moves cost the team elsewhere
  (bpN 4 sure moves a turn spent round him, not up the pitch or on the formation). If coming back to this: a cheaper form (cvR 2, a
  higher bpGain, or the fuller search only when he's within reach of 2+ of theirs).
- 4 Dec, support round a stuck deep carrier (owner: "let's try it"; not kept, no paired test - nothing it aimed at moved; studies
  300 games each on seeds 770000 v study_qs1 = v6.19). ss1 (`nn/look/dbg/ss_patch.py`): our carrier marked 13+ out and done for the
  turn, the players still to act take the sure moves that most cut spRisk on his square, before the cage/formation - fired ONCE in
  300 games: by then almost nobody near him is left to move (gate counters: 70 of 74 times no sure move within 3 of him). Where the
  turns differ (`stuck_acts.py`, turns starting with our carrier marked 14+ out): team-mates' end positions are about level (guards
  1.42 v 1.43, ours next to a marker 0.29 v 0.18), but drefsante blocks 2.74 a turn there (we 1.45, moves 2.86 v 4.42) and a carrier
  still marked at the end has fewer of ours within 3 of him (2.25 v our 3.23 of theirs; it knocks more down). Our stuck carrier is a
  Thrower or Catcher 64% of the time (its: Lineman or Blitzer 56%). ss2 (`ss2_patch.py`): with him stuck and staying put (bpEnd his own
  square), blocks on whoever would get at him (dpHits) count ssMul 2 times as much and take ssTurn more Turnover risk. ssTurn 0.05:
  blocks a stuck turn 1.45 -> 1.41 (counters: no block went from rejected to taken - the ones left were all too risky, mostly 1 die);
  ssTurn 0.2: 1.37, carrier marked at the end lost next turn 64% -> 80% (small samples, 70-75 turns). Score shares .486/.488 v .469 are
  300-game noise. Left: why the block count doesn't rise even with 1-die blocks allowed (the carrier dodges first in most of these
  turns, so ssHot is off; blocks may come after he moves).
- 4 Dec, ball loss (owner: "let's look at the ball loss"; no test yet; `nn/look/dbg/ball_flow.py`, `own_loss2.py`, `handoffs.py`,
  `car_dodge.py`, `takeaway.py`, `deep_hit.py`, `end_marked.py`; v6.18 studies un1-un4 share seeds 760000, so checked on study_qs1
  (770000), sopg, fu too). The "turns 3-4" split in drive_loss.py is mostly survivorship (we score more on turn 3: 96 v 63 drives).
  Per turn the ball flows level: holding it we keep 87.7% (it 89.4%), loose we get it 62% (62%), theirs we take 18% + 14% loose (it
  16.7 + 14.0); we win it back as often (1.49 v 1.47 a game) and convert the same by distance - but its takeaways are nearer our end
  zone (13 or less to go 705 v our 567), worth ~0.04 TDs a game. Why: our ball sits 14+ out through its turn more (52% v 43% of
  those turns) and is lost there more (24.8% v 20.6%; qs1 seeds 24.6 v 21.4). The whole gap is blocks on a carrier who ends our turn
  marked (5.1% v 2.0% of turns; Blitzes level at 19.1%): 97% of those were marked at our turn start and stuck (54% didn't act), twice
  as many as its (149 v 73 in 600 games), lost next turn 62% v 49%, team-mates next to him 1.33 v 1.60; with one marker at the end
  lost 64% v 37%. Own-turn losses: carrier free we lose less (6.6% v 8.5%); marked more (15.3 v 12.5: dodges 7.3 v 5.4, hand-offs
  dropped 3.9 v 1.6) but marked turns score more (1 marker 29% v 24%). Hand-offs: 1.16 a game v 0.62, the switch (sw4) makes 564 of
  our 578 deep ones (11+ to go, no score) - cutting them lost at v5.87 (sw2, sw4), so not a lever. spRisk already counts the dice on
  a marked carrier (assists both ways). Since v6.18 freeing him is level (1 marker 87% v 89%, 2+ 28% v 31%); what's left is being
  stuck deep more often in the first place, and what the stuck carrier's team-mates do round him.
- 4 Dec, kick-offs again (owner: there must be an early advantage somewhere; `nn/look/dbg/kick2.py`, `quick2.py`..`quick5.py`,
  `last_turn.py`, `drive_loss.py`, `qs_patch.py`; 750 v6.18-like study games un1-un4). Level: kicks (both aim 7-8 deep, centre;
  touchbacks ours 5% / its 10%), the kick-off table (nothing outside noise), first two turns (ball held at the receivers' 2nd turn us
  81%, it 75%). Drives with 6+ turns left split on turns 3-4: at the kickers' 4th turn the receivers still have it us 47%, it 61%.
  Receiving with exactly 2 turns left: we scored 1% (120 drives), it 22% (113) - part of the last-turn gap (14+ out on the last turn
  it throws 70%, scores 24%; we 22%, 7%; still, after lr1). Cause on our side: the first turn's plan moves (lb1) used the catchers
  before the pick-up; lrPre needs a carrier. v6.19 `qs1` (`qsOn`): those receivers go first. Free in range at the first turn's end
  0.11 -> 0.33 (it 0.97), at our last turn 0.05 -> 0.18 (it 0.78): drefsante marks them, and our carrier (47% v our 7% on its); scored
  2% of 49 (study_qs1, seeds 770000). k_x7qs1 v k_x7un2 + k_x7un2b: .497, -0.000 +- 0.014, not worse - released. Left: drefsante's
  turn-7 defence marking our receivers and carrier; our turn-7 defence leaves its receivers free (0.97 -> 0.78) - lm1 tried that
  before and didn't win games.
- 4 Dec, kick-offs (owner: how drefsante sets up, whether it reacts to ours, can we predict it; `nn/look/dbg/setups.py`, `drive_start.py`,
  `ks_patch.py` -> frozen_ks). drefsante's set-ups are fixed tables (`FixedSetupTeam` in its jar, javap): kicking, receiving, perfect
  defence - it never looks at ours. Receiving (58% exactly, the rest the same less injured): 9 on the line, rows 1, 2, 5-9, 12, 13 (0-based),
  two 6 back on rows 4 and 10. Kicking (78%): 3 on the line rows 6-8, two 1 back rows 4 / 10, pairs 2 back on rows 1-2 / 12-13, two 4 back.
  First turns are level (both 3.3 hits in the receivers' first turn, ball held ~80-86%); the gap is later in the drive (its receiving drives
  score 34%, ours 27%). ks1 (`ksLine`, `ksPrior`): kicking, our 3 line players go where the fewest of their line (remembered from the last
  kick-off we kicked, else a full centre line) stand next to them - rows 4, 5, 10 v drefsante, 9 -> 4 next to them. 150 games: its first-turn
  hits 3.31 -> 2.81, ours knocked over 2.25 -> 1.97, its receiving drives scored 26.6% -> 30.2% (noise). 750 paired v v6.18 (k_x7un2):
  -0.018 +- 0.020 (.479; v the v6.15 runs +0.003) - not kept. Note: the last five tests all came out -0.015..-0.023 v k_x7un2 but level v
  the v6.15 runs: v6.18's own run (.497) may have been a lucky draw. Checked: a second v6.18 run (`k_x7un2b`, `look/dbg/frozen_v618.html`)
  also .497 (won 276 drew 194 lost 280, touchdowns 848-857) - v6.18 really is level-ish with drefsante. Against both runs: un4 -0.015,
  unSelf -0.020, ks1 -0.018 (no verdicts, all stay out). Judge new ideas with `--pair k_x7un2 k_x7un2b`.
- 4 Dec, 2+ markers (owner: "give it a go"; `nn/look/dbg/un3_patch.py` -> frozen_un3 / frozen_un4, `unpin2.py`). Marked by 2+ at our
  turn start, deep: freed before he acts we 15% (v6.18), drefsante 38%; freed, both keep the ball ~60%; still marked, drefsante's carrier
  blocks a marker himself 40% (kept 58%), ours did nothing 13% (kept 20%) or Blitzed 14% (32%). Stuck carrier's own options (debug
  counters, 100 games): 2 dice his choice only 24%, a 70%+ dodge to a free square 62%; our carriers are the same roles as drefsante's.
  un3 (`unAst`, a team-mate steps in next to a marker as an assist first): fires ~0.2 a game, freed 2+ 15% -> 18%. un4 package (un3 +
  `unTwo` bolder for 2+: unTurn2 0.17 / unMin2 0.3 + `unSelf`, the carrier's own 2-dice block, unSelfTurn 0.2): freed 2+ 24%, markers
  2.72 -> 1.64, carrier blocks 24% (kept 47%) - but 2+ turns kept 44% v 49%. 750 paired v v6.18 (k_x7un2): package -0.015 +- 0.018 (.482),
  unSelf alone -0.020 +- 0.017 (.477) - no verdict, a little worse; not kept.
- v6.18 (3 Dec): brain x frees its marked carrier first (un1 `unOn`, `unPlan`; owner: "ball out of the crowd... something more
  tactical"). Crowded deep turns (`nn/look/dbg/crowd.py` / `crowd2.py` / `crowd3.py`, study_x7): 7+ of theirs within 6 of our carrier at 74%
  of our deep turn starts (drefsante's 59%); there it throws 3.6 hits a turn v our 2.4 (same 0.56-0.59 knocked over a hit), its carrier
  stays put 22% (ours 51%: hand-off from the spot 37%, nothing 37%, mostly marked 2+), ends unmarked 91% (76%). `unpin.py`: marked at
  start, freed before his action 1 marker 92% v 60%, 2+ 38% v 16%. un1: blocks (then the Blitz) on his markers before he or cbz2 acts.
  750 paired: un2 (unTurn 0.1, unMin 0.45) .497, +0.021 / +0.013 v v6.17 - kept; un1 (0.17 / 0.3) .495, +0.019 / +0.011. Next: 2+ markers
  are still freed only 15-28% (drefsante 38%) - assists stepped in first, or the carrier's own block (drefsante 22% with 2+) may help.
- 3 Dec, carrier out of reach + room for support (owner: "where the carrier ends so they can't reach him... other players can move
  around it to support the carrier"; `nn/look/dbg/mk_patch.py` builds `frozen_mk.html`, `reach_end.py`). Deep, at the end of our turn,
  7+ of theirs within 6 squares of our carrier 45% of the time (drefsante's carrier 25%); marked by our next turn 53% (its 38%, FUMBBL 22%).
  mk1 (`bpMark`): spRisk also counts the markers he'd have (those next to him + each other's best way to a free square next to him,
  capped by the free squares), bpMark per marker, in bpEnd and bp1's guard moves. mk2 (`bpJoint` 4, `bpJN` 3): the best 4 end squares
  judged again after up to 3 greedy bp1 guard moves round each. 150-game studies v v6.17 (deep marked at own turn start / forward):
  v6.17 61.7% / 2.57; mk1 0.1 55.0% / 2.54; mk2 59.6% / 2.78; both 56.1% / 2.72; mk1 0.25 59.7% / 1.82 (held back, .41). 750 paired v
  v6.17 (k_x7sopg): mk1 -0.012 +- 0.021, mk2 -0.023, both -0.023 (v both v6.15 runs -0.003 / -0.014 / -0.015) - no verdict, a little
  worse; not kept. The crowd is the limit: in half our deep turn ends no square he can reach is clear of 7+ of theirs.
- v6.17 (3 Dec): brain x's carrier moves on further, guards a ring out (owner: "make the free carrier go further... screening him a
  little further out"). `bpProg` 0.2, `bpAdj` 0.03 (bp1: next to the carrier costs 0.03, ring 2 tried first), `cageN` 2 (formationPlan).
  FUMBBL stronger coaches v us, deep (14+ to go; `ai-training/fumbbl-pace.py`, ours `nn/look/dbg/fumbbl_cmp.py` on 150-game studies):
  marked at own turn start 22% v 66% (now 62%); forward a turn 3.0 v 1.9 (now 2.6); mates next to him / 2 away 1.3 / 1.2 v 2.4 / 1.4
  (now 1.5 / 1.6); nearest opp 3+ away 89% v 52% (now 58%). Screen out alone (so1, bpProg 0.1) moved mates out but no faster, .427 in
  150 games - not run long. 750 paired v both v6.15 runs / v6.16: bpProg 0.2 + screen +0.009 / +0.005 (not worse, kept); bpProg 0.2
  alone -0.007 / -0.011; 0.3 -0.017 / -0.020. Still the gap: our carrier starts deep turns marked 3x as often as the coaches'; their
  defence reaches him whatever the shape - the next lever is likely where he ends (out of reach) rather than how far he goes.
- v6.16 (3 Dec): brain x picks up to score (pk1 `pkRun` 0.55, pk2 `pkPick` 1) - see the losses review below.
- 3 Dec, break-out (owner: "moving sideways and forwards"; `nn/look/dbg/lateral.py`). Deep (13+ out) drefsante's carrier moves 2.35
  squares sideways and 3.3 forward a turn, ours 1.76 / 2.15; 25% of our deep turns had 4+ of theirs in the lane ahead and an empty lane 3-7
  rows over. bpEnd only looked at the 30 most forward sure squares and ignored the lane. bo1 (`boW`, `boFrom` 13: every sure square, each
  of theirs within 2 rows / 6 squares ahead costs boW; `look/dbg/frozen_bo.html`): boW 0.05 +0.004 +- 0.016, boW 0.1 -0.002 +- 0.017 (750
  v both) - level, more TDs both ways (830-870). But it didn't change the carrier's moves (study_bo5, 150 games: deep sideways 1.60 v
  1.68; free deep carrier forward 2.55 v 2.50, drefsante's 3.75-4.2; ball lost deep 31% v 26%): our carrier starts most deep turns marked
  (bpEnd then only weighs staying or a dodge), and free he still gains far less than drefsante's. Not kept.
- 3 Dec, steals (`nn/look/dbg/steal.py`, `loose_td.py`, `loose_miss.py`, `deep_kd.py`, study_x7; no test). Our defence hits their carrier
  as often as drefsante's hits ours (43.5% v 42.9% of defending turns), knocks him down more (34.5% v 31.3%) and ends with the ball more
  (19.5% v 15.2%). drefsante's 103 TDs from turns it starts without the ball are mostly re-pick-ups near our end zone (42 within 6 of
  scoring) and knock-downs of our carrier stuck deep: our carrier still 13+ out after 4-5 of our turns loses the ball 49% of its
  defending turns, it then scores 5% (drefsante's in the same spot: 37-41%, 0-2%), and we have 334 such turns v its 196. So the steal gap is
  the same story as pace: our drives stall deep under its swarm. Per situation our steals are as good or better - not the lever.
- 3 Dec, pace (owner: "pushing forwards quicker"; `nn/look/dbg/advance.py`, `marked_carrier.py`, `marked_fail.py`, `marked_to.py`,
  `get_marked.py`, `how_marked.py`, `open_sq.py`, `hunt_why.py`, `free_first.py`, study_x7). Our carrier gains as much as drefsante's
  when free (3.8 v 4.0 squares a turn) or marked (2.1 v 2.2) - but starts our turn marked 68% v 45%. Not our cage: with no square next
  to him open to walk into he's still marked next turn 83% (drefsante's 28%); it knocks cage players over (Blitz / Block follow-ups
  0.59 a turn) and walks more in (0.73), 2+ markers 55% v 17%. We don't do it back: with 2+ free players able to reach their carrier we
  end with 2+ next to him 28% (it 59%), none 49% (12%), mostly with no Turnover - our free players stop 2 squares away (dp1 / screen).
  hn1 (`huntN`, up to N sure hunt squares before the screen, cap N, 8 squares at 4+; `look/dbg/frozen_hn.html`): huntN 4 -0.007 +-
  0.016, huntN 3 -0.016 +- 0.014 (750 v both) - and it hardly moved the marking (study_hn4: 0.83 -> 0.90 next to him): the hunt step
  isn't the bottleneck, dp1 / the screen take those players first. Freeing our marked carrier: drefsante blocks his markers before he
  acts in 88% of those turns, we 51% (49% he acts at once: his own Blitz cbz2 18%, dodge 14%, hand-off 9%). cbzOn 0 on v6.16
  (markers blocked by others first): **-0.031 +- 0.016 - worse, cbz2 stays.** dm1 (`dpMark` 0.05: dp1 values a sure move next to their
  carrier 7+ out, and runs then even with their threat low; `look/dbg/frozen_dm.html`): -0.013 +- 0.016 (level). It did mark more
  (study_dm5, 150 games: 0.83 -> 1.05 next to him, 2+ when able 29% -> 39%, their carrier marked next turn 48% -> 53%) but drefsante's
  carrier advanced no slower (3.07 -> 3.23 a turn): marking alone doesn't slow it - its carrier copes (frees him with blocks first).
  So the pace gap is drefsante's defence (break the cage, flood in) and its coping; none of hn1 / cbz0 / dm1 helped. Not kept.
- 3 Dec, losses review (no game change yet; `nn/look/dbg/losses.py`, `carrier_safe.py`, `cage_shape.py`, `cage_gaps.py`, `cage_who.py`,
  `pace.py`, `td_turn.py`, `loose_turn.py`, `loose_near.py`, `pick_noscore.py`, `pick_who.py`, `stall.py`, all on study_x7). Drives:
  drefsante receiving scores 38%, we steal 20%; we receive and score 31%, it steals 25% - nearly every steal a carrier knocked down in
  the defender's turn. Per turn our carrier is no less safe (lost 28% v 32%), but we carry 13+ out far more (1,447 v 956 turns).
  Cages: drefsante's 4-man cages are mostly 3-4 corners (131/176), ours often 2 corners + 2 sides (84/207, lost 14%); our side squares
  are filled by moves (659 v 168), mostly bp1. cg1 (`bpCorner` 0.03, bp1 favours corners; `look/dbg/frozen_cg.html`): **-0.041 +-
  0.019 v both - worse, dropped.** Biggest gap: 103 of drefsante's 370 TDs come in a turn it starts without the ball (76 loose, 27
  ours), ours 34 of 305. Loose ball within 8 of scoring: it scores 43 from 91 pick-ups, we 13 from 58; a picker able to walk in on
  squares alone scored 21/21 for it, 6/15 for us. Why: after a pick-up `carrierPick` (carry() in the bridge) only takes 75%+ moves, no
  dodge, no re-roll (step 1 runs in at 55% with one), and step 4 / `lbPicker` take the best pick-up odds, not who can score.
  pk1 (`pkRun` 0.55) -0.009 +- 0.014, pk1 + pk2 (`pkPick` 1) +0.003 +- 0.015 (750 v both; `look/dbg/frozen_cgpk.html`, `run_pk.sh`):
  level - pk1 fires only ~0.12 a game (counts_pkdbg.txt) - **released as v6.16** (coach-like, not worse). Pace speed-ups not retried
  (failed before). v6.16's own baseline not rebuilt: keep judging against k_x7fu3 + k_x7fu3b with pkRun / pkPick on in the test AIP.
- v6.15 (2 Dec): brain x `fuSlack` 3 (follow up more; x7fu3 .462, +0.028 +- 0.015 over 1,500 v k_x7base; fu2 +0.013, fu9 -0.014 v fu3).
  Bridge dodge re-roll fix (Season3Escape / Season3PassAttempt in ROLL_TYPE) - new baseline k_x7base (v6.06 play + fix, .434, 1,500);
  baseline for v6.15 tests: k_x7fu3 (1,500). Note: tests run `ldxOn` 0, the game keeps ldx on (r_ldx1 -0.009 on v6.03) - retest it.
  Platform check (nn/look/dbg/plat_cmp.py, 24 BludBowl matches via the drefsante server v 300 BotBowl): stats agree closely; BotBowl
  pick-ups fail more (56% v 45%, unexplained) and catches (72% v 50%, mostly bounce catches my BludBowl count misses). Block-dice
  re-rolls work (2.6 a game v drefsante's 4.3). Next: retest the switched-off options on v6.15 (hbOn, fsOn, cdN, frW, ldx, ...).
- **Baseline luck (3 Dec): k_x7fu3's first 750 seeds were a lucky .489 (its 1,500 .462); the control k_x7fu3b (v6.15 again, same 750
  seeds) .461; over 1,500 k_x7fu3b .452 - v6.15's level is about .457. Judge tests with `--pair k_x7fu3 k_x7fu3b` (both 1,500; re-judge
  old runs: `k_seq.py NAME x --pair k_x7fu3 k_x7fu3b --judge`). pu1 / pu4 over 1,500 v both: -0.017 +- 0.012 each.**
  Re-judged v both (750 each): ldxOn 1 +0.005, fsOn +0.006, fuSlack 9 0.000, cdN 2 -0.007, hbOn -0.012, fmRiskA -0.013, fmSafeD -0.017
  (all level); qbN 1 -0.027, fmSafeA -0.028 (leaning worse); dsN 1 -0.036, bkD 1 -0.046 (worse).
  Push squares (`pushChoice`; test copies `look/dbg/frozen_pu.html` / `frozen_pu2.html`, not in the game; `look/dbg/push_cmp.py`: we push
  next to our players 79% / 71% (to act / acted), drefsante doesn't care; it pushes away from the carrier 64% v 5% and towards the
  sideline 38% v 27%, we neither): pu1 (acted neighbours not counted, `puActW` 0) and pu4 (`puAdjW` / `puActW` 1.6) -0.038 / -0.040 on
  750 v both, but -0.022 +- 0.014 / -0.022 +- 0.013 over 1,500 v k_x7fu3 (level on the second 750); pu6 away from the ball (`puBallW` 1)
  -0.021, pu7 towards the sideline (`puEdgeW` 0.4) -0.049 (750 v both). The current push choice stays; not a lever.
- 2 Dec, after v6.15 (no game change). Retests on v6.15 (`nn/look/dbg/retest_v615.sh`, 750 each v k_x7fu3 alone - too negative by
  ~0.027, see above): ldxOn 1 -0.009, fsOn -0.008, cdN 2 -0.021, hbOn -0.026, qbN 1 -0.041, dsN 1 -0.050, bkD 1 -0.060.
  Blocks / dodges v drefsante (`look/dbg/block_skip.py`, `block_made.py`, study_x7): it throws 2.9 blocks+Blitzes a turn (4+ in 37% of
  turns), we 2.1 (16%); Blocks 33.7 v 20.2 a game, 2-dice share 82% v 88% (it also throws 6.2 one-die Blocks v our 2.3). Its extra
  2-dice Blocks come from assists moved in first (0.9-1.0 a turn v our 0.5-0.6) - tried before (bo1-3, v6.03): worse. Debug copy
  with counters on the bridge path (`look/dbg/frozen_dx.html`, `dx_sum.py`, counts_dxb.txt, 250 games): our Blitzes 90% on 2 dice;
  dodges by non-carriers in attack 1.04 a game, 67% of them cage moves (`fm cage`); in defence 1.36 (ca1 hit Blitz 0.54, screen /
  hunt 0.48). drefsante's other players dodge ~1/7 as often. Formation dodge switches (`fm2`, test copy `look/dbg/frozen_fm.html`
  only, not in the game): fmSafeA (no dice in attack) -0.042, fmRiskA 0.25 -0.027, fmSafeD (no dice for the screen) -0.031 - all
  worse: our shape needs those dodges; fewer dodges alone just leaves players out of place.
- v6.14 (2 Dec, no change in play): ro2ply two-turn play-outs - 250 games x6r2p -0.030 +- 0.034, leaning worse, 5x slower. Look-ahead paused:
  six versions, the more they overrule brain x's Blitz choice the worse. Kept (all off): teamV (calibrated v drefsante, player values),
  rollFrom / rollTurn / rollTheirs, roBlitz, roTarget, ro2ply.
- v6.13 (2 Dec, no change in play): ro2 play-outs (pushes, follow-ups, all outcomes of the first action). roTarget with them worse (x6ro3
  -0.028 +- 0.018, switched 36% of Blitzes). Look-ahead results: roBlitz -0.014 / -0.009, roTarget -0.005 / -0.008 / -0.028. Lesson: one-turn
  play-outs scored by teamV don't beat brain x's hand-tuned Blitz rules; a real step would play their reply (2-ply) - much heavier.
- v6.12 (2 Dec, no change in play): teamV player values (roOn 0.084, roUp 0.046, roRem in play-outs). roTarget re-tested level (x6rotm
  -0.008 +- 0.018). Look-ahead summary: roBlitz -0.014 / -0.009, roTarget -0.005 / -0.008 - all level. numpy's lstsq crashes on the PC
  (LAPACK DLL, 0xc06d007f): fit in plain Python (mat_value.py).
- v6.11 (2 Dec, no change in play): `roTarget` play-outs for the Blitz target - level (x6rot -0.005 +- 0.017); switched 3.6 of 13 Blitzes
  a game. All look-ahead uses so far level (roBlitz -0.009, roTarget -0.005). Idea: teamV needs what a player removed (KO / CAS / sent
  off) is worth - fit it from study data - before the play-outs can weigh hits against next turn's chances.
- v6.10 (2 Dec, no change in play): teamV calibrated v drefsante (vlog_dref.txt, vcal_dref.py; BRIDGE_VLOG + 'score' in the bridge desc).
  roBlitz with it level (x6ro2 -0.009 +- 0.017). Next uses of the play-outs to try: which Blitz target; the order of blocks.
- v6.09 (1 Dec, no change in play): look-ahead machinery - `teamV` (calibrated end-of-turn score), `ro1` play-outs (`rollFrom`,
  `rollTurn`), `roBlitz` level v drefsante (-0.014 +- 0.016, x6ro). Calibration script scratch vcal.js (40 AI v AI matches) - redo it
  v drefsante (the bridge would need to log turn ends and outcomes). Bridge 'turn' decisions take ~80-105 ms; a play-out ~1 s.
  Next: calibrate v drefsante; use play-outs for which Blitz target / the order of blocks (chains).
- v6.08 (1 Dec, no change in play): the attack study and options (see CHANGELOG-FULL), audit counters, `AIX.outer` fix, bridge
  error file, tests escape-handoff / blitz-open / chain-block. Scripts: nn/look/dbg/off_leaks.py, off_dodge.py, first_turn.py.
  Baselines: k_pskeep (v6.06, 1,500, .417; its first 750 .427) and k_x6base (v6.06 again, first 750, .397) - judge 750-game tests with
  `--pair k_pskeep k_x6base`. Noise: identical builds differ by up to 0.03 over 750. Results v both (750 unless said): bf85 +0.006
  (1,500), ca_hi +0.007, ca_lo +0.004, x6eh -0.010, ch1 -0.012, cbz0 -0.016, tp8 -0.021, x6hold2 -0.030, bzOpen 1 -0.049, look60 /
  obl / obl12 / dp_lo / bp_lo -0.03 to -0.05. Old run names reused by mistake (eh1, esc1 existed): check `ls look/dbg/k_<name>.txt` first.
  Next idea (the owner, 1 Dec): plan ahead across the team - an end-of-turn position value, then play-outs of the rest of the turn for
  key decisions (the Blitz first).
- 1 Dec, after v6.06 (not released): loose-ball mob fix `lbx` (once `lbEnough` 3 of ours are within 2 of a loose ball the rest go
  to outlet squares; 2 outlets in the loose-ball formation) -0.037 +- 0.016 over 750 and the mob measure unchanged (closing on the
  ball 64% -> 63%, bunched 32% -> 33%; it fired 22 times in 750 games - the bunch is ballguards + picker + its protection, on
  purpose). Team check `tmAssign` 2 (same jobs, who does which chosen together) -0.048 / -0.073 (with set-aside) - all tm variants
  worse on v6.06; code kept, off. Assist-plan sweep on v6.06 (750 each v k_pskeep, whose first 750 were a lucky .427 - its 1,500
  .417): caGain 0.02 .415, 0.08 .419; dpGain 0.02 .382, 0.08 .399; bpGain 0.015 .387, 0.06 .404 - the current 0.04 / 0.04 / 0.03
  are best; no change. Far-side runner on v6.06 -0.025 +- 0.011 (stays off).
- v6.06 (1 Dec): turn planner `psFix` + `psKeep` (choose -> planSnap / planRestore, choose1 = the old choose body), `sw4Memo` /
  `supCtx` keys, `fsOn` 0, `AI.debugX.mem` / `choosePure`, 'ret' counters, test `ai-repeat.js`. Runs (nn/look/dbg, 1,500 paired
  unless said): ps1 (psFix, no psKeep, fs off) .396, psfs (fs on) .403, pskeep .427 (750), mfoff .424, r_bd1 (v6.05) .414; ret
  counts (counts_retfix / retold): played plans hardly change with psFix (se1 dodge 25 -> 76 the exception). Team check tm1
  (`tmAssign`, `tmSpread`; counters 'tm <role>', 'fm <role>', 'sp <goal>'; `look/dbg/mob.py` measures the mob: loose ball we close
  on it 66% v drefsante 59%, bunched 33% v 25%) -0.001 +- 0.020 on v6.05 - retest on v6.06. Open: retest tm1 and fsOn on v6.06.
- v6.05 (30 Nov): bd1 in brain x (`bdMin` 0.5, `bdTurn` 0.2; `bdef` in blockOK). Retests on v6.03 (`nn/look/dbg/retest_v603.sh`,
  pairs with `k_mfnohb` = v6.03 ldx off, 1,500 games, .404): r_bd1 +0.010 +- 0.012 (1,500), r_bo2 -0.019, r_sm10 -0.061 (worse),
  r_ldx1 -0.009 (750 each). Open: v6.03 is -0.020 +- 0.012 v both-off-no-fix (k_nohbfs .424) - mfoff / fsdry being run to 1,500
  to see if the far-side runner still costs.
- v6.04: White Lion reposed with the owner after the miniature (lunge, clawed paw up with the pelt along the arm, plain fist low).
- v6.03 (30 Nov): `moveMemo` key + `boardSig()` (where everyone stands, the ball; brain x only, `memoFix` 0 turns it off) - trial
  moves (caPlan, ldxAssist) used to leave made-up-board moves in the store, so any plan that asked early (hb1, fs3) changed the
  others' choices. Helper Blitz off (`hbOn` / `hbEarly` 0). `ldxBlock` + `ldxTurn` follow-up. `fsDry` test switch. Runs in
  `nn/look/dbg` (k_v587r = v5.87 re-run today .409; nohbfs, nohb, nofs, mfon, mfoff, mfnohb, fsdry, ldxb), studies
  `look/dref/study_both_on/off.jsonl`, `look/dbg/hb_why.py`, `hb_pics.py`. Noise lesson: fsdry (same play as mfoff) .400 v .425 -
  a 750-game pair can differ by 0.025 by luck; judge small effects on 1,500+. Open: retest bd1, bo2, sm10 (pairs stall), ldx v1
  on v6.03; audit other part-keyed stores (`laneCache` keyed by our carrier only); re-tune `caGain` now its trials are right.
- v6.02 (30 Nov): brain x last-ditch defence `ldx` (`ldxEmergency` / `ldxAssist` / `ldxMarks`, after `dpDone`): on when their
  carrier's own run in needs <= `ldxRolls` 2 rolls (`dpThreat(...).run`, new) and <= `ldxReach` 2 of ours can get next to him
  (memo per turn + carrier square). Assist for a 2-dice Blitz before `caPlan`; else marks with dice (sure ones at once, risky
  ones kept out of the formation and made last; `ldx` plans skip tplan's risky deferral). Counters `ldx on/assist/mark/sure`.
  Test `tools/ui-tests/last-ditch.js`. drefsante: ldx2 v ldx0 control (same build, `ldxOn` 0), 750 seeds: +0.010 +- 0.016,
  NOT WORSE (`nn/look/dbg/k_ldx2.txt`, `k_ldx0.txt`). Open: the control itself is -0.028 +- 0.013 v v5.87 (k_p587/b) - the
  base has drifted down since v5.87 (v5.88-5.90 each tested a bit below); worth finding. Also parked: the "mob" (everyone
  running the same way when they don't need to).
- v6.01: White Lion raises one paw ready to strike (claw tips at the top); lowered hand's claws straighter.
- v6.00: White Lion claws seen side-on, curving in (v5.99 had them splayed); "What's new" rolled up for v6.00.
- v5.99: White Lion claws redrawn on the 32x32 sprite (pelt paws, curved claws, not forks); `?hd` 1.5x regenerated.
- v5.98 (29 Nov): new drive clears the selection/unit panel; `cameraToLOS` at each set-up and after the kick lands (in
  `beginDriveActivePhase`); `followAction` to the kick's landing in `resolveKickoff`. Test: `tools/ui-tests/drive-camera.js`.
- v5.97 (29 Nov): `PLAYER_MARKS` / `drawPlayerMarks`: marks over players for Rooted, Chomped, Eye Gouge, Baleful Hex, frog, Chaos
  Wastes gift, You Dope! (plus Stunned, Distracted), named in the unit panel. Add new lasting effects there. Test: `tools/ui-tests/player-marks.js`.
- v5.96 (29 Nov): Mootland Green (Halflings' pitch) toned down: softer grass, fewer/fainter flowers, pie and flower ring at half strength.
- v5.95 (29 Nov): every team roster (Teams, league Teams tab, tournament teams) is `HUB.roster(t)` with the Full / Stats & skills
  only switch; post-game advancement window has Back to players (Finish & save hidden meanwhile), and Finish & save with SPP still
  to spend asks first. Test: `tools/ui-tests/roster-views.js`.
- v5.94 (29 Nov): people's routes can jump (`getValidMoves` plans jumps for everyone; `o.jump: 'only'` for the Jump / Leap button,
  kept through `planRoute` / `movePlan.jump`); the computer's target alone flashes red (no line, no red squares on its other options,
  `aiMark` only while a block is live); Fumblerooski in a Blitz and on a jump. Test: `tools/ui-tests/leap-route.js`. The computer's
  own routes are unchanged (the non-'only' jump search is as before).
- v5.90 (29 Nov): `fs3` (fs1 + fs2 edits, `fsGo` 10, `fsReachC` 1, `fsCatch` 0, `fsPast` 2; counters `counts_fs2dbg.txt` /
  `counts_fs3dbg.txt` - fs2's blockers: no free Catcher, then 'past'). Paired v `k_p587` + `k_p587b` -0.007 +- 0.014 over 1,125; 0.10
  a game, too rare to show an effect - kept as the owner's coach-like idea, not worse.
- 28 Nov, Blocks on defence (not kept so far; scratchpad `bd1_edit.js`, `bo1_edit.js`, `bo3_edit.js`; new `nn/look/dbg/def_blocks.py`,
  `block_dice.py`). Study (v5.89 copy): when the other side has the ball drefsante Blocks with 58% of its players in contact (2.1 a
  turn), we with 36% (1.2); it has 1.24 two-dice Blocks at its turn start and throws 1.70 (it makes ~0.46 more by assists / order),
  we have 1.00 and throw 1.02; on attack we have 1.45 and throw 1.03.
  - `bd1` (defence Block bars `bdMin` 0.5 / `bdTurn` 0.2): +0.015 +- 0.025 over 375, but no change in play (1.1 Blocks a defensive
    turn, 1-die 0.17) - the bars aren't what stops us. Not released.
  - `bo1` (the owner's idea: assistPlan asked early `asEarly`, bars `asAfter` 1.5 / `asGain` 0.8, early Blitz at any target that
    makes the Blocks to come better `beAny`): our defensive 2-dice Blocks 1.02 -> 1.37 a turn, but drefsante scored 54% of its
    receiving drives (~40%): 13 early assist moves a game pulled the free players out of the screen. -0.091 +- 0.034 over 250, WORSE.
  - `bo2` (`beAny` only): -0.028 +- 0.013 over 1,500 (TOO CLOSE, -2.2 SE: effectively worse). `bo3` (early assists on attack only,
    `asDef` 0): -0.057 +- 0.026 over 375, WORSE. Lesson: moving players in or Blitzing for assists costs more than the extra 2-dice
    Blocks are worth, on both sides of the ball.
- 28 Nov, the owner's 0-0 v drefsante (replay; scratchpad `replay_def.py`, `nn/look/dbg/def_shape2.py`): at its 13 turn starts with
  the ball he had 9.5 of 10.1 standing players goal-side of it (5.5 within 3 rows), never marked the carrier (pinned 2 squares from
  the sideline, 11-14 out; it stalled and retreated). Brain x at 10-14 out: 6.6 of 9.0 goal-side, 4.0 within 3 rows, marked 58%.
  Test `sh1` (`sh1_edit.js`, `shOn`): no hunt squares, the screen only within `shRows` 5 rows of the carrier, a shell line behind it
  in place of the outlets. The owner also saw drefsante never switch sides: both sides' carriers change half in 13-14% of drives;
  drefsante keeps 1.8 players on the far half (1.1 goal-side); a free player of ours there within 10 of scoring is left free 59%,
  and with our carrier 13+ out means we score that turn 13% (2%), but we had one 0.13 times a game (`far_side.py`, `far_react.py`,
  `far_use.py`). Test `fs1` (`fs1_edit.js`, `fsOn`): a quick runner across the centre row, past every one of theirs near his row.
  - `sh1`: -0.045 +- 0.018 over 750, WORSE - and hardly the owner's shape (study_sh1, 10-14 out: goal-side 7.0 v 6.6, carrier marked
    62%): the formation only places players the other defensive plans (hb Blitz, ca1 assists, dp1 / plug) haven't already taken.
    A real copy needs those to stand down while their carrier is deep (a 'shell mode'); not built yet.
  - `fs1`: fires 0.46 a game; -0.046 +- 0.020 over 625, WORSE. Study_fs1: turn starts with a free far-side player within 10 of
    scoring 46 v 41 (no real change - the runner ends too far out or covered by our next turn), our receiving drives scored 24% v 29%
    (one player fewer round the ball).
  - `sm1` shell mode (`sm1_edit.js` on sh1, `smOn` + `shOn`: with their carrier 10+ out hbPlan / caPlan / dpMovePlan / plugPlan stand
    down, the formation places the rest): -0.077 +- 0.027 over 375, WORSE. Study_sm1 at 10-14 out: goal-side 7.3 (the owner 9.5,
    live 6.6), carrier marked 41% (0% / 58%), standing 9.1 (10.1 / 9.0); drefsante scored 42% of its receiving drives. Copying the
    owner's shape through brain x's plans doesn't get there, and the partial copies (zd1/zd2, sh1, sm1) were all worse.
  - Shell for stalling (the owner, 29 Nov: up by a touchdown late, hold them for 3-5 turns). Edits in `nn/look/dbg/edits/`
    (sh1 -> sm1 -> sm2 ... sm6, each on the one before), studies `look/dref/study_sm2..sm6.jsonl` (300 games, seeds 760000+, shell
    always on so the deep drives are many), measures `look/dbg/stall.py` / `stall2.py` (drefsante's deep drives: carrier 10+ out at
    a turn start, scored / time to score / by turns left), `counter.py` (we score after it loses the ball), `shell_gap.py`, pictures
    `shell_pics.py` (PIL; `--kick 1` from the kick-off). Its drives scored: live (hb2) 29%, sm1 32%, and every stricter shell worse:
    - `sm2` (`smPeel`: marked players behind the ball dodge back goal-side, 67%+): 38%; free-behind 0.6 -> 0.3, marked-behind
      stays 1.3 (re-marked), more of ours down.
    - `sm3` (`smSkew`, the owner's lopsided shell: strong-side rows `smDrop` 2 deeper, `smOut` 2 outlets high on the weak side): 35%.
    - `sm4a` (`smSetup`: a 'shell' kick-off set-up, 3 on the line, walls 4 and 7 back): 35%; `sm4b` (+ `smK` 3, screen 3 in front
      of the carrier): 37%. Pictures: the set-up is right at the kick-off, but on our first turn everyone goes up to the carrier
      (the screen sits 2-3 in front of him, deep in his own half) and into contact.
    - `sm5` (`smAsym` lopsided set-up, deep side random, and the kick (`smKickY` 2) to that side - landed there 64%): 37%.
    - `sm6` (`smHold` 8: the screen waits 8 from our end zone until the carrier comes): 42%, share .299. Lines hold for a turn or two,
      the carrier walks up unopposed and the blocks / Blitz plans still pull players into contact.
    - We also score less after winning the ball back in every shell (8-9% of its deep drives v 14%): no outlets up the pitch.
    - Goal-side never got past 7.6 (the owner 9.5). Leading late (smLead / smLate gates exist) the shell would cost, not save:
      no version slowed drefsante at any number of turns left. Not kept; no paired runs.
    - Line discipline (the owner: the shape breaks up at once; rows without gaps; keep the rows). `sm7` (`smLine`): in shell mode
      our turn is the carrier Blitz, Blocks from where the player stands (no follow-up), the rows filled, then the turn ends; rows
      side by side (5 centred on the carrier's row, 4 `smGap2` 3 behind), kick-off set-up `shellC` (5 side by side 4 back, 3 at 7).
      The rows now form and hold (pictures), but drefsante scored on 44% (`sm7a`) / 46% (`sm7b`, + `smHold` 8) of its deep drives,
      16-21% in its first turn (live 5%): 5 side by side cover ~7 of the 15 rows and its carrier runs round the end. `sm8` (study
      `sm7c`, `smSpread`: the same discipline with the full-width gapped rows 1/4/7/10/13 + 3/7/11): 46%, 15% first turn, share .327
      - the discipline itself costs (no marking of the carrier, no route-cutting moves, no plugs; receivers left deep).
    - Rows across the pitch with forwards on the line (the owner). `sm9` (`smRows`, `nn/look/dbg/edits/sm9_edit.js`): kick-off set-up
      `shellR` (5 on the line of scrimmage on rows 1/4/7/10/13, 4 three back on 2/5/9/12, 2 six back on 4/10), the same three rows in
      the drive, `smHold` 12 keeping the front row on the line. `sm9a`: drefsante scored on 44% of its deep drives (22% in its first
      turn), TD 0.74-1.64; `sm9b` (+ `smStrict`, `smCB` 0: only safe Blocks): 45%, 0.60-1.73. The set-up is right, but the front row
      on the line is in contact from drefsante's first turn and the rows mix into a scrum by halfway; a Catcher stood unmarked behind
      our rows for 3 turns (11 row squares for 11 players leave nobody to mark him) and scored from 14 out.
    - The owner's own shell (his replays v drefsante, `nn/look/mine` m2/m3 + the 0-0; pictures `nn/look/dbg/owner_pics.py`): five pairs
      on rows 1/4/7/10/13 (each a player with a team-mate straight behind: rows 4/7/10 on the line, 1/13 a square back), one deep;
      after the kick-off the line steps back a square out of contact and holds just behind halfway, pinning the carrier on a sideline
      12-14 out. `sm10` (`smPairs`, `edits/sm10_edit.js`, set-up `shellP`, `smHold` 11): first-turn scores 7-10% (sm9 19-22%), mean
      3.2-3.5 turns to score, 25% of drives run out at half-time, but scored 46% (`sm10a`, `smCB` 0) / 44% (`sm10b`) all game.
      Leading late (small n): 1-2 turns left scored 8% / 7% (live 14%), 3-4 left 22% / 24% (live 28%).
      - Gated to the owner's case (`smLead` 1, `smLate` 5: a touchdown up, 5 or fewer of their turns left; `study_g10` v `{"brain":"x"}`
        `study_g0`, same build `frozen_sm10`, 600 games each, seeds 770000; `nn/look/dbg/lead_late.py`). Leading with <= 5 of its turns
        left drefsante scored 30.7% (n 313) v 33.4% (n 386), level or ahead at the half's end 25.9% v 27.2%; <= 3 left 23.2% v 25.6%.
        But we scored 0.76 a game v 0.85 and points share fell .390 -> .359 (paired -0.031 +- 0.024): no clear gain where it aims,
        a lean worse overall. Not released.
- v5.89 (28 Nov): `hb2` (`hbEarly` 1, `hbTurn` 0.2; scratchpad `hb2_edit.js`, reason counters `hbdbg_edit.js` -> `hbd <reason>`,
  `nn/look/dbg/counts_hbdbg.txt` / `counts_hb2.txt`; study `look/dref/study_hb2.jsonl`). Paired v `k_p587` + `k_p587b` -0.002 +- 0.015
  over 1,000. Deep carrier marked 67% (45%) but marked v free now hardly differs - marking deep is not the lever; look next at
  drefsante's extra Blocks on defence (1.37 a turn v our 0.76) and its free receivers (43% of its turn starts v 24% of ours).
  The owner (28 Nov): spend machine time on tests rather than baseline games; tests still pair with `k_p587` / `k_p587b` (v5.87).
- v5.88 (28 Nov): `hb1` on in brain x (see CHANGELOG-FULL; scratchpad `hb1_edit.js`; counters `nn/look/dbg/counts_hb1.txt`). Paired v
  `k_p587` + `k_p587b`: -0.007 +- 0.015 over 750 (not worse); 0.67 helper Blitzes a game, 0.18 follow-ups it wouldn't have made.
- 28 Nov, defence study (the owner: improve defence next). `study_def587` (v5.87, 300 games, season3, seeds 760000+, `--positions --acts`):
  drefsante receiving scores 36% of drives (we 26%); 1.21 touchdowns a game v our 0.96. New scripts in `nn/look/dbg`: `mark_src.py`
  (how defenders end up next to the carrier), `blitz_use.py` (Blitz / Block targets on defence), `mark_worth.py` (drive results by
  carrier marked or free). Findings:
  - Carrier marked at the attacker's next turn: drefsante 72% (1.40 markers), us 53% (0.90); with the carrier 13+ out 71% v 44%.
    Walks next to him are level (0.66 v 0.61 a turn); the gap is Blitzes (0.33 v 0.14) and Blocks (0.12 v 0.02) that end next to him.
  - 13+ out, drefsante Blitzes one of our carrier's helpers 43% (then next to the carrier 93%), the carrier 35%, elsewhere 18%;
    we Blitz a helper 9%, the carrier 25%, elsewhere 54%. drefsante also Blocks more on defence (1.37 a turn v our 0.76).
  - Worth (correlation): its carrier 13+ out marked -> it scores that drive 39% (free 44%), ball not its own next turn 37% (27%);
    7-12 out marked 61% (free 82%). Its best team-mate can walk in with no dodge 43% of its turn starts v drefsante's defence 24%.
  - Not measured here (needs `--blocks`): hits on the carrier. Actions ending in a Turnover have no end record in `acts`.
  First experiment: `hb1` (scratchpad `hb1_edit.js`, switch `hbOn`): with their carrier 13+ out and unmarked, no Blitz worth it on
  him, Blitz a helper and follow up next to him.
- v5.87 (28 Nov): `sw5` on in brain x (see CHANGELOG-FULL; scratchpad `sw2_edit.js` .. `sw5_edit.js`, logger `pz_edit.js`; counters
  `nn/look/dbg/counts_pzdbg.txt` / `counts_sw*.txt`). Paired v `k_p586` + `k_p586b`: sw5 -0.002 +- 0.018 over 625 (not worse); sw2
  -0.040 +- 0.019 over 625 (worse); sw3 (old switch, passes at own odds, no landing less safe) stopped at 125 (-0.044 +- 0.039) for sw4;
  sw4 -0.033 +- 0.014 over 875 (worse). Lesson: the old switch's forward hand-offs are worth more than their losses suggest - cutting
  how often they happen loses; making them safer (step-ins) doesn't. The pass logger (`pz <plan> <kind> <odds> <outcome>`, `pk ...
  scored/kept/lost` at our next turn) is reusable on any copy.
  Checked: `k_p587` .413, `k_p587b` .420 (avg ~.417, 29.1% won); paired v v5.86's two runs +0.007 and +0.013 +- 0.012 - not worse,
  slightly up. Judge new ideas with `--pair k_p587 k_p587b`.
- 28 Nov, where the gap is now (the owner: confirm it before the next step). Study `study_v586` (v5.86, 300 games, season3, seeds 760000+,
  the same seeds as `study_v542`): won 95 drew 66 lost 139, touchdowns 277-358 (.427; v5.42 there .437, 305-390 - 300 games are +-.025).
  - Drives (`drives.py`, `drive_funnel.py`): we receive -> we score 26%, it 25% (level; v5.42 30/26); it receives -> it 37%, we 21%
    (v5.42 39/19, v5.48 45/17). In touchdowns a game: our receiving drives +0.02, its -0.29 - all of the -0.27 gap is its receiving drives.
  - Stalls: 136 of our 618 receiving drives end at half time with us holding the ball (13 squares out; 0.45 a game), it 63 of 540.
    Per own turn starting with the ball we score 14% of them, it 20%; gain per turn 3.1 v 3.3.
  - Ball lost in our own turn (`own_losses.py`): 14% of turns starting with it (0.67 a game), v5.42 8% (0.37), drefsante 9%. The rise:
    passes and hand-offs. Before the last turn our passes (`pass_yield.py`) score that turn 10%, a Turnover 37%, 0.52 a game; its
    score 47%, Turnover 28%, 0.21 a game (its hand-offs 50% / 25%, ours 14% / 15%). Passes by a carrier who already held the ball
    (not pick-up-and-pass): 116 in 300 games (v5.42 33), 47 failed (32 not caught, 13 fumbled) - we pass to move up, it passes to score.
  - First turn after receiving: Turnover 24% (v5.42 39%, it 18%); held after it 80% (65%, it 79%) - the pick-up fixes worked.
- v5.86 (28 Nov): ho3 (last turn) + long ball (`lbOn`) + clearing block (`ho4Clr`) + fuller deep receivers on in brain x (scratchpad
  `ho3_edit.js` then `ho4_edit.js`; `nn/look/dbg/ho3.diff`, `ho4_on_ho3.diff`). Paired v `k_p585` + `k_p585b`:
  - ho3 with chains before the last turn (`chainBar` 0.5): -0.024 +- 0.010 over 1500 - not kept (230 chains, 121 early).
  - deep receivers alone (`deepN` 2, `deepSafe` 99, `deepNoBlock` 0): -0.021 +- 0.011 over 1500 - too close.
  - all four together (`frozen_ho4d.html`): -0.008 +- 0.014 over 1250 - not worse; released. 66 long balls (48 second links, 20 walks),
    99 last-turn chains, 21 clearing blocks over 1250 games.
  The v5.86 baselines (`k_p586`, `k_p586b`) judged against v5.85's runs are the check - if worse, put the deep receivers back first
  (`deepN` 1, `deepSafe` 0, `deepNoBlock` 1); the long ball rarely fires without them.
  Checked: `k_p586` .409, `k_p586b` .404 (avg ~.407, 28.2% won); paired v v5.85's two runs +0.006 and +0.002 +- 0.013 - not worse,
  about level. Judge new ideas with `--pair k_p586 k_p586b`. Progress chart: claude.ai artifact "Brain x v drefsante" (scratchpad
  `brainx_progress.html`; levels from the k_*.txt runs; results before v5.41 sit ~.03 low, the bridge pick-up bug).
- v5.85 (28 Nov): `cbz2` + `ajb1` on in brain x (see CHANGELOG-FULL; scratchpad `ajb_edit.js`, `nn/look/dbg/ajb1.diff`), each tested alone on
  v5.84 paired v `k_p584` + `k_p584b`: cbz2 +0.013 +- 0.024 over 250, ajb1 +0.001 +- 0.017 over 875 (both not worse). Not tested together:
  the v5.85 baselines (`k_p585`, `k_p585b`) judged against v5.84's runs are that check - if worse, take ajb1 out first (it fires ~4.5
  times a game and takes the Blitz from other uses).
  Checked: `k_p585` .393, `k_p585b` .412 (avg ~.402, 28.0% won v v5.84's 25.6%); paired v v5.84's two runs +0.004 and +0.023 +- 0.013
  - together about +0.013, the best so far but not proven. Judge new ideas with `--pair k_p585 k_p585b`. After an ajb1 Blitz (12
  logged mirror matches, `nn/look/dbg/ajb_audit.js` + `ajb_sum.js` + `mirror_ajb.js`): 93 of 96 ended free, ~85 went on to the
  job planned (pick-up 7/8, plug 16/16, escort / cage / dp mostly), 3 drifted (support), 4 stood; 6 of 102 Blitzes ended the action.
- 28 Nov, v5.84 run twice on the test seeds (`k_p584` .389, `k_p584b` .388 - the two runs agree this time): paired v v5.83's two runs
  +0.004 +- 0.013, about level (25.6% won, 26.5% drawn). Live line so far: v5.81 .378, v5.82 .367, v5.83 ~.385, v5.84 ~.388. Judge new
  ideas with `--pair k_p584 k_p584b`. Not kept: `cbz1` (the owner's idea: our marked carrier Blitzes a player next to him, follows up
  and carries on, `cbz_edit.js` in the scratchpad / `look/dbg/cbz1.diff`): fired 0.7 a game v drefsante, -0.096 +- 0.038 after 125 -
  a failed Blitz leaves the ball loose among their players early in our turn.
- v5.84 (28 Nov): ab1/ab2 (`abOn`, `abMove`), `pupLeg` + `pupMove`/`passMove` 80, `pkMin` 45 on in brain x (see CHANGELOG-FULL); each tested
  alone on v5.83 (`frozen_fix583.html`, paired v `k_p583` + `k_p583b` averaged): ab3 +0.018 +- 0.013 over 1,500 (TOO CLOSE, not worse), pp1
  -0.003 over 500, pk45 -0.004 over 875 (both not worse). Audit tools: scratchpad `audit_edit.js` / `audit2_edit.js` (debug copy logging
  decisions into window.__audit), `mirror_audit.js`, `audit_sum.js` - worth copying into nn/look/dbg if used again. Audit also found: no
  Blitz ever from a player already next to his target; no hand-off + pass in one turn; follow-ups, jumps and scoring runs fine.
- 27 Nov, v5.83 run twice on the test seeds: `k_p583` .400, `k_p583b` .369 - the same code 0.031 apart over 1,500 games each. v5.83 is
  about .385, near v5.81's .378: the cs1/se1 releases are about level, not the +0.02 estimated. k_seq.py's `--pair` now averages runs.
  Not kept (27 Nov): `pc1` pass cover before their last turn (its last-turn scoring 25/64 v 24/62), `pcHit` receivers first for hits
  (-0.025 over 375), `zd3` / `zd4` / `zd5` (late-half, gap-filling, keep-blocks versions of the out-of-contact line: -0.06 to -0.17).
  Summary page of every experiment: https://claude.ai/artifact/NmGDSKw45BHKdWPf8pTEmd (private to the owner).
- 27 Nov, the owner's out-of-contact defence (from his 1-0 win v drefsante: its blocks 25 -> 11 a half when he stood off; not kept,
  `nn/look/dbg/zd1.diff`, `zd2.diff`, frozen_zd1/zd2): `zd1` (zdOn) - screen two squares off their front line, no formation square next
  to theirs, no hunters, no dp1/plug moves, only 2-dice or carrier blocks; `zd2` + `zdStepBack` (players in contact move or dodge at
  zdProb 60 to a square next to none of theirs) and no "covered by a neighbour" formation shortcut. Ours in contact at drefsante's turn
  starts: live 4.3, zd1 3.3, zd2 2.2 (the owner 1.5). drefsante still scored on 48% of its drives (live 44%) and in two-thirds of halves
  (`nn/look/dbg/zd_drives.py`, study_583p / zd1p / zd2p) - standing off doesn't stop it. Paired k_seq: both NO GAIN after 125, .308 -
  -0.17 v k_p583 (its first block ran hot, .480), -0.10 v k_p581 / k_p582 on the same seeds: clearly worse always on. The leading-only
  and near-our-line / end-of-half triggers weren't tested (too rare to measure; the drive numbers give no reason to expect a delay).
- 27 Nov, v5.83's paired run `k_p583` (`frozen_583.html`, seeds 910000-911499): .400 (v5.81 .378, v5.82 .367 on the same seeds).
- v5.83 (27 Nov): `se1` on in brain x, pinned players only (see CHANGELOG-FULL). Paired k_seq (`k_se2`, `frozen_se2.html` = v5.82 +
  se1) BETTER after 625: +0.043 +- 0.018 v `k_p582`; but v the other run of v5.82's code on those seeds (`k_cs1`) only +0.002, v
  v5.81 (`k_p581`) +0.035 - the v5.82 run came out low (.367 v .378 for v5.81; same code run twice on 1,000 seeds differs by 0.009).
  Best guess: ~+0.02. `se1` for every marked player (v5.81, `k_se1`) dodged 1.6 a game: NO GAIN after 375. Study `study_se2` (72
  games) won 11 drew 18 lost 43 - a bad run, not a bug (its paired test started +0.052). New tests on v5.83 need `k_p583`.
- **27 Nov, the k_seq tests were biased - now paired (`--pair k_p581`).** Every test played seeds 910000+ in the same order against a
  baseline from other seeds (913000+). A seed's result carries over between versions (game for game r 0.1-0.45, about 0.3), so all tests
  rode the same luck: over 29 tests the average after 125 / 250 / 375 / 500 games was .385 / .391 / .384 / .378 - the "good start, then
  fades" the owner kept seeing - and v5.81 itself scores .378 on 910000+ v .388 on 913000+ (`nn/look/dbg/blockcheck.py`). Fix: `k_p581`
  (v5.81, `frozen_581.html`, seeds 910000-911499, 1,500 games) and `k_seq.py ... --pair k_p581`, which judges each game against v5.81 on
  the same seed (`--judge` re-judges games already played). It removes the bias; it doesn't make tests much more precise. **Tests on
  v5.82 code need a v5.82 paired run first** (`k_seq.py p582 '{"brain":"x"}' --fixed 1500 --seed 910000 --html <frozen v5.82>`).
  Re-judged (paired): `do1` +0.012 +- 0.019 (625), `ab2` +0.010 +- 0.022 (625), `ab1` 0.000 +- 0.024 (500) - no verdict, not ruled out;
  `wb1` -0.004 +- 0.021, no gain.
- v5.82 (27 Nov): `cs1` on in brain x, into the crowd on purpose (the owner's idea; see CHANGELOG-FULL). Paired k_seq 1,000 games +0.007 +-
  0.015: no gain shown, NOT WORSE (kept on the owner's rule). Per game v drefsante: 0.47 pins, 0.21 fills, ~0.6 Blitzes / 0.15 blocks set
  up for the crowd (counts include the turn planner's repeat asks). Study (36 games, seeds 760000): theirs into the crowd 0.17 a game
  (live 0.11) - drefsante rarely gives the chance; mirror matches 7 to 1.
- 27 Nov, how drefsante puts ours in the crowd (`nn/look/dbg/surfed.py`, 720 games, 0.44 a game): 90% were standing on the sideline row
  when its turn began, 79% hit from straight infield (no push square on the pitch), 72% plain Blocks; Linemen 41%, Catchers 34%. Ours on
  that row at its turn start: pinned (one of theirs straight infield) 0.55 a game, 46% go in; marked 0.74, 15%; nobody near 0.97, 3%.
  Of those lost: 35% our turn had ended in a Turnover, 51% had stood there since our turn began (usually blocking from there). In
  progress: `se1` (`nn/look/dbg/se1.diff`, `frozen_se1.html`, on v5.81): early in our turn a pinned or marked player on the edge is kept
  out of the blocks and dodges off the edge after them (seProbPin 34% pinned, seProb 50% marked; a fall leaves him safe from the crowd),
  and a follow-up that leaves him less exposed is taken. Study `study_se1` (72 games) and paired k_seq queued.
- 27 Nov, the ball won back and the Blitz (all not kept so far; diffs in `nn/look/dbg/`): live, we win the ball in our own turn 1.1 times a
  game and still hold it at our next turn 56% - 48% with no team-mate next to the carrier at drefsante's turn start, 62% with two, 70% with
  three (`wonback.py`). `wb1` (wbOn: 3 more bp1 moves, marked players dodge to protect the carrier at turn end; 0.43 dodges a game): no gain.
  The Blitzer's action always ended after the block (game and BotBowl bot): `ab1` (abOn: he picks up a loose ball he can reach if no
  team-mate is likelier, or carries it on - `afterBlitz`, bridge op `afterBlitz`, bot patch `ab1_bot.diff`; 0.66 pick-ups a game) and `ab2`
  (+ abMove: otherwise his movement left goes where the team would send him - dp1/plug/screen, bp1/cage, support; 4.7 a game). `do1`
  (dodge-out on defence: marked players dodge to shut the carrier's run once their blocks are in - `threatOf` is ~0 against a cage; 2.7
  a game). Paired verdicts above.
- 27 Nov, dodge-out on defence (`do1`, the owner's idea from the same-start pictures; not kept, `nn/look/dbg/do1.diff`, frozen_do1.html):
  found that brain x never moves a marked player on defence unless he's nimble (`canReposition`), and the screen steps use sure moves
  only, so players stuck in bad block layouts just stand. do1: at the end of a defending turn (after blk1), up to doN marked players
  who haven't acted (standing, or lying with MA 4+ to stand and go) dodge (doProb 60+, with a re-roll if one would go on it) to where
  they shut most of the carrier's run *once their blocks are in* (our players in contact with theirs don't count - the plain
  `threatOf` is nearly always 0 against a cage, which is likely why plug/cd/dp did so little v drefsante) or a free receiver
  (doRecv 2), weighed against falling there, plus doEsc 0.4 per opponent left behind (x1.5 lying, x1.5 Catch/Pass). Marked players
  lying down wait for it and stand where they are otherwise. Fired 2.7 a game (0.08 stand-and-dodge). k_seq doN 3: NO GAIN after
  625 (.385 v .388; touchdowns 0.87-1.27 a game, the same as without). Not covered: after we win the ball back (the owner's other
  points - the ball-winning Blitzer left out in front, downed Catcher/Thrower in a crowd): its own step if tried.
- 27 Nov, new k_seq baseline `k_b581` (v5.81, 2,000 games, seeds 913000+, `frozen_581.html`): .388, won 525 drew 501 lost 974,
  touchdowns 1728-2514. Now k_seq.py's default `--base`. (v5.70's was .386: the "live about .38" figure came from short runs.)
  Same-start pictures of a turn under several settings: `nn/look/dbg/endturns.js` (collect / play, VARS for the settings), `draw_ends.py`, `shot.js`, `rank.py`.
- 27 Nov, lane closure by forward room (`cd2` reworked, the owner's idea; not kept, `nn/look/dbg/cd3.diff`): `laneRoom` = their
  players' no-dodge progress towards our end zone this turn (within cdBand 3 rows of the carrier or in hand-off reach; carrier x1.5),
  a sure move in the band, at most cdDepth 6 behind the carrier, when it cuts that by cdMin 2; cdN 5 a turn. cdTeam 1 also tries the
  12 best moves in pairs (two players shutting a lane together) and makes the pair's better half first. Studies (seeds 760000 v gs3
  .396, 105-150): single 7.7 moves a game, .417, 108-156; team 4.2 + 3.8 paired, .367, 101-157. Both left their free walk-ins up
  37 -> 48% (players drawn into the band leave wide receivers free); the carrier's own no-dodge room unchanged (2.1). k_seq single:
  NO GAIN after 375 (.363 v .386), touchdowns 0.87 scored / 1.37 conceded a game v the baseline's 0.86 / 1.27 - conceded MORE.
- 27 Nov, rolling lane closure (`cd2`, the owner's idea; not kept, `nn/look/dbg/cdb.diff`): cd1, but only their free receivers
  within cdBand 3 rows of the carrier (or in hand-off reach) count, and our closers stay in the band, at most cdDepth 6 behind him.
  Fired 0.85 a game; free walk-ins 37 -> 36%; study_cdb .404 (113-152 v gs3 105-150). k_seq NO GAIN after 250: .362 v .386,
  touchdowns 0.92 scored / 1.32 conceded a game v the baseline's 0.86 / 1.27 - not fewer conceded, so not doing its job.
- 27 Nov, lane-closing alone today (cd1, cdN 2; only acts when they have the ball; study_cd2, seeds 760000 v study_gs3; the owner
  asked what it does to touchdowns): won 29 drew 21 lost 70 (.329 v .396), touchdowns 89-157 v 105-150 - 0.74 v 0.88 scored, 1.31 v
  1.25 conceded a game. drefsante scored in fewer of its turns with the ball (ordinary 18 -> 15%) but had the ball in more of them.
  Our spells won back start further out (16.2 v 15.3 squares) and score 23% v 26%; after kick-offs 23% v 31% (cd1 can't touch those:
  partly luck - `nn/look/dbg/spells_cmp.py`). Same story as its 1,000-game test at v5.20 (scored 582 v 655, conceded 1,387 v 1,393).
- 27 Nov, a combined defence (owner's go; not kept): drefsante marks the carrier AND leaves few walk-ins, so both at once. dm1 =
  `mc2.diff` (mcN 2, mcProb 50) + dp1 with more moves (dpN 6, dpGain 0.02): study_dm1 (seeds 760000, v study_gs3) carrier marked
  45 -> 56%, 1.0 next to him (0.69), walk-ins 37 -> 42% (not cut), .396 level; k_seq NO GAIN after 250 (.348 v .386, -0.038 +- 0.028,
  likely worse). dm2 = mc2 + cd1 (cdN 2): walk-ins 37 -> 35%, conceded 145 v 150 but scored 91 v 105, study .358 - dropped. dp1's
  extra moves don't go after walk-ins (it weighs routes by its own odds); cd1 does, and costs the attack as before. Marking the
  carrier has now failed three ways (mc1, mc2, dm1).
- v5.81 (27 Nov): a built-in "Default (classic)" Human team in the new-match team menu (`CLASSIC`, key `classic:human`; `raceFor`):
  BotBowl's competition team (2 Blitzers, Thrower, 2 Catchers, 7 Linemen, 3 re-rolls, no apothecary) - the one to use against drefsante.
  Blood Bowl only, not in Sevens or the two-device lobby. More races can be added to `CLASSIC`.
- 27 Nov, does either bot defend differently when it matters? (`nn/look/dbg/closeout.py`, study_gs3 + acts2, 240 games; close-out =
  the defender leads in the 2nd half or 2 or fewer turns are left in the half; at the attacker's turn start with the ball.) Neither
  changes its shape: brain x ordinary / close-out - carrier marked 46/47%, next to him 0.72/0.74, deep 2.3/2.6, and a team-mate free to
  walk in with no dodge 36% -> 50%, scored 18% -> 27%; drefsante 69/71%, 1.38/1.44, 1.7/1.9, walk-ins 15% -> 22%, scored 13% -> 18%
  (both concede more late: the attacker goes all in). A free walk-in decides it: scored 37-58% with one, 5-14% without. Tackle-zone
  cover between the ball and the end zone is the same for both (1+ zone 17-19% of the squares, 2+ 5-7%: neither overlaps much). The
  defensive settings (study_def) cut our walk-ins 36 -> 22% / 50 -> 34% but scoring didn't fall (close-out 29%): the carrier got
  freer (marked 41%, runs in 11%) and it scored without a walk-in 14% (v 10%). drefsante does both jobs at once - its carrier marked
  ~70% AND few walk-ins - with fewer players deep (1.9 v 2.3-2.6); each of our rules does one (cd1/lm1 receivers, mc1/mc2 the carrier,
  each no gain alone).
- 27 Nov, test speed v drefsante (BotBowl): a game takes ~18 s on one worker - our AI's bridge ~50% (brain x's turn planning ~58 ms a
  question, ~130 a game), drefsante ~36% (half of it its own `updateModel`, which hands the whole position to its Java side through team
  files at every decision - its author's comment calls it the bottleneck), BotBowl's engine only ~5%. In the bridge's Node, the game's
  repeating chores ran for nothing (pitch-texture rebuilds every 5 s, as jsdom never shows a drawn pitch, plus autosave and repaints):
  `tools/bridge-server.js` now stops them. Same answers to 545 recorded questions; 56 games on 14 workers 150 s -> ~122 s (twice each), so
  ~20% faster (1,000 games ~27 -> ~22 min). Left: drefsante's `updateModel` (needs its Java side changed) and brain x's own thinking -
  not worth it for now (the owner: ideas, not run time, are the bottleneck). Also found: **a seed doesn't repeat a game v drefsante** -
  its Java setup puts its players on the same squares in a different order from run to run, so two runs of one seed part at the first
  kick-off (not Python's hashing; k_seq compares with stored runs, so it doesn't rely on pairing). Profiler: scratch only (evaluate.worker
  in one process with timers round each bot's act, the bridge's ask and drefsante's updateModel; NODE_OPTIONS=--cpu-prof for Node).
- 27 Nov, playing drefsante in BludBowl checked (the owner's 2-0 win v it, `nn/look/mine/`; scripts `nn/look/dbg/replay_text.py` -
  a match export as text, `dref_turns.py` / `dref_actions.py` - each of its turn starts / actions rebuilt and asked again,
  `nn/look/standin/run.js` - brain x v drefsante in the browser, counting stand-ins). Its decisions are reproduced from the rebuilt
  positions (first action of all 16 turns), so BludBowl hands it the game faithfully. Brain x stood in for ~1 decision in 250 (passes
  and hand-offs that moved first, a set-up BludBowl refused); kick-off events and interceptions are always brain x's. The Ogre and
  Halfling (not in BotBowl's Human team) changed nothing (8 matches each: 7-12 v 7-11). BludBowl sends BB2025 stats (AG and AV as
  target numbers, an Ogre's 4+ reads to it as AG 4), as BotBowl Season 3 does for its Humans; converting them changed 11 of 110 of its
  actions and didn't stop its Ogre carrying, so left as is. v5.79: asked again mid-action (see CHANGELOG-FULL); its own answer is
  nearly always "end the player's turn", so the real fix was stopping brain x's carry-on after its pick-ups. Strength by platform
  (brain x v drefsante, Humans): BotBowl 60 games, drefsante 31-13-16, touchdowns 84-55 (.60). In the browser before v5.79 it lost
  (24 matches: 14-23); v5.79 with BotBowl's Human team (no Ogre or Halfling) 48 matches 25-13-10, 60-35 (.63) - the same as BotBowl;
  with the BB2025 Human team 36 matches 36-46 (.44); v5.80's agility on its scale 26-23 in 24 (unclear). Brain x is as strong in
  BotBowl as in the browser (v the scripted bot, 120 each: BotBowl 88-26-6, 170-30; browser v the port 79-27-14, 166-44), so the
  k_seq results stand. For games v drefsante: a Human team without the Ogre and Halfling plays it at its BotBowl strength.
- 26 Nov, look-ahead revisited (owner's priority: the AI). The win predictor (bb_v3c) and ev1's result head add little beyond simple
  facts (17 Nov, ai-training/README "What the outcome predictor goes by", "ev1"), so the check was ev1's SHORT-TERM heads
  (`nn/look/evalshort.py`, same split as evalcheck.py, 18,648 held-out turn starts of AI-v-AI matches, v a gradient-boosting
  simple-facts model): we score this turn - log loss 0.053 simple v 0.046 ev1 (0.045 blended), what the simple facts miss of its
  prediction tracks what they miss of the real outcome at +0.38 (result head +0.15); they score in their reply - 0.091 v 0.086
  (0.085), +0.26; our turn ends in a Turnover - ev1 worse than simple (0.555 v 0.541), +0.06. So the scoring heads do see the
  position, the Turnover head doesn't. Paired check (`tools/ai-whatif.js play --to reply`, `nn/look/pairjudge.py`, Humans v Humans
  brain x, positions where two settings choose differently, each choice played 8 times to the other side's reply): ev1's "they
  score in their reply" head, read on the board as the other side starts its turn. (a) default v defensive settings (defN 2, dsN 1,
  fwD 0, bpProg .02), 578 positions: play-out AUC .94 but it says 7.5% where 10.7% happen; per-position B-A differences correlate
  +.17 (+.24 allowing for play-out noise); playing its pick v always-defensive -0.003 +- 0.005 conceded a decision - nothing.
  (b) default v ending the turn at once, 600 positions: correlation +.60, but it rates idling +1.7 points riskier where it is +5.0,
  and its pick concedes +1.5 +- 0.8 points a decision MORE than always acting (it takes idle 30% of the time). So it ranks choices
  only roughly, under-rates the danger of leaving the board as it is, and is no basis for a look-ahead as it stands.
  Play-outs as the judge instead (`nn/look/pairsplit.py`, same data: pick by m play-outs a choice, scored on the other 8-m): default v
  defensive, value = we score this turn - they score in their reply: always-defensive +0.009 a decision over default, picking by 4
  play-outs +0.003 +- 0.007 over always-defensive (by 1: -0.003); default v idling: picking never beats always acting. And the reply
  window is myopic: it rates the defensive settings better, yet played all game they lose (k_seq). Playing on to full time
  (`--to game`) would fix that, but one decision moves the final score ~0.01-0.05 against a spread of ~1.5 touchdowns: thousands
  of play-outs a choice. So no look-ahead by play-outs either, with brain x as the stand-in opponent.
- 26 Nov, what "defending" means for each bot (`nn/look/dbg/defmeans.py`, `mark_why.py`, `mark_how.py`, on study_gs3): at the
  attacker's turn start with the ball, both keep ~6.3 players goal-side and ~2 deep, but drefsante has its carrier marked 72% (1.40
  players) v our 44% (0.68), his no-dodge running room 28 squares v 48, a team-mate free to walk in 21% v 43%. Both hit the carrier in
  43% of defending turns and win the ball ~a third; the gap is the turns he isn't hit: it leaves ours marked 74%, we its 41%. Both start
  those turns with ~0.75 players able to walk next to him and ~4.5 a dodge away. `mc1` (not kept, `mc1.diff`): free players' sure moves
  next to him (mcN 2) - marked 44 -> 50%, 2.2 a game; study .471 (luck), k_seq NO GAIN after 500 (.375). `mc2` (not kept, `mc2.diff`):
  plus, last in the turn, one more by a dodge or Rush (mcProb 50; marked ones may dodge off) - unhit-turn marking 41 -> 51% (0.92
  markers), running room 38; study .454, k_seq NO GAIN after 625 (.377). Tighter marking of the carrier, as far as we got it, doesn't
  win games either.
- 26 Nov, "as defensive as possible all game" (owner, out of interest; settings only, v5.78 + defN 2, dsN 1, fwD 0, bpProg 0.02,
  `study_def.jsonl`): won 24 drew 27 lost 69 (.312 v .396), touchdowns 0.68-1.40 a game v 0.88-1.25 - fewer scored AND more
  conceded; spells with the ball no longer (1.8 turns), lost as often. FUMBBL coaches (nn/data/drives.md): spells ~2.8 turns, ball
  lost 33% of them, against ~60% for both bots here.
- 26 Nov, the second touchdown / winning the ball back (owner's follow-up to the lead figures). We hold the ball while one up only
  0.3-0.4 turns a game (we score, then kick off), scoring 21% of them (level 15%) - nothing to tune (`nn/look/dbg/oneup.py`). Spells
  with the ball by score (`drives_lead.py`, study_gs3 + acts2): with us ahead, drefsante's spells score 21-26% and we win the ball back
  60-68% (level: it scores 37-40%); our spells while ahead score 34-37% but lose it 44-55%. Hits on the carrier (`carrier_hits.py`
  on study_gs3): we hit its carrier in our half on 1 die 71% of turns (it ours 63%), the ball comes loose about half the time either
  way. `kp1` (not kept, `kp1.diff`): ahead in the 2nd half our carrier values ground at kpProg 0.02 instead of bpProg 0.1 - our
  spells while ahead still lost it 44%, study .354 v .396. Dropped. Leads don't seem to slip for one fixable reason: the ball
  changes hands every ~1.7 turns whatever the score.
- 26 Nov, `pz3` (not kept, `nn/look/dbg/pz3.diff`): the same trigger as `pz1`, but pressure instead of a shape - each player of
  theirs who could take a hand-off or pass and walk in (free, within move + 2 of our end zone) gets a marker on his goal side before
  the screen (pzN 4; ~7 a game). Study .438 v .396 on the same seeds, but in the targeted turns it still scored 26% (v 24%), free
  walk-ins 50% -> 46%; it just ran in with the carrier more. k_seq NO GAIN after 500 (.379 v .386). Three ways of defending these
  turns (two shapes, marking receivers) have changed nothing: drefsante's scoring then looks like it comes from turns earlier
  (where the ball already is) rather than from our last-turn positions.
- 26 Nov, protecting a lead / seeing out a half (the owner's idea; `pz1`, not kept, `nn/look/dbg/pz1.diff`). Leads (study_gs3 +
  acts2, 240 games): we led in 92, won 57 drew 28 lost 7 (38% not won; drefsante 22%); every lead lost was one touchdown, 16 of 35
  equalised in turns 1-5 of the 2nd half, a 2+ lead always won. In the turns that matter (drefsante has the ball with 2 or fewer turns
  left in the half, or the 2nd half while we lead) it scores 24-29%; its carrier can run in himself in only 15-24% of them, but a
  team-mate is free to walk in (no dodge) in ~50% - the threat is the hand-off, not the run (`pzpath.py`, `pzhow.py` logic: 35 of 61
  scores a run by the carrier, 21 hand-offs, half after a Blitz, a quarter from a loose ball). Tried, same trigger, formation only:
  (a) two staggered lines two rows apart across the carrier's reach + free players ahead of him marked + one deep, no outlets: scored
  27% (v 24%), study .325 v .396; (b) a full-width wall (rows 1,3,..13) 4 out from our end zone + a second line + everyone past it
  marked: free walk-ins 50% -> 42% but it dodged through (18 dodges in 80 scores v 9 in 61), scored 28%, leads not won 55%, study .338.
  Both dropped before k_seq. Pulling players back to a set shape lets it walk up and Blitz a hole; what holds leads is likely pressure
  on the carrier / ball (or scoring the second touchdown), not a deeper shape.
- 26 Nov, `sl1` and `da1` retested properly (brain x playing, on top of v5.78; diffs as before in `nn/look/dbg/`), both dropped:
  `sl1` (slOn 1): slDown fired 6.5 a game (slBlk never), drefsante's blocks on our sideline players 0.78 -> 0.65 a game, into the
  crowd 49% -> 38%; study .396 (v5.78 .412); k_seq NO GAIN after 125 (.320). `da1` (daN 2, daGain 0.08): 1.6 a game, the block
  followed 65%, our set-up blocks on defence 6.1 -> 6.6 (drefsante 9.9); study .413; k_seq NO GAIN after 125 (.308). The same
  125 games with both off: .356 (v5.78 .368), so the merged code wasn't the cause. Keeping marked players down and moving helpers in
  on defence both cost games against drefsante.
- v5.78 (26 Nov): `gs1` on in brain x - the owner's sideline gang-up on our receiving turn (see CHANGELOG-FULL). First version found
  no targets (drefsante's wide pairs stand 2 behind its line; looked only 1 back) and its helper moves mostly weren't followed by the
  Blitz (the check reused the Blitzer's routes from before the helper took his square). k_seq: no gain (.373/500), NOT WORSE
  (.381/875). Diagnostics: `BRIDGE_COUNTS` + a debug copy (`nn/look/dbg/frozen_gs_dbg.html`).
- 25 Nov, a testing mistake found: `nn/look/drefstudy.py --aip '{"gsOn":1}'` (no "brain") ran the Classic AI, so the new switch never
  ran. That hit today's `sl1` (study_sl..sl4), `da1` (study_da, da2), the first `gs1` study and study_acts (the team-play and
  exploits "brain x" figures were Classic). Fixed: drefstudy now plays brain x unless --aip names a brain ('{"brain":"classic"}' for
  the Classic AI). Earlier studies and all k_seq runs set "brain":"x" and are fine. sl1 and da1 need testing again.
- v5.76 (25 Nov, the owner asked after forgetting to save a match v drefsante): the last three finished matches are kept
  automatically in My matches (`REC.autoKeep`, `auto: true`, "recent" tag), with Keep / Rename (`REC.pin`); Settings > Keep my
  last matches (`bb-autokeep`). The summary's Save turns the recent copy permanent.
- v5.72 (job session, 23 Nov, owner's ask): computer's block quicker (`T.fast` on its trays in `startBlock`: settle in 0.55x the roll
  length, min 450 ms; `bbDice`/`diceChoice` pick waits 900+1300 -> 450+800 ms, block re-roll 1100 -> 700). Armour/injury toasts
  off by default (`DICEFX.S.arm()`, `bb-dice-anim-arm`, Settings row `st-dice-arm`) - they lagged behind the pitch. Possible later:
  make them keep up (show at once / skip when stale) and default them back on.
- v5.71 (job session, 23 Nov): **new dice sounds**, sound G from `tools/dice-prototype/sounds.html`, in `SFX` (`SFX.dice`: `group`,
  `land`, `hit`, `rattle`, `log`; the old `diceClack`/`dice` keys now play it). Scheduled on the AudioContext clock from real time
  (`CLOCK.real()` - NB `performance.now` runs with the game's clock, so don't use it for audio sync). `DICEFX.settle` schedules each
  die's landing (touchdown at J = .62, the pattern's 0.144 s hit on the hop's landing at q = .75, first 0.3 s mapped onto the landing
  phase, tail 0.8x after); `tumble` rattles from its frame loop (stopped by settle/stop/clearBox, a hidden box or tab); `finish` (tap)
  cuts to one hit. Choices: dice through `filt` like everything else (13 kHz, doesn't dull it), so they get the game's hall too;
  computer's animated block dice keep a landing sound (replacing the old clack), no rattle; animation off plays the recorded landing.
  Dice landing together keep each non-anchor hit with chance 1/n^0.75 (the prototype's 1/sqrt(n)+.25 left 2 dice twice as busy).
  Level not tuned by ear (can't listen from the cloud): if it's too quiet/loud, the group gains in `DICE.group`/`rattle(n, vol)`.
  Check: `tools/ui-tests/dice-sound.js`.
- v5.69 (job session, 23 Nov): Stadium & dugouts: the last four (fjord, moot, khemri, chaos) - all 21 pitches themed (`TH_KEYS`).
  New theme fields: `crowd` (0..1 fan density; chaos 0.12), `noAisles`, `roof: null` (none), apron `snow`. The stadium test now
  opens all 21 pitches (~2.5 min). Then made ON by default (owner, same version v5.69): `bb-stadium` unset = on, '0' = off.
  Known flaky: the stadium test's Reposition checks (the computer still finishing a move when the test taps) - to fix.
- v5.68 (job session, 23 Nov): Stadium & dugouts, fourth round (local, pushed as one). `TH` now covers 17 pitches (`TH_KEYS`);
  left: fjord, moot, khemri, chaos. New theme fields: `swamp` (`plagueSwamps()` / `inSwamp`: fan-free ponds), `roundApron` (tiles;
  rounded strip corners: `cut`, `CORN`, the stands canvas clipped evenodd), `wallCol` / `wallTrim`, apron `deck` / `lava` /
  `flowers`, dug `lavaFloor`; awnings 'shroud' | 'brass' | 'leafy' | 'blades' | 'banner' | 'hide'. Crowd timing `F_IN/F_BEAT/F_OUT/
  F_LATE/F_MED`, `MEDIC_C` (~3 s total; `a.late` = the jumping fan). `DICEFX.whenIdle(fn)`: `showRemovalNotice` waits for the
  dice strip; `DICEFX.toast` skips the computer's turn. `CHEAT.repoPicked()` -> `markGlow` + ring. Screenshots: not re-run per
  push (slow); `tools/stadium-test/shots.js` when wanted. Dice test now counts 13 in-match settings (Stadium & dugouts added).
- v5.67 (job session, 22 Nov): Stadium & dugouts, third round (made locally, pushed as one version). `TH` gains worn, flagstone
  (reworked as an underground goblin lair: `caveExtras`, `roofCave`, `torch`, `glowShrooms`, `toadstool`, `pitchTint`) and jungle
  (`jungleExtras` with `glyphBlock`, `bush`, `fern`, `palm`, `temple`; `roofCanopy`); worn: `wornExtras`, `roofShakes`, `woodTower`.
  New theme fields: terrace `rock` / `blocks`, apron `paving` / `cracks` / `moss`, `blade: null` to skip grass, dug `floorTiles` /
  `cracked` / `leaves` / `mat`, awnings 'canvas' | 'ragged' | 'thatch'. `TH_KEYS` lists the themed pitches for `?stadium=<pitch>`.
  Medics: `MEDIC` 2500 ms (+`CROWD` 450 before them), `a.dur` = the player's fade. Camera x margin END+8. Secret option `repo`
  (Reposition opposition): `CHEAT.repoClick` from the canvas click, button `#secret-repo` repainted every 400 ms.
  Themed so far: blades, worn, flagstone, jungle, elven, shanty. Next in the list: graveyard, brimstone, woodland, warpstone...
- v5.66 (job session, 22 Nov): Stadium & dugouts, second round (again made locally and pushed as one version). Theme table `TH`
  (blades / elven / shanty; `theme()` fills gaps from blades): terrace/step/wash, apron/blade/stripe/mud, line, ads/board/wall,
  `dug` materials (awning 'stripes' | 'silk' | 'iron'), `extras` (`elvenExtras`, `orcExtras`), `roof` (`roofSlate`, `roofSilk`,
  `roofIron`, ring depth `RD` 3.4 tiles, helpers `roofRing` / `roofEdge` / `roofShadow`), `outside` (the ground beyond, replaces the far
  crowd tile). `active()` = any pitch in TH; `?stadium=elven|shanty`. Carried off: `STADIUM.removal(p, title)` from
  `removePlayerWithFade` (KO / CASUALTY / BEATEN UP), `anims` drawn by `drawFront` after the players (the pitch loop skips
  `carried(id)`); crowd scene when the player is off the pitch (fans `runner()` with race heads, junk, dust); medics `medicFor(team)`
  = the race's lineman grid via `paintSprite` in white/red + a cross (`medicCv`). Camera x margin END+4.6. Next: more pitches' themes.
- v5.65 (job session, 22 Nov): Stadium & dugouts, the owner's first round (made and checked locally, pushed as one version at the
  owner's request - they prefer a batch of changes to many small versions). Stands: `paintStands` returns two frames (fans bobbed
  1.8 px in the second); `fanBlocks` = 3x3-tile patches holding bobbing fans, `drawBack` copies a patch from frame 2 when its own
  sine is up (`bobRate`, 3x faster on a cheering side). Fans: `FAM` (race -> look), `head()`, `drawFan()`; 72% own race, 14%
  opponent's, rest any; `farTile` pattern beyond the canvas (MX 11, MY 15, SC 0.75). Dugouts centred (`dugRect`), bays thirds,
  lying bays wider (`layout` asp 1.35). Grass strip SIDE 1.2 / END 1.8 + white line (drawFrame). Weather: `WFX.air(..., ext)` takes
  `STADIUM.bounds()` (stadium box, `view` for culling, `ground` = the apron stretch for puddle ripples; `dens` 0.35 out there);
  `WFX.ground` drawn once stretched over pitch + strip (`STADIUM.apron()`). `STADIUM.clampCam()` each frame in drawFrame.
  Headless frame times with the stadium ~16.7-19 ms (vsync 16.7) in any weather.
- v5.64 (job session, 22 Nov): **Stadium & dugouts (test)**, off by default: Settings row `st-stadium` (localStorage `bb-stadium`),
  or `?stadium` (sets `pitchPref` to blades for that visit). `STADIUM` module (just before `render()`); drawn by `drawFrame` under
  the pitch, in pitch coordinates (owner: don't shrink the pitch; dugouts are part of the surroundings, pan/zoom to see them).
  Only when `PITCH.style === 'blades'` and not `CLOCK.sim`. Team 0's dugout along the bottom touchline beside its half
  (`dugRect`), team 1's along the top; stands canvas (`paintStands`, 0.7x res, margins MX 12 / MY 18 tiles) and each dugout's
  woodwork (`paintDugout`, 2x) are cached by a key of teams' colours/names/pitch size. Per frame: `occupants(t)` (off-pitch players
  by bay: res / ko / cas incl. sent off; fading players wait until the fade ends) drawn with `drawSpriteToken` (KO + cas lying).
  Taps: canvas click -> `STADIUM.hit` -> `updateUI` + "In the dugout: ..." (no toolbar); note the game swallows canvas taps while
  the computer decides. Cheer wave: `STADIUM.cheer(team)` from `MATCH.note('td')` and `MATCH.casualty`. Check:
  `node tools/ui-tests/stadium.js`; screenshots `tools/stadium-test/` (`shots.js before|after '?stadium'`).
  Plan: once the owner is happy with grass, give each pitch its own dugouts/stands (a theme table: apron colour, wall/board style,
  terrace colour, dugout materials, e.g. stone for dwarfhold, bone for graveyard, snow for fjord); then maybe make it the default,
  and maybe dugouts in replays (FREP sets the same player flags, so it may already work: untested).
- v5.61 (22 Nov): the computer's acting player in a match gets the replays' marker (`actorMark(c, ts, p, q)`, shared with `FREP.overlay`;
  `aiMark`, from `AI.focus()` = the current `plan`'s pid / target, else `state.selectedId`, or `state.combat`'s defender).
  v5.62: rings replaced by a glowing base: `markNow()` once a frame (`FREP.mark()` or `aiMark()`, flare start times in `markSince`),
  `markGlow(p)` -> `drawSpriteToken`'s `opts.glow`; `actorMark` now draws only the pointer and the dashed line (rings for non-sprite tokens).
  v5.63: `AI.ownerTeam` gave `#dice-container` to the chooser always, so a person couldn't tap to roll when the computer chooses; now the
  roller's while `state.combat.diceWait` / `diceAnim`.
- v5.60 (22 Nov): the turn banner after the computer's sped-up turn lasted ~0.5 s (its timer was set while CLOCK was still at 4x; the
  speed drops back only on the next frame). `showTurnBanner` now calls `SIMSPEED.sync()` (= its `apply`) first. Watch for the same trap
  anywhere a timer is set at a speed change. Check: `node tools/ui-tests/turn-banner.js`.
- v5.51 (job session, 22 Nov): **animated dice**, from the agreed prototype (`tools/dice-prototype/`). `DICEFX` (by `renderDieIcon`, which
  now takes an optional team colour `col`). Settings: Animate block dice / other rolls (localStorage `bb-dice-anim-block` / `-other`;
  unset = on for a person, off with reduced motion and in automated runs), Roll length `bb-dice-dur`, Dice in team colours `bb-dice-team`.
  Block dice (a person's own block, not Ball & Chain): tumble + Roll button; the roll (`rollBlockDice`, the game's own code incl. Hatred)
  is made on the press; re-rolls replay the jump for the changed dice (`state.combat.animIdx`); `state.combat.diceWait/diceAnim` keep the
  AI's dice pick waiting. Choice made for other rolls: no new presses - the Roll Dice window already waits, so it stays open while the die
  settles (skill re-roll shown as a second jump); the team re-roll settles in its window; armour/injury: a non-blocking toast at the top.
  Not animated: Pro / Thinking Man's Troll re-rolls of other rolls, rolls without a window (kick-off, weather, Bone Head etc.), and
  two-device play (dice at once as before; each device could animate locally later - the guest gets the host's dice as images).
  Team dice: `t.dice` [die, pips] kept only when it differs from the team colours (so default dice follow them); `TB.toRace` puts it in
  `ROSTERS[i].dice`; built-in teams use the kit they wear. The game clock virtualises `performance.now`, so `DICEFX` uses `CLOCK.real()`.
  Check: `node tools/ui-tests/dice.js`.
  v5.52 (owner's request): the armour/injury toast says "Armour roll…" / "Injury roll…" in the air, the result only once landed
  (`o.title` then `o.label`), placed under the top bar (`#btn-end-turn`'s bottom).
  v5.53: the roll window's die tumbles from the moment it opens (`DICEFX.waitIn` in setupRoll, `pr.dfxTray`; `rollIn` reuses it).
  Also fixed `refScare` (the "Sent off!" referee): it mixed the game clock (runs ahead after sped-up spells) with rAF's real time, so the
  referee could appear long after the send-off. Lesson for any animation: time it with `CLOCK.real()` or one clock throughout.
  v5.54: results stay up `HOLD` (2.2 s) after landing; a tap anywhere (capturing pointerdown) puts them away - in a roll window the tap's
  click is swallowed (`swallow`, one click), for the armour/injury strip it passes through.
  v5.55: in-match Settings sheet (`#game-settings`, ⚙ `#btn-gsettings`, `GAME_SETTINGS.open/close`): the `LIVE` list of title-screen
  Settings rows is moved into it while open (comment markers put them back), so add a new mid-match-safe setting by its id there. Under
  390 px wide `#btn-music` is hidden to make room. The computer's block dice animate too when Animate block dice is on (`aiRolls`: no
  Roll wait; a re-roll before landing carries all dice on, `midAir`); its pick waits on `state.combat.diceAnim` as before.
  v5.56: `#btn-sound`, `#btn-music`, `#btn-uiscale` hidden from the top bar by CSS (kept in the DOM: `st-sound` etc. click them).
  v5.57: no Roll buttons when animated: block window shows `#dice-roll-hint`, the tray is the button; the roll window hides
  `#btn-roll-confirm` (still clicked by code / the AI) and `waitIn`'s hint label says "Tap the die to roll".
  v5.58: windows keep their size - block tray 62 px (the flat dice), `#dice-tap-hint` reused for "Tap the dice to roll" (`.dfx-tap`,
  card `.dfx-wait`), `.dfx-busy` hides the buttons with visibility (room kept), trr pre-shown while waiting; `.dfx-lab` fixed 18 px;
  re-roll window: `DICEFX.restIn` lays the failed die there on opening (`pData.dfxRest`, reused by `rollIn`).
  v5.59: tray() centres on its own box's width (not the host's, which includes padding); block cubes 62 px, gap 12 = the flat buttons;
  team-colour flat buttons get the faces' gradient (`DICEFX.shade`).
- v5.39 (job session, 19 Nov): **roster PDF easier to read in print**. `ROSTER_PDF.draw` tries type sizes `SIZES` (11pt down to 7) with
  `rosterPage(doc, S, z, last, extra)` and keeps the largest that fits one page (returns the spare room; a small team redraws with
  taller rows). Column widths come from the contents; names, numbers, characteristics, headings and box values bold; changed
  characteristics underlined too (shows in black and white). Paper: Letter for US/Canada/Mexico browser languages (`paper()`), else A4;
  `_draw(J, t, fmt)` takes 'a4' / 'letter' and the doc carries `_fit` {size, onePage}. Typical sizes: 16 skilled league players 9.5pt,
  worst-case 16 rows (3 Big Guys + Dribl & Drull, failing ruleset check) 8pt, small teams 11pt. Check: `tools/ui-tests/roster-pdf.js`;
  before/after pictures in `tools/ui-tests/roster-pdf-images/`.
- v5.35 (job session, 19 Nov): **shirt numbers** chosen by the coach. Saved players may have `p.nr` (1-99); `shirtNumbers(list)` (before
  CAREER) gives everyone's shown number (own, else lowest free in roster order), `freeNumbers`. Team Builder: the number under the
  arrows is a button (`data-nr`) opening `#tb-nrdlg` (set / swap on a duplicate / "Number all by order"); setting one fixes all the
  team's numbers (`CAREER.normTeam` then gives any newcomer the lowest free). Matches: `matchSquad` puts `nr` in `ovr`, `buildPlayers`
  sets `p.nr` for everyone, and every shown number uses `pNo(p)` (never `p.id`, which stays the engine's id). Roster PDF in roster order
  (v5.36, the owner's call), showing the numbers. Check: `node tools/ui-tests/shirt-numbers.js`.
- v5.27 (job session, 19 Nov): **Night Goblins** team (BB2025, pre-release from Reddit photos of the book: `RACES.nightgoblin`,
  `preRelease` note in the Team Builder). New traits Squig Rage / Squig Restraint (`squigRage`, `squigRolls`, `SQUIG.stats` counts
  rolls/fails/blocks); the roll is made with the other activation rolls (on commit), and a 1-2 "undeclares" the action. AI: forced
  Block target (runPlan), `squigVictimAI`, Herder positioning (`herdPick`, counted as `herd`). Rulesets can now ban teams (`r.ban`,
  `TRULES.allows`, a "Not allowed" box in the tiers editor); Tier 4 (GW and Sevens) is a guess.
  Check: `node tools/ui-tests/squig-rage.js`. Not done: the NN race list (`RACE_L` in `AI.bridge`'s nn view) doesn't include
  `nightgoblin` (left alone so NN_VERSION and the owner's models don't change: the race one-hot is just empty for them); no HD sprites.
  Open: once the book is out, check the roster and Squig Rage wording again (and GW's tier), and drop `preRelease`.
  v5.28: allowed in the GotG2 / UKTC examples after all (the owner's call: both Tier 5, UKTC 1,130k); sprites reworked
  (two Herders, foam hand and bugle, dealt one of each by `SPRITE_EACH`). v5.29-v5.30: sprites reworked over several rounds with
  the owner (approved in v5.30: one slim Lineman, foam finger on a slanting stick, bugle Herder, round Squigs with the miniatures'
  fangs and gums, Hopper legs out of its sides, Wrangler leaning back, Cave Squig dome helmet, shoulder pads in the secondary colour).
  The working scripts weren't kept in the repo; the sprites are plain grids in `SPRITES.nightgoblin` if they need touching up.
  v5.32: the foam-hand Herder's stick now runs below his chin (it was hidden behind his teeth). Job finished; home pitch is Mossy
  Flagstones, as the Goblins'.
- (18 Nov, no version) **Does our AI use special-action skills?** In BludBowl (`node tools/ai-special-actions.js <races> --n 3`, AI v AI
  mirrors, counts the action buttons it presses; 3 matches a race): yes for bombs, Chainsaw, Projectile Vomit, Ball & Chain (goblins),
  Throw Team-Mate (goblin, snotling, ogre, halfling), Kick Team-Mate (once); hardly ever Stab (1 in 9 Dark Elf / Skaven / Chaos Dwarf
  matches: it comes after every good block and needs a 25% armour break, so v AV10 never) or Hypnotic Gaze (0 in 3 Vampire matches:
  only used to free our marked carrier); never Breathe Fire (no AI code for it) or the Black Orcs' Troll's Vomit. In BotBowl
  (`nn/look/dbg/dref_skilluse.py --us`) even less: the bridge (`tools/botbowl/bludbowl_bot.py`) can't send Kick Team-Mate, Ball &
  Chain or Breathe Fire, and in 24 games it used Gaze once, bombs 7 times, Throw Team-Mate 5, no Stab / Vomit / Chainsaw (goblins
  Vomit / Chainsaw in BludBowl but not BotBowl: not looked into). Passive skills work in both (the rules apply them). Not checked:
  reactive choices (Dump-off, Diving Tackle, Shadowing, Pro...). (One Black Orc batch of 3 jsdom matches ran out of time; a rerun
  finished fine.)
- (18 Nov, no version) **v5.17's AI v drefsante, all races** (BotBowl, BB2025, random races each side, 300 games: seeds 900000 x100 +
  901000 x200; `nn/look/dbg/dref_allraces_bench.txt`, by race: `nn/look/dbg/dref_byrace.py`): won 108, drew 65, lost 127, touchdowns
  236-291 - much closer than Humans v Humans (52-79-169). No errors. Random pairs are noisy: a stunty team (goblin, gnome,
  halfling, ogre, snotling, underworld) v a non-stunty one loses whoever plays it (we won 4 of 53 as stunty, 33 of 42 v drefsante's
  stunty), so mirror races would be a fairer all-races test. Neither side stunty: 66-48-77, touchdowns 141-168. drefsante's
  Humans were its best team v us (we went 2-1-10 against them; ~10 games a race, so per-race splits are mostly luck).
  **But drefsante plays other races handicapped in BotBowl** (`nn/look/dbg/dref_skilluse.py`, 24 games, 12 races): its BotBowl
  interface (Java `FFAIProxy.playTurn`) can only send move / block / Blitz / pass / hand-off / Foul / stand up / Leap / Throw
  Team-Mate, so it never Gazes, Stabs, throws bombs, Chainsaws, uses Ball & Chain, Projectile Vomit, Breathe Fire or Kick
  Team-Mate (offered 1,600+ times, used 0), and it never threw a team-mate either (772 chances). Skills BotBowl applies by itself
  (Dodge, Side Step, Horns, Frenzy, Blood Lust, Foul Appearance, Stand Firm, Grab...) do work, and its brain knows those it is told
  about. It isn't told the BB2025-only skills, for its own players or ours. So all-races results flatter us; Humans stay the
  clean benchmark.
- (18 Nov, no version) **drefsante plays every race in BotBowl now, not just Humans.** Humans-only was Bot Bowl V's format (and
  BotBowl Season 3's one team), not a drefsante limit: its own app plays 24 LRB6 teams. Its BotBowl bridge
  (`drefsante/drefsante_bot.py` on the owner's PC, originals kept as `.orig`) crashed on other races; fixed there: skills sent to
  its Java only if it knows them (BotBowl's 1-79 minus Long Legs, Monstrous Mouth, Swoop, Swift Reaction, Timmm-ber - its map,
  `FFAIProxy.skillsFFAIOrder`, lacks those; BB2025's 80+ are new), Wrestle and the apothecary decided in Python (BB2025's D16
  casualty rolls aren't the numbers its Java expects), a missing `OutcomeType` import, and an empty or not-allowed plan ends the
  player's action instead of returning nothing. Check (`nn/look/dbg/dref_allraces.sh`, 4 mirror games a race v our AI): all 30
  races finish; one Nurgle game hit BotBowl's own "square taken" assertion (game.py:1352), not reproducible. So
  `evaluate.py --model bludbowl --opponent drefsante --teams <races>` can test us v drefsante with any team. (Its play for those
  races is LRB6-era and ignores BB2025-only skills.)
- (18 Nov, no version) drefsante's scoring turns position by position (300 games, `nn/look/drefstudy.py --positions`,
  `drefpos_report.py`, `drefpos_boards.py` draws them): 58% of its touchdowns start with a free receiver (a team-mate in hand-off /
  pass reach who can walk in without a dodge), 59% of those deeper than all our standing players, ~3 squares from our nearest.
  Marking them fails (Dodge); knocking them down is the likely answer - our Blitz goes to the carrier first.
- v5.17 (BludBowl local, no change to play): defence against deep receivers (`def2`, `defN` 1-2) tried and left off: marking the
  opponent's ready receivers cut drefsante's (0.86 -> 0.55 a turn) and its far-out scores (12% -> 10%), but v drefsante (same 100
  games) we did worse (won 11-12, lost 65-67, touchdowns conceded 147-151 v 17-26-57, 134 without): markers taken off the screen.
  `nn/look/drefstudy.py --aip` sets our AI's tuning values for the study runs.
- v5.16 (BludBowl local, no change to play): three-player scoring chains (hand-off + pass or pass + hand-off, any players; the
  owner's agile-team tactic) tried and left off (`chainBar` 9; 0.45 / 0.6 to try): rare (Humans ~1 in 12 matches, Wood Elves
  ~0.4 a match), convert about as promised when played (4 of 10), no gain in 288 all-race or 192 agile matches. Because Humans
  hardly ever chain, the drefsante target can't see it: for rare features the guard (and agile runs) are the only test.
- v5.15 (BludBowl local, no change to play): `ho2` (hand-off to a thrower, pass, run in - drefsante's fourth scoring plan) and
  `rcv2` (keep Catchers free as receivers: drefsante's Catchers score 81 of its 136 touchdowns, ours carried the ball in 219 turn
  starts and scored 26) tried and left off - v drefsante 300 games 52-64-184 v v5.14's 52-79-169. Lessons: changes this size move
  the score by 2-3 points, so a verdict needs ~1,000 games a version v drefsante (~27 min); and the AI moves the ball up the pitch
  by handing it to Catchers in space (blocking that cost a lot). drefsante's blog read for clues: see `ai-training/README.md`.
- v5.14 (BludBowl local): deep receivers on, in a quieter form (one quick player, never a Block player, only with no opponent
  free to get at the carrier, no formation strike squares). v drefsante 300 games: won 52, drew 79, lost 169 (touchdowns
  209-418) v 57-57-186 without; v the AI without it 288 mirror matches: won 109, drew 84, lost 95. **New test policy (the
  owner, 18 Nov): the target is beating drefsante** (`nn/evaluate.py --opponent drefsante --rules season3 --teams human`, 300
  games on seeds 900000 x100 + 901000 x200 so variants pair up); our own AI (ai-match, 12 races x 24 mirror matches) is a guard
  that mustn't be clearly worse. Never judge results from random race pairs: an A/A test with `nn/look/deep1_measure.js`'s old
  random pairs came out 41-32-23 (it now plays mirror matches).
- v5.13 (BludBowl local): deep receivers (`deep1`, from the drefsante study) tried and left off (`deepN` 0; `'{"deepN":2}'` turns it
  on). A quick free player goes deep before the blocks, to a square from which it could take a hand-off / short pass and run in
  next turn; plus "strike" squares in the formation. Ready receivers with the ball 11+ out: 2% -> 21-30% of turns, but scores
  from there only 0 -> 1.5% (from a carrier who isn't a thrower the passes were 4-40% shots; hand-offs need him within his move
  + 1). v drefsante (BotBowl, BB2025) 300 games: won 65, drew 65, lost 170 v 57-57-186 without (a little better, within luck);
  v the AI without it (ai-match, 12 races) 288: won 96, drew 81, lost 111 (leaning worse; our defence marks receivers left
  deep). `AI.debugThrow()`; `nn/look/deep1_measure.js` (ready receivers, far-out scores, AI v AI); `nn/evaluate.py --aip` /
  `tools/bridge-server.js` `BRIDGE_AIP` set tuning values for our AI in BotBowl. Ideas if it's taken up again: keep the Blitzer
  back, one receiver only, send it only when the carrier is safe, or bring the ball to the Thrower first.
- (18 Nov, no version) **How drefsante beats our AI** (200 games, BB2025, `nn/look/drefstudy.py` / `_report.py`): the gap is
  scoring from 11+ squares out (it scores in 15% of such turns, we 0.3%; a third of its touchdowns). It sends fast players deep
  and unmarked ahead of the ball ("ready receivers": 0.76 a turn v our 0.02), then hands off or throws to one who runs in; our
  AI gathers everyone round the ball, so its pass/hand-off-to-score check rarely gets a chance. Close in we score as well or
  better; Turnovers, blocks, casualties about level. Details: `ai-training/README.md`, "How drefsante beats our AI".
- (18 Nov, no version) **v5.12's AI v drefsante** (Bot Bowl V's winner) in BotBowl, Humans: BB2016 (its rules) 97 games: won 7,
  drew 15, lost 75, touchdowns 43-183 (one game hung in a set-up loop; the run was stopped there); BB2025 (ours) 100 games: won
  14, drew 22, lost 64, touchdowns 52-145, no errors. Blocks level (~45 a match each), casualties level: it simply scores far
  more (1.5-1.9 a game v our 0.4-0.5). For scale, v BotBowl's scripted bot we win ~60%. `nn/evaluate.py` now has a per-game
  time limit (`--game-limit`, 300 s) so a hung game can't block a worker, and drefsante's console is silenced in the workers.
  The dashboard shows these runs (restart dashboard.py after editing it: the page is served from memory).
- (17 Nov, no version) An evaluator trained on BludBowl's own matches (ev1; `nn/look/evalcollect.js`, `evaltrain.py`,
  `evalcheck.py`): 6,000 AI-v-AI matches, 370,460 positions. Better than bb_v3c (squared error on results 0.086 v 0.100, well
  calibrated, much less noise), but alone no better than a simple-facts model trained on the same matches (0.085), and only a
  little real positional knowledge on top (blend 0.080 v 0.083). Memorises matches after 1 epoch: the result is too noisy a
  target for 6,000 matches. The dashboard now shows evaluator collections and training. Details: `ai-training/README.md`.
- (17 Nov, no version) What the outcome predictor goes by (the owner's question; `nn/look/predfacts.js`, `predcheck.py`,
  `predprobe.py`; 12,670 turn starts from 400 AI-v-AI matches): simple facts (score, turn, the ball and how far up, players
  standing, re-rolls, races) explain 80% of its verdict, the "play" facts (can our carrier score this turn, its free run, who can
  reach it, loose-ball chains) under 1% more. It sees the biggest play (a carrier able to score now: +0.075 v +0.098 really) but
  beyond that its view is mostly noise for AI-v-AI games, and for real results it adds nothing over a simple-facts model. That's
  what the look-ahead leaned on. Next options: an evaluator trained on BludBowl's own matches with short-horizon targets; a model
  on simple + play facts; play-outs past the opponent's reply. Details: `ai-training/README.md`, "What the outcome predictor goes by".
- (17 Nov, no version) Look-ahead step 3, real matches (`nn/look/lookmatch.js`): one side chose a style (base / bash / safe) at
  each turn start by 6 play-outs each judged by the outcome predictor; the other the usual v5.12 AI. 288 matches: won 92, drew
  100, lost 96, touchdowns 258-262: no gain. It played more carefully (Turnovers 1386 v 1515, casualties caused 429 v 505);
  Dwarfs went 1-12-11. Styles picked base 37%, bash 31%, safe 32%: the styles barely differ (bash changes ~0.2 decisions a
  turn), so the pick is largely the play-outs' luck. On the way: the runner's first 24 matches were spoiled (it kept clicking
  the hidden "Confirm Lineups" button, restarting the match), which had also skewed step 2's positions to drive openers; play-out
  pages are now reused (`AI.reset()` leak and shared random numbers found and fixed in look/site's copy, checked exact with
  seeded dice) and the test clock is held in waiting pages: a look-ahead match 16 -> 3.3 minutes. Details:
  `ai-training/README.md`, "Look-ahead".
- v5.12 (BludBowl local): pick up and score on the last turn takes chances down to 2% (was 8%); level in 288 matches. Blocking
  first to clear the way for the pick-up / throw / receiver (`clearForScore`, the owner's idea) tried and left off (`pusClear` 0):
  fewer scores in the coaches' loose-ball turns (29% v 33%) and level in matches with more Turnovers. Most of the coaches'
  pick-up-and-pass scores (still about 2%) need a receiver far from the end zone to dodge or Rush in: long shots.
  `AI.debugPus()` shows what the check sees in a position (`nn/look/pusdebug.js` loads scoring-turn positions into it).
- v5.11 (BludBowl local): pick up and score (`pus1`): with the ball loose, pick up and hand off / pass to a team-mate who can run
  in, in one action (last turn: any odds; before: 70%+). Coaches' loose-ball scoring turns 29% -> 34% (hand-off ones 11% -> 21%);
  288 matches level (won 112, lost 110, touchdowns 272-253, more passes and hand-offs). Still 0% of the coaches' pick-up-and-pass
  scores (9 turns, mostly last-turn: 1-3 blocks first to free the receiver, then the throw; two are Throw Team-mate teams).
- (17 Nov, no version) Look-ahead, phase 1 step 2 (`nn/look/` on the PC): at 378 turn starts, 4 turn "styles" (the AI with
  different dials: base, bash, safe, score) each played to the end of the turn 6 times and judged by the outcome predictor.
  No style beats the usual play on average, but picking the best one per turn (chosen on half the play-outs, scored on the
  other half) gains +0.56 +- 0.36 points of win chance a turn. Next: real matches with the choice made live (about 6 hours of
  computer time for 288). Plan and details: `ai-training/README.md`, "Look-ahead".
- (17 Nov, no version) Tuning the AI's numeric settings all together by self-play overnight (SPSA, `nn/tune/spsa.js` on the PC):
  37 dials, 600 rounds of 48 matches (about 29,000). Nothing better found: the tuned set against the defaults over 11 checks
  won 361, drew 322, lost 373 (touchdowns 924-921), and in the final 288 won 92, drew 93, lost 103, touchdowns 240-240, with
  fewer blocks (38.8 v 44.8) and casualties. Not released. Per-dial effects from the logged matches: none clearly real. The
  dials are on a flat top; a step up needs new behaviour, not new numbers. Details: `ai-training/README.md`, "Tuning the dials".
- (16 Nov, no version) The 55% bar for a risky run in: not changed. The scoring-turn tester (`nn/tdturn.js`) had a fault - the
  play-outs after the first in one page were spoiled - so v5.09's "44% of coach-converted risky runs" was wrong: really 66% before
  `tdf1`, 69% with it. A 40% bar scored no more; 25% a little more in those positions but lost in matches (won 81, lost 111 of 288).
  Details and a fairer test design (all risky starts, not just the scored ones): `ai-training/README.md`, "Scoring turns".
  The harder scoring turns redone too: the AI scores 25% (not 12-15%): loose ball then run in 42%, then hand-off 14%, then pass
  0%; out of reach 18%. `pts1` (go in after a pick-up at 55%) barely helped there and lost in matches (won 93, lost 121): not kept.
- v5.09 (BludBowl local): scoring turns (`tdf1`), from replaying 365 FUMBBL scoring turns with the AI (`nn/tdturn.js`): it
  scores 99% of free walk-ins, but only 44% of coach-converted risky runs, 12-15% of turns needing a pick-up, hand-off or pass
  first. Most misses had no failed roll: it didn't try (a 55% bar for going in; blocks first; a stalling bug from v5.04, fixed).
  Re-roll use in those turns is about the coaches'. Open: the 55% bar, the carrier blocking instead of running, pick-up-and-score.
- v5.10: HD test, 1.5x (48x48) High Elves made from the originals (`?hd`); the 2x redraw moved to `?hd=64`.
- v5.08: HD White Lion redrawn (helm, lion head on the shoulder, clearer claws), owner's feedback.
- v5.07: HD High Elves redrawn after GW's 2026 miniatures so the positions tell apart at normal zoom (owner's feedback).
- v5.06 (BludBowl local): pick up and pass in one action (`pup1`), real throwers only: completions about 3x (56-17 over 288),
  results level. Passing now: last-turn passes (v5.03) and pick-up-and-pass (v5.06); open-play passes from a carrier still rare.
- v5.05: HD sprite test, High Elves only, behind `?hd` / Settings > HD sprites (test). See `tools/hd-test/README.md`.
- v5.04 (BludBowl local): the AI plans risky plays counting on a team re-roll when it would spend one (`rrp1`, the owner's
  idea): route odds with a re-roll for Blitzes, pick-ups and scoring. More risky plays attempted, results level-to-positive.
  Still open: the general caution (formation moves only at 80-100% odds, `okProb`) is untouched.
- v5.03 (BludBowl local): AI passing. Why it hardly threw: `switchPlay` treats a dropped pass as a 12-point loss, so ordinary
  passes never beat walking the ball up (2 passes in 12 matches between passing teams). Strong coaches pass ~0.31 times a team a
  match (from the replays' decisions), half on the last turn of a half: short throws that rarely score (SPP in league play). v5.03
  adds those last-turn passes (`pas8`): completions up (19-11 over 288 matches, 8-0 v BotBowl's bot), results level. Short passes
  to open team-mates in turns 1-7 and receivers-first (`pas1`, `rcv1`) barely changed passing and are left out
  (`ai-training/passing-2026-11.patch`): open receivers in safe range are rare. Pick-up-and-pass in one action (what coaches often
  do where the AI picks up and runs) isn't tried yet.
- v5.02 (BludBowl local): the AI re-rolls Bone Head / Really Stupid / Animal Savagery failures when the player's action
  matters (it never did; coaches 19%, now 17%). The choosier one-die block re-rolls are in the code but off (level alone, a
  little negative together). `tools/ai-match.js` now runs on the PC's installed Chrome, ~3x the jsdom runner, and takes `--oldp`.
- Race strength, FUMBBL v BludBowl's AI (control room, 15 Nov; `ai-training/race-strength/README.md`): the AI plays
  Snotlings (22% v FUMBBL 51%), Vampires (25% v 47%; 7 turnovers a match) and Ogres (28% v 40%) much worse than coaches, and
  hardly ever completes a pass; well-armoured teams (Dwarfs, Old World Alliance, Bretonnians, Undead) do far better against it.
- v5.01: Squigmobile sprite right edge fixed. v5.00: Star Player Da Red Gobbo's Squigmobile (Exhibition Play only; extra
  Bribe each half; Hail Mary bombs added to the engine); "What's new" rolled up for the major version.
- v4.96-v4.99: Chaos Wastes weather table and Chaos Wastes pitch (with its own music and crowd taunt). The weather choice is
  only offered for the Glory on the Gridiron 2 tournament, which is always played on the Chaos Wastes pitch.
- v4.94-v4.95: replays: a thrown team-mate carrying the ball keeps it (our own saved matches and FUMBBL replays).
- v4.75-v4.93: Rulesets (tournament packs, GW Matched Play, examples, your own; league/Sevens GW rules shown read-only),
  tournaments using rulesets, roster PDF with a ruleset check, Teams screen filter, Team Builder on tabs, styled menus
  everywhere, phone fixes (landscape summary, skill-tag taps).
- v4.32-v4.34 (BludBowl local): AI keeps the ball better (carrier routes, defensive screen, two safeties). v. BotBowl's
  scripted bot: about 60% wins, up from 55% at v4.24.

## Ideas and open threads
- Pixel-art ball: done in v6.25 (brown tilted draft, `BALL_SPRITE` / `drawBallSprite`, everywhere the ball is drawn).
- **Brain x beyond Humans (the owner, 2 Dec; plan, nothing run yet).** Brain x is tuned on Humans v Humans only. (1) Where drefsante
  stands with other teams: it plays every race in BotBowl (18 Nov fix), but its interface can't Gaze / Stab / bomb / Chainsaw /
  Vomit / Ball & Chain / Breathe Fire / Kick Team-Mate and it never threw a team-mate; it ignores BB2025-only skills. "Weaker with
  other teams" (18 Nov, ~10 games a race, stunty pairs dominating) was never shown beyond luck. Next: mirror matches of plain races
  where neither side is handicapped (orc, dwarf, chaos chosen, lizardmen, wood elf, skaven, underworld-free...), ~100 a race, plus
  a rerun of `nn/look/dbg/dref_skilluse.py` with brain x. (2) Team styles: a race-profile layer in `AIX.p` (P[k] -> profile[race][k]
  -> X[k] -> default), e.g. bash teams follow up / stick (fuSlack high), agile teams less and pass more; tune per group v drefsante
  mirrors. (3) Team rules in the AI: Really Stupid babysit (`babysitPlan`) and Bloodlust feeding (`feedPick`) exist and are on;
  Squig Rage's forced Block is handled; Squig Restraint only nudges a Herder's move (`herdPick`, <= 2 squares) - no Herders-first
  order, Squigs don't keep within 3 of a Herder. Bone Head can't be helped by a team-mate (2+ alone, BB2025); Animal Savagery /
  Unchannelled Fury get +2 for a Block or Blitz. Night Goblins (Squigs) aren't in BotBowl: test those in BludBowl (ai-match.js).
- **AI, defence: knock down their free receivers (from the position study, 18 Nov).** When the opponent holds the ball and has a
  team-mate deep with a free run in (in hand-off / pass reach of the carrier), Blitz or block that player down rather than the
  far-off, caged carrier. Test v drefsante.
- **For later (the owner, 17 Nov): drefsante's Bot Bowl 2023 replays.** All 40 of its Bot Bowl V matches as BotBowl replays
  (`.rep`, 13-28 MB each, ~780 MB) in the owner's Google Drive folder "Dres-script-ai-replays": v Overparameterized40kBot,
  motbot2, treeman and random, 10 each, 5 at home (`drefsante_VS_x_0/2/4/6/8`) and 5 away (`x_VS_drefsante_1/3/5/7/9`). Idea: replay them and ask our AI (`AI.bridge`, as with the FUMBBL decisions) what it would do at
  drefsante's decisions, to see where a strong scripted bot and ours differ. (Bot Bowl V was Humans only.) Not downloaded yet.
  Drefsante (Frederic Bair, scripted) won Bot Bowl V (2023): won 37, drew 0, lost 3, touchdowns 139-6 (MotBot2, NN + evolution +
  scripted, 33-0-7, 99-10; Treeman, MCTS, 19-1-20; an RL bot and random never scored). Round robin, 10 matches a pairing, BB2016
  rules, one fixed Human team, 2 minutes a turn (njustesen.github.io/botbowl/bot-bowl-v). No code or write-up for it is public that
  we found, so the replays are the way to learn from it (BB2016 rules: some decisions won't carry over to BB2025).
- **drefsante as an opponent (the owner's idea, 17 Nov): working.** v0.8 (blog drefsante.blogspot.com, `Drefsante_AI-0.8.zip`:
  the jar, `drefsante_bot.py` / `.cfg`, LRB6 rules) unpacked in `E:\python\projects\BloodbowlAI_312\drefsante` (the bridge's
  two settings reads now point at its own folder; originals kept as `.orig`); pyjnius 1.9.0 in the AI environment; the portable
  64-bit JDK 21 in `...\BloodbowlAI_312\java\jdk-21.0.13+9` (not on the system PATH). `nn/evaluate.py --opponent drefsante
  --rules botbowl --teams human` (Bot Bowl V's settings: BB2016, route-finding on; the bridge loads the jar in each worker).
  First 2 games: drefsante won 4-0 and 3-0 (our AI blocked more, 55 v 43 a match, but never scored). Its decisions are all
  in the jar (`be/drefsante/bloodbowl/ai`, compiled Java, no source or licence in the zip); the Python file only translates.
  Under BB2025 (`--rules season3 --pathfinding`) every game stopped at its first Blitz: BB2025 names a Blitz's target when
  it's declared, its bridge didn't, so BotBowl's default named the first player offered and the planned block was refused.
  Fixed in its `drefsante_bot.py` (`blitz_target`: name the player its planned block is aimed at): 4 of 4 games finish
  (drefsante won 3, touchdowns 8-3); left: small mismatches it recovers from (e.g. "forgo activation"). Its brain still plays
  LRB6, so BB2025 results favour us and BB2016 ones it. Speed: on a free PC a game takes ~15 s (drefsante 41%: its Java
  thinking 3.6 s, rebuilding its model from the team files 1.9 s; our AI 23%, ~5 ms a decision; BotBowl 36%). The ~160 s
  first measured was the evaluator's position collection (12 browsers) starving the CPU, not the bots. Route-finding off
  (now the default for `evaluate.py`; `--pathfinding` turns it on) saves ~20%; it can't change either side's play.
  `nn/look/dbg/dref_prof.py` and `bb_prof.py` time a game by part; `BRIDGE_TIMING=1` makes `tools/bridge-server.js` report
  load / answer times per question kind on stderr when it closes. Our AI's
  "secure the ball" doesn't exist in BB2016 (the bridge swaps it), so it's a little handicapped there; drefsante's author says
  it's "slightly less good" in BotBowl too. A full run waits for the GPU training (CPU).
- **Reading (the owner, 17 Nov):** BotBowl's papers list (github.com/njustesen/botbowl, docs/papers.md): the Blood Bowl AI
  challenge papers (2018, 2019), MimicBot (imitation + reinforcement learning, Bot Bowl III winner, 2021), and "Planning in the
  midst of chaos" (Humeau et al., IEEE CoG 2021: Blood Bowl as a Markov decision process; a framework, no bot or results). Its
  useful parts for us: planning levels (1 one player - where GrodBot-style bots and mostly ours sit; 2 a few players together;
  3 the whole turn; 4 the turn plus the opponent's reply - "expert coaches"; 5 several turns); a plan's odds as the product of
  its rolls, with the safe actions first and a look at the position if it fails; dice-free search for a touchdown in one turn
  with up to 3 players; and pointers to whole-turn search for many-action games (Online Evolution, Justesen et al. 2016;
  Evolutionary MCTS, Baier and Cowling 2018) and to predicting Blood Bowl 2 winners by classification (Gustafsson 2019).
- **Reading (the owner, 17 Nov):** Maastricht University student project, 2022, on BotBowl (Python;
  gitlab.maastrichtuniversity.nl/um-research-project-2022-01-group-15/ai-for-bloodbowl, branch `macro-actions`; no macro-action
  code despite the name, no write-up or results). A priority-list scripted bot (`mimicbot/scripted_bot.py`: score at 70%+ path
  odds, hand off to a scorer at 70%+ or on turn 8, blocks keeping the blocker up 94%+, blitz with Block players, cage at 94%+,
  ...), simpler than ours; a MimicBot re-implementation (imitation then A2C, value head; trained weights not loaded); and MCTS
  code (`mcts/`, tested only v random). Worth a look only for its MCTS if we search single actions.
- The AI Python environment (anaconda `bloodbowl_312`) now has scikit-learn (1.9.1). Its NumPy's BLAS is broken: `np.corrcoef`
  and matrix products crash the process without a message (exit 127); element-wise maths, torch and scikit-learn's gradient
  boosting work (its linear models will likely not).
- AI, small bug: `AI.reset()` doesn't forget the AI's plans kept by half and turn (`cageDest`, `claims`, `ttmHold`,
  `pas8Key`), so a second match in one browser session (or a resumed one) can start with the last match's turn plans (e.g. turn
  1's formation claims). Small; fixed only in look/site's copy so far.
- **HD sprites (v5.05-v5.10 test, waiting on the owner's verdict).** v5.10: the owner felt the 2x redraws lost the
  originals' character, so `?hd` is now the originals at 1.5x (48x48), upscaled by `tools/hd-test/x15.js` with light shading
  (+~10 KB raw per 4 sprites, any team in seconds); the 2x redraw stays at `?hd=64`. Lesson from v5.07: draw from the real miniatures (GW's
  Warhammer Community article has clean photos) and give each position its own silhouette and colour mass; fine detail alone
  doesn't tell players apart at normal zoom. The High Elves on a 64x64 grid (`SPRITES_HD`, `?hd`). The code
  already scaled sprites from their grid, so it took only a switch, a cache key, crouch scaling and 16 palette letters. Close up
  and on a phone (where a 64 grid is about one pixel per screen pixel) the extra detail shows; at 1x desktop it's slightly
  softer. Cost: +18.9 KB raw / +3.5 KB gzipped per 4 sprites; all ~214 sprites about +0.9 MB raw, +140 KB over the wire.
  Painting is ~4x slower but cached. A full redraw is roughly 40-50 hours of sessions with the drawing kit in `tools/hd-test/`
  (sprites as shaded shapes in code). If it goes ahead: load HD from a separate file only when on, or keep the art as code and
  draw at start-up; indexed PNG sheets are the other option. Details: `tools/hd-test/README.md`.
- AI: it rolls far fewer risky dice than strong coaches (failed dodges and Rushes with a re-roll available: about 0.6 a team a
  match against 3.2), so it spends half as many re-rolls on rolls. That's the general caution, a bigger topic.
- AI: at the end of its turn the AI leaves about one defender a free path to its ball carrier (strong coaches about 0.3), and
  loses the ball more often for it. Two screen attempts made little difference (see `ai-training/README.md`).
- AI, from the race-strength results: Vampires' Bloodlust handling (7 turnovers a match); Snotling and Ogre negative traits
  (re-rolls, the `rr3` work) and Snotling swarm tricks; breaking down armoured teams.
- **AI passing (partly done in v5.03, see above).** The owner is worried about it: the AI essentially never throws a pass. Measured 15 Nov: 0 pass
  attempts in 8 matches with pass-friendly teams (Humans, High/Wood/Dark Elves, Skaven, Elven Union) on v5.01 and on v4.31,
  1 in 8 on v4.11; 19 completions in the whole 870-match round robin (0.01 per team per match). It hands off about as often
  as coaches (0.6-0.75 v 0.46 a team a match). Strong FUMBBL coaches pass in about half their matches (at least 0.59
  passers per team per match). Long-standing, not a recent regression; the October attempts (`passing-experiments.patch`:
  `passv`, `recvfirst`) raised hand-offs and passes a little but didn't win more. See "Passing" in `ai-training/README.md`.
- Inducements the Glory on the Gridiron pack allows but the game lacks: Mortuary Assistants, Plague Doctors.
- Editable league and Sevens rulesets (only GW's are shown now); worth doing once there's a real league pack to copy.
- Teams screen filters: by league or tournament entered, team value, a name search.
- Installable app (PWA) for phones.

## Decisions to keep
- Rulesets: GW Matched Play is the default and can't be deleted; the two packs are examples (deletable = hidden, restorable).
  A team stores `t.rules`; a tournament stores `cp.rules`; computer teams are drafted to the tournament's rules.
- Star Players that are Exhibition-only use their own flag (not `secret`, which is for the chest-menu Stars) and never
  appear for league or tournament teams.
- "What's new" (CHANGELOG.md) is rolled up into one entry at each major version (v4.00, v5.00, v6.00); CHANGELOG-FULL.md keeps all.
- Several sessions can push to `main`: pull and rebase first, and take the next free version number.

RESULT (13 Dec 01:18), Blitz-choice look-ahead (nn/look/lookmatch3.js, 400 Human mirror matches v plain brain x): look side won 192, drew 84, lost 124, score share .585; touchdowns 544-437, +0.268 +- 0.080 a match (home +0.35, away +0.19). 13.4 Blitz choices a match: own 50%, alt 34%, later 16%; when it switched, ev2 claimed +0.049 value. CLEAR WIN (about 3.3 se) - unlike the turn-style look-ahead, which was level. Next: same v drefsante (needs the look-ahead hooked into the BotBowl evaluate.py run); maybe a random-switch control and more choice points (carrier end square, go for the score).

13 Dec, Blitz look-ahead v drefsante (owner: "Test v drefsante"). In BotBowl the bridge plays: nn/look/look_bridge.js (bridge-server.js + the
look-ahead) runs a second jsdom copy of the game (test clock; its "let the browser in" channel goes through setImmediate and holds still
between play-outs - Node's MessageChannel drained the test clock's self-posts for ever and the bridge never read another question). At
brain x's first Blitz of a turn: own + 3 alternatives + Blitz-later, 5 play-outs each (BludBowl's rules and dice, to the opponent's first
decision), ev2 picks (margin 0.01); then the position is re-loaded and re-seeded, so with LOOK_OFF=1 the games replay v6.40's k_x7cc1n
exactly (3 of 4 seeds identical; look/site3 = v6.45 + debugX hooks + BRIDGE_FORCE in the bridge's turn()). nn/evaluate.py: BB_BRIDGE_SERVER
picks another bridge script, BB_GAME_LIMIT / BB_STALL the limits. ~2 s a play-out, ~1 min a Blitz choice, ~17 min a game on 12 workers.
Run (from nn/, ev2 server up): BB_BRIDGE_SERVER=look/look_bridge.js LOOK_LOG=look/look4/look1.choices.jsonl BB_BRIDGE_TIMEOUT=900
BB_GAME_LIMIT=3600 BB_STALL=3600 python look/dbg/k_seq.py x7look1 '{"brain":"x"}' --html look/site3/index.html --pair k_x7cc1n --seed 930000
(sequential, blocks of 125 games, ~3 h each; stop it any time and run the same command again - finished games are kept).
RESULT (13 Dec 22:20), Blitz look-ahead v drefsante (k_x7look1, paired with k_x7cc1n on seeds 930000+): 245 games (+5 lost to the hour
limit, all one worker), won 95 drew 59 lost 91, touchdowns 289-261, .508; paired -0.014 +- 0.038 (v6.40 .512 on these seeds) - LEVEL,
stopped as agreed (owner: if level at 250, stop and check the evaluator v drefsante). The mirror test's +0.085 didn't carry over; only
16 of the first 152 games ended as the baseline's did, so pairing took out less luck than hoped. Likely cause: ev2 learned from
BludBowl-v-BludBowl games, so it rates boards as if brain x will reply; drefsante doesn't. Next: the check below, then maybe fine-tune ev2.
Evaluator v drefsante check: nn/look/drefrec.py (evaluate.py BB_REC_DIR=dir: the board from the side to move at every turn start, both
sides, labelled as evalcollect2's) - 2,000 games, seeds 950000+ (no test uses them), look/drefdata; then python look/drefcheck.py:
ev2's accuracy on boards v drefsante (BludBowl to move / drefsante to move) beside its own test matches. If clearly worse on drefsante's
boards, collect 10-20k games and fine-tune ev2 on them, then re-run the look-ahead test. Later (owner agreed): a random-switch control
in mirror games, and the carrier's end square as the next choice point.
RESULT (13 Dec 23:50), evaluator check v drefsante (2,000 games, look/drefdata, 63,331 boards; brain x .489, 2219-2340): ev2 reads
drefsante's games about as well as it reads Human mirrors. Value skill (1 - sq error / the result's spread): drefsante to move +0.42,
BludBowl to move +0.40 - v +0.38 on ev2's own Human v Human data (1,821 boards, mostly ones it trained on; its all-race test +0.53 is
easier: race mismatches). Bias small (-0.01 / -0.04). "Score this turn" / "they score next" heads on drefsante-to-move boards (what the
look-ahead scores): skill +0.54 / +0.53. One bad number, "we score now" on BludBowl-to-move boards (predicted 2%, real 7%), was the
recorder's fault: it described those boards with last turn's set-aside players (fixed in drefrec.py; those boards not re-recorded).
So no sign that ev2 misreads drefsante: fine-tuning it on drefsante games is unlikely to rescue the Blitz look-ahead - not done.
The level result has another cause (play-outs in BludBowl's rules v BotBowl's game, plans carried out differently in BotBowl, or the
mirror gain partly exploiting brain x's own replies). Output: look/look4/drefcheck.txt.
14 Dec, carrier end-square look-ahead v drefsante (owner: "let's look at the carrier end square"). look_bridge.js LOOK_WHAT=carrier:
when brain x's answer moves our ball carrier (not into the end zone), its end square and the next 3 by carrierScore (at least 2 apart,
not where he stands; site3 debugX carrierCands / carrierPlan) are played out 5 times each, ev2 picks (margin 0.01). ~2 such choices a
game, 2-3 min a game. Bridge reworked the same day: it now answers exactly as the plain bridge first and only then hands the position
(SAVE.snapshot) to the play-out copy, which finds the alternatives (PREP) - before, the look's own asks in the playing copy used its dice
and cleared its set-aside list at most questions of the Blitz test (no more refused plans than v6.40's, so that result stands). Also:
the play-out copy is renewed every 200 play-outs (LOOK_RECYCLE; the Blitz test's one slow worker). FOUND: games v drefsante don't repeat
exactly - plain v6.40 differs from its own stored run in 6 of 12 games on the same seeds (12 workers; 1 in 4 on 4), so drefsante's
moves depend on timing; pairing by seed only takes out part of the luck. Run: as the Blitz test with LOOK_WHAT=carrier,
LOOK_LOG=look/look4/look2.choices.jsonl, k_seq.py x7look2 ... --pair k_x7cc1n --seed 930000 (log look/look4/k_seq_look2.log).
RESULT (14 Dec 10:30), carrier end-square look-ahead v drefsante (k_x7look2): NO GAIN after 375 games - won 130 drew 86 lost 159,
touchdowns 414-461, .461; paired -0.023 +- 0.027 (125: +0.020, 250: -0.030). 781 choices (2.1 a game), switched 34%, ev2 claimed +0.039
when it switched. So both look-aheads are level-to-worse v drefsante (Blitz -0.014 +- 0.038), though the Blitz one won the mirror
(+0.085) - ev2's play-outs stop at drefsante's first decision, so its idea of what happens next is learned from BludBowl v BludBowl.
