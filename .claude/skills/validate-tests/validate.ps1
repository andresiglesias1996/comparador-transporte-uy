<#
.SYNOPSIS
  Validación automática de los tests de una SPEC contra su plan de pruebas.

  validate.ps1 <accion> -Spec SPEC-NNN [-Command "<cmd de tests>"] [-JUnit <ruta.xml>] [-E2EJUnit <ruta.xml>] [-Root <repo>]

  Acciones:
    traceability   Cada escenario E-n del plan tiene uno o más tests que lo nombran (E-1, E1 o E_1 en el nombre del test)
    assertions     Cada test tiene aserciones, no solo débiles (toBeDefined, toBeTruthy, assert True…), verifica el resultado esperado
                   del plan, y el resultado esperado tiene oráculo (de dónde sale)
    run            Corre -Command, lee el informe JUnit (-JUnit) y registra el resultado de cada test por escenario.
                   Si existe el informe JUnit de Playwright (-E2EJUnit), suma sus testcase a los de Vitest
    quality        La evidencia informa cobertura y mutation score, y alcanzan los umbrales de testing.config.json
    tdd            Los tests se escribieron antes del código y solo los cambiaron commits `test(` (trabajo de tests, ADR 0014).
                   Compara contra -Base (por defecto develop u origin/develop) desde el commit "docs(spec): aprueba SPEC-NNN"
    all            Las cinco y escribe el informe en specs/validations/SPEC-NNN.md

  Veredicto: aprobado · rechazado · requiere-revision. Exit 0 solo si es aprobado.
#>
param(
  [Parameter(Position = 0)][ValidateSet('traceability', 'assertions', 'run', 'quality', 'tdd', 'all', 'help')][string]$Accion = 'help',
  [string]$Spec,
  [string]$Command,
  [string]$JUnit,
  [string]$E2EJUnit,
  [string]$Root,
  [string]$Base
)
$ErrorActionPreference = 'Stop'
[Console]::OutputEncoding = [Text.Encoding]::UTF8
if (-not $Root) { $Root = (Resolve-Path (Join-Path $PSScriptRoot '../../..')).Path }
if ($Accion -eq 'help' -or -not $Spec) { $l = Get-Content $PSCommandPath; $l[1..([Array]::IndexOf($l, "#>") - 1)]; exit 0 }

# ---------- SPEC y plan ----------
$specFile = Get-ChildItem (Join-Path $Root 'specs') -Recurse -Filter "$Spec-*.md" | Where-Object { $_.Directory.Name -ne 'validations' } | Select-Object -First 1
if (-not $specFile) { throw "No existe $Spec en specs/" }
$texto = [IO.File]::ReadAllText($specFile.FullName)
$plan = [regex]::Match($texto, '(?s)## Plan de pruebas\s*(.*?)(\r?\n## |\z)').Groups[1].Value
$escenarios = foreach ($l in $plan -split '\r?\n') {
  if ($l -match '^\|\s*(E-\d+)\s*\|') {
    $c = ($l.Trim().Trim('|') -split '\|') | ForEach-Object { $_.Trim() }
    [pscustomobject]@{ Id = $c[0]; Escenario = $c[1]; Tipo = $c[2]; Entrada = $c[3]; Esperado = $c[4]; Cubre = $c[5]
      Oraculo = if ($c.Count -gt 6) { $c[6] } else { '' }; Tests = @() }
  }
}
if (-not $escenarios) { throw "$Spec no tiene escenarios E-n en el plan de pruebas" }

# ---------- tests en el repo ----------
$excluir = '[\\/](node_modules|\.git|vaults|specs|dist|build|\.venv|coverage)[\\/]'
$archivosTest = Get-ChildItem $Root -Recurse -File -Include *.test.*, *.spec.*, *.e2e.*, test_*.py, *_test.*, *Test.* -ErrorAction SilentlyContinue |
  Where-Object { $_.FullName -notmatch $excluir }
