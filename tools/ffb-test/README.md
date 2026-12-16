# Test FFB server (watching FUMBBL-style matches live)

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
