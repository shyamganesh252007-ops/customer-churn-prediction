@echo off
echo ===================================================
echo     Starting ChurnSense AI Enterprise Platform
echo ===================================================

echo [1/3] Starting Machine Learning Backend...
start "ChurnSense Backend" cmd /k "cd backend && .\venv\Scripts\python.exe -m uvicorn main:app --port 8000"

echo [2/3] Starting Premium Frontend...
start "ChurnSense Frontend" cmd /k "cd frontend && npm run dev"

echo [3/3] Waiting for servers to initialize...
timeout /t 5 /nobreak > NUL

echo Launching in your default browser...
start http://localhost:5173

echo.
echo All systems go! You can close this window now.
