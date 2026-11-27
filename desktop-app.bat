@echo off
title US Stocks Watch - Desktop Window
chcp 65001 >nul
cd /d "%~dp0"
set NODE_USE_ENV_PROXY=1
set HOST=127.0.0.1
set USW_MODE=app
where node >nul 2>nul
if errorlevel 1 (
  echo Node.js was not found. Please install Node.js 18 or newer from https://nodejs.org
  pause
  exit /b 1
)
echo.
echo   US Stocks Watch - desktop app window
echo   A standalone Chrome/Edge window will open (no address bar).
echo   Keep this window open. Press Ctrl+C to stop the server.
echo.
node server.js
pause
