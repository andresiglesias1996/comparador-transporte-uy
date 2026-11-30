<#
.SYNOPSIS
  Tests de la regla de "Pantallas" de spec.ps1 validate (issue #26).
  Arma una raíz temporal con una copia de spec.ps1 y una SPEC de ejemplo por caso, corre validate y revisa
  si aparece o no el error de Pantallas. Los demás errores de la SPEC de ejemplo no importan acá.
  Exit 1 si algún caso no da lo esperado.
#>
$ErrorActionPreference = 'Stop'
[Console]::OutputEncoding = [Text.Encoding]::UTF8
$script = Join-Path $PSScriptRoot '..' 'spec.ps1'

function New-Spec([string]$ruta, [string]$pantallas) {
  $seccion = if ($pantallas -eq '(sin sección)') { '' } else { "## Pantallas`n`n$pantallas`n`n" }
  @"
---
id: SPEC-900
titulo: Caso de prueba
issue: "#0"
estado: borrador
---

# SPEC-900: Caso de prueba

## Diseño

### Archivos

| Acción | Ruta | Responsabilidad |
| --- | --- | --- |
| crear | ``$ruta`` | Algo |

$seccion## Criterios de aceptación

- [ ] CA-1: Algo.
"@
}

$casos = @(
  @{ Nombre = 'toca apps/web sin pantallas, con motivo'; Ruta = 'apps/web/vite.config.ts'; Pantallas = 'No aplica: solo configuración de Vite.'; Error = $null }
  @{ Nombre = 'toca apps/web, "No aplica" sin motivo'; Ruta = 'apps/web/vite.config.ts'; Pantallas = 'No aplica'; Error = 'necesita el motivo' }
  @{ Nombre = 'toca apps/web, motivo <motivo> sin completar'; Ruta = 'apps/web/vite.config.ts'; Pantallas = 'No aplica: <motivo>'; Error = 'necesita el motivo' }
  @{ Nombre = 'toca apps/web, motivo … sin completar'; Ruta = 'apps/web/vite.config.ts'; Pantallas = 'No aplica: …'; Error = 'necesita el motivo' }
  @{ Nombre = 'toca apps/web, motivo ... sin completar'; Ruta = 'apps/web/vite.config.ts'; Pantallas = 'No aplica: ...'; Error = 'necesita el motivo' }
  @{ Nombre = 'toca pantallas de producto con "No aplica"'; Ruta = 'apps/web/src/screens/home/HomePage.tsx'; Pantallas = 'No aplica: es chica.'; Error = 'pantallas de producto' }
  @{ Nombre = 'toca apps/web sin sección Pantallas'; Ruta = 'apps/web/vite.config.ts'; Pantallas = '(sin sección)'; Error = 'falta la sección "Pantallas"' }
  @{ Nombre = 'no toca apps/web, "No aplica" sin motivo'; Ruta = 'packages/engine/src/index.ts'; Pantallas = 'No aplica'; Error = $null }
)

$fallas = 0
foreach ($c in $casos) {
  $raiz = Join-Path ([IO.Path]::GetTempPath()) ("spec-pantallas-" + [guid]::NewGuid())
  try {
    New-Item -ItemType Directory -Force (Join-Path $raiz 'scripts'), (Join-Path $raiz 'specs/active'), (Join-Path $raiz 'specs/archive') | Out-Null
    Copy-Item $script (Join-Path $raiz 'scripts/spec.ps1')
    New-Item -ItemType Directory -Force (Join-Path $raiz 'scripts/lib'), (Join-Path $raiz '.github/workflows') | Out-Null
    Copy-Item (Join-Path $PSScriptRoot '..' 'lib' 'ci-jobs.ps1') (Join-Path $raiz 'scripts/lib/ci-jobs.ps1')
    Set-Content -Encoding utf8 (Join-Path $raiz '.github/workflows/ci.yml') "name: ci`njobs:`n  lint:`n    name: Lint`n"
    Set-Content -Encoding utf8 (Join-Path $raiz 'specs/active/SPEC-900-caso.md') (New-Spec $c.Ruta $c.Pantallas)
    $salida = (& pwsh -NoProfile -File (Join-Path $raiz 'scripts/spec.ps1') validate SPEC-900 2>&1) -join "`n"
    $errorPantallas = ($salida -split "`n") | Where-Object { $_ -match 'Pantallas|pantallas de producto' }
    $ok = if ($c.Error) { [bool]($errorPantallas | Where-Object { $_.Contains($c.Error) }) } else { -not $errorPantallas }
    if ($ok) { "ok    $($c.Nombre)" } else { $fallas++; "FALLA $($c.Nombre)`n      esperado: $(if ($c.Error) { $c.Error } else { 'sin error de Pantallas' })`n      salida: $salida" }
  } finally { Remove-Item -Recurse -Force $raiz -ErrorAction SilentlyContinue }
}
"`n$($casos.Count) casos, $fallas fallan"
# exit explícito: el último validate de los casos deja $LASTEXITCODE en 1 y el shell del CI lo tomaría como falla
if ($fallas) { exit 1 } else { exit 0 }
