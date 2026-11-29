@echo off
setlocal
cd /d "%~dp0"
docker info >nul 2>&1
if errorlevel 1 (
  echo Bitte zuerst Docker Desktop starten und auf die laufende Engine warten.
  pause
  exit /b 1
)
docker compose -f compose.local.yml up -d --build
if errorlevel 1 (
  echo Start fehlgeschlagen. Bitte die Fehlermeldung oben pruefen.
  pause
  exit /b 1
)
echo.
echo Wenido startet. Beim ersten Mal kann die Kompilierung einige Minuten dauern.
echo Website: http://localhost:3000
echo Verwaltung: http://localhost:5000/api/wenido_admin/
echo Status: docker compose -f compose.local.yml logs --tail=40 frontend
pause
