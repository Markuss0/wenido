@echo off
setlocal
cd /d "%~dp0"
docker compose -f compose.local.yml down
echo Die Datenbankdaten bleiben im Docker-Volume erhalten.
pause
