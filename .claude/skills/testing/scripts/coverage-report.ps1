<#
.SYNOPSIS
  Corre la cobertura (comando de testing.config.json) y resume el informe json-summary (formato Istanbul).
  coverage-report.ps1 [-ReadOnly] [-Root <repo>]
  La cobertura dice qué código se ejecutó, no si se verificó: usala junto con el mutation testing.
  Exit 1 si líneas o ramas quedan debajo del umbral.
#>
param([switch]$ReadOnly, [string]$Root)
$ErrorActionPreference = 'Stop'
[Console]::OutputEncoding = [Text.Encoding]::UTF8
. (Join-Path $PSScriptRoot 'common.ps1')
$Root = Get-Root $Root
$cfg = Get-Config $Root

if (-not $ReadOnly) { "Ejecutando: $($cfg.cobertura.comando)"; Invoke-ToolCommand $Root $cfg.cobertura.comando }
$ruta = Join-Path $Root $cfg.cobertura.resumen
if (-not (Test-Path $ruta)) { "No se generó el resumen de cobertura: $($cfg.cobertura.resumen)"; exit 1 }

$c = Get-Content $ruta -Raw | ConvertFrom-Json
$t = $c.total
"`nCobertura total: líneas $($t.lines.pct)% (umbral $($cfg.cobertura.umbral_lineas)%) · ramas $($t.branches.pct)% (umbral $($cfg.cobertura.umbral_ramas)%) · funciones $($t.functions.pct)%"

$bajos = foreach ($p in $c.PSObject.Properties | Where-Object Name -ne 'total') {
  if ($p.Value.branches.pct -lt $cfg.cobertura.umbral_ramas -or $p.Value.lines.pct -lt $cfg.cobertura.umbral_lineas) {
    $rel = [IO.Path]::GetRelativePath($Root, $p.Name) -replace '\\', '/'
    $nombre = if ($rel.StartsWith('..')) { ($p.Name -replace '\\', '/') -replace '^.*?/(src|app|lib|tests?)/', '$1/' } else { $rel }
    [pscustomobject]@{ Archivo = $nombre; Lineas = $p.Value.lines.pct; Ramas = $p.Value.branches.pct }
  }
}
if ($bajos) {
  "`nArchivos debajo del umbral:"
  "| Archivo | Líneas | Ramas |"
  "| --- | --- | --- |"
  $bajos | Sort-Object Ramas | ForEach-Object { "| $($_.Archivo) | $($_.Lineas)% | $($_.Ramas)% |" }
}
if ($t.lines.pct -lt $cfg.cobertura.umbral_lineas -or $t.branches.pct -lt $cfg.cobertura.umbral_ramas) { exit 1 }
