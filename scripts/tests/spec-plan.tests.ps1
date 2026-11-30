<#
.SYNOPSIS
  Tests de las reglas del plan de pruebas de spec.ps1 validate (issue #30): la línea "Mutation testing:" y los escenarios `ci` y `manual`.
  Arma una raíz temporal con una copia de spec.ps1 y una SPEC de ejemplo por caso, corre validate y revisa si aparece o no
  el error esperado. Los demás errores de la SPEC de ejemplo no importan acá. Exit 1 si algún caso no da lo esperado.
#>
$ErrorActionPreference = 'Stop'
[Console]::OutputEncoding = [Text.Encoding]::UTF8
$script = Join-Path $PSScriptRoot '..' 'spec.ps1'

function New-Spec([string]$estado, [string[]]$mutacion, [string]$filaExtra = '') {
  @"
---
id: SPEC-900
titulo: Caso de prueba
issue: "#0"
estado: $estado
---

# SPEC-900: Caso de prueba

## Criterios de aceptación

- [ ] CA-1: Algo.

## Plan de pruebas

### Escenarios

| ID | Escenario | Tipo | Datos de entrada | Resultado esperado | Cubre | Oráculo |
| --- | --- | --- | --- | --- | --- | --- |
| E-1 | Suma | unit | 1 + 1 | 2 | CA-1 | Cálculo a mano |
$filaExtra

$($mutacion -join "`n")
"@
}

$ok = $null
$casos = @(
  @{ Nombre = 'aplica con alcance'; Estado = 'borrador'; Mut = @('Mutation testing: aplica (alcance: packages/engine/src)'); Error = $ok }
  @{ Nombre = 'no aplica con motivo'; Estado = 'borrador'; Mut = @('Mutation testing: no aplica: solo configuración'); Error = $ok }
  @{ Nombre = 'falta la línea'; Estado = 'borrador'; Mut = @(); Error = 'dejá una sola línea' }
  @{ Nombre = 'línea duplicada'; Estado = 'en-revision'; Mut = @('Mutation testing: aplica (alcance: a)', 'Mutation testing: no aplica: b'); Error = 'dejá una sola línea' }
  @{ Nombre = 'línea vacía'; Estado = 'borrador'; Mut = @('Mutation testing:'); Error = "tiene que decir 'aplica" }
  @{ Nombre = 'otro texto ("aplicable")'; Estado = 'borrador'; Mut = @('Mutation testing: aplicable'); Error = "tiene que decir 'aplica" }
  @{ Nombre = 'no aplica sin motivo'; Estado = 'borrador'; Mut = @('Mutation testing: no aplica'); Error = 'necesita el motivo' }
  @{ Nombre = 'no aplica con <motivo> sin completar'; Estado = 'borrador'; Mut = @('Mutation testing: no aplica: <motivo>'); Error = 'necesita el motivo' }
  @{ Nombre = 'aplica con … sin completar'; Estado = 'borrador'; Mut = @('Mutation testing: aplica (alcance: …)'); Error = 'completar el alcance' }
  @{ Nombre = 'aplica sin alcance'; Estado = 'borrador'; Mut = @('Mutation testing: aplica'); Error = 'completar el alcance' }
  @{ Nombre = 'SPEC ya aprobada sin la línea (no se reabre)'; Estado = 'aprobada'; Mut = @(); Error = $ok }
  @{ Nombre = 'ci sin "Datos de entrada"'; Estado = 'borrador'; Mut = @('Mutation testing: no aplica: x'); Fila = '| E-2 | Lint | ci | | sin errores | CA-1 | ADR 0010 |'; Error = "'Datos de entrada' tiene que decir" }
  @{ Nombre = 'ci con un job que existe, entre backticks'; Estado = 'borrador'; Mut = @('Mutation testing: no aplica: x'); Fila = '| E-2 | Lint | ci | job `Lint` | sin errores | CA-1 | ADR 0010 |'; Error = $ok }
  @{ Nombre = 'ci con el nombre sin backticks'; Estado = 'borrador'; Mut = @('Mutation testing: no aplica: x'); Fila = '| E-2 | Lint | ci | los tests del lint | sin errores | CA-1 | ADR 0010 |'; Error = 'tiene que nombrar entre backticks' }
  @{ Nombre = 'ci con un job que no existe'; Estado = 'borrador'; Mut = @('Mutation testing: no aplica: x'); Fila = '| E-2 | Deploy | ci | job `Despliegue` | sin errores | CA-1 | Diseño |'; Error = 'tiene que nombrar entre backticks' }
  @{ Nombre = 'manual con "Datos de entrada"'; Estado = 'borrador'; Mut = @('Mutation testing: no aplica: x'); Fila = '| E-2 | Producción | manual | la persona abre la web | se ve | CA-1 | Diseño |'; Error = $ok }
)

$fallas = 0
foreach ($c in $casos) {
  $raiz = Join-Path ([IO.Path]::GetTempPath()) ('spec-plan-' + [guid]::NewGuid())
  try {
    New-Item -ItemType Directory -Force (Join-Path $raiz 'scripts'), (Join-Path $raiz 'specs/active'), (Join-Path $raiz 'specs/archive') | Out-Null
    Copy-Item $script (Join-Path $raiz 'scripts/spec.ps1')
    New-Item -ItemType Directory -Force (Join-Path $raiz 'scripts/lib'), (Join-Path $raiz '.github/workflows') | Out-Null
    Copy-Item (Join-Path $PSScriptRoot '..' 'lib' 'ci-jobs.ps1') (Join-Path $raiz 'scripts/lib/ci-jobs.ps1')
    Set-Content -Encoding utf8 (Join-Path $raiz '.github/workflows/ci.yml') "name: ci`njobs:`n  lint:`n    name: Lint`n"
    Set-Content -Encoding utf8 (Join-Path $raiz 'specs/active/SPEC-900-caso.md') (New-Spec $c.Estado $c.Mut $c.Fila)
    $salida = (& pwsh -NoProfile -File (Join-Path $raiz 'scripts/spec.ps1') validate SPEC-900 2>&1) -join "`n"
    $errores = ($salida -split "`n") | Where-Object { $_ -match 'Mutation testing|mutation testing|Datos de entrada' }
    $bien = if ($c.Error) { [bool]($errores | Where-Object { $_.Contains($c.Error) }) } else { -not $errores }
    if ($bien) { "ok    $($c.Nombre)" } else { $fallas++; "FALLA $($c.Nombre)`n      esperado: $(if ($c.Error) { $c.Error } else { 'sin error del plan' })`n      salida: $salida" }
  } finally { Remove-Item -Recurse -Force $raiz -ErrorAction SilentlyContinue }
}
"`n$($casos.Count) casos, $fallas fallan"
# exit explícito: el último validate deja $LASTEXITCODE en 1 y el shell del CI lo tomaría como falla
if ($fallas) { exit 1 } else { exit 0 }
