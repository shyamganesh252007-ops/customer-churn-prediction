# ChurnSense AI: Local Startup Guide

If you ever close Antigravity or restart your computer, you can easily start this application yourself. Because this is a full-stack application, you need to start **both** the backend and the frontend in two separate terminal windows.

## 1. Start the Machine Learning Backend

Open your computer's terminal (Command Prompt or PowerShell) and run the following commands:

```bash
# Navigate to the backend folder
cd "C:\Users\SHYAM GANESH\.gemini\antigravity\scratch\churn-prediction\backend"

# Start the Python FastAPI server
.\venv\Scripts\python.exe -m uvicorn main:app --port 8000
```
*Leave this terminal window open.*

## 2. Start the Premium Frontend

Open a **new, second terminal window** and run these commands:

```bash
# Navigate to the frontend folder
cd "C:\Users\SHYAM GANESH\.gemini\antigravity\scratch\churn-prediction\frontend"

# Start the React/Vite server
npm run dev
```

Once both servers are running, simply open your web browser and go to:
**http://localhost:5173**
