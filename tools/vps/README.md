# The BludBowl VPS

`setup.sh` turns a fresh Ubuntu 24.04 server into the BludBowl test box (run as root; safe to run again):
```
curl -fsSL https://raw.githubusercontent.com/sirspoon/BludBowl/main/tools/vps/setup.sh | bash
```
- Hardening: updates + automatic security updates, 2 GB swap, ufw (SSH, 80, 443 only), fail2ban, SSH keys only.
- Service user `bb` (no password, no sudo) runs everything from `/home/bb` (`BludBowl/` checkout, `ffb/` server).
- `ffb.service`: the test FFB server (standalone, MariaDB, never talks to fumbbl.com), port 22227 behind the firewall.
  All sample coaches get random keys; the ones we use are in `/root/bludbowl-keys.txt`.
- Caddy: `wss://<ip-with-dashes>.sslip.io/command` with a Let's Encrypt certificate (set `DOMAIN=` for your own name).
- `bludbowl-ai.service`: `tools/ffb-test/ai-coach.js` waits in match `ai` as BattleLore's Orcs and rejoins after each match
  (settings in `/etc/bludbowl/ai.env`). `bludbowl-update` pulls the repo and restarts it.
- BludBowl's own rosters (`ffb/rosters/`, BB2025, every race) and a computer team of each race (`ffb/teams/`, coach `BludBowlAI`),
  made from index.html by `node tools/vps/make-rosters.js` (rerun it after changing a roster, commit, then run setup.sh again).
- `bludbowl-helper.service`: `helper.js` on 127.0.0.1:8790, behind Caddy at `https://<domain>/bb/`. `POST /bb/team` copies a
  BludBowl team onto the server for the coach who logged in, `POST /bb/ai` starts our AI coach with a race's team in a new match
  and answers its name (3 at once at most), `GET /bb/races` lists the races. Logins are checked with FFB itself.
- FFB is built with `ffb/TeamCache.java` (a copy of FFB's own, plus: the teams folder is read again when a file is added).
- `site.sh` (setup.sh runs it): BludBowl itself at `https://<domain>/` from a checkout in `/srv/bludbowl`, pulled every 5 minutes
  (`bludbowl-site.timer`), and the Caddyfile. Saves are per address, so that copy starts empty.
- Logs: `journalctl -u ffb -u bludbowl-ai -u bludbowl-helper -f`.
