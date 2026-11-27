<#
.SYNOPSIS
  Ciclo de vida de las SPEC (specs/active y specs/archive).

  nueva <slug> -Issue <n>          Crea specs/active/SPEC-NNN-<slug>.md desde la plantilla
  listar                           Lista las SPEC con estado, issue y PR
  estado <SPEC-NNN> <estado>       Cambia el estado (valida la transición)
         [-Por <persona>]          Obligatorio para pasar a "aprobada"
         [-PR <url o #n>]          Obligatorio para pasar a "implementada"
  validar [SPEC-NNN]               Revisa estructura, criterios y enlaces a las vaults (exit 1 si hay errores)
  archivar <SPEC-NNN>              Mueve una SPEC "implementada" a specs/archive y la marca "archivada"

  Regla: solo una persona aprueba una SPEC. Un agente nunca ejecuta "estado ... aprobada".
#>
param(
  [Parameter(Position = 0)][string]$Comando = 'ayuda',
  [Parameter(Position = 1)][string]$Arg1,
  [Parameter(Position = 2)][string]$Arg2,
  [string]$Issue,
  [string]$Por,
  [string]$PR
)
$ErrorActionPreference = 'Stop'
[Console]::OutputEncoding = [Text.Encoding]::UTF8
$Raiz = Resolve-Path (Join-Path $PSScriptRoot '..')
$Activas = Join-Path $Raiz 'specs/active'
$Archivo = Join-Path $Raiz 'specs/archive'
$Plantilla = Join-Path $Raiz 'specs/_plantilla.md'
$Vaults = Join-Path $Raiz 'vaults'
New-Item -ItemType Directory -Force $Activas, $Archivo | Out-Null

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

# Plan de pruebas: escenarios completos y todo criterio CA-n cubierto
function Get-ErroresPlan($s) {
  $crit = @([regex]::Matches((Get-Seccion $s 'Criterios de aceptación'), 'CA-\d+') | ForEach-Object Value | Select-Object -Unique)
  $filas = @(Get-Filas (Get-Seccion $s 'Plan de pruebas') | Where-Object { $_[0] -match '^E-\d+$' })
  if (-not $filas.Count) { 'el plan de pruebas no tiene escenarios (E-n)'; return }
  foreach ($f in $filas) {
    if (-not $f[1] -or -not $f[4] -or $f[2] -match '·') { "escenario $($f[0]) incompleto (escenario, tipo y resultado esperado)" }
  }
  $cubiertos = ($filas | ForEach-Object { $_[5] }) -join ' '
  foreach ($c in $crit) { if ($cubiertos -notmatch "\b$c\b") { "el criterio $c no tiene escenario en el plan de pruebas" } }
}

# Validación independiente (skill validar-tests): informe aprobado, o requiere-revision aceptado por una persona
function Get-ErrorValidacion($s) {
  $ruta = Join-Path $Raiz "specs/validaciones/$($s.Id).md"
  if (-not (Test-Path $ruta)) { return "falta la validación de tests (skill validar-tests → specs/validaciones/$($s.Id).md)" }
  $t = [IO.File]::ReadAllText($ruta)
  $ver = [regex]::Match($t, '(?m)^Veredicto:\s*(\S+)').Groups[1].Value
  $por = [regex]::Match($t, '(?m)^Revisado por:[ \t]*(\S.*)$').Groups[1].Value.Trim()
  if ($ver -eq 'aprobado') { return $null }
  if ($ver -eq 'requiere-revision' -and $por) { return $null }
  if ($ver -eq 'requiere-revision') { return 'la validación de tests requiere revisión humana y nadie la firmó (Revisado por)' }
  "la validación de tests está '$ver'"
}

# Evidencia: cada escenario del plan probado (pasa o no aplica con motivo) y con ejecución registrada
function Get-ErroresEvidencia($s) {
  $plan = @(Get-Filas (Get-Seccion $s 'Plan de pruebas') | Where-Object { $_[0] -match '^E-\d+$' } | ForEach-Object { $_[0] })
  $ev = @{}
  foreach ($f in Get-Filas (Get-Seccion $s 'Evidencia de pruebas')) { if ($f[0]) { $ev[$f[0]] = $f } }
  foreach ($e in $plan) {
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
  if (-not $s) { throw "No existe $id. Probá: spec.ps1 listar" }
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
  if ($s.Estado -in 'implementada', 'archivada') { $err += @(Get-ErroresEvidencia $s) }
  foreach ($m in [regex]::Matches($s.Texto, '`(vaults/[^`]+\.md)`')) {
    if (-not (Test-Path (Join-Path $Raiz $m.Groups[1].Value))) { $err += "nota inexistente: $($m.Groups[1].Value)" }
  }
  if ($s.Estado -in 'aprobada', 'en-desarrollo', 'implementada', 'archivada' -and -not $s.AprobadaPor) { $err += "estado '$($s.Estado)' sin aprobada_por" }
  if ($s.Estado -in 'implementada', 'archivada' -and -not $s.PR) { $err += "estado '$($s.Estado)' sin PR" }
  $err
}

switch ($Comando) {
  'nueva' {
    if (-not $Arg1 -or -not $Issue) { throw 'Uso: spec.ps1 nueva <slug> -Issue <n>' }
    $max = (Get-Specs | ForEach-Object { [int]($_.Id -replace '\D', '') } | Measure-Object -Maximum).Maximum
    $id = 'SPEC-{0:D3}' -f ([int]$max + 1)
    $slug = ($Arg1.ToLowerInvariant() -replace '[^a-z0-9]+', '-').Trim('-')
    $dest = Join-Path $Activas "$id-$slug.md"
    $t = [IO.File]::ReadAllText($Plantilla)
    $t = $t -replace 'SPEC-000', $id -replace '(?m)^issue: .*$', "issue: `"#$($Issue.TrimStart('#'))`"" -replace '(?m)^creada: .*$', "creada: $(Get-Date -Format yyyy-MM-dd)"
    [IO.File]::WriteAllText($dest, $t)
    "Creada $id en specs/active/$id-$slug.md (estado: borrador)"
  }
  'listar' {
    "{0,-9} {1,-14} {2,-7} {3,-12} {4}" -f 'ID', 'ESTADO', 'ISSUE', 'PR', 'TÍTULO'
    Get-Specs | Sort-Object Id | ForEach-Object { "{0,-9} {1,-14} {2,-7} {3,-12} {4}" -f $_.Id, $_.Estado, $_.Issue, $_.PR, $_.Titulo }
  }
  'estado' {
    if (-not $Arg1 -or -not $Arg2) { throw 'Uso: spec.ps1 estado <SPEC-NNN> <estado> [-Por persona] [-PR ref]' }
    $s = Find-Spec $Arg1
    if ($Arg2 -notin $Transiciones[$s.Estado]) { throw "Transición no permitida: $($s.Estado) → $Arg2. Permitidas: $($Transiciones[$s.Estado] -join ', ')" }
    if ($Arg2 -in 'aprobada', 'implementada') {
      $pend = @(Get-CambiosPendientes $s)
      if ($pend.Count) { throw "Hay cambios durante el desarrollo sin decisión aprobada: $($pend -join ', '). Una persona tiene que decidirlos primero." }
    }
    if ($Arg2 -eq 'aprobada') {
      if (-not $Por) { throw 'Aprobar requiere -Por <persona>. Solo una persona aprueba una SPEC.' }
      $errores = Test-Spec $s | Where-Object { $_ -notmatch 'sin aprobada_por' }
      if ($errores) { throw "No se puede aprobar, la SPEC tiene errores:`n - $($errores -join "`n - ")" }
      Set-Prop $s 'aprobada_por' $Por; Set-Prop $s 'aprobada_el' (Get-Date -Format yyyy-MM-dd)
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
  'validar' {
    $lista = if ($Arg1) { Find-Spec $Arg1 } else { Get-Specs }
    $hay = $false
    foreach ($s in $lista) {
      $e = @(Test-Spec $s)
      if ($e.Count) { $hay = $true; "$($s.Id) ($($s.Estado)):"; $e | ForEach-Object { "  - $_" } } else { "$($s.Id): OK" }
    }
    if ($hay) { exit 1 }
  }
  'archivar' {
    $s = Find-Spec $Arg1
    if ($s.Estado -ne 'implementada') { throw "Solo se archiva una SPEC implementada (estado actual: $($s.Estado))" }
    $e = @(Test-Spec $s)
    if ($e.Count) { throw "No se puede archivar:`n - $($e -join "`n - ")" }
    $cierre = Get-Seccion $s 'Cierre'
    if ($cierre -match 'Completa la documentación') { throw 'Falta completar la sección Cierre (skill documentar-cambios)' }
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

  nueva <slug> -Issue <n>                 Crea specs/active/SPEC-NNN-<slug>.md (borrador)
  listar                                  Lista las SPEC con estado, issue y PR
  estado <SPEC-NNN> <estado> [-Por] [-PR] Cambia el estado; "aprobada" exige -Por <persona>
  validar [SPEC-NNN]                      Revisa estructura, criterios y enlaces (exit 1 si hay errores)
  archivar <SPEC-NNN>                     Mueve una SPEC implementada a specs/archive

Estados: borrador → en-revision → aprobada → en-desarrollo → implementada → archivada
Solo una persona aprueba una SPEC.
'@
  }
}
