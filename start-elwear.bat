@echo off
cd /d "%~dp0"
echo Starting ELWEAR locally...
if exist ".next" rmdir /s /q ".next"
call npm.cmd run dev
pause
