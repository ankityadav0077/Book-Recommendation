$ErrorActionPreference = "Stop"

# Start Flask (Python) + Express gateway from one command (Windows/PowerShell).
# Run from the repo root:
#   .\start-all.ps1

$ROOT = Split-Path -Parent $MyInvocation.MyCommand.Path
$PY_DIR = Join-Path $ROOT "backend/services/python-recommender"
$EX_DIR = Join-Path $ROOT "backend/gateway/api-gateway"
$WEB_DIR = Join-Path $ROOT "frontend/web-app"

$PY_API_URL = $env:PY_API_URL
if ([string]::IsNullOrWhiteSpace($PY_API_URL)) { $PY_API_URL = "http://127.0.0.1:5000" }

$PORT = $env:PORT
if ([string]::IsNullOrWhiteSpace($PORT)) { $PORT = "3000" }

Write-Host "Starting Python service in: $PY_DIR"
Write-Host "Starting Express gateway in: $EX_DIR"
Write-Host "PY_API_URL=$PY_API_URL"
Write-Host "PORT=$PORT"

# Open Flask in a new PowerShell window
Start-Process powershell -ArgumentList @(
  "-NoExit",
  "-Command",
  "cd `"$PY_DIR`"; python -m pip install -r requirements.txt; python .\app.py"
)

# Open Express in a new PowerShell window
Start-Process powershell -ArgumentList @(
  "-NoExit",
  "-Command",
  "cd `"$EX_DIR`"; npm install; `$env:PY_API_URL=`"$PY_API_URL`"; `$env:PORT=`"$PORT`"; npm start"
)

# Open React (Vite) in a new PowerShell window
Start-Process powershell -ArgumentList @(
  "-NoExit",
  "-Command",
  "cd `"$WEB_DIR`"; npm install; npm run dev"
)

Write-Host ""
Write-Host "Both windows launched."
Write-Host "Express:  http://127.0.0.1:$PORT/api/health"
Write-Host "Python:   $PY_API_URL/api/health"
Write-Host "Web:      http://127.0.0.1:5173"

