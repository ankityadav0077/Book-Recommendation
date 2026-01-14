@echo off
setlocal

REM One-command launcher for Windows (starts Python + Express in separate PowerShell windows)
REM Usage from repo root:
REM   start-all.cmd

powershell -NoProfile -ExecutionPolicy Bypass -File "%~dp0start-all.ps1"

