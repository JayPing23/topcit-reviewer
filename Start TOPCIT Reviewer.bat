@echo off
title TOPCIT Reviewer
rem One-click start. The reviewer is plain HTML, CSS and JavaScript: nothing to install, no internet needed.
cd /d "%~dp0"

rem Check the site files are next to this .bat (they are missing if it was run from inside a zip).
for %%F in ("index.html" "js\app.js" "js\engine.js" "css\style.css" "data\m1.js" "data\m2.js" "data\m3.js" "data\m4.js") do (
  if not exist "%%~F" (
    echo.
    echo  TOPCIT Reviewer could not start: "%%~F" is missing.
    echo.
    echo  If you opened this from a .zip file, extract the whole zip first
    echo  ^(right-click the zip, Extract All^), then double-click this file again
    echo  inside the extracted folder.
    echo.
    pause
    exit /b 1
  )
)

echo Opening TOPCIT Reviewer in your default browser...
start "" "%~dp0index.html"
