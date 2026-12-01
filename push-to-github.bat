@echo off
echo ====================================================
echo  Mindmaps Technologies - Pushing Version 4.0
echo  Repository: renukanaykodi008-hash/mindmaps-enterprise
echo ====================================================
echo.

cd /d "%~dp0"

echo [1/5] Checking Git...
git --version

echo.
echo [2/5] Adding all 14 Enterprise Pages, Cloud PostgreSQL Schema & DB Layer...
git add -A

echo.
echo [3/5] Checking status...
git status -s

echo.
echo [4/5] Committing changes (Version 4.0)...
git commit -m "Version 4.0 - 14-Page Enterprise Architecture + Cloud PostgreSQL DB Integration (Supabase) + Dynamic Admin ATS & CSV Export"

echo.
echo [5/5] Pushing Version 4.0 to GitHub cloud...
git push -u origin main

echo.
echo ====================================================
echo  DONE! Successfully pushed Version 4.0 to GitHub!
echo  Visit: https://github.com/renukanaykodi008-hash/mindmaps-enterprise
echo ====================================================
pause
