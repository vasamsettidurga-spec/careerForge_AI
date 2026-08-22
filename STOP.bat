@echo off
setlocal enabledelayedexpansion

title CareerForge AI Stopper

echo ========================================================
echo  CareerForge AI
echo  Stopping application processes...
echo ========================================================
echo.

:: 1. Kill Process listening on Port 8000 (Backend)
for /f "tokens=5" %%a in ('netstat -aon ^| findstr :8000 ^| findstr LISTENING') do (
    echo [OK] Terminating Backend process (PID: %%a)...
    taskkill /F /PID %%a >nul 2>&1
)

:: 2. Kill Process listening on Port 3000 (Frontend)
for /f "tokens=5" %%a in ('netstat -aon ^| findstr :3000 ^| findstr LISTENING') do (
    echo [OK] Terminating Frontend process (PID: %%a)...
    taskkill /F /PID %%a >nul 2>&1
)

:: 3. Terminate windows by title if still open
taskkill /FI "WINDOWTITLE eq CareerForge AI Backend*" /F >nul 2>&1
taskkill /FI "WINDOWTITLE eq CareerForge AI Frontend*" /F >nul 2>&1

echo.
echo ========================================================
echo  [SUCCESS] All CareerForge AI processes stopped.
echo ========================================================
echo.
ping -n 3 127.0.0.1 >nul

