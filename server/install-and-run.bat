@echo off
echo ====================================
echo Installing backend dependencies...
echo ====================================
call npm install
if %errorlevel% neq 0 (
    echo.
    echo ERROR: Failed to install dependencies
    echo Please check your Node.js installation
    pause
    exit /b 1
)

echo.
echo ====================================
echo Starting backend server...
echo ====================================
call npm run dev

