# Browser checks (tools/ui-tests)

Quick Playwright checks for the parts of the game that are easy to break and hard to see in an AI match. Run them from the repo
root; each prints PASS / FAIL lines, saves screenshots or files to an output folder (default `/tmp/bb-ui`) and exits non-zero
if anything failed.

| Script | What it checks | Time |
| --- | --- | --- |
| `node tools/ui-tests/team-builder.js` | Team Builder tabs (in the sticky summary box), hiring, Star Players on Hire players and the roster, roster rows, styled menus, landscape layout, desktop and phone | ~30s |
| `node tools/ui-tests/formation-slots.js` | The saved-formations panel at set-up: a small tab under the set-up box at the top, opens on a tap into a row of mini pitches, rolls up from its arrow or after a slot is used (saving and setting up from a slot), phone portrait / landscape and desktop | ~40s |
| `node tools/ui-tests/escape-handoff.js` | Our carrier marked by two, a free Catcher beside him: with `ehHold` the turn ends with the ball handed to the Catcher (not dodged out) | ~1 min |
| `node tools/ui-tests/blitz-open.js` | With `bzOpen` the early Blitz goes for the lone player marking one of ours (knocking him down frees ours) | ~1 min |
| `node tools/ui-tests/chain-block.js` | The chain (`ch1`): a block on our Blitzer's only marker comes first, keeping the Blitz for the player marking our carrier | ~2 min |
| `node tools/ui-tests/ai-repeat.js` | Brain x asked three times at each of ~25 decision points from the same position gives the same answer (the planner and its stores keep nothing over from asks it didn't play); on a mismatch, what in its memory differed | ~3 min |
| `node tools/ui-tests/last-ditch.js` | Brain x's last-ditch defence: their carrier can walk in and only two of ours can reach him - an assist for a 2-dice Blitz, or a player next to him (Rushing); off with `ldxOn` 0 and with four of ours in reach | ~60s |
| `node tools/ui-tests/drive-camera.js` | After a touchdown: the set-up with nobody selected (no buttons left from the scorer) and the view on the line of scrimmage; the kick-off view following the kick, then back to the line | ~60s |
| `node tools/ui-tests/player-marks.js` | The marks over players for lasting effects (Rooted, Chomped, Eye Gouge, Baleful Hex, frog, Chaos Wastes gift, You Dope!, with Stunned and Distracted), and the unit panel naming them | ~40s |
| `node tools/ui-tests/roster-views.js` | The roster switch (Full / Stats & skills only) on a league's Teams tab, a tournament's teams and the Teams screen, one choice for all; the post-game's Back to players and the Finish & save warning with SPP left to spend | ~40s |
| `node tools/ui-tests/leap-route.js` | Jumping in a route: the Jump button two squares from a fallen opponent, every square offered reached with a jump, the shown route jumps over him and the move does; Fumblerooski in a Blitz (ball left in the square left); a computer match: its marked target is an opponent, the one it blocks | ~90s |
| `node tools/ui-tests/pass-ranges.js` | Passing: the throwing-range shading (every square in range in its range colour, lines between ranges) with a team-mate in each range, desktop and phone | ~30s |
| `node tools/ui-tests/rulesets.js` | Rulesets screen and sections, copying GW, deleting/restoring examples, a pack team's ruleset check, computer teams drafted legally under every ruleset, the tournament form | ~30s |
| `node tools/ui-tests/touch.js` | Phone gestures: skill tags (tap vs swipe, closing, highlight), dragging teams between tiers | ~20s |
| `node tools/ui-tests/roster-pdf.js` | Roster PDFs for seven kinds of team, their ruleset check, big teams fitting one page (A4 and Letter) with the type as large as fits, and the Export PDF download (needs the internet once, for jsPDF) | ~20s |
| `node tools/ui-tests/replays.js [--fumbbl 4755096]` | A thrown ball carrier in our own saved replays (and in a FUMBBL replay with `--fumbbl <matchId>`) | ~40s |
| `node tools/ui-tests/pass-catch.js` | Pass close-ups: a caught, intercepted and kicked ball goes into the catcher's hands (and out of the thrower's) without jumping on screen | ~40s |
| `node tools/ui-tests/coach-notes.js` | An outside coach's commentary is kept in our saved matches and shown in the replay viewer | ~20s |
| `node tools/ui-tests/red-gobbo.js [--n=4]` | Da Red Gobbo's Squigmobile: Exhibition-only (never leagues, tournaments, Dwarfs), the shop list, his extra Bribe each half (used first, lost at half-time), and `--n` fast computer matches with him on both sides | ~2 min |
| `node tools/ui-tests/hd-sprites.js [outDir]` | HD sprite test (`?hd`): the 64x64 High Elf grids are sound, the Settings switch, only High Elves change, paint cost, and before/after screenshots (desktop, phone, close-up) | ~1 min |
| `node tools/ui-tests/shirt-numbers.js` | Shirt numbers (desktop and phone, by touch): setting one, a bad number, a duplicate (refused, then Swap), a gap, reordering, a new hire, save + reload, export / import, a repeated number in a file, Journeymen and mid-match players, the match (player panel, away team from 1), the roster PDF order, "Number all by order", releasing a player | ~30 s |
| `node tools/ui-tests/menu-fit.js` | The main menu at 19 screen sizes (phones, tablets, laptops; portrait and landscape): all ten buttons on screen without scrolling, and the full-screen button in the Leagues / Tournaments / Teams headers' top-right corner on phones | ~1.5 min |
| `node tools/ui-tests/saves.js` | Saved matches: three exhibition saves (a fourth replaces the oldest, a pre-v6.68 save counts), the menu card's 1 of 3, and the Save & exit menu (Save and exit / Exit without saving / Keep playing) | ~1 min |
| `node tools/ui-tests/net-live.js` | A real two-device match (two tabs, lobby + NET link over `?nettest`, guest taps for real): lobby, intro, colours, Undo, block dice, skill pop-ups, touchdown cheerleaders, half-time and full-time shows on both screens (`TW_CSS=` a prebuilt Tailwind file if cdn.tailwindcss.com is blocked) | ~2 min |
| `node tools/ui-tests/net-shows.js` | Two-device play: the host's half-time show and full-time celebrations are sent (tempo, seed) and the guest plays them silently | ~20s |
| `node tools/ui-tests/pitch-vert.js` | Settings > Pitch direction up and down (and Auto): the turned canvas fills the screen, the whole pitch fits, a tap on a player selects them, a drag pans with the pointer, Across puts it back; phone portrait, landscape phone, desktop (screenshots include a zoomed-out stadium) | ~40s |
| `node tools/ui-tests/volume.js` | Music volume and Effects volume sliders in Settings: start at 100%, change the levels live, kept after a reload, in the in-match sheet too | ~10s |
| `node tools/ui-tests/turn-banner.js` | The turn banner after the computer's sped-up turn (Speed up) stays up its full ~1.9 s at normal speed | ~30s |
| `node tools/ui-tests/errata-2026.js` | The Nov 2026 errata: costs and skills, the fumble rule, Strong Arm / Bullseye access, Team Captain (Pro, no Big Guys, the re-roll kept on a 6), Steady Footing only in your own turn | ~20s |
| `node tools/ui-tests/roll-fit.js` | Roll Dice, failed-roll re-roll (long fumble text), Yes/No and six-option pop-ups keep their buttons on screen: landscape phones 880x400 and 740x340, portrait, normal and Aa 150% | ~1.5 min |
| `node tools/ui-tests/dice.js` | Animated dice: reduced-motion / test-run defaults, block dice off (at once) and on (tumble, Roll, settle matching `state.combat.dice`, team re-roll replayed, skip and roll by tap), the Roll Dice window's die, the computer's blocks instant, team-colour dice and the too-alike fix, Team Builder dice colours (picker, reset, following team colours, saved), phone portrait and landscape | ~1 min |
| `node tools/ui-tests/dice-sound.js` | Dice sounds (sound G): each die's landing on its touchdown and hop for 1-3 dice and 0.5/1.0/2.0 s rolls, rattle while tumbling and stopped on Roll / a cleared or closed window / a hidden tab, a skip cut to one hit, muted and `?simtest` silent | ~1.5 min |
| `node tools/ui-tests/squig-rage.js [--n=4]` | Night Goblins: Squig Restraint, Squig Rage forced with loaded dice (the Block, a Ball & Chain Wrangler, Jump Up from Prone, flatten a team-mate or Distracted, the computer's pick, the team re-roll), their rulesets (Tier 4, not allowed in the example packs), and `--n` fast computer matches counting how often Squig Rage fires | ~2 min |
| `node tools/ui-tests/chaos-wastes.js [--quick]` | Chaos Wastes weather table (the option, every 2D6 result forced in a fast computer match, Changing Weather, a person's pick) and the Chaos Wastes pitch screenshots | ~4 min (`--quick`: 4 results, ~2 min) |
| `node tools/ui-tests/stadium.js` | Stadium & dugouts (test, `?stadium`): a KO and a casualty land in the right team's dugout bays (only after fading off the pitch), a recovered KO moves to Reserves, tapping a dugout player shows them in the Unit Panel, the camera limits, the secret Reposition opposition, every pitch's stadium drawn, the setting, never in `?simtest` | ~2.5 min |

`lib.js` has the shared helpers: `openGame` (loads `index.html`, hides the splash; `{ device: 'Pixel 7' }` for a phone),
`setSelect` (the real `<select>`s are hidden behind the game's styled menus), `click` and `putTeam` (saves a team straight into
the game's storage).

Tips for new checks:
- Drive the game through its own modules (`TB`, `TRULES`, `CUP`, `FREP`, `REC`, `ROSTER_PDF`...) rather than pixel clicks where you can.
- Touch gestures: Playwright's `page.touchscreen.tap` for taps; a CDP session (`Input.dispatchTouchEvent`) for swipes and drags.
- `?simtest` makes matches fast but pauses background work, so leave it off for anything with timers, networking (`?nettest`) or replays.
- `?nettest` needs the page served over http (e.g. `python3 -m http.server`), not `file://`, for two tabs to talk.
- To force dice, replace `Math.random` in the page for a moment (see `replays.js`).
| `node tools/ui-tests/own-turn-squares.js` | Movement squares show on a person's own move in all three styles, never while the computer moves, and for On the Ball only to its own coach (v7.24; the two-device case is in net-live.js) | ~1 min |
| `node tools/ui-tests/blitz-target.js` | A Blitz names its target first (v7.18): the pick banner, those in reach glowing, Cancel declaring nothing, only the named target blockable (and glowing red), plain Blocks unaffected, phone and desktop; then a computer match where every Blitz block is on its named target | ~3 min |
