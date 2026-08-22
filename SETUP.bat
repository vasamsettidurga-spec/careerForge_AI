@echo off
setlocal enabledelayedexpansion

title CareerForge AI — First-Time Setup

echo ========================================================
echo  CareerForge AI — System Setup Wizard
echo ========================================================
echo.

:: 1. Set Root Directory Path safely
set "ROOT_DIR=%~dp0"
set "BACKEND_DIR=%ROOT_DIR%backend"
set "FRONTEND_DIR=%ROOT_DIR%frontend"

:: 2. Check Node.js
echo [1/6] Checking Node.js installation...
node -v >nul 2>&1
if %errorlevel% neq 0 (
    echo [ERROR] Node.js is not installed or not added to PATH.
    echo Please install Node.js 18+ from https://nodejs.org/
    echo.
    pause
    exit /b 1
)
for /f "tokens=*" %%v in ('node -v') do set "NODE_VERSION=%%v"
echo       [OK] Node.js detected: %NODE_VERSION%
echo.

:: 3. Check Python
echo [2/6] Checking Python installation...
python --version >nul 2>&1
if %errorlevel% neq 0 (
    echo [ERROR] Python is not installed or not added to PATH.
    echo Please install Python 3.10+ from https://www.python.org/
    echo.
    pause
    exit /b 1
)
for /f "tokens=*" %%v in ('python --version') do set "PYTHON_VERSION=%%v"
echo       [OK] Python detected: %PYTHON_VERSION%
echo.

:: 4. Prepare Environment Files
echo [3/6] Preparing environment configuration files...
if not exist "%ROOT_DIR%.env" (
    if exist "%ROOT_DIR%.env.example" (
        copy "%ROOT_DIR%.env.example" "%ROOT_DIR%.env" >nul
        echo       [OK] Created .env from .env.example
    ) else (
        echo       [WARNING] .env.example not found. Creating default .env
        echo AI_PROVIDER=mock > "%ROOT_DIR%.env"
    )
) else (
    echo       [OK] Existing .env file found
)
echo.

:: 5. Install Frontend Dependencies
echo [4/6] Checking Frontend dependencies (Next.js)...
cd /d "%FRONTEND_DIR%"
if not exist "%FRONTEND_DIR%\node_modules" (
    echo       Installing npm packages... (This may take a couple of minutes)
    call npm install
    if %errorlevel% neq 0 (
        echo [ERROR] npm install failed. Please check your internet connection.
        echo.
        pause
        exit /b 1
    )
    echo       [OK] Frontend dependencies installed successfully.
) else (
    echo       [OK] Frontend node_modules already exists.
)
echo.

:: 6. Python Virtual Environment & Backend Dependencies
echo [5/6] Checking Backend Python environment...
cd /d "%BACKEND_DIR%"
if not exist "%BACKEND_DIR%\venv" (
    echo       Creating Python virtual environment...
    python -m venv venv
    if %errorlevel% neq 0 (
        echo [ERROR] Failed to create Python virtual environment.
        echo.
        pause
        exit /b 1
    )
    echo       [OK] Virtual environment created.
)

call "%BACKEND_DIR%\venv\Scripts\activate.bat" >nul 2>&1
if %errorlevel% neq 0 (
    echo       Installing backend packages with system Python...
    python -m pip install -r requirements.txt >nul 2>&1
) else (
    echo       Installing backend packages in venv...
    python -m pip install -r requirements.txt >nul 2>&1
)
echo       [OK] Backend dependencies installed successfully.
echo.

:: 7. Seed Initial Baseline Database Data
echo [6/6] Seeding baseline student data...
python "%BACKEND_DIR%\app\seed.py"
echo.

echo ========================================================
echo  [SUCCESS] CareerForge AI Setup Completed Successfully!
echo ========================================================
echo.
echo  You can now double-click START.bat to launch the application.
echo.
pause
