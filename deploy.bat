@echo off
REM GitHub Pages Deployment Script for Typing Master App (Windows)
REM Usage: deploy.bat [repo-name]

setlocal enabledelayedexpansion

echo === Typing Master - GitHub Pages Deployment ===
echo.

REM Get repository name
if "%1"=="" (
    set REPO_NAME=typing-master
) else (
    set REPO_NAME=%1
)

REM Choose deployment type
echo Choose deployment type:
echo 1. User/Organization Pages (https://&lt;username&gt;.github.io)
echo 2. Project Pages (https://&lt;username&gt;.github.io/&lt;repo-name&gt;)
echo.
set /p CHOICE="Enter 1 or 2 (default=2): "

if "%CHOICE%"=="1" (
    set BASE_HREF=/
    echo Building for User/Organization Pages...
) else (
    set /p GITHUB_USER="Enter your GitHub username: "
    set BASE_HREF=/%REPO_NAME%/
    echo Building for Project Pages at: https://!GITHUB_USER!.github.io/%REPO_NAME%
)

echo.
echo Building application with base href: %BASE_HREF%
call ng build --configuration production --base-href="%BASE_HREF%"

if errorlevel 1 (
    echo Build failed!
    exit /b 1
)

echo.
echo Build successful!
echo.
echo Preparing to deploy to gh-pages branch...

REM Initialize/update gh-pages branch
echo Stashing current changes...
git stash

echo Checking out gh-pages branch...
git branch -D gh-pages 2>nul
git checkout --orphan gh-pages

echo Clearing repository for deployment...
git rm -rf . >nul 2>&1

echo Copying build artifacts...
xcopy /E /I /Y dist\hello .

REM Create .nojekyll file
echo. > .nojekyll

echo Adding files to Git...
git add .

echo Committing changes...
for /f "tokens=2-4 delims=/ " %%a in ('date /t') do (set mydate=%%c%%a%%b)
for /f "tokens=1-2 delims=/:" %%a in ('time /t') do (set mytime=%%a%%b)
git commit -m "Deploy to GitHub Pages - build %mydate% %mytime%"

echo Pushing to GitHub (gh-pages branch)...
git push -u origin gh-pages --force

echo Returning to master branch...
git checkout master
git stash pop 2>nul

echo.
echo === Deployment Complete ===
echo Your app is being deployed!
if "%CHOICE%"=="1" (
    echo Visit: https://^<your-username^>.github.io
) else (
    echo Visit: https://!GITHUB_USER!.github.io/%REPO_NAME%
)
echo.
echo Note: GitHub Pages may take a few minutes to update. 
echo Check your repository settings to ensure gh-pages branch is selected as deployment source.
