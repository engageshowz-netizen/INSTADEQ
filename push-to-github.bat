@echo off
echo ==============================================
echo Pushing InstaDeq codebase to GitHub...
echo ==============================================
cd /d "c:\Users\UseR\Downloads\InstaDeq"
"C:\Program Files\Git\cmd\git.exe" push -u origin main
echo.
echo ==============================================
echo Done! All files are now on GitHub.
echo You can now refresh Vercel and click Deploy!
echo ==============================================
pause
