<#
.SYNOPSIS
  Ciclo de vida de las SPEC (specs/active y specs/archive).

  new <slug> -Issue <n>            Crea specs/active/SPEC-NNN-<slug>.md desde la plantilla
  list                             Lista las SPEC con estado, issue y PR
  status <SPEC-NNN> <estado>       Cambia el estado (valida la transición)
         [-By <persona>]           Obligatorio para pasar a "aprobada"
         [-PR <url o #n>]          Obligatorio para pasar a "implementada"
  validate [SPEC-NNN]              Revisa estructura, criterios, enlaces a las vaults y, si está implementada, evidencia y validación de tests (exit 1 si hay errores)
  archive <SPEC-NNN>               Mueve una SPEC "implementada" a specs/archive y la marca "archivada"

  Regla: solo una persona aprueba una SPEC. Un agente nunca ejecuta "status ... aprobada".
#>
param(
  [Parameter(Position = 0)][string]$Comando = 'help',
  [Parameter(Position = 1)][string]$Arg1,
  [Parameter(Position = 2)][string]$Arg2,
  [string]$Issue,
  [string]$By,
  [string]$PR
)
$ErrorActionPreference = 'Stop'
[Console]::OutputEncoding = [Text.Encoding]::UTF8
$Raiz = Resolve-Path (Join-Path $PSScriptRoot '..')
. (Join-Path $PSScriptRoot 'lib/ci-jobs.ps1')
$ChecksCi = Get-ChecksCi $Raiz
$Activas = Join-Path $Raiz 'specs/active'
$Archivo = Join-Path $Raiz 'specs/archive'
$Plantilla = Join-Path $Raiz 'specs/_template.md'
$Vaults = Join-Path $Raiz 'vaults'
New-Item -ItemType Directory -Force $Activas, $Archivo | Out-Null

$TiposTest = 'unit', 'integration', 'screen', 'e2e', 'regression', 'ci', 'manual'
$Estados = 'borrador', 'en-revision', 'aprobada', 'en-desarrollo', 'implementada', 'archivada'
$Transiciones = @{
  'borrador'      = @('en-revision')
  'en-revision'   = @('borrador', 'aprobada')
  'aprobada'      = @('en-desarrollo', 'en-revision')
  'en-desarrollo' = @('implementada', 'en-revision')
  'implementada'  = @()      # se pasa a "archivada" con el comando archivar
}
$Secciones = 'Contexto', 'Requisitos', 'Fuera de alcance', 'Diseño', 'Criterios de aceptación', 'Plan de pruebas', 'Notas de la wiki afectadas',
  'Cambios durante el desarrollo', 'Evidencia de pruebas', 'Desviaciones', 'Cierre'

function Get-Seccion($s, [string]$nombre) {
  [regex]::Match($s.Texto, "(?s)## $([regex]::Escape($nombre))\s*(.*?)(\r?\n## |\z)").Groups[1].Value
}

# Filas de una tabla markdown como arrays de celdas (sin encabezado ni separador)
function Get-Filas([string]$texto) {
  $filas = $texto -split '\r?\n' | Where-Object { $_ -match '^\|' -and $_ -notmatch '^\|\s*-' }
  $filas | Select-Object -Skip 1 | ForEach-Object { , @(($_.Trim().Trim('|') -split '\|') | ForEach-Object { $_.Trim() }) }
}

# Diseño técnico: decisiones de código tomadas, para que el desarrollador solo implemente
function Get-ErroresDiseno($s) {
  $d = Get-Seccion $s 'Diseño'
  foreach ($sub in 'Archivos', 'Interfaces y tipos', 'Flujo de datos', 'Errores y casos borde', 'Dependencias', 'Decisiones de implementación', 'Orden de implementación') {
    if ($d -notmatch "(?m)^### $([regex]::Escape($sub))\s*$") { "falta '### $sub' en Diseño" }
  }
  $arch = [regex]::Match($d, '(?s)### Archivos\s*(.*?)(\r?\n### |\z)').Groups[1].Value
  $filas = @(Get-Filas $arch | Where-Object { $_[0] -match '^(crear|modificar|borrar)$' -and $_[1] -match '(apps|packages|scripts|\.github)/' -and $_[1] -notmatch '\.\.\.' -and $_[2] })
  if (-not $filas.Count) { 'Diseño: la tabla de Archivos no tiene filas concretas (acción, ruta real y responsabilidad)' }
  $tipos = [regex]::Match($d, '(?s)### Interfaces y tipos\s*(.*?)(\r?\n### |\z)').Groups[1].Value
  $codigo = [regex]::Match($tipos, '(?s)```ts\s*(.*?)```').Groups[1].Value
  if (-not ($codigo -split '\r?\n' | Where-Object { $_.Trim() -and $_ -notmatch '^\s*//' })) { 'Diseño: Interfaces y tipos no tiene firmas en un bloque ```ts' }
  $orden = [regex]::Match($d, '(?s)### Orden de implementación\s*(.*?)(\r?\n### |\z)').Groups[1].Value
  if ($orden -match 'Primer paso, que deja algo verificable' -or $orden -notmatch '(?m)^\d+\.\s+\S') { 'Diseño: falta el orden de implementación' }
  $dep = [regex]::Match($d, '(?s)### Dependencias\s*(.*?)(\r?\n### |\z)').Groups[1].Value
  if ($dep -match 'Dependencias nuevas \(paquete') { 'Diseño: completar Dependencias (o "Ninguna")' }
}

function Get-Subseccion([string]$texto, [string]$nombre) {
  [regex]::Match($texto, "(?s)### $([regex]::Escape($nombre))\s*(.*?)(\r?\n### |\z)").Groups[1].Value
}

# Pantallas: obligatorias si el diseño toca pantallas de producto, apps/web/src/screens/ (ADR 0011 y 0012).
# Si toca otra parte de apps/web (configuración, página provisional, galería), alcanza "No aplica: <motivo>".
# Con pantallas: brief fijo, al menos 2 alternativas comparadas contra los criterios de éxito, una elegida con su motivo,
# su prototipo con sus estados (states.ts) y cada estado con su escenario de prueba.
function Get-ErroresPantallas($s) {
  $diseno = Get-Seccion $s 'Diseño'
  $tocaWeb = $diseno -match '\|\s*(crear|modificar|borrar)\s*\|\s*`?apps/web/'
  $tocaPantallas = $diseno -match '\|\s*(crear|modificar|borrar)\s*\|\s*`?apps/web/src/screens/'
  $p = Get-Seccion $s 'Pantallas'
  if (-not $tocaWeb) { return }
  if ($s.Texto -notmatch '(?m)^## Pantallas\s*$') { 'el cambio toca apps/web: falta la sección "Pantallas"'; return }
  if ($p -match '^\s*No aplica') {
    if ($tocaPantallas) { 'el cambio toca pantallas de producto (apps/web/src/screens/): completar "Pantallas" (skill design-screens)' }
    elseif ($p -notmatch '^\s*No aplica:\s*\S' -or $p -match '^\s*No aplica:\s*(<motivo>|<reason>|…|\.\.\.)\s*(\r?\n|$)') { 'Pantallas: "No aplica" necesita el motivo ("No aplica: <motivo>")' }
    return
  }

  # Brief: lo que no cambia entre alternativas
  $brief = Get-Subseccion $p 'Brief'
  foreach ($campo in 'Historia de usuario', 'Qué hace la persona', 'Qué tiene que ver', 'Datos disponibles', 'Capacidades requeridas') {
    $m = [regex]::Match($brief, "\*\*$([regex]::Escape($campo)):\*\*[ \t]*(.*)")
    if (-not $m.Success -or $m.Groups[1].Value.Trim() -match '^(…|\.\.\.)?$' -or $m.Groups[1].Value -match 'Como … quiero') { "Pantallas: completar '$campo' en el Brief" }
  }
  $criterios = @([regex]::Matches($brief, '(?m)^\s*-\s*(CE-\d+):\s*(.+)$') | Where-Object { $_.Groups[2].Value.Trim() -notmatch '^(…|\.\.\.)$' } | ForEach-Object { $_.Groups[1].Value })
  if (-not $criterios.Count) { 'Pantallas: el Brief no tiene criterios de éxito (- CE-1: …)' }

  # Alternativas: al menos 2, con las 5 dimensiones
  $alt = Get-Subseccion $p 'Alternativas'
  $tablaAlt = ($alt -split '(?m)^Evaluación')[0]
  $alternativas = @(Get-Filas $tablaAlt | Where-Object { $_[0] -and @($_[1..5] | Where-Object { $_ }).Count -eq 5 })
  if ($alternativas.Count -lt 2) { 'Pantallas: hacen falta al menos 2 alternativas con arquitectura, jerarquía, navegación, interacción y densidad' }
  $evaluacion = @(Get-Filas (($alt -split '(?m)^Evaluación')[1]))
  foreach ($ce in $criterios) {
    $fila = $evaluacion | Where-Object { $_[0] -eq $ce } | Select-Object -First 1
    if (-not $fila -or @($fila[1..($fila.Count - 1)] | Where-Object { $_ }).Count -lt $alternativas.Count) {
      "Pantallas: falta evaluar $ce en todas las alternativas"
    }
  }

  # Elegida, con su motivo
  $eleg = Get-Subseccion $p 'Elegida'
  foreach ($campo in 'Alternativa', 'Por qué') {
    $m = [regex]::Match($eleg, "\*\*$([regex]::Escape($campo)):\*\*[ \t]*(.*)")
    if (-not $m.Success -or $m.Groups[1].Value.Trim() -match '^(…|\.\.\.)?$') { "Pantallas: completar '$campo' en Elegida" }
  }

  # Pantallas de la alternativa elegida: prototipo promovido con sus estados
  $filas = @(Get-Filas (Get-Subseccion $p 'Pantallas de la alternativa elegida') | Where-Object { $_[0] -and $_[1] -and $_[2] })
  if (-not $filas.Count) { 'Pantallas: la tabla de la alternativa elegida no tiene pantallas con prototipo y estados' }
  foreach ($f in $filas) {
    $ruta = $f[1].Trim('`')
    if ($ruta -match '_alternatives') { "Pantallas: '$($f[0])' apunta a una carpeta de alternativa; hay que promover la elegida" }
    if (-not (Get-ChildItem (Join-Path $Raiz $ruta) -Filter *.states.ts -ErrorAction SilentlyContinue)) {
      "Pantallas: '$($f[0])' no tiene prototipo con sus estados (*.states.ts) en $ruta"
    }
  }
  $plan = (Get-Seccion $s 'Plan de pruebas')
  foreach ($f in $filas) {
    foreach ($estado in ($f[2] -split '[,·;]' | ForEach-Object { $_.Trim() } | Where-Object { $_ })) {
      if ($plan -notmatch [regex]::Escape($estado)) { "Pantallas: el estado '$estado' de '$($f[0])' no tiene escenario en el plan de pruebas" }
    }
  }
}

# Plan de pruebas: escenarios completos y todo criterio CA-n cubierto
function Get-ErroresPlan($s) {
  $crit = @([regex]::Matches((Get-Seccion $s 'Criterios de aceptación'), 'CA-\d+') | ForEach-Object Value | Select-Object -Unique)
  $filas = @(Get-Filas (Get-Seccion $s 'Plan de pruebas') | Where-Object { $_[0] -match '^E-\d+$' })
  if (-not $filas.Count) { 'el plan de pruebas no tiene escenarios (E-n)'; return }
  foreach ($f in $filas) {
    if (-not $f[1] -or -not $f[4] -or $f[2] -match '·') { "escenario $($f[0]) incompleto (escenario, tipo y resultado esperado)" }
    elseif ($f[2].Trim('`') -notin $TiposTest) { "escenario $($f[0]) con tipo '$($f[2])' (debe ser $($TiposTest -join ', '))" }
  }
  # Medidas de calidad: el plan decide si el mutation testing aplica (una sola línea, con el motivo si no aplica).
  # Vale para las SPEC que se están escribiendo; las ya aprobadas antes de esta regla (issue #30) no se reabren.
  $mut = @(if ($s.Estado -notin 'borrador', 'en-revision') { 'aplica (alcance: no se revisa)' } else { [regex]::Matches((Get-Seccion $s 'Plan de pruebas'), '(?im)^Mutation testing:[ \t]*([^\r\n]*)\r?$') | ForEach-Object { $_.Groups[1].Value.Trim() } })
  if ($mut.Count -ne 1) { "plan de pruebas: dejá una sola línea 'Mutation testing: aplica (alcance: …)' o 'Mutation testing: no aplica: <motivo>'" }
  elseif ($mut[0] -notmatch '^(no aplica|aplica)\b') { "plan de pruebas: 'Mutation testing:' tiene que decir 'aplica (alcance: …)' o 'no aplica: <motivo>'" }
  elseif ($mut[0] -match '^no aplica' -and $mut[0] -notmatch '^no aplica\s*:\s*(?!<motivo>|…|\.\.\.)\S') { "plan de pruebas: 'Mutation testing: no aplica' necesita el motivo" }
  elseif ($mut[0] -match '^aplica' -and ($mut[0] -match '…|\.\.\.' -or $mut[0] -notmatch '^aplica\s*\(\s*alcance\s*:\s*\S')) { "plan de pruebas: completar el alcance del mutation testing ('aplica (alcance: <carpetas>)')" }
  foreach ($f in $filas | Where-Object { $_[2].Trim('`') -in 'ci', 'manual' }) {
    if (-not $f[3]) { "escenario $($f[0]) de tipo $($f[2].Trim('`')): 'Datos de entrada' tiene que decir qué check o quién lo verifica" }
    # Lo mismo que exige validate-tests: un escenario `ci` nombra entre backticks un job que existe en .github/workflows
    elseif ($f[2].Trim('`') -eq 'ci' -and -not ($ChecksCi | Where-Object { $f[3].Contains("``$_``") })) {
      "escenario $($f[0]) de tipo ci: 'Datos de entrada' tiene que nombrar entre backticks un job de .github/workflows ($($ChecksCi -join ', '))"
    }
  }
  $cubiertos = ($filas | ForEach-Object { $_[5] }) -join ' '
  foreach ($c in $crit) { if ($cubiertos -notmatch "\b$c\b") { "el criterio $c no tiene escenario en el plan de pruebas" } }
  # Análisis de impacto: cada parte dice qué cambia y qué tests necesita, o "No aplica"
  $impacto = @(Get-Filas (Get-Subseccion (Get-Seccion $s 'Plan de pruebas') 'Análisis de impacto') | Where-Object { $_[0] })
  if (-not $impacto.Count) { 'falta el análisis de impacto en el plan de pruebas' }
  foreach ($f in $impacto) {
    if (-not $f[1] -and -not $f[3]) { "análisis de impacto: completar '$($f[0])' (o 'No aplica')" }
  }
}

# Validación independiente (skill validate-tests): informe aprobado, o requiere-revision aceptado por una persona
function Get-ErrorValidacion($s) {
  $ruta = Join-Path $Raiz "specs/validations/$($s.Id).md"
  if (-not (Test-Path $ruta)) { return "falta la validación de tests (skill validate-tests → specs/validations/$($s.Id).md)" }
  $t = [IO.File]::ReadAllText($ruta)
  $ver = [regex]::Match($t, '(?m)^Veredicto:\s*(\S+)').Groups[1].Value
  $por = [regex]::Match($t, '(?m)^Revisado por:[ \t]*(\S.*)$').Groups[1].Value.Trim()
  if ($ver -eq 'aprobado') { return $null }
  if ($ver -eq 'requiere-revision' -and $por) { return $null }
  if ($ver -eq 'requiere-revision') { return 'la validación de tests requiere revisión humana y nadie la firmó (Revisado por)' }
  "la validación de tests está '$ver'"
}

# Evidencia (TDD, ADR 0014): cada escenario tiene su test en rojo antes de implementar (o un test screen que protege el prototipo)
# y en verde después (pasa o no aplica con motivo), con ejecución registrada
function Get-ErroresEvidencia($s) {
  $plan = @(Get-Filas (Get-Seccion $s 'Plan de pruebas') | Where-Object { $_[0] -match '^E-\d+$' } | ForEach-Object { $_[0] })
  $seccion = Get-Seccion $s 'Evidencia de pruebas'
  $rojo = @{}
  foreach ($f in Get-Filas (Get-Subseccion $seccion 'Rojo (antes de implementar)')) { if ($f[0]) { $rojo[$f[0]] = $f } }
  $ev = @{}
  foreach ($f in Get-Filas (Get-Subseccion $seccion 'Verde (después de implementar)')) { if ($f[0]) { $ev[$f[0]] = $f } }
  foreach ($e in $plan) {
    $r = $rojo[$e]
    if (-not $r -or -not $r[1] -or -not $r[2]) { "$e sin test en rojo antes de implementar (Evidencia → Rojo)" }
    $f = $ev[$e]
    if (-not $f) { "sin evidencia para $e"; continue }
    if ($f[2] -notmatch '^(?i)(pasa|no aplica:\s*\S.*)$') { "$e con resultado '$($f[2])' (debe ser 'pasa' o 'no aplica: motivo')" }
    elseif ($f[2] -match '^(?i)pasa$' -and (-not $f[1] -or -not $f[3])) { "$e sin test o sin ejecución registrada" }
  }
}

# Filas de "Cambios durante el desarrollo" sin decisión o sin aprobación humana
function Get-CambiosPendientes($s) {
  $sec = [regex]::Match($s.Texto, '(?s)## Cambios durante el desarrollo\s*(.*?)\r?\n## ').Groups[1].Value
  foreach ($m in [regex]::Matches($sec, '(?m)^\|\s*(\d+)\s*\|([^|]*)\|([^|]*)\|([^|]*)\|([^|]*)\|\s*$')) {
    $dec = $m.Groups[4].Value.Trim(); $por = $m.Groups[5].Value.Trim()
    if (-not $dec -or $dec -match '(?i)pendiente' -or -not $por) { "cambio $($m.Groups[1].Value)" }
  }
}

function Get-Specs {
  foreach ($dir in $Activas, $Archivo) {
    Get-ChildItem $dir -Filter 'SPEC-*.md' -ErrorAction SilentlyContinue | ForEach-Object {
      $t = [IO.File]::ReadAllText($_.FullName)
      $p = @{}
      $fm = [regex]::Match($t, '(?s)\A---\r?\n(.*?)\r?\n---')
      foreach ($l in $fm.Groups[1].Value -split '\r?\n') {
        if ($l -match '^(\w+):\s*"([^"]*)"') { $p[$Matches[1]] = $Matches[2] }              # valor entre comillas (puede tener #)
        elseif ($l -match '^(\w+):\s*(.*?)(\s+#.*)?$') { $p[$Matches[1]] = $Matches[2].Trim() } # valor simple, comentario opcional
      }
      [pscustomobject]@{ Id = $p['id']; Titulo = $p['titulo']; Estado = $p['estado']; Issue = $p['issue']; PR = $p['pr']
        AprobadaPor = $p['aprobada_por']; Archivo = $_.FullName; Texto = $t }
    }
  }
}

function Find-Spec([string]$id) {
  $s = Get-Specs | Where-Object { $_.Id -eq $id }
  if (-not $s) { throw "No existe $id. Probá: spec.ps1 list" }
  $s
}

function Set-Prop($spec, [string]$clave, [string]$valor) {
  $t = [IO.File]::ReadAllText($spec.Archivo)
  $t = [regex]::Replace($t, "(?m)^$clave\s*:.*$", "${clave}: $valor", 1)
  [IO.File]::WriteAllText($spec.Archivo, $t)
}

function Test-Spec($s) {
  $err = @()
  if ($s.Estado -notin $Estados) { $err += "estado inválido '$($s.Estado)'" }
  if (-not $s.Issue -or $s.Issue -eq '#0') { $err += 'falta el issue' }
  foreach ($sec in $Secciones) { if ($s.Texto -notmatch "(?m)^## $([regex]::Escape($sec))\s*$") { $err += "falta la sección '$sec'" } }
  $crit = Get-Seccion $s 'Criterios de aceptación'
  if (($crit -split '\r?\n' | Where-Object { $_ -match '^- \[[ x]\] CA-\d+:\s*\S' -and $_ -notmatch 'Verificable y concreto' }).Count -eq 0) {
    $err += 'no hay criterios de aceptación concretos (formato: - [ ] CA-1: ...)'
  }
  $err += @(Get-ErroresPlan $s)
  $err += @(Get-ErroresDiseno $s)
  $err += @(Get-ErroresPantallas $s)
  if ($s.Estado -in 'implementada', 'archivada') {
    $err += @(Get-ErroresEvidencia $s)
    $val = Get-ErrorValidacion $s
    if ($val) { $err += $val }
  }
  foreach ($m in [regex]::Matches($s.Texto, '`(vaults/[^`]+\.md)`')) {
    if (-not (Test-Path (Join-Path $Raiz $m.Groups[1].Value))) { $err += "nota inexistente: $($m.Groups[1].Value)" }
  }
  if ($s.Estado -in 'aprobada', 'en-desarrollo', 'implementada', 'archivada' -and -not $s.AprobadaPor) { $err += "estado '$($s.Estado)' sin aprobada_por" }
  if ($s.Estado -in 'implementada', 'archivada' -and -not $s.PR) { $err += "estado '$($s.Estado)' sin PR" }
  $err
}

switch ($Comando) {
  'new' {
    if (-not $Arg1 -or -not $Issue) { throw 'Uso: spec.ps1 new <slug> -Issue <n>' }
    $max = (Get-Specs | ForEach-Object { [int]($_.Id -replace '\D', '') } | Measure-Object -Maximum).Maximum
    $id = 'SPEC-{0:D3}' -f ([int]$max + 1)
    $slug = ($Arg1.ToLowerInvariant() -replace '[^a-z0-9]+', '-').Trim('-')
    $dest = Join-Path $Activas "$id-$slug.md"
    $t = [IO.File]::ReadAllText($Plantilla)
    $t = $t -replace 'SPEC-000', $id -replace '(?m)^issue: .*$', "issue: `"#$($Issue.TrimStart('#'))`"" -replace '(?m)^creada: .*$', "creada: $(Get-Date -Format yyyy-MM-dd)"
    [IO.File]::WriteAllText($dest, $t)
    "Creada $id en specs/active/$id-$slug.md (estado: borrador)"
  }
  'list' {
    "{0,-9} {1,-14} {2,-7} {3,-12} {4}" -f 'ID', 'ESTADO', 'ISSUE', 'PR', 'TÍTULO'
    Get-Specs | Sort-Object Id | ForEach-Object { "{0,-9} {1,-14} {2,-7} {3,-12} {4}" -f $_.Id, $_.Estado, $_.Issue, $_.PR, $_.Titulo }
  }
  'status' {
    if (-not $Arg1 -or -not $Arg2) { throw 'Uso: spec.ps1 status <SPEC-NNN> <estado> [-By persona] [-PR ref]' }
    $s = Find-Spec $Arg1
    if ($Arg2 -notin $Transiciones[$s.Estado]) { throw "Transición no permitida: $($s.Estado) → $Arg2. Permitidas: $($Transiciones[$s.Estado] -join ', ')" }
    if ($Arg2 -in 'aprobada', 'implementada') {
      $pend = @(Get-CambiosPendientes $s)
      if ($pend.Count) { throw "Hay cambios durante el desarrollo sin decisión aprobada: $($pend -join ', '). Una persona tiene que decidirlos primero." }
    }
    if ($Arg2 -eq 'en-revision' -and $s.Estado -eq 'borrador') {
      $errores = @(Test-Spec $s)
      if ($errores.Count) { throw "No se puede pasar a revisión, la SPEC tiene errores (spec.ps1 validate $($s.Id)):`n - $($errores -join "`n - ")" }
    }
    if ($Arg2 -eq 'aprobada') {
      if (-not $By) { throw 'Aprobar requiere -By <persona>. Solo una persona aprueba una SPEC.' }
      $errores = Test-Spec $s | Where-Object { $_ -notmatch 'sin aprobada_por' }
      if ($errores) { throw "No se puede aprobar, la SPEC tiene errores:`n - $($errores -join "`n - ")" }
      Set-Prop $s 'aprobada_por' $By; Set-Prop $s 'aprobada_el' (Get-Date -Format yyyy-MM-dd)
    }
    if ($Arg2 -eq 'implementada') {
      if (-not $PR -and -not $s.PR) { throw 'Pasar a implementada requiere -PR <referencia>' }
      $ev = @(Get-ErroresEvidencia $s)
      if ($ev.Count) { throw "No está terminado: falta evidencia de pruebas.`n - $($ev -join "`n - ")" }
      $val = Get-ErrorValidacion $s
      if ($val) { throw "No está terminado: $val" }
      if ($PR) { Set-Prop $s 'pr' "`"$PR`"" }
    }
    Set-Prop $s 'estado' $Arg2
    "$($s.Id): $($s.Estado) → $Arg2"
  }
  'validate' {
    $lista = if ($Arg1) { Find-Spec $Arg1 } else { Get-Specs }
    $hay = $false
    foreach ($s in $lista) {
      $e = @(Test-Spec $s)
      if ($e.Count) { $hay = $true; "$($s.Id) ($($s.Estado)):"; $e | ForEach-Object { "  - $_" } } else { "$($s.Id): OK" }
    }
    if ($hay) { exit 1 }
  }
  'archive' {
    $s = Find-Spec $Arg1
    if ($s.Estado -ne 'implementada') { throw "Solo se archiva una SPEC implementada (estado actual: $($s.Estado))" }
    $e = @(Test-Spec $s)
    if ($e.Count) { throw "No se puede archivar:`n - $($e -join "`n - ")" }
    $cierre = Get-Seccion $s 'Cierre'
    if ($cierre -match 'Completa la documentación') { throw 'Falta completar la sección Cierre (skill document-changes)' }
    if ($cierre -notmatch '### Trazabilidad') { throw 'Falta la tabla de Trazabilidad en Cierre' }
    $vacias = foreach ($m in [regex]::Matches($cierre, '(?m)^\| ([^|]+?) \|\s*([^|]*?)\s*\|\s*$')) {
      $k = $m.Groups[1].Value.Trim(); $v = $m.Groups[2].Value.Trim()
      if ($k -notin 'Elemento', '---' -and (-not $v -or $v -in '#0', 'SPEC-000')) { $k }
    }
    if ($vacias) { throw "Trazabilidad incompleta (completar o poner 'No aplica'): $($vacias -join ', ')" }
    Set-Prop $s 'estado' 'archivada'
    Move-Item $s.Archivo (Join-Path $Archivo (Split-Path $s.Archivo -Leaf))
    "$($s.Id) archivada en specs/archive/"
  }
  default {
@'
spec.ps1 <comando>

  new <slug> -Issue <n>                   Crea specs/active/SPEC-NNN-<slug>.md (borrador)
  list                                    Lista las SPEC con estado, issue y PR
  status <SPEC-NNN> <estado> [-By] [-PR]  Cambia el estado; "aprobada" exige -By <persona>
  validate [SPEC-NNN]                     Revisa estructura, criterios y enlaces (exit 1 si hay errores)
  archive <SPEC-NNN>                      Mueve una SPEC implementada a specs/archive

Estados: borrador → en-revision → aprobada → en-desarrollo → implementada → archivada
Solo una persona aprueba una SPEC.
'@
  }
}
