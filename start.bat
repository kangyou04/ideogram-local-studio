@echo off
chcp 65001 >nul
cd /d "%~dp0"

set "PY_CMD="
if exist "%~dp0..\ComfyUI\ComfyUI_windows_portable\python_embeded\python.exe" set "PY_CMD=%~dp0..\ComfyUI\ComfyUI_windows_portable\python_embeded\python.exe"
if "%PY_CMD%"=="" if exist "%USERPROFILE%\AI\ComfyUI\ComfyUI_windows_portable\python_embeded\python.exe" set "PY_CMD=%USERPROFILE%\AI\ComfyUI\ComfyUI_windows_portable\python_embeded\python.exe"
if "%PY_CMD%"=="" if exist "%USERPROFILE%\ComfyUI_windows_portable\python_embeded\python.exe" set "PY_CMD=%USERPROFILE%\ComfyUI_windows_portable\python_embeded\python.exe"
if "%PY_CMD%"=="" set "PY_CMD=python"

echo Starting Ideogram 4.6 Local Studio (http://127.0.0.1:8789)...
"%PY_CMD%" "%~dp0launch_app.pyw"