$inicioTest = '^\s*(it|test|describe)\s*\(|^\s*(async\s+)?def\s+test|^\s*@Test|^\s*func\s+Test'

function Get-BloquesTest {
  foreach ($a in $archivosTest) {
    $lineas = [IO.File]::ReadAllLines($a.FullName)
    for ($i = 0; $i -lt $lineas.Count; $i++) {
      if ($lineas[$i] -match $inicioTest -and $lineas[$i] -notmatch '^\s*describe') {
        $fin = $i + 1
        while ($fin -lt $lineas.Count -and $lineas[$fin] -notmatch $inicioTest) { $fin++ }
        $nombre = if ($lineas[$i] -match "['""``]([^'""``]+)['""``]") { $Matches[1] } elseif ($lineas[$i] -match 'def\s+(test\w+)|func\s+(Test\w+)') { "$($Matches[1])$($Matches[2])" } else { $lineas[$i].Trim() }
        [pscustomobject]@{ Archivo = [IO.Path]::GetRelativePath($Root, $a.FullName) -replace '\\', '/'; Linea = $i + 1; Nombre = $nombre
          Cuerpo = ($lineas[$i..($fin - 1)] -join "`n") }
      }
    }
  }
}
$bloques = @(Get-BloquesTest)
foreach ($e in $escenarios) {
  $n = $e.Id -replace 'E-', ''
  $e.Tests = @($bloques | Where-Object { $_.Nombre -match "(?<![A-Za-z0-9])E[-_]?$n(?![0-9])" })
}

# ---------- acciones ----------
$asercion = 'expect\s*\(|assert|should\.|\.should|Assert\.|t\.(Error|Fatal)|require\.'
$debil = 'toBeDefined\(\)|toBeTruthy\(\)|not\.toThrow\(\)|toBeFalsy\(\)|assert\s+True\b|assertTrue\(\s*true\s*\)|expect\(\s*true\s*\)|assert\s+\w+\s*$|assertIsNotNone|toBeInstanceOf'

function Test-Trazabilidad {
  foreach ($e in $escenarios) {
    [pscustomobject]@{ Escenario = $e.Id; Tests = $e.Tests.Count
      Estado = if ($e.Tests.Count) { 'ok' } else { 'rechazado' }
      Detalle = if ($e.Tests.Count) { ($e.Tests | ForEach-Object { "$($_.Archivo):$($_.Linea)" }) -join ', ' } else { 'ningún test nombra este escenario' } }
  }
}

function Test-Aserciones {
  foreach ($e in $escenarios) {
    if (-not $e.Tests.Count) { [pscustomobject]@{ Escenario = $e.Id; Estado = 'rechazado'; Detalle = 'sin tests' }; continue }
    $numeros = @([regex]::Matches($e.Esperado, '\d+(?:[.,]\d+)?') | ForEach-Object { $_.Value })
    $problemas = @()
    if (-not $e.Oraculo) { $problemas += 'oráculo sin justificación: el plan no dice de dónde sale el resultado esperado' }
    $problemas += foreach ($t in $e.Tests) {
      $lineasAsercion = @($t.Cuerpo -split '\n' | Where-Object { $_ -match $asercion })
      if (-not $lineasAsercion.Count) { "$($t.Nombre): sin aserciones (solo ejecuta)"; continue }
      if (-not ($lineasAsercion | Where-Object { $_ -notmatch $debil })) { "$($t.Nombre): solo aserciones débiles (no comprueban el resultado)" }
      if ($numeros.Count) {
        $variantes = $numeros | ForEach-Object { $_; $_ -replace ',', '.'; $_ -replace '\.', '' }
        if (-not ($variantes | Where-Object { $t.Cuerpo -match "(?<![\d.])$([regex]::Escape($_))(?![\d])" })) {
          "$($t.Nombre): no aparece el resultado esperado del plan ($($numeros -join ', '))"
        }
      }
    }
    [pscustomobject]@{ Escenario = $e.Id
      Estado = if (-not $problemas) { 'ok' } elseif ($problemas -match 'sin aserciones') { 'rechazado' } else { 'requiere-revision' }
      Detalle = if ($problemas) { $problemas -join '; ' } else { 'aserciones verifican el resultado esperado' } }
  }
}

