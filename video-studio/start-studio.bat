@echo off
title GridFix Academy - Remotion Studio
cd /d "%~dp0"
echo Starting GridFix Academy Remotion Studio...
echo.
call npm run studio
if errorlevel 1 (
    echo.
    echo Remotion Studio exited with an error.
    pause
)
