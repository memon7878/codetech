@echo off
echo ========================================
echo   Opening CodeTech Portfolio
echo ========================================
echo.

cd /d "%~dp0"
start index.html

echo Website opened in your default browser!
echo.
timeout /t 2 >nul
