@echo off
echo ========================================
echo   CodeTech Portfolio - Local Server
echo ========================================
echo.
echo Starting local server on port 8000...
echo.
echo Open your browser and go to:
echo http://localhost:8000
echo.
echo Press Ctrl+C to stop the server
echo ========================================
echo.

cd /d "%~dp0"
python -m http.server 8000

pause
