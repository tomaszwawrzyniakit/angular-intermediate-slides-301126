@echo off
rem Live-reload server for the slides: refreshes the browser on every save.
cd /d "%~dp0"
npx -y browser-sync start --server --port 8000 --files "**/*.html" "common/**/*" --no-notify
pause