function Invoke-Tests {
  if (-not $Command -or -not $JUnit) {
    return $escenarios | ForEach-Object { [pscustomobject]@{ Escenario = $_.Id; Estado = 'requiere-revision'; Detalle = 'no se ejecutó: faltan -Command y -JUnit' } }
  }
  Push-Location $Root
  try { $salida = & pwsh -NoProfile -Command $Command 2>&1; $codigo = $LASTEXITCODE } finally { Pop-Location }
  $xmlRuta = Join-Path $Root $JUnit
  if (-not (Test-Path $xmlRuta)) {
    return $escenarios | ForEach-Object { [pscustomobject]@{ Escenario = $_.Id; Estado = 'rechazado'; Detalle = "no se generó el informe JUnit ($JUnit); exit $codigo" } }
  }
  [xml]$x = Get-Content $xmlRuta -Raw
  $casos = @($x.SelectNodes('//testcase'))
  # Los tests E2E (Playwright) tienen su propio informe: sus testcase se suman a los de Vitest
  $e2eRuta = if ($E2EJUnit) { Join-Path $Root $E2EJUnit } else { $null }
  if ($e2eRuta -and (Test-Path $e2eRuta)) {
    [xml]$xe = Get-Content $e2eRuta -Raw
    $casos += @($xe.SelectNodes('//testcase'))
  }
  foreach ($e in $escenarios) {
    $n = $e.Id -replace 'E-', ''
    $mios = @($casos | Where-Object { $_.name -match "(?<![A-Za-z0-9])E[-_]?$n(?![0-9])" })
    if (-not $mios.Count) { [pscustomobject]@{ Escenario = $e.Id; Estado = 'rechazado'; Detalle = 'ningún test de este escenario se ejecutó' }; continue }
    $fallas = @($mios | Where-Object { $_.SelectSingleNode('failure') -or $_.SelectSingleNode('error') })
    $salteados = @($mios | Where-Object { $_.SelectSingleNode('skipped') })
    [pscustomobject]@{ Escenario = $e.Id
      Estado = if ($fallas.Count) { 'rechazado' } elseif ($salteados.Count) { 'requiere-revision' } else { 'ok' }
      Detalle = "$($mios.Count) ejecutados, $($fallas.Count) fallan, $($salteados.Count) salteados" }
  }
}

# Calidad: la evidencia de la SPEC informa cobertura y mutation score, y alcanzan los umbrales de testing.config.json
function Test-Calidad {
  $ev = [regex]::Match($texto, '(?s)## Evidencia de pruebas\s*(.*?)(\r?\n## |\z)').Groups[1].Value
  $cfgRuta = Join-Path $Root 'testing.config.json'
  $cfg = if (Test-Path $cfgRuta) { Get-Content $cfgRuta -Raw | ConvertFrom-Json } else { $null }
  $mut = [regex]::Match($ev, '(?im)^Mutation score:\s*([\d.,]+)\s*%').Groups[1].Value -replace ',', '.'
  $ramas = [regex]::Match($ev, '(?im)^Cobertura:.*?ramas\s*([\d.,]+)\s*%').Groups[1].Value -replace ',', '.'
  $obs = @()
  if (-not $mut) { $obs += 'la evidencia no informa el mutation score' }
  elseif ($cfg -and [double]$mut -lt $cfg.mutacion.umbral) { $obs += "mutation score $mut% debajo del umbral $($cfg.mutacion.umbral)%" }
  if (-not $ramas) { $obs += 'la evidencia no informa la cobertura de ramas' }
  elseif ($cfg -and [double]$ramas -lt $cfg.cobertura.umbral_ramas) { $obs += "cobertura de ramas $ramas% debajo del umbral $($cfg.cobertura.umbral_ramas)%" }
  [pscustomobject]@{ Escenario = 'todos'; Estado = if ($obs) { 'requiere-revision' } else { 'ok' }
    Detalle = if ($obs) { $obs -join '; ' } else { "mutation score $mut%, ramas $ramas%" } }
}

