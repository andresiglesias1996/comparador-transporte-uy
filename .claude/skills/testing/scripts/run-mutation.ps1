<#
.SYNOPSIS
  Corre el mutation testing (comando de testing.config.json) y analiza el informe JSON
  (esquema mutation-testing-report-schema, el que generan Stryker y otras herramientas).
  run-mutation.ps1 [-ReadOnly] [-Root <repo>]
  Lista los mutantes sobrevivientes (los errores que ningún test detecta) y compara el score con el umbral.
  Exit 1 si el score queda debajo del umbral.
#>
param([switch]$ReadOnly, [string]$Root)
$ErrorActionPreference = 'Stop'
[Console]::OutputEncoding = [Text.Encoding]::UTF8
. (Join-Path $PSScriptRoot 'common.ps1')
$Root = Get-Root $Root
$cfg = Get-Config $Root

if (-not $ReadOnly) { "Ejecutando: $($cfg.mutacion.comando)"; Invoke-ToolCommand $Root $cfg.mutacion.comando }
$ruta = Join-Path $Root $cfg.mutacion.reporte
if (-not (Test-Path $ruta)) { "No se generó el informe de mutación: $($cfg.mutacion.reporte)"; exit 1 }

$r = Get-Content $ruta -Raw | ConvertFrom-Json
$mutantes = foreach ($archivo in $r.files.PSObject.Properties) {
  foreach ($m in $archivo.Value.mutants) {
    [pscustomobject]@{ Archivo = $archivo.Name; Linea = $m.location.start.line; Mutador = $m.mutatorName
      Reemplazo = $m.replacement; Estado = $m.status }
  }
}
$detectados = @($mutantes | Where-Object Estado -in 'Killed', 'Timeout')
$vivos = @($mutantes | Where-Object Estado -in 'Survived', 'NoCoverage')
$validos = $detectados.Count + $vivos.Count
$score = if ($validos) { [Math]::Round(100 * $detectados.Count / $validos, 1) } else { 0 }

"`nMutation score: $score% (umbral $($cfg.mutacion.umbral)%) · detectados $($detectados.Count) · sobreviven $(@($mutantes | ? Estado -eq 'Survived').Count) · sin cobertura $(@($mutantes | ? Estado -eq 'NoCoverage').Count)"
if ($vivos) {
  "`nMutantes vivos (errores que ningún test detecta):"
  "| Archivo | Línea | Mutador | Cambio | Estado |"
  "| --- | --- | --- | --- | --- |"
  $vivos | Sort-Object Archivo, Linea | ForEach-Object { "| $($_.Archivo) | $($_.Linea) | $($_.Mutador) | ``$($_.Reemplazo)`` | $($_.Estado) |" }
}
if ($score -lt $cfg.mutacion.umbral) { "`nDebajo del umbral: mejorá los tests (references/test-quality.md)."; exit 1 }
