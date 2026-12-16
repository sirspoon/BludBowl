#!/bin/bash
# Build and start a test FFB server (FUMBBL's open-source game server, standalone mode) on port 22227, on Linux.
# Needs Java, Maven and MariaDB (apt-get install mariadb-server). Run from anywhere: setup.sh [workdir, default /tmp/ffb]
set -e
W=${1:-/tmp/ffb}; mkdir -p $W/logs $W/backup; cd $W
[ -d ffb ] || git clone --depth 1 https://github.com/christerk/ffb.git
(cd ffb && mvn -B -q install -DskipTests -pl ffb-common,ffb-tools,ffb-server -am)
pgrep -x mariadbd >/dev/null || pgrep -x mysqld >/dev/null || (mysqld_safe --user=mysql > logs/mysqld.log 2>&1 &) ; sleep 5
mysql -uroot -e "CREATE DATABASE IF NOT EXISTS ffblive; CREATE USER IF NOT EXISTS 'ffb'@'localhost' IDENTIFIED BY 'ffbpw'; GRANT ALL ON ffblive.* TO 'ffb'@'localhost'; FLUSH PRIVILEGES;"
cp -r ffb/ffb-server/{teams,rosters,setups} . ; unzip -oq ffb/ffb-server/target/ffb-server.zip -x server.ini
# the sample ini, filled in; fumbbl.com is pointed nowhere so the test server never talks to the real site
sed -e "s#<PATH_TO_LOG>#$W/logs/server.log#; s#<PATH_TO_LOG_FOLDER>#$W/logs#; s#<DB_USER>#ffb#; s#<DB_PW>#ffbpw#; s#<BACKUP_DIR>#$W/backup#" \
    -e "s#<ADMIN_SALT>#salt#; s#<ADMIN_PW>#adminpw#; s#<PATH_TO_REDEPLOY>#$W/redeploy#" \
    -e "s#^fumbbl.base=.*#fumbbl.base=http://127.0.0.1:9#; s#^fumbbl.backup.service=.*#fumbbl.backup.service=tcp://127.0.0.1:9#" ffb/ffb-server/server.ini > server.ini
mysql -uroot ffblive -e "select 1 from ffb_coaches limit 1" >/dev/null 2>&1 || java -cp "FantasyFootballServer.jar:lib/*" com.fumbbl.ffb.server.FantasyFootballServer standalone initDb -inifile server.ini
mysql -uroot ffblive -e "insert ignore into ffb_coaches values ('bludbowl','test')"   # (a spectator login: coach bludbowl, key test)
nohup java -cp "FantasyFootballServer.jar:lib/*" com.fumbbl.ffb.server.FantasyFootballServer standalone -inifile server.ini > logs/stdout.log 2>&1 &
sleep 6; tail -1 logs/stdout.log
