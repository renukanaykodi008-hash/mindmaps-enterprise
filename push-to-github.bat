@echo off
echo ====================================================
echo  Mindmaps Technologies - Pushing to GitHub
echo  Repository: renukanaykodi008-hash/mindmaps-enterprise
echo ====================================================
echo.

cd /d "%~dp0"

echo [1/6] Configuring Developer Identity...
git config --global user.name "Renuka Naykodi"
git config --global user.email "renukanaykodi008@gmail.com"
git config --global core.autocrlf true

echo.
echo [2/6] Checking Git...
git --version

echo.
echo [3/6] Initializing Git repository...
git init

echo.
echo [4/6] Adding all files to staging...
git add .

echo.
echo [5/6] Committing changes (Version 1.0)...
git commit -m "Version 1.0 - Complete Mindmaps Corporate Website with Multi-page Architecture"

echo.
echo [6/6] Connecting to GitHub and pushing...
git branch -M main
git remote remove origin >nul 2>&1
git remote add origin https://github.com/renukanaykodi008-hash/mindmaps-enterprise.git
git push -u origin main

echo.
echo ====================================================
echo  DONE! Successfully pushed to GitHub!
echo  Visit: https://github.com/renukanaykodi008-hash/mindmaps-enterprise
echo ====================================================
pause
