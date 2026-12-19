#!/bin/bash
# One-shot setup of the BludBowl VPS (Ubuntu 24.04, run as root). Safe to run again: it skips what's already done.
#   curl -fsSL https://raw.githubusercontent.com/sirspoon/BludBowl/main/tools/vps/setup.sh | bash
# What it does:
#   1. Updates, automatic security updates, a 2 GB swap file, firewall (only SSH, HTTP, HTTPS open), fail2ban,
#      SSH keys only (no passwords; root may still log in with a key).
#   2. A service user "bb" (no password, no sudo) that runs everything below from /home/bb.
#   3. The test FFB server (FUMBBL's open-source game server, standalone mode, MariaDB), on port 22227 (closed to the outside by the firewall),
#      with fresh random login keys. It never talks to fumbbl.com (pointed at a dead address, as in tools/ffb-test/setup.sh).
#   4. Caddy in front of it with a real certificate, so a phone (BludBowl on GitHub Pages) can use wss://<DOMAIN>/command.
#      DOMAIN defaults to <ip-with-dashes>.sslip.io, a free name that always points at this IP.
#   5. BludBowl's AI as a coach (tools/ffb-test/ai-coach.js) waiting in match "ai" with the Orcs; it rejoins after each match.
#   6. BludBowl's own BB2025 rosters and a computer team of each race (tools/vps/ffb, made by make-rosters.js), and the helper
#      (tools/vps/helper.js, https://<DOMAIN>/bb/) that copies BludBowl teams onto the server and starts the computer with any race.
#      FFB is built with tools/vps/ffb/TeamCache.java, which reads the teams folder again when a team is added (no restart).
#   7. BludBowl itself at https://<DOMAIN>/ (tools/vps/site.sh: a copy beside GitHub Pages, pulled every 5 minutes).
# Logins and keys end up in /root/bludbowl-keys.txt.
set -euo pipefail
export DEBIAN_FRONTEND=noninteractive
[ "$(id -u)" = 0 ] || { echo "Run as root"; exit 1; }
IP=$(curl -fsS4 https://api.ipify.org || hostname -I | awk '{print $1}')
DOMAIN=${DOMAIN:-${IP//./-}.sslip.io}
KEYS=/root/bludbowl-keys.txt
say() { echo; echo "=== $*"; }
rnd() { local s; s=$(head -c 400 /dev/urandom | LC_ALL=C tr -dc 'a-km-np-z2-9'); echo "${s:0:${1:-10}}"; }   # easy to type on a phone (no l, o, 0, 1)

say "1/7 Updates and base packages"
apt-get update -q
apt-get -yq -o Dpkg::Options::=--force-confold upgrade
apt-get install -yq unattended-upgrades ufw fail2ban git unzip curl ca-certificates jq \
  openjdk-21-jdk-headless maven mariadb-server caddy
if ! command -v node >/dev/null || [ "$(node -p 'process.versions.node.split(".")[0]')" -lt 20 ]; then
  curl -fsSL https://deb.nodesource.com/setup_22.x | bash -
  apt-get install -yq nodejs
fi
echo 'APT::Periodic::Update-Package-Lists "1";
APT::Periodic::Unattended-Upgrade "1";' > /etc/apt/apt.conf.d/20auto-upgrades
if ! swapon --show | grep -q /swapfile; then
  fallocate -l 2G /swapfile && chmod 600 /swapfile && mkswap /swapfile >/dev/null && swapon /swapfile
  grep -q /swapfile /etc/fstab || echo '/swapfile none swap sw 0 0' >> /etc/fstab
fi
timedatectl set-timezone Europe/London || true

say "2/7 SSH, firewall, fail2ban"
if [ -s /root/.ssh/authorized_keys ]; then   # only lock passwords out when a key is there to get in with
  cat > /etc/ssh/sshd_config.d/10-bludbowl.conf <<'EOF'
PasswordAuthentication no
KbdInteractiveAuthentication no
PermitRootLogin prohibit-password
EOF
  sshd -t && systemctl reload ssh
fi
ufw default deny incoming >/dev/null; ufw default allow outgoing >/dev/null
ufw allow OpenSSH >/dev/null; ufw allow 80/tcp >/dev/null; ufw allow 443/tcp >/dev/null
ufw --force enable
printf '[sshd]\nenabled = true\nbantime = 1h\nmaxretry = 5\n' > /etc/fail2ban/jail.d/sshd.local
systemctl enable --now fail2ban >/dev/null; systemctl restart fail2ban

say "3/7 Service user bb and the BludBowl repo"
id bb >/dev/null 2>&1 || useradd -m -s /bin/bash bb
as_bb() { sudo -u bb -H bash -c "$1"; }
if [ -d /home/bb/BludBowl/.git ]; then as_bb 'cd ~/BludBowl && git pull -q --ff-only'
else as_bb 'git clone -q --depth 1 https://github.com/sirspoon/BludBowl.git ~/BludBowl'; fi
as_bb 'cd ~/BludBowl/tools/ffb-test && npm i -s --no-save --no-audit --no-fund ws lz-string jsdom'

say "4/7 Test FFB server (build takes a few minutes)"
W=/home/bb/ffb
as_bb "mkdir -p $W/logs $W/backup $W/redeploy && cd $W && { [ -d ffb ] || git clone -q --depth 1 https://github.com/christerk/ffb.git; } \
  && cp ~/BludBowl/tools/vps/ffb/TeamCache.java ffb/ffb-server/src/main/java/com/fumbbl/ffb/server/TeamCache.java \
  && cd ffb && mvn -B -q install -DskipTests -pl ffb-common,ffb-tools,ffb-server -am"
# FFB keeps one database connection and never reconnects; MariaDB's default 8-hour idle cut-off
# left logins failing after quiet nights (19 Dec). Keep idle connections for a year instead.
printf '[mysqld]\nwait_timeout=31536000\ninteractive_timeout=31536000\n' > /etc/mysql/mariadb.conf.d/60-bludbowl.cnf
systemctl enable mariadb >/dev/null && systemctl restart mariadb
[ -f $KEYS ] || cat > $KEYS <<EOF
# BludBowl VPS logins ($(date -u +%F)). FFB keys are compared as plain text.
DB_PW=$(rnd 20)
ADMIN_PW=$(rnd 16)
KEY_KALIMAR=$(rnd)
KEY_BATTLELORE=$(rnd)
KEY_BLUDBOWL=$(rnd)
EOF
grep -q '^KEY_AI=' $KEYS || echo "KEY_AI=$(rnd 16)" >> $KEYS
chmod 600 $KEYS; . $KEYS
mysql -e "CREATE DATABASE IF NOT EXISTS ffblive; CREATE USER IF NOT EXISTS 'ffb'@'localhost' IDENTIFIED BY '$DB_PW';
  ALTER USER 'ffb'@'localhost' IDENTIFIED BY '$DB_PW'; GRANT ALL ON ffblive.* TO 'ffb'@'localhost'; FLUSH PRIVILEGES;"
as_bb "cd $W && cp -r ffb/ffb-server/{teams,rosters,setups} . && unzip -oq ffb/ffb-server/target/ffb-server.zip -x server.ini"
as_bb "cd $W && cp ~/BludBowl/tools/vps/ffb/rosters/*.xml rosters/ && cp ~/BludBowl/tools/vps/ffb/teams/*.xml teams/"   # (BludBowl's rosters and the computer's teams)
sed -e "s#<PATH_TO_LOG>#$W/logs/server.log#; s#<PATH_TO_LOG_FOLDER>#$W/logs#; s#<DB_USER>#ffb#; s#<DB_PW>#$DB_PW#; s#<BACKUP_DIR>#$W/backup#" \
    -e "s#<ADMIN_SALT>#$(rnd 12)#; s#<ADMIN_PW>#$ADMIN_PW#; s#<PATH_TO_REDEPLOY>#$W/redeploy#" \
    -e "s#^fumbbl.base=.*#fumbbl.base=http://127.0.0.1:9#; s#^fumbbl.backup.service=.*#fumbbl.backup.service=tcp://127.0.0.1:9#" \
    $W/ffb/ffb-server/server.ini > $W/server.ini
chown bb:bb $W/server.ini; chmod 600 $W/server.ini
mysql ffblive -e "select 1 from ffb_coaches limit 1" >/dev/null 2>&1 || \
  as_bb "cd $W && java -cp 'FantasyFootballServer.jar:lib/*' com.fumbbl.ffb.server.FantasyFootballServer standalone initDb -inifile server.ini"
# every sample coach gets a random key (the repo's sample keys are public); the three we use get the ones in $KEYS
mysql ffblive -e "UPDATE ffb_coaches SET password=SUBSTRING(MD5(RAND()),1,16);
  UPDATE ffb_coaches SET password='$KEY_KALIMAR' WHERE name='Kalimar'; UPDATE ffb_coaches SET password='$KEY_BATTLELORE' WHERE name='BattleLore';
  REPLACE INTO ffb_coaches (name,password) VALUES ('bludbowl','$KEY_BLUDBOWL'); REPLACE INTO ffb_coaches (name,password) VALUES ('BludBowlAI','$KEY_AI');"
cat > /etc/systemd/system/ffb.service <<EOF
[Unit]
Description=Test FFB server (standalone, never talks to fumbbl.com)
After=network.target mariadb.service
Requires=mariadb.service
[Service]
User=bb
WorkingDirectory=$W
ExecStart=/usr/bin/java -Xmx1g -cp FantasyFootballServer.jar:lib/* com.fumbbl.ffb.server.FantasyFootballServer standalone -inifile server.ini
Restart=always
RestartSec=5
NoNewPrivileges=true
[Install]
WantedBy=multi-user.target
EOF

say "5/7 Caddy (https / wss for $DOMAIN) and BludBowl itself at https://$DOMAIN/"
DOMAIN=$DOMAIN bash /home/bb/BludBowl/tools/vps/site.sh   # (the Caddyfile, and BludBowl itself at https://$DOMAIN/)

say "6/7 BludBowl's AI as a coach (match \"ai\", BattleLore's Orcs)"
mkdir -p /etc/bludbowl
printf 'FFB=ws://127.0.0.1:22227/command\nAI_COACH=BattleLore\nAI_KEY=%s\nAI_GAME=ai\nAI_TEAM=teamOrcBattleLore\n' "$KEY_BATTLELORE" > /etc/bludbowl/ai.env
chown root:bb /etc/bludbowl/ai.env; chmod 640 /etc/bludbowl/ai.env
cat > /etc/systemd/system/bludbowl-ai.service <<'EOF'
[Unit]
Description=BludBowl AI coach on the test FFB server
After=ffb.service
Requires=ffb.service
[Service]
User=bb
EnvironmentFile=/etc/bludbowl/ai.env
WorkingDirectory=/home/bb/BludBowl/tools/ffb-test
ExecStartPre=/bin/sleep 8
ExecStart=/usr/bin/node ai-coach.js ${AI_COACH} ${AI_KEY} ${AI_GAME} ${AI_TEAM}
Restart=always
RestartSec=10
NoNewPrivileges=true
[Install]
WantedBy=multi-user.target
EOF
say "7/7 The helper: copies BludBowl teams onto the server, starts the computer with any race (https://$DOMAIN/bb/)"
printf 'FFB=ws://127.0.0.1:22227/command\nTEAMS=%s/teams\nAI_KEY=%s\nMAX_AI=3\n' "$W" "$KEY_AI" > /etc/bludbowl/helper.env
chown root:bb /etc/bludbowl/helper.env; chmod 640 /etc/bludbowl/helper.env
cat > /etc/systemd/system/bludbowl-helper.service <<'EOF'
[Unit]
Description=BludBowl helper on the test FFB server (team copies, computer coaches)
After=ffb.service
Requires=ffb.service
[Service]
User=bb
EnvironmentFile=/etc/bludbowl/helper.env
WorkingDirectory=/home/bb/BludBowl/tools/vps
ExecStart=/usr/bin/node helper.js
Restart=always
RestartSec=5
NoNewPrivileges=true
[Install]
WantedBy=multi-user.target
EOF
cat > /usr/local/bin/bludbowl-update <<'EOF'
#!/bin/bash
# Pull the latest BludBowl (the AI coach uses its index.html), copy in the computer's teams, restart the AI coach and the helper.
# (After a change to TeamCache.java or to the rosters, run setup.sh again instead: that rebuilds FFB and restarts it.)
sudo -u bb -H bash -c 'cd ~/BludBowl && git pull -q --ff-only && cd tools/ffb-test && npm i -s --no-save --no-audit --no-fund ws lz-string jsdom && cp ~/BludBowl/tools/vps/ffb/teams/*.xml ~/ffb/teams/'
systemctl restart bludbowl-ai bludbowl-helper && echo "Updated: $(sudo -u bb git -C /home/bb/BludBowl log -1 --format='%h %s')"
EOF
chmod 755 /usr/local/bin/bludbowl-update
systemctl daemon-reload
systemctl enable ffb bludbowl-ai bludbowl-helper >/dev/null
systemctl restart ffb; sleep 10; systemctl restart bludbowl-ai bludbowl-helper

sleep 5
say "Done"
for s in ssh ufw fail2ban mariadb ffb caddy bludbowl-ai bludbowl-helper; do printf '  %-12s %s\n' $s "$(systemctl is-active $s)"; done
cat <<EOF

In BludBowl: Settings > FUMBBL (then Online > FUMBBL (test server) to play)
  Server:      wss://$DOMAIN/command ("Our test server" if DOMAIN is the default)
  Coach:       Kalimar      Key: $KEY_KALIMAR
  (the AI coaches BattleLore's Orcs in match "ai"; for watching, coach bludbowl, key $KEY_BLUDBOWL)
Keys are kept in $KEYS. Logs: journalctl -u ffb -u bludbowl-ai -u bludbowl-helper -f    Update the AI: bludbowl-update
EOF
