@echo off
title EcoGestao - Servidor Local (localhost:8080)
cd /d "%~dp0"
echo Iniciando servidor local em http://localhost:8080/ ...
start "" "http://localhost:8080/"
powershell -NoLogo -NoExit -ExecutionPolicy Bypass -File "%~dp0iniciar-servidor.ps1"
