<#
.SYNOPSIS
  Validación automática de los tests de una SPEC contra su plan de pruebas.

  validate.ps1 <accion> -Spec SPEC-NNN [-Command "<cmd de tests>"] [-JUnit <ruta.xml>] [-E2EJUnit <ruta.xml>] [-Root <repo>]

  Acciones:
    traceability   Cada escenario E-n del plan tiene uno o más tests que lo nombran (E-1, E1 o E_1 en el nombre del test).
                   Los escenarios de tipo `ci` (los verifica un check del CI) y `manual` (los verifica y firma una persona) no llevan test
    assertions     Cada test tiene aserciones, no solo débiles (toBeDefined, toBeTruthy, assert True…), y el resultado esperado
                   tiene oráculo (de dónde sale). Si la aserción comprueba el resultado del plan lo juzga una persona (skill validate-tests)
    run            Corre -Command, lee el informe JUnit (-JUnit) y registra el resultado de cada test por escenario.
                   Si existe el informe JUnit de Playwright (-E2EJUnit), suma sus testcase a los de Vitest
    quality        La evidencia informa cobertura y mutation score, y alcanzan los umbrales de testing.config.json.
                   Si el plan de pruebas dice "Mutation testing: no aplica: <motivo>" (decidido al diseñar), no se exige el mutation score
    tdd            Los tests se escribieron antes del código y solo los cambiaron commits `test(` (trabajo de tests, ADR 0014).
                   Compara contra -Base (por defecto develop u origin/develop) desde el commit "docs(spec): aprueba SPEC-NNN"
    all            Las cinco y escribe el informe en specs/validations/SPEC-NNN.md

  Veredicto: aprobado · rechazado · requiere-revision. Exit 0 si es aprobado, o si es requiere-revision y el informe que ya existe
  tiene "Revisado por:" completo (la persona firmó la revisión: `all` conserva esa línea y la sección de revisión). Con rechazado, exit 1.
  Un escenario `manual` siempre deja el veredicto en requiere-revision: lo cierra la firma de la persona.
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

# Escenarios sin test: `ci` lo verifica un check del CI (nombrado en "Datos de entrada"); `manual` lo verifica y firma una persona.
# Un test solo va cuando hay comportamiento que probar (skill testing).
# Nombres de los checks del CI (`name:` de los jobs en .github/workflows): un escenario `ci` tiene que nombrar uno que exista
# Solo hace falta si hay escenarios `ci`. La función sale del repo validado (-Root) o, si no la trae, del repo de este script.
$checksCi = @()
if ($escenarios | Where-Object { $_.Tipo.Trim('`').Trim() -eq 'ci' }) {
  $lib = @((Join-Path $Root 'scripts/lib/ci-jobs.ps1'), (Join-Path $PSScriptRoot '../../../scripts/lib/ci-jobs.ps1')) | Where-Object { Test-Path $_ } | Select-Object -First 1
  if ($lib) { . $lib; $checksCi = Get-ChecksCi $Root }
}
function Get-SinTest($e) {
  $tipo = $e.Tipo.Trim('`').Trim()
  if ($tipo -eq 'ci') {
    # El check va con su nombre exacto entre backticks (`Lint`): una palabra suelta ("los tests del motor") no cuenta
    $check = $checksCi | Where-Object { $e.Entrada.Contains("``$_``") } | Select-Object -First 1
    if (-not $check) { return [pscustomobject]@{ Escenario = $e.Id; Estado = 'requiere-revision'; Detalle = "tipo ci, pero 'Datos de entrada' ($($e.Entrada)) no nombra entre backticks un check que exista en .github/workflows" } }
    return [pscustomobject]@{ Escenario = $e.Id; Estado = 'ok'; Detalle = "sin test: lo verifica el check del CI '$check'" }
  }
  if ($tipo -eq 'manual') { return [pscustomobject]@{ Escenario = $e.Id; Estado = 'requiere-revision'; Detalle = "sin test: verificación manual que firma una persona ($($e.Entrada))" } }
  $null
}

# ---------- acciones ----------
$asercion = 'expect\s*\(|assert|should\.|\.should|Assert\.|t\.(Error|Fatal)|require\.'
$debil = 'toBeDefined\(\)|toBeTruthy\(\)|not\.toThrow\(\)|toBeFalsy\(\)|assert\s+True\b|assertTrue\(\s*true\s*\)|expect\(\s*true\s*\)|assert\s+\w+\s*$|assertIsNotNone|toBeInstanceOf'

