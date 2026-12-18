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
- Logs: `journalctl -u ffb -u bludbowl-ai -f`.