# TDD (ADR 0014): los tests se escriben antes del código y solo los cambia el trabajo de tests (commits "test(")
function Test-Tdd {
  $obs = @(); $rech = @()
  Push-Location $Root
  try {
    $candidatas = if ($Base) { @($Base) } else { @('develop', 'origin/develop') }
    $ref = $candidatas | Where-Object { git rev-parse --verify --quiet "$_^{commit}" 2>$null } | Select-Object -First 1
    if (-not $ref) {
      return [pscustomobject]@{ Escenario = 'todos'; Estado = 'requiere-revision'; Detalle = "no se encontró la rama base ($($candidatas -join ', ')) para revisar el orden de los commits" }
    }
    $aprobacion = git log -F --grep="docs(spec): aprueba $Spec" --format=%H "$ref..HEAD" | Select-Object -First 1
    $desde = if ($aprobacion) { $aprobacion } else { $ref }
    if (-not $aprobacion) { $obs += "no hay commit 'docs(spec): aprueba $Spec': se revisa desde $ref" }
    # Commits de cambios aprobados (tabla "Cambios durante el desarrollo"): fila con hash y "Aprobado por" completo
    $aprobados = @()
    $cambios = [regex]::Match($texto, '(?s)## Cambios durante el desarrollo\s*(.*?)(\r?\n## |\z)').Groups[1].Value
    foreach ($l in $cambios -split '\r?\n') {
      if ($l -match '^\|\s*(\d+)\s*\|') {
        $n = $Matches[1]
        $c = ($l.Trim().Trim('|') -split '\|') | ForEach-Object { $_.Trim() }
        $quien = $c[$c.Count - 1]
        if ($c.Count -ge 5 -and $quien) {
          foreach ($m in [regex]::Matches($l, '(?<![0-9A-Za-z])[0-9a-f]{7,40}(?![0-9A-Za-z])')) { $aprobados += [pscustomobject]@{ Hash = $m.Value; Cambio = $n; Quien = $quien } }
        }
      }
    }
    $exceptuados = @()
    $patronTest = '\.(test|spec)\.[cm]?[jt]sx?$|(^|/)e2e/'
    $hayTests = $false
    foreach ($linea in @(git log --reverse --format="%h`t%s" "$desde..HEAD")) {
      $h, $asunto = $linea -split "`t", 2
      $ex = $aprobados | Where-Object { $_.Hash.StartsWith($h) -or $h.StartsWith($_.Hash) } | Select-Object -First 1
      if ($ex) { $exceptuados += "commit $h exceptuado por el cambio $($ex.Cambio), aprobado por $($ex.Quien)"; continue }
      $archivos = @(git diff-tree --no-commit-id --name-only -r $h)
      $tocaTest = @($archivos | Where-Object { $_ -match $patronTest }).Count -gt 0
      $tocaCodigo = @($archivos | Where-Object { $_ -match '^(apps|packages)/' -and $_ -notmatch $patronTest -and $_ -notmatch '\.states\.ts$' }).Count -gt 0
      $esTest = $asunto -match '^test(\(|:)'
      if ($tocaTest -and -not $esTest) { $rech += "el commit $h '$asunto' cambia tests y no es del trabajo de tests" }
      if ($esTest -and $tocaTest) { $hayTests = $true }
      if ($tocaCodigo -and -not $esTest -and -not $hayTests) { $rech += "el commit $h '$asunto' cambia código antes de que existan los tests" }
    }
    if (-not $hayTests) { $obs += 'no hay commits de tests (test(...)) en la rama' }
  } finally { Pop-Location }
  $estado = if ($rech) { 'rechazado' } elseif ($obs) { 'requiere-revision' } else { 'ok' }
  [pscustomobject]@{ Escenario = 'todos'; Estado = $estado
    Detalle = (@(if ($rech -or $obs) { (@($rech) + @($obs)) -join '; ' } else { 'tests antes del código y sin cambios del desarrollo' }) + @($exceptuados)) -join '; ' }
}

