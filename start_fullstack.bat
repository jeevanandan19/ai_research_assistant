@echo off
title AI Research Assistant — Full Stack
echo.
echo =====================================================
echo   AI Research Assistant — Full Stack
echo   React + Node.js + Flask (RAG Engine)
echo =====================================================
echo.
echo Step 1: Starting Flask AI Engine on port 5000...
start "Flask AI Engine" cmd /k "cd /d "D:\major project\ai_research_assistant" && .venv\Scripts\python.exe app.py"

timeout /t 3 /nobreak >nul

echo Step 2: Starting Express API server on port 4000...
start "Express Server" cmd /k "cd /d "D:\major project\ai_research_assistant\server" && node index.js"

timeout /t 2 /nobreak >nul

echo Step 3: Starting React dev server on port 3000...
start "React Dev Server" cmd /k "cd /d "D:\major project\ai_research_assistant\client" && npm run dev"

echo.
echo =====================================================
echo  All 3 servers starting...
echo  React UI  ->  http://localhost:3000
echo  Express   ->  http://localhost:4000
echo  Flask AI  ->  http://localhost:5000
echo =====================================================
echo.
timeout /t 4 /nobreak >nul
start http://localhost:3000
