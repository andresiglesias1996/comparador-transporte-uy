<#
.SYNOPSIS
  Tests de .claude/skills/validate-tests/validate.ps1 (issue #30).
  Cada caso arma un repo git temporal con una copia del script, una SPEC de ejemplo, archivos de test, informes JUnit
  y la historia de commits que hace falta; corre `validate.ps1 all` y revisa el veredicto, el código de salida y el informe.
  Exit 1 si algún caso no da lo esperado.
#>
$ErrorActionPreference = 'Stop'
[Console]::OutputEncoding = [Text.Encoding]::UTF8
$script = Join-Path $PSScriptRoot '..' '..' '.claude' 'skills' 'validate-tests' 'validate.ps1'

function New-Spec {
  param([string[]]$Filas, [string]$Mutacion = 'Mutation testing: aplica (alcance: packages/engine/src)',
    [string]$Cambios = '', [string]$AprobadaPor = 'Ana', [string]$Evidencia = "Cobertura: líneas 100% · ramas 100%`nMutation score: 90% (umbral 70%)")
  @"
---
id: SPEC-900
titulo: Caso de prueba
issue: "#0"
estado: en-desarrollo
aprobada_por: $AprobadaPor
---

# SPEC-900: Caso de prueba

## Plan de pruebas

### Escenarios

| ID | Escenario | Tipo | Datos de entrada | Resultado esperado | Cubre | Oráculo |
| --- | --- | --- | --- | --- | --- | --- |
$($Filas -join "`n")

$Mutacion

## Cambios durante el desarrollo

| # | Problema | Alternativas | Decisión | Aprobado por |
| --- | --- | --- | --- | --- |
$Cambios

## Evidencia de pruebas

$Evidencia
"@
}

function Write-Archivo($raiz, $ruta, $contenido) {
  $p = Join-Path $raiz $ruta
  New-Item -ItemType Directory -Force (Split-Path $p) | Out-Null
  [IO.File]::WriteAllText($p, $contenido)
}

function Invoke-Git($raiz) { & git -C $raiz @args 2>&1 | Out-Null; if ($LASTEXITCODE) { throw "git $args falló" } }

function Get-Hash($raiz) { (& git -C $raiz rev-parse --short=7 HEAD).Trim() }

function Write-JUnit($raiz, $ruta, [string[]]$Casos, [string[]]$Fallan = @()) {
  $tc = foreach ($c in $Casos) {
    if ($c -in $Fallan) { "<testcase name=`"$c`"><failure message=`"falla`"/></testcase>" } else { "<testcase name=`"$c`"/>" }
  }
  Write-Archivo $raiz $ruta "<testsuites><testsuite name=`"s`">$($tc -join '')</testsuite></testsuites>"
}

$testE1 = "import { expect, it } from 'vitest'`nit('E-1 suma', () => {`n  expect(1 + 1).toBe(2)`n})`n"

# Repo base: rama develop con el script; rama spec con aprobación, tests (test(...)) y código (feat)
function New-Repo([string]$spec, [hashtable]$Tests = @{ 'packages/engine/test/a.test.ts' = $testE1 }) {
  $raiz = Join-Path ([IO.Path]::GetTempPath()) ('validate-tests-' + [guid]::NewGuid())
  New-Item -ItemType Directory -Force $raiz | Out-Null
  Invoke-Git $raiz init -q -b develop
  Invoke-Git $raiz config user.email 'test@example.com'
  Invoke-Git $raiz config user.name 'Test'
  Write-Archivo $raiz '.claude/skills/validate-tests/validate.ps1' ([IO.File]::ReadAllText($script))
  Write-Archivo $raiz 'scripts/lib/ci-jobs.ps1' ([IO.File]::ReadAllText((Join-Path $PSScriptRoot '..' 'lib' 'ci-jobs.ps1')))
  Write-Archivo $raiz 'testing.config.json' '{ "cobertura": { "umbral_ramas": 75 }, "mutacion": { "umbral": 70 } }'
  Write-Archivo $raiz 'README.md' 'base'
  Write-Archivo $raiz '.github/workflows/ci.yml' "name: ci`njobs:`n  lint:`n    name: Lint`n  tests:`n    name: Tests`n"
  Invoke-Git $raiz add -A; Invoke-Git $raiz commit -q -m 'chore: base'
  Invoke-Git $raiz checkout -q -b spec/SPEC-900-caso
  Write-Archivo $raiz 'specs/active/SPEC-900-caso.md' $spec
  Invoke-Git $raiz add -A; Invoke-Git $raiz commit -q -m 'docs(spec): aprueba SPEC-900'
  foreach ($k in $Tests.Keys) { Write-Archivo $raiz $k $Tests[$k] }
  if ($Tests.Count) { Invoke-Git $raiz add -A; Invoke-Git $raiz commit -q -m 'test(engine): tests en rojo' }
  Write-Archivo $raiz 'packages/engine/src/index.ts' 'export const x = 1'
  Invoke-Git $raiz add -A; Invoke-Git $raiz commit -q -m 'feat(engine): implementa'
  $raiz
}

function Invoke-Validate($raiz, [switch]$E2E) {
  $args2 = @('all', '-Spec', 'SPEC-900', '-Command', 'exit 0', '-JUnit', 'reports/junit.xml', '-Base', 'develop')
  if ($E2E) { $args2 += @('-E2EJUnit', 'reports/e2e-junit.xml') }
  $salida = (& pwsh -NoProfile -File (Join-Path $raiz '.claude/skills/validate-tests/validate.ps1') @args2 2>&1) -join "`n"
  [pscustomobject]@{ Codigo = $LASTEXITCODE; Salida = $salida
    Veredicto = [regex]::Match($salida, '(?m)^Veredicto:\s*(\S+)').Groups[1].Value
    Informe = $(if (Test-Path (Join-Path $raiz 'specs/validations/SPEC-900.md')) { [IO.File]::ReadAllText((Join-Path $raiz 'specs/validations/SPEC-900.md')) } else { '' }) }
}

$filaE1 = '| E-1 | Suma | unit | 1 + 1 | 2 | CA-1 | Cálculo a mano |'
$casos = [ordered]@{}

$casos['aprobado: un escenario con su test, que pasa'] = {
  $r = New-Repo (New-Spec @($filaE1)); Write-JUnit $r 'reports/junit.xml' @('E-1 suma')
  $v = Invoke-Validate $r; @{ Ok = $v.Veredicto -eq 'aprobado' -and $v.Codigo -eq 0; V = $v; Raiz = $r }
}
$casos['rechazado: escenario sin test'] = {
  $r = New-Repo (New-Spec @($filaE1, '| E-2 | Resta | unit | 2 - 1 | 1 | CA-1 | Cálculo a mano |')); Write-JUnit $r 'reports/junit.xml' @('E-1 suma')
  $v = Invoke-Validate $r; @{ Ok = $v.Veredicto -eq 'rechazado' -and $v.Codigo -eq 1 -and $v.Informe -match 'E-2 \| rechazado \| ningún test nombra'; V = $v; Raiz = $r }
}
$casos['rechazado: el test falla'] = {
  $r = New-Repo (New-Spec @($filaE1)); Write-JUnit $r 'reports/junit.xml' @('E-1 suma') -Fallan @('E-1 suma')
  $v = Invoke-Validate $r; @{ Ok = $v.Veredicto -eq 'rechazado' -and $v.Codigo -eq 1; V = $v; Raiz = $r }
}
$casos['sin número literal: el test no repite el resultado esperado y no pide revisión'] = {
  $t = "import { expect, it } from 'vitest'`nit('E-1 suma', () => {`n  expect(sumar(1, 1)).toBe(esperado)`n})`n"
  $r = New-Repo (New-Spec @('| E-1 | Suma | unit | 1 + 1 | 12345 | CA-1 | Cálculo a mano |')) -Tests @{ 'packages/engine/test/a.test.ts' = $t }
  Write-JUnit $r 'reports/junit.xml' @('E-1 suma')
  $v = Invoke-Validate $r; @{ Ok = $v.Veredicto -eq 'aprobado' -and $v.Codigo -eq 0; V = $v; Raiz = $r }
}
$casos['ci: escenario sin test que verifica un check del CI'] = {
  $r = New-Repo (New-Spec @($filaE1, '| E-2 | Lint en verde | ci | job `Lint` | sin errores | CA-2 | ADR 0010 |')); Write-JUnit $r 'reports/junit.xml' @('E-1 suma')
  $v = Invoke-Validate $r; @{ Ok = $v.Veredicto -eq 'aprobado' -and $v.Codigo -eq 0 -and $v.Informe -match "E-2 \| ok \| sin test: lo verifica el check del CI 'Lint'"; V = $v; Raiz = $r }
}
$casos['ci: el check nombrado no existe en los workflows, pide revisión'] = {
  $r = New-Repo (New-Spec @($filaE1, '| E-2 | Despliegue | ci | job `Despliegue` | sin errores | CA-2 | Diseño |')); Write-JUnit $r 'reports/junit.xml' @('E-1 suma')
  $v = Invoke-Validate $r; @{ Ok = $v.Veredicto -eq 'requiere-revision' -and $v.Codigo -eq 1 -and $v.Informe -match 'no nombra entre backticks un check que exista'; V = $v; Raiz = $r }
}
$casos['ci: una palabra suelta que coincide con un job no cuenta'] = {
  $r = New-Repo (New-Spec @($filaE1, '| E-2 | Motor | ci | los tests del motor | sin errores | CA-2 | Diseño |')); Write-JUnit $r 'reports/junit.xml' @('E-1 suma')
  $v = Invoke-Validate $r; @{ Ok = $v.Veredicto -eq 'requiere-revision' -and $v.Informe -match 'no nombra entre backticks'; V = $v; Raiz = $r }
}
$casos['manual: sin firma queda en requiere-revision y sale con 1'] = {
  $r = New-Repo (New-Spec @($filaE1, '| E-2 | Producción | manual | la persona abre la web | se ve la página | CA-2 | Diseño |')); Write-JUnit $r 'reports/junit.xml' @('E-1 suma')
  $v = Invoke-Validate $r; @{ Ok = $v.Veredicto -eq 'requiere-revision' -and $v.Codigo -eq 1; V = $v; Raiz = $r }
}
$casos['manual: con firma previa sale con 0 y la conserva'] = {
  $r = New-Repo (New-Spec @($filaE1, '| E-2 | Producción | manual | la persona abre la web | se ve la página | CA-2 | Diseño |')); Write-JUnit $r 'reports/junit.xml' @('E-1 suma')
  Write-Archivo $r 'specs/validations/SPEC-900.md' "Veredicto: requiere-revision`nRevisado por: Ana (2026-11-30). Vio la producción.`n`n## Revisión del criterio (skill validate-tests)`n`nRevisé E-1 y E-2."
  $v = Invoke-Validate $r
  @{ Ok = $v.Codigo -eq 0 -and $v.Informe -match 'Revisado por: Ana \(2026-11-30\)' -and $v.Informe -match 'Revisé E-1 y E-2'; V = $v; Raiz = $r }
}
$casos['rechazado con firma previa: sigue saliendo con 1'] = {
  $r = New-Repo (New-Spec @($filaE1)); Write-JUnit $r 'reports/junit.xml' @('E-1 suma') -Fallan @('E-1 suma')
  Write-Archivo $r 'specs/validations/SPEC-900.md' "Revisado por: Ana`n"
  $v = Invoke-Validate $r; @{ Ok = $v.Veredicto -eq 'rechazado' -and $v.Codigo -eq 1; V = $v; Raiz = $r }
}
$casos['e2e: encuentra el test en *.e2e.ts y lee su JUnit'] = {
  $e2e = "import { expect, test } from '@playwright/test'`ntest('E-2 la página carga', async ({ page }) => {`n  await expect(page).toHaveTitle('Hola')`n})`n"
  $r = New-Repo (New-Spec @($filaE1, '| E-2 | Página | e2e | / | título Hola | CA-2 | Diseño |')) -Tests @{ 'packages/engine/test/a.test.ts' = $testE1; 'e2e/home.e2e.ts' = $e2e }
  Write-JUnit $r 'reports/junit.xml' @('E-1 suma'); Write-JUnit $r 'reports/e2e-junit.xml' @('E-2 la página carga')
  $v = Invoke-Validate $r -E2E; @{ Ok = $v.Veredicto -eq 'aprobado' -and $v.Codigo -eq 0 -and $v.Informe -match 'e2e/home.e2e.ts'; V = $v; Raiz = $r }
}
$casos['mutación: "no aplica" con motivo en el plan no pide el mutation score'] = {
  $r = New-Repo (New-Spec @($filaE1) -Mutacion 'Mutation testing: no aplica: solo configuración' -Evidencia 'Cobertura: líneas 100% · ramas 100%')
  Write-JUnit $r 'reports/junit.xml' @('E-1 suma')
  $v = Invoke-Validate $r
  @{ Ok = $v.Veredicto -eq 'aprobado' -and $v.Codigo -eq 0 -and $v.Informe -match 'mutation score no aplica \(solo configuración\), ramas 100%' -and $v.Informe -notmatch 'configuración\)%'; V = $v; Raiz = $r }
}
$casos['sin escenarios ci, el repo validado no necesita scripts/lib'] = {
  $r = New-Repo (New-Spec @($filaE1)); Write-JUnit $r 'reports/junit.xml' @('E-1 suma')
  Remove-Item -Force (Join-Path $r 'scripts/lib/ci-jobs.ps1')
  $v = Invoke-Validate $r; @{ Ok = $v.Veredicto -eq 'aprobado' -and $v.Codigo -eq 0; V = $v; Raiz = $r }
}
$casos['mutación: sin decisión en el plan y sin score pide revisión'] = {
  $r = New-Repo (New-Spec @($filaE1) -Mutacion 'Mutation testing: no aplica: <motivo>' -Evidencia 'Cobertura: líneas 100% · ramas 100%')
  Write-JUnit $r 'reports/junit.xml' @('E-1 suma')
  $v = Invoke-Validate $r; @{ Ok = $v.Veredicto -eq 'requiere-revision' -and $v.Informe -match 'no informa el mutation score'; V = $v; Raiz = $r }
}
$casos['mutación: las dos líneas en el plan (plantilla sin limpiar) pide revisión'] = {
  $r = New-Repo (New-Spec @($filaE1) -Mutacion "Mutation testing: aplica (alcance: packages/engine/src)`nMutation testing: no aplica: x" -Evidencia 'Cobertura: líneas 100% · ramas 100%')
  Write-JUnit $r 'reports/junit.xml' @('E-1 suma')
  $v = Invoke-Validate $r; @{ Ok = $v.Veredicto -eq 'requiere-revision' -and $v.Informe -match "2 líneas 'Mutation testing:'" -and $v.Informe -match 'no informa el mutation score'; V = $v; Raiz = $r }
}
$casos['tdd: un commit no test( que toca tests se rechaza'] = {
  $r = New-Repo (New-Spec @($filaE1)); Write-JUnit $r 'reports/junit.xml' @('E-1 suma')
  Write-Archivo $r 'packages/engine/test/a.test.ts' ($testE1 + "// cambio`n"); Invoke-Git $r add -A; Invoke-Git $r commit -q -m 'feat(engine): toca un test'
  $v = Invoke-Validate $r; @{ Ok = $v.Veredicto -eq 'rechazado' -and $v.Informe -match 'cambia tests y no es del trabajo de tests'; V = $v; Raiz = $r }
}

# TDD con un cambio aprobado: la base (código antes de los tests) se exceptúa solo si la aprobación anterior ya tenía la fila firmada
function New-RepoCambio([string]$quienAlAprobar) {
  $raiz = Join-Path ([IO.Path]::GetTempPath()) ('validate-tests-' + [guid]::NewGuid())
  New-Item -ItemType Directory -Force $raiz | Out-Null
  Invoke-Git $raiz init -q -b develop
  Invoke-Git $raiz config user.email 'test@example.com'
  Invoke-Git $raiz config user.name 'Test'
  Write-Archivo $raiz '.claude/skills/validate-tests/validate.ps1' ([IO.File]::ReadAllText($script))
  Write-Archivo $raiz 'scripts/lib/ci-jobs.ps1' ([IO.File]::ReadAllText((Join-Path $PSScriptRoot '..' 'lib' 'ci-jobs.ps1')))
  Write-Archivo $raiz 'testing.config.json' '{ "cobertura": { "umbral_ramas": 75 }, "mutacion": { "umbral": 70 } }'
  Invoke-Git $raiz add -A; Invoke-Git $raiz commit -q -m 'chore: base'
  Invoke-Git $raiz checkout -q -b spec/SPEC-900-caso
  $fila = "| 1 | Sin base | A o B | B: base antes del rojo | $quienAlAprobar |"
  Write-Archivo $raiz 'specs/active/SPEC-900-caso.md' (New-Spec @($filaE1) -Cambios $fila)
  Invoke-Git $raiz add -A; Invoke-Git $raiz commit -q -m 'docs(spec): aprueba SPEC-900 con el cambio 1'
  Write-Archivo $raiz 'packages/engine/package.json' '{}'
  Write-Archivo $raiz 'e2e/tsconfig.json' '{}'
  Invoke-Git $raiz add -A; Invoke-Git $raiz commit -q -m 'chore(repo): base del monorepo'
  $h = Get-Hash $raiz
  $filaHoy = "| 1 | Sin base | A o B | B: base antes del rojo. Commit ``$h``. | Ana (2026-11-30) |"
  Write-Archivo $raiz 'specs/active/SPEC-900-caso.md' (New-Spec @($filaE1) -Cambios $filaHoy)
  Invoke-Git $raiz add -A; Invoke-Git $raiz commit -q -m 'docs(spec): referencia el commit del cambio 1'
  Write-Archivo $raiz 'packages/engine/test/a.test.ts' $testE1
  Invoke-Git $raiz add -A; Invoke-Git $raiz commit -q -m 'test(engine): tests en rojo'
  Write-Archivo $raiz 'packages/engine/src/index.ts' 'export const x = 1'
  Invoke-Git $raiz add -A; Invoke-Git $raiz commit -q -m 'feat(engine): implementa'
  Write-JUnit $raiz 'reports/junit.xml' @('E-1 suma')
  $raiz
}
$casos['tdd: cambio aprobado antes del commit de base, se exceptúa'] = {
  $r = New-RepoCambio 'Ana (2026-11-30)'
  $v = Invoke-Validate $r; @{ Ok = $v.Veredicto -eq 'aprobado' -and $v.Informe -match 'exceptuado por el cambio 1'; V = $v; Raiz = $r }
}
$casos['tdd: la firma de la fila se agregó después, no se exceptúa'] = {
  $r = New-RepoCambio ''
  $v = Invoke-Validate $r; @{ Ok = $v.Veredicto -eq 'rechazado' -and $v.Informe -match 'no se exceptúa por el cambio 1'; V = $v; Raiz = $r }
}

$fallas = 0
foreach ($nombre in $casos.Keys) {
  $res = $null
  try {
    $res = & $casos[$nombre]
    if ($res.Ok) { "ok    $nombre" } else { $fallas++; "FALLA $nombre`n      veredicto: $($res.V.Veredicto) · exit $($res.V.Codigo)`n$(($res.V.Salida -split "`n" | Select-Object -Last 15) -join "`n")" }
  } catch { $fallas++; "FALLA $nombre`n      error: $_" }
  finally { if ($res -and $res.Raiz) { Remove-Item -Recurse -Force $res.Raiz -ErrorAction SilentlyContinue } }
}
"`n$($casos.Count) casos, $fallas fallan"
# exit explícito: los validate de los casos dejan $LASTEXITCODE en 1 y el shell del CI lo tomaría como falla
if ($fallas) { exit 1 } else { exit 0 }
