@echo off
chcp 65001 >nul
start "" http://127.0.0.1:8816/
powershell -NoProfile -ExecutionPolicy Bypass -File "%~dp0lan-server.ps1" -Port 8816
pause
