#!/bin/bash
# Two robot coaches play a match on the test FFB server: pair.sh <gameName> <seconds>
# (Kalimar's Humans v BattleLore's Orcs, the server's own sample teams; logs in $OUT, default /tmp)
cd "$(dirname "$0")"
OUT=${OUT:-/tmp}
timeout $2 node robot.js Kalimar f14bcf4b9ce4dd76dcc324a034dcabb6 $1 teamHumanKalimar $OUT/$1-home.log > $OUT/$1-home.out 2>&1 &
sleep 1
timeout $2 node robot.js BattleLore 77acbde639f9676910987a94227d1192 $1 teamOrcBattleLore $OUT/$1-away.log > $OUT/$1-away.out 2>&1
wait
