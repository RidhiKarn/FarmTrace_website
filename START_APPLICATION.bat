@echo off
echo ========================================
echo  FarmTrace Application Launcher
echo ========================================
echo.

echo Starting Backend Server...
start cmd /k "cd /d "%~dp0" && node server.js"

timeout /t 3 /nobreak > nul

echo Starting Frontend Server...
start cmd /k "cd /d "%~dp0frontend\public" && python -m http.server 8000"

timeout /t 3 /nobreak > nul

echo.
echo ========================================
echo  Servers Started Successfully!
echo ========================================
echo.
echo Backend:  http://localhost:5000
echo Frontend: http://localhost:8000/index_multilingual.html
echo.
echo Opening browser...

timeout /t 2 /nobreak > nul

start http://localhost:8000/index_multilingual.html

echo.
echo Press any key to close this window...
pause > nul