function Test-Trazabilidad {
  foreach ($e in $escenarios) {
    $st = Get-SinTest $e; if ($st) { $st; continue }
    [pscustomobject]@{ Escenario = $e.Id; Tests = $e.Tests.Count
      Estado = if ($e.Tests.Count) { 'ok' } else { 'rechazado' }
      Detalle = if ($e.Tests.Count) { ($e.Tests | ForEach-Object { "$($_.Archivo):$($_.Linea)" }) -join ', ' } else { 'ningún test nombra este escenario' } }
  }
}

function Test-Aserciones {
  foreach ($e in $escenarios) {
    $st = Get-SinTest $e; if ($st) { $st; continue }
    if (-not $e.Tests.Count) { [pscustomobject]@{ Escenario = $e.Id; Estado = 'rechazado'; Detalle = 'sin tests' }; continue }
    # No se busca el número literal del resultado esperado en el test: empujaba a escribir aserciones para conformar al
    # validador. Si la aserción comprueba el resultado del plan lo decide la revisión del criterio (skill validate-tests).
    $problemas = @()
    if (-not $e.Oraculo) { $problemas += 'oráculo sin justificación: el plan no dice de dónde sale el resultado esperado' }
    $problemas += foreach ($t in $e.Tests) {
      $lineasAsercion = @($t.Cuerpo -split '\n' | Where-Object { $_ -match $asercion })
      if (-not $lineasAsercion.Count) { "$($t.Nombre): sin aserciones (solo ejecuta)"; continue }
      if (-not ($lineasAsercion | Where-Object { $_ -notmatch $debil })) { "$($t.Nombre): solo aserciones débiles (no comprueban el resultado)" }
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
    $st = Get-SinTest $e; if ($st) { $st; continue }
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
  # La SPEC decide al diseñar si el mutation testing aplica (skill testing, paso "Estrategia"): "Mutation testing: no aplica: <motivo>"
  # Solo cuenta si es la única línea "Mutation testing:" del plan (una plantilla sin limpiar trae las dos)
  $lineasMut = @([regex]::Matches($plan, '(?im)^Mutation testing:[^\r\n]*'))
  $mutNoAplica = if ($lineasMut.Count -eq 1) { [regex]::Match($lineasMut[0].Value, '(?i)^Mutation testing:\s*no aplica\s*:\s*(\S.*)$').Groups[1].Value.Trim() } else { '' }
  if ($mutNoAplica -match '^(<motivo>|…|\.\.\.)$') { $mutNoAplica = '' }
  $obs = @()
  if ($lineasMut.Count -gt 1) { $obs += "el plan tiene $($lineasMut.Count) líneas 'Mutation testing:': tiene que quedar una sola" }
  if ($mutNoAplica) { $mut = "no aplica ($mutNoAplica)" }
  elseif (-not $mut) { $obs += 'la evidencia no informa el mutation score' }
  elseif ($cfg -and [double]$mut -lt $cfg.mutacion.umbral) { $obs += "mutation score $mut% debajo del umbral $($cfg.mutacion.umbral)%" }
  if (-not $ramas) { $obs += 'la evidencia no informa la cobertura de ramas' }
  elseif ($cfg -and [double]$ramas -lt $cfg.cobertura.umbral_ramas) { $obs += "cobertura de ramas $ramas% debajo del umbral $($cfg.cobertura.umbral_ramas)%" }
  [pscustomobject]@{ Escenario = 'todos'; Estado = if ($obs) { 'requiere-revision' } else { 'ok' }
    Detalle = if ($obs) { $obs -join '; ' } elseif ($mutNoAplica) { "mutation score $mut, ramas $ramas%" } else { "mutation score $mut%, ramas $ramas%" } }
}

# Filas de la tabla "Cambios durante el desarrollo" de un texto de SPEC que tienen "Aprobado por" completo: una por hash citado
function Get-FilasCambios($t) {
  $cambios = [regex]::Match($t, '(?s)## Cambios durante el desarrollo\s*(.*?)(\r?\n## |\z)').Groups[1].Value
  foreach ($l in $cambios -split '\r?\n') {
    if ($l -match '^\|\s*(\d+)\s*\|') {
      $n = $Matches[1]
      $c = ($l.Trim().Trim('|') -split '\|') | ForEach-Object { $_.Trim() }
      $quien = if ($c.Count -ge 5) { $c[$c.Count - 1] } else { '' }
      $hashes = @([regex]::Matches($l, '(?<![0-9A-Za-z])[0-9a-f]{7,40}(?![0-9A-Za-z])') | ForEach-Object { $_.Value })
      if (-not $hashes) { [pscustomobject]@{ Hash = ''; Cambio = $n; Quien = $quien } }
      foreach ($hs in $hashes) { [pscustomobject]@{ Hash = $hs; Cambio = $n; Quien = $quien } }
    }
  }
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
    # Commits de cambios aprobados (tabla "Cambios durante el desarrollo"): la SPEC del PR la edita el mismo PR, así que la excepción
    # solo vale si un commit "docs(spec): aprueba" ancestro del commit exceptuado ya tenía la fila con "Aprobado por" completo
    # y un `aprobada_por` en el frontmatter que lo contiene (versión de la SPEC en ese commit, no la de hoy).
    $aprobados = @(Get-FilasCambios $texto)
    $aprobaciones = @(git log -F --grep="docs(spec): aprueba $Spec" --format=%H "$ref..HEAD")
    $specRel = [IO.Path]::GetRelativePath($Root, $specFile.FullName) -replace '\\', '/'
    $versiones = foreach ($ap in $aprobaciones) {
      $vt = (git show "${ap}:$specRel" 2>$null) -join "`n"
      if ($vt) { [pscustomobject]@{ Commit = $ap; Filas = @(Get-FilasCambios $vt)
          Aprobador = [regex]::Match($vt, '(?m)^aprobada_por:\s*"?([^"\r\n]*?)"?\s*$').Groups[1].Value } }
    }
    function Get-Excepcion($h, $fila) {
      $motivo = 'ningún commit "docs(spec): aprueba" anterior'
      foreach ($v in $versiones) {
        git merge-base --is-ancestor $v.Commit $h 2>$null
        if ($LASTEXITCODE -ne 0) { continue }
        $f = $v.Filas | Where-Object Cambio -eq $fila.Cambio | Select-Object -First 1
        if (-not $f -or -not $f.Quien) { $motivo = "en la aprobación $($v.Commit.Substring(0, 7)) la fila del cambio $($fila.Cambio) no tenía 'Aprobado por'"; continue }
        if (-not $v.Aprobador) { $motivo = "en la aprobación $($v.Commit.Substring(0, 7)) la SPEC no tenía 'aprobada_por'"; continue }
        if (-not $f.Quien.Contains($v.Aprobador)) { $motivo = "en la aprobación $($v.Commit.Substring(0, 7)) 'Aprobado por' no contiene a '$($v.Aprobador)' (aprobada_por)"; continue }
        return [pscustomobject]@{ Ok = $true; Motivo = '' }
      }
      [pscustomobject]@{ Ok = $false; Motivo = $motivo }
    }
    $exceptuados = @()
    $patronTest = '\.(test|spec)\.[cm]?[jt]sx?$|(^|/)e2e/'
    $hayTests = $false
    foreach ($linea in @(git log --reverse --format="%h`t%s" "$desde..HEAD")) {
      $h, $asunto = $linea -split "`t", 2
      $ex = $aprobados | Where-Object { $_.Hash -and $_.Quien -and ($_.Hash.StartsWith($h) -or $h.StartsWith($_.Hash)) } | Select-Object -First 1
      if ($ex) {
        $val = Get-Excepcion $h $ex
        if ($val.Ok) { $exceptuados += "commit $h exceptuado por el cambio $($ex.Cambio), aprobado por $($ex.Quien)"; continue }
        $obs += "el commit $h no se exceptúa por el cambio $($ex.Cambio): $($val.Motivo)"
      }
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
    # Si la persona ya firmó una revisión (Revisado por + sección de revisión), se conserva al regenerar el informe
    $destino = Join-Path $Root "specs/validations/$Spec.md"
    $firma = ''; $revision = 'Pendiente.'
    if (Test-Path $destino) {
      $previo = [IO.File]::ReadAllText($destino)
      $firma = [regex]::Match($previo, '(?m)^Revisado por:[ \t]*(\S[^\r\n]*)$').Groups[1].Value.Trim()
      $rev = [regex]::Match($previo, '(?s)\r?\n## Revisión del criterio \(skill validate-tests\)\r?\n(.*)\z').Groups[1].Value.Trim()
      if ($firma -and $rev -and $rev -ne 'Pendiente.') { $revision = $rev }
    }
    $informe = @(
      "# Validación de tests: $Spec"
      ''
      "Veredicto: $veredicto"
      "Fecha: $(Get-Date -Format 'yyyy-MM-dd HH:mm')"
      "Revisado por: $firma"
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
      $revision
    )
    $dir = Join-Path $Root 'specs/validations'
    New-Item -ItemType Directory -Force $dir | Out-Null
    [IO.File]::WriteAllText($destino, ($informe -join "`n") + "`n")
    $informe
    "`nInforme: specs/validations/$Spec.md"
    if ($veredicto -eq 'aprobado' -or ($veredicto -eq 'requiere-revision' -and $firma)) { exit 0 }
    exit 1
  }
}
