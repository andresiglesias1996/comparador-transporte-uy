# Funciones compartidas por los scripts de la skill testing.

function Get-Raiz([string]$Raiz) {
  if ($Raiz) { return (Resolve-Path $Raiz).Path }
  (Resolve-Path (Join-Path $PSScriptRoot '../../../..')).Path
}

function Get-Config([string]$Raiz) {
  $ruta = Join-Path $Raiz 'testing.config.json'
  if (-not (Test-Path $ruta)) { throw "No existe testing.config.json en la raíz del repo." }
  Get-Content $ruta -Raw | ConvertFrom-Json
}

function Invoke-Comando([string]$Raiz, [string]$Comando) {
  if (-not $Comando) { return }
  Push-Location $Raiz
  try { & pwsh -NoProfile -Command $Comando 2>&1 | ForEach-Object { "  $_" } } finally { Pop-Location }
}

function Get-Escenario([string]$nombre) {
  if ($nombre -match '(?<![A-Za-z0-9])E[-_]?(\d+)(?![0-9])') { "E-$($Matches[1])" } else { '(sin escenario)' }
}
