#!/bin/bash
# BludBowl itself on the VPS (a second copy beside GitHub Pages), and Caddy's whole set-up. Run as root; setup.sh runs it too.
#   bash tools/vps/site.sh            (DOMAIN defaults to <ip-with-dashes>.sslip.io, as in setup.sh)
# - /srv/bludbowl: a checkout of the repo, served at https://<DOMAIN>/ (index.html and CHANGELOG.md are all the page needs;
#   .git is hidden). A timer pulls the latest main every 5 minutes, so a push shows up here like on GitHub Pages.
# - Caddy: /command -> the FFB server, /bb/ -> the helper, everything else -> the game (also at /BludBowl/, as on GitHub Pages, and /play/, its first address).
# Saved teams and settings live in the browser per address: this copy starts empty (Settings > Back up everything to move them).
set -euo pipefail
[ "$(id -u)" = 0 ] || { echo "Run as root"; exit 1; }
IP=$(curl -fsS4 https://api.ipify.org || hostname -I | awk '{print $1}')
DOMAIN=${DOMAIN:-${IP//./-}.sslip.io}
S=/srv/bludbowl
if [ -d $S/.git ]; then sudo -u bb -H git -C $S pull -q --ff-only
else mkdir -p $S && chown bb:bb $S && sudo -u bb -H git clone -q --depth 1 https://github.com/sirspoon/BludBowl.git $S; fi
chmod 755 $S
cat > /etc/systemd/system/bludbowl-site.service <<'EOF'
[Unit]
Description=Pull the latest BludBowl into /srv/bludbowl (the copy served on this server)
[Service]
Type=oneshot
User=bb
ExecStart=/usr/bin/git -C /srv/bludbowl pull -q --ff-only
EOF
cat > /etc/systemd/system/bludbowl-site.timer <<'EOF'
[Unit]
Description=Pull the latest BludBowl every 5 minutes
[Timer]
OnBootSec=1min
OnUnitActiveSec=5min
[Install]
WantedBy=timers.target
EOF
cat > /etc/caddy/Caddyfile <<EOF
$DOMAIN {
	encode gzip
	handle /command* {
		reverse_proxy 127.0.0.1:22227
	}
	handle /bb/* {
		reverse_proxy 127.0.0.1:8790
	}
	redir /BludBowl /BludBowl/
	redir /bludbowl /bludbowl/
	handle {
		uri strip_prefix /play   # (the first trial copy's address keeps working, invite links included)
		uri strip_prefix /BludBowl   # (and https://<DOMAIN>/BludBowl/, the same path as on GitHub Pages)
		uri strip_prefix /bludbowl
		root * $S
		header Cache-Control "no-cache"
		file_server {
			hide .git
		}
	}
}
EOF
caddy validate --config /etc/caddy/Caddyfile --adapter caddyfile >/dev/null
systemctl daemon-reload
systemctl enable --now bludbowl-site.timer >/dev/null
systemctl enable caddy >/dev/null; systemctl reload caddy || systemctl restart caddy
echo "BludBowl at https://$DOMAIN/ ($(sudo -u bb git -C $S log -1 --format='%h %s'))"
