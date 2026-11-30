@echo off
title Deploy Mindmaps New Website to Vercel
echo ====================================================
echo Deploying Mindmaps NEW Website to Vercel...
echo Folder: C:\Users\renuk\Downloads\mindmaps-new
echo ====================================================
echo.
cd /d "%~dp0"
call npx -y vercel --prod --yes
echo.
echo ====================================================
echo  DEPLOYMENT COMPLETE!
echo  Visit: https://mindmaps-new.vercel.app/admin.html
echo ====================================================
pause
