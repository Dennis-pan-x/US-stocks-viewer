@echo off
title US Stocks Watch
chcp 65001 >nul
cd /d "%~dp0"
set NODE_USE_ENV_PROXY=1
set HOST=127.0.0.1
where node >nul 2>nul
if errorlevel 1 (
  echo Node.js was not found. Please install Node.js 18 or newer from https://nodejs.org
  pause
  exit /b 1
)
echo.
echo   US Stocks Watch
echo   Local address: http://127.0.0.1:5173
echo   Keep this window open. Press Ctrl+C to stop.
echo.
node server.js
pause
