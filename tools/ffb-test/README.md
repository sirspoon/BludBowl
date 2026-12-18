# Test FFB server (watching and playing FUMBBL-style matches)

BludBowl can watch a match while it's being played on an FFB server, the open-source game server FUMBBL runs
([christerk/ffb](https://github.com/christerk/ffb), MIT): **I Like to Watch > Live now** (`FLIVE` in index.html, which feeds
`FREP.live`). FUMBBL's own server waits for its admins' agreement, so it's built and tested against our own copy of the
server in its "standalone" mode, with two robot coaches playing a match on it. Background and the plan for playing (not just
watching): the "Playing FUMBBL matches in BludBowl" write-up (Claude Doc, 16 Dec 2026).

## Run it (Linux, e.g. a cloud session)
```
apt-get install -y mariadb-server            # MariaDB (FFB wants <=10.4 but 10.11 works)
tools/ffb-test/setup.sh /tmp/ffb             # clones and builds FFB, sets up the database, starts the server on :22227
(cd tools/ffb-test && npm i ws lz-string)    # for the robots and the test
node tools/ffb-test/watch-test.js            # robots play; BludBowl (phone size) joins as a spectator and must keep up
SECS=420 node tools/ffb-test/play-test.js    # BludBowl coaches Kalimar's Humans v a robot (BattleLore's Orcs)
node tools/ffb-test/setup-test.js            # set-up works like the game's own (v6.97)
```
To watch by hand: `tools/ffb-test/pair.sh m1 600` (robots play match "m1" for 10 minutes; its id lands in `/tmp/m1.id`), then
in BludBowl's Live now: server `ws://127.0.0.1:22227/command`, coach `bludbowl`, key `test`, match number = that id.
A page served over https (GitHub Pages) can only use `wss://`, so for `ws://` open index.html from a file or over http.

## How it talks to the server (what FLIVE does)
- Messages are JSON with a `netCommandId`, squeezed with LZString `compressToUTF16` both ways (the server sends bytes).
- Join: `clientRequestVersion`, then `clientJoin` (`clientMode: 'spectator'`, `coach`, `password` = the login key, `gameId`,
  `clientName: 'BludBowl'`, `protocolVersion` = the FFB version it was written for). Ping (`clientPing`) every 5 s: the server
  drops a quiet socket after 10 s.
- The server sends `serverGameState` (the whole match as it stands) only once the match has started; FLIVE then asks for
  `clientReplay` (`replayToCommandNr: 0` = everything so far) and gets `serverReplay` batches (`lastCommand` on the last). After
  that every `serverModelSync` is passed on as it comes. Joined before kick-off: it rejoins when `gameSetStarted` arrives.
- Join by match number: a game *name* stops working once the match has started.
- Standalone logins: the `ffb_coaches` table; the key is compared as plain text (the sample coaches' keys are MD5s, as in
  pair.sh). On FUMBBL the key would be a token from FUMBBL's API (Live now > Get a key from FUMBBL; untested).
- The away coach is sent the match mirrored (their team as "home"); spectators get it as the home coach sees it.

## Playing (stage 2, v6.85)
Since v6.98: Settings > FUMBBL holds the login (server, coach, key); Online > FUMBBL (test server) lists your teams on the server
(joining as a player with no team in the never-started match "bludbowl-lobby" makes FFB send `serverTeamList`) and starts a match by
name (`ai` = our AI coach). `node tools/ffb-test/hub-test.js` checks those screens. Before v6.98 this was Live now > "Play a match":
coach name, login key, a match name (both coaches type the same one) and your team id (sample teams: `teamHumanKalimar` for coach Kalimar, `teamOrcBattleLore` for BattleLore; keys as in pair.sh). Refused for
fumbbl.com addresses. To play a robot by hand: `node tools/ffb-test/robot.js BattleLore 77acbde639f9676910987a94227d1192 <match> teamOrcBattleLore`.
- FLIVE joins with `clientMode: 'player'` and the team id; FFB sends `serverGameState` once both coaches are in. FLIVE keeps its own
  copy of the match (`S.cur`, every model change applied: `P.apply`) and works out what you can do from it (`P.think`), while the
  pitch is still drawn by `FREP.live` (it jumps to now when it's your move). The panel `#fp` replaces the replay controls.
- Your team is always "home" (left): the server mirrors the match for the away coach.
- Dialogs answered: startGame, inducements (none bought), coinChoice, receiveChoice, playerChoice (Charge!, Solid Defence...),
  reRollProperties, blockRollProperties (minus dice: the attacker may only re-roll, the defender picks), followupChoice, skillUse,
  useApothecary, gameConcession; anything else shows "can't answer yet".
- Turn modes: setup (v6.97: as the game's own set-up: eleven placed to start, tap to move / swap, reserves from the dugout, the
  checks before Done, the Formations box; `node tools/ffb-test/setup-test.js` checks it), kickoff, touchback and interception (these two belong to the side
  whose turn it *isn't*), regular/blitz (tap a player, pick an action, tap a square for a route then again to go, tap an opponent
  to block/foul, a team-mate to hand off/pass), anything else gets a Done (= end turn).
- Setting up: a player goes to the reserves with `clientSetupPlayer` to a box square (x -1); it must be one nobody has, or FFB
  turns it down (it treats a taken box square like a taken pitch square). The away coach's squares are mirrored by the server.
- Push squares: `fieldModelAddPushbackSquare` with `homeChoice`; `clientPushback` names the player pushed, the one the arrow
  comes from (not always the defender). Defender id comes in the model change's *key*.
- v6.86 added inducements (FFB's prices from game options), jumps, special actions, bombs, Throw / Kick Team-mate, passes to a
  square, Hail Mary and most rarer dialogs. `TEAM=teamGoblinKalimar` (or `teamDarkElfKalimar`) makes play-test.js try them.
  Gotchas: every boolean a command reads must be sent (FFB threw on a Throw Team-mate without `kicked` and dropped us); a player
  who caught a bomb must throw it (FFB ignores End Move there); a player's skills are their own plus their position's
  (`roster.positionArray[].skillArray`). Still not done: wizards, multiple block, cards. The server trusts most client input (it
  accepted a touchback onto the wrong player from the robot), which is another reason to stay on test servers.

## BludBowl's AI as a coach (17 Dec)
`node tools/ffb-test/ai-coach.js <coach> <key> <gameName> <teamId> [logfile]` joins a game and lets BludBowl's own AI coach it:
it starts `../bridge-server.js` (index.html in jsdom, needs `npm i --no-save ws lz-string jsdom` here) and asks `AI.bridge` for
set-up, kicks, each player's plan, block dice, pushes, follow-ups, re-rolls and the apothecary, then sends FFB's commands
(declare, target, moves split at jumps, block/foul/hand-off/pass/gaze/TTM, end the action). `DUMP=file` appends each turn's
bridge description. It prints the plans by kind, the AI's answer time and any fallbacks at the end.
- v the robot: `node ai-coach.js Kalimar f14bcf4b9ce4dd76dcc324a034dcabb6 G teamHumanKalimar` then `robot.js BattleLore ... G teamOrcBattleLore`.
- v BludBowl's play screen: `OPP=ai node tools/ffb-test/play-test.js` (the AI coaches the Orcs).
- Where cdn.tailwindcss.com is blocked, pass `TW_CSS=` a prebuilt Tailwind file (`npx tailwindcss -i in.css --content index.html -o tw.css`),
  or `hidden` modals still catch the pitch taps and the "taps on the pitch" check fails.
- Gotchas: leave `apothecaryType` out when the apothecary isn't used (null is ignored and the match waits); the score comes as
  `teamResultSetScore` with key home/away; `reRollModifierChoice` is a re-roll question; a pick-up ends FFB's move on the ball.
