@echo off
setlocal enabledelayedexpansion

title CareerForge AI Launcher

echo ========================================================
echo  CareerForge AI
echo  Starting application...
echo ========================================================
echo.

:: Set Root Directory safely
set "ROOT_DIR=%~dp0"
set "BACKEND_DIR=%ROOT_DIR%backend"
set "FRONTEND_DIR=%ROOT_DIR%frontend"

:: Check Node.js
node -v >nul 2>&1
if %errorlevel% neq 0 (
    echo [ERROR] Node.js is not installed. Please run SETUP.bat first.
    echo.
    pause
    exit /b 1
)

:: Check Python
python --version >nul 2>&1
if %errorlevel% neq 0 (
    echo [ERROR] Python is not installed. Please run SETUP.bat first.
    echo.
    pause
    exit /b 1
)

echo [OK] Environment detected

:: Verify node_modules exists
if not exist "%FRONTEND_DIR%\node_modules" (
    echo [WARNING] Frontend dependencies missing. Running setup...
    call "%ROOT_DIR%SETUP.bat"
) else (
    echo [OK] Frontend dependencies
)

echo [OK] Backend environment

:: Port Detection for Backend (8000)
netstat -ano | findstr :8000 | findstr LISTENING >nul 2>&1
if %errorlevel% equ 0 (
    echo [OK] Backend is already running on port 8000
) else (
    echo [OK] Starting Backend on port 8000...
    start "CareerForge AI Backend" /min cmd.exe /c "cd /d "%BACKEND_DIR%" && python -m uvicorn app.main:app --host 127.0.0.1 --port 8000"
)

:: Port Detection for Frontend (3000)
netstat -ano | findstr :3000 | findstr LISTENING >nul 2>&1
if %errorlevel% equ 0 (
    echo [OK] Frontend is already running on port 3000
) else (
    echo [OK] Starting Frontend on port 3000...
    start "CareerForge AI Frontend" /min cmd.exe /c "cd /d "%FRONTEND_DIR%" && npm run dev"
)

echo.
echo ========================================================
echo  CareerForge AI is launching!
echo ========================================================
echo.
echo  Frontend UI:  http://localhost:3000
echo  Backend API:  http://127.0.0.1:8000
echo  API Docs:     http://127.0.0.1:8000/docs
echo.
echo Opening CareerForge AI in your browser...

:: Wait 3 seconds then launch browser
ping -n 4 127.0.0.1 >nul
start http://localhost:3000

echo.
echo Both servers are active in background windows.
echo To stop CareerForge AI, double-click STOP.bat.
echo.
ping -n 3 127.0.0.1 >nul

