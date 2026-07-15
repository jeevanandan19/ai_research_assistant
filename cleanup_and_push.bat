@echo off
cd /d "D:\major project\ai_research_assistant"

echo ========================================
echo  Step 1: Cleaning unwanted files...
echo ========================================

REM Remove old Flask templates and static (replaced by React)
if exist "static" rmdir /s /q "static"
if exist "templates" rmdir /s /q "templates"

REM Remove Python cache
if exist "modules\__pycache__" rmdir /s /q "modules\__pycache__"

REM Remove old single-server start script
if exist "start.bat" del /q "start.bat"

REM Remove old uploaded test PDFs
if exist "uploads" (
    for %%f in (uploads\*.pdf) do del /q "%%f"
)

REM Remove old FAISS session data
if exist "database" (
    for /d %%d in (database\faiss_*) do rmdir /s /q "%%d"
)

echo Done cleaning.

echo ========================================
echo  Step 2: Updating .gitignore
echo ========================================

REM Update gitignore to exclude node_modules, .venv, uploads, database
(
echo # Python
echo __pycache__/
echo *.py[cod]
echo .Python
echo .venv/
echo venv/
echo env/
echo *.egg-info/
echo dist/
echo build/
echo.
echo # Environment ^& secrets
echo .env
echo *.env.local
echo.
echo # User data ^(runtime generated^)
echo uploads/
echo database/
echo.
echo # Node.js
echo node_modules/
echo npm-debug.log*
echo.
echo # React build output
echo client/dist/
echo.
echo # Server temp uploads
echo server/temp_uploads/
echo.
echo # IDE
echo .vscode/
echo .idea/
echo *.swp
echo.
echo # OS
echo .DS_Store
echo Thumbs.db
echo.
echo # Logs
echo *.log
echo logs/
echo.
echo # HuggingFace model cache
echo .cache/
) > .gitignore

echo .gitignore updated.

echo ========================================
echo  Step 3: Git add and commit
echo ========================================

git add .
git status --short
git commit -m "Full-stack migration: React + Node.js + Flask RAG engine"

echo ========================================
echo  Step 4: Pushing to GitHub...
echo ========================================

git push origin master

echo.
echo ========================================
echo  DONE! Project pushed to GitHub.
echo  https://github.com/jeevanandan19/ai_research_assistant
echo ========================================
pause
