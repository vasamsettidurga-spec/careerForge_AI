@echo off
setlocal enabledelayedexpansion

title CareerForge AI Restarter

echo ========================================================
echo  CareerForge AI
echo  Restarting application...
echo ========================================================
echo.

set "ROOT_DIR=%~dp0"

call "%ROOT_DIR%STOP.bat"
ping -n 3 127.0.0.1 >nul
call "%ROOT_DIR%START.bat"