function Write-Tabla($titulo, $filas) {
  "`n## $titulo`n"
  '| Escenario | Estado | Detalle |'
  '| --- | --- | --- |'
  foreach ($f in $filas) { "| $($f.Escenario) | $($f.Estado) | $($f.Detalle -replace '\|', '/') |" }
}

switch ($Accion) {
  'traceability' { Write-Tabla 'Trazabilidad' (Test-Trazabilidad) }
  'assertions' { Write-Tabla 'Aserciones' (Test-Aserciones) }
  'run' { Write-Tabla 'Ejecución' (Invoke-Tests) }
  'quality' { Write-Tabla 'Calidad (cobertura y mutation testing)' @(Test-Calidad) }
  'tdd' { Write-Tabla 'TDD (tests antes del código)' @(Test-Tdd) }
  'all' {
    $tr = @(Test-Trazabilidad); $as = @(Test-Aserciones); $ej = @(Invoke-Tests); $ca = @(Test-Calidad); $td = @(Test-Tdd)
    $resumen = foreach ($e in $escenarios) {
      $estados = @($tr, $as, $ej | ForEach-Object { ($_ | Where-Object Escenario -eq $e.Id).Estado })
      [pscustomobject]@{ Escenario = $e.Id; Descripcion = $e.Escenario; Esperado = $e.Esperado
        Estado = if ($estados -contains 'rechazado') { 'rechazado' } elseif ($estados -contains 'requiere-revision') { 'requiere-revision' } else { 'aprobado' } }
    }
    $estadosGlobales = @($resumen.Estado) + @($ca.Estado) + @($td.Estado)
    $veredicto = if ($estadosGlobales -contains 'rechazado') { 'rechazado' } elseif ($estadosGlobales -contains 'requiere-revision') { 'requiere-revision' } else { 'aprobado' }
    $informe = @(
      "# Validación de tests: $Spec"
      ''
      "Veredicto: $veredicto"
      "Fecha: $(Get-Date -Format 'yyyy-MM-dd HH:mm')"
      'Revisado por: '
      ''
      'Comprobaciones automáticas de `validate.ps1`. La skill `validate-tests` agrega la revisión del criterio de cada test.'
      ''
      '## Resumen por escenario'
      ''
      '| Escenario | Qué prueba | Resultado esperado | Estado |'
      '| --- | --- | --- | --- |'
      ($resumen | ForEach-Object { "| $($_.Escenario) | $($_.Descripcion) | $($_.Esperado) | $($_.Estado) |" })
      (Write-Tabla 'Trazabilidad' $tr)
      (Write-Tabla 'Aserciones' $as)
      (Write-Tabla 'Ejecución' $ej)
      (Write-Tabla 'Calidad (cobertura y mutation testing)' $ca)
      (Write-Tabla 'TDD (tests antes del código)' $td)
      ''
      '## Revisión del criterio (skill validate-tests)'
      ''
      'Pendiente.'
    )
    $dir = Join-Path $Root 'specs/validations'
    New-Item -ItemType Directory -Force $dir | Out-Null
    $destino = Join-Path $dir "$Spec.md"
    [IO.File]::WriteAllText($destino, ($informe -join "`n") + "`n")
    $informe
    "`nInforme: specs/validations/$Spec.md"
    if ($veredicto -ne 'aprobado') { exit 1 }
  }
}
