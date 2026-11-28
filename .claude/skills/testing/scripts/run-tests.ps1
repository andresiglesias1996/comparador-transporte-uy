<#
.SYNOPSIS
  Corre los tests (comando de testing.config.json) y resume el informe JUnit por escenario E-n.
  run-tests.ps1 [-ReadOnly] [-Root <repo>]
  -ReadOnly: no ejecuta, solo lee el informe existente.
  Exit 1 si algún test falla o no hay informe.
#>
param([switch]$ReadOnly, [string]$Root)
$ErrorActionPreference = 'Stop'
[Console]::OutputEncoding = [Text.Encoding]::UTF8
. (Join-Path $PSScriptRoot 'common.ps1')
$Root = Get-Root $Root
$cfg = Get-Config $Root

if (-not $ReadOnly) { "Ejecutando: $($cfg.tests.comando)"; Invoke-ToolCommand $Root $cfg.tests.comando }
$xmlRuta = Join-Path $Root $cfg.tests.junit
if (-not (Test-Path $xmlRuta)) { "No se generó el informe JUnit: $($cfg.tests.junit)"; exit 1 }

[xml]$x = Get-Content $xmlRuta -Raw
$casos = @($x.SelectNodes('//testcase') | ForEach-Object {
  $estado = if ($_.SelectSingleNode('failure') -or $_.SelectSingleNode('error')) { 'falla' } elseif ($_.SelectSingleNode('skipped')) { 'salteado' } else { 'pasa' }
  $msg = if ($estado -eq 'falla') { ($_.SelectSingleNode('failure') ?? $_.SelectSingleNode('error')).GetAttribute('message') } else { '' }
  [pscustomobject]@{ Escenario = Get-Escenario $_.name; Test = $_.name; Estado = $estado; Mensaje = $msg }
})

"`nTests: $($casos.Count) · pasan $(@($casos | ? Estado -eq 'pasa').Count) · fallan $(@($casos | ? Estado -eq 'falla').Count) · salteados $(@($casos | ? Estado -eq 'salteado').Count)"
"`n| Escenario | Tests | Pasan | Fallan | Salteados |"
'| --- | --- | --- | --- | --- |'
$casos | Group-Object Escenario | Sort-Object Name | ForEach-Object {
  "| $($_.Name) | $($_.Count) | $(@($_.Group | ? Estado -eq 'pasa').Count) | $(@($_.Group | ? Estado -eq 'falla').Count) | $(@($_.Group | ? Estado -eq 'salteado').Count) |"
}
$fallas = @($casos | Where-Object Estado -eq 'falla')
if ($fallas) {
  "`nFallas a analizar:"
  $fallas | ForEach-Object { "- [$($_.Escenario)] $($_.Test): $($_.Mensaje)" }
  exit 1
}
