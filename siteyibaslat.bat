@echo off
chcp 65001 >nul
cd /d "%~dp0"
title Namaz Pratik

where node >nul 2>nul
if errorlevel 1 (
  echo Node.js bulunamadi. https://nodejs.org adresinden kurup tekrar dene.
  pause
  exit /b 1
)

if not exist node_modules (
  echo Paketler yukleniyor, bu ilk seferde biraz surebilir...
  call npm install
  if errorlevel 1 (
    echo npm install basarisiz oldu.
    pause
    exit /b 1
  )
)

echo Site baslatiliyor... Kapatmak icin bu pencerede Ctrl+C'ye bas.
call npm run dev -- --open
pause
