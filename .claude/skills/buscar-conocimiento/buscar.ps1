<#
.SYNOPSIS
  Busca en las vaults de conocimiento (negocio y tecnica).

  Uso normal: pasale la pregunta tal cual y devuelve las notas más relevantes.
    ./buscar.ps1 "cómo se calcula el costo por km del eléctrico"

  Devuelve: la mejor nota completa, las siguientes con un extracto, y las notas vecinas (enlaces).

  Comandos opcionales (mantenimiento): listar, leer, backlinks, todos, vencidos, rotos, huerfanas.
#>
param(
  [Parameter(Position = 0, ValueFromRemainingArguments)][string[]]$Entrada,
  [ValidateSet('todos', 'negocio', 'tecnica')][string]$Vault = 'todos',
  [int]$Top = 4,
  [int]$Dias = 60
)
$ErrorActionPreference = 'Stop'
[Console]::OutputEncoding = [Text.Encoding]::UTF8
$Raiz = Resolve-Path (Join-Path $PSScriptRoot '../../../vaults')
$Vaults = if ($Vault -eq 'todos') { 'negocio', 'tecnica' } else { , $Vault }

# ---------- utilidades ----------

function ConvertTo-Plano([string]$s) {
  $d = $s.ToLowerInvariant().Normalize([Text.NormalizationForm]::FormD)
  -join ($d.ToCharArray() | Where-Object { [Globalization.CharUnicodeInfo]::GetUnicodeCategory($_) -ne 'NonSpacingMark' })
}

$Vacias = @('que', 'como', 'cual', 'cuales', 'cuando', 'donde', 'para', 'por', 'con', 'sin', 'los', 'las', 'del', 'una', 'uno',
  'unos', 'unas', 'el', 'la', 'de', 'en', 'es', 'se', 'si', 'no', 'mi', 'me', 'te', 'le', 'lo', 'al', 'y', 'o', 'a', 'un',
  'hay', 'esta', 'este', 'esto', 'son', 'ser', 'tiene', 'tengo', 'hace', 'hacer', 'cuanto', 'cuanta', 'quiero', 'saber', 'sobre', 'mas', 'muy',
  'pasa', 'sale', 'pued', 'puede', 'tien', 'deberia', 'conviene', 'necesito', 'dame', 'decime', 'explica')

function Get-Terminos([string]$q) {
  (ConvertTo-Plano $q) -split '[^a-z0-9_%-]+' | Where-Object { $_.Length -ge 2 -and $_ -notin $Vacias } |
    ForEach-Object { if ($_.Length -gt 5) { $_.Substring(0, $_.Length - 1) } else { $_ } } |  # raíz simple: tarifas/tarifa
    Select-Object -Unique
}

function Get-Notas {
  foreach ($v in $Vaults) {
    $base = Join-Path $Raiz $v
    Get-ChildItem $base -Recurse -Filter *.md |
      Where-Object { $_.FullName -notmatch '[\\/](_plantillas|\.obsidian)[\\/]' } |
      ForEach-Object {
        $texto = [IO.File]::ReadAllText($_.FullName)
        $props = @{}
        $fm = [regex]::Match($texto, '(?s)\A---\r?\n(.*?)\r?\n---')
        if ($fm.Success) {
          foreach ($l in $fm.Groups[1].Value -split '\r?\n') {
            if ($l -match '^(\w+):\s*(.*?)\s*(#.*)?$') { $props[$Matches[1]] = $Matches[2].Trim('"') }
          }
        }
        $cuerpo = if ($fm.Success) { $texto.Substring($fm.Length) } else { $texto }
        $resumen = ($cuerpo -split '\r?\n' | Where-Object { $_ -and $_ -notmatch '^(#|\||-|```|\*\*Estado)' } | Select-Object -First 1)
        [pscustomobject]@{
          Nombre = $_.BaseName; Vault = $v; Archivo = $_.FullName
          Ruta = ([IO.Path]::GetRelativePath($base, $_.FullName) -replace '\\', '/')
          Titulo = $props['titulo']; Tipo = $props['tipo']; Tags = $props['tags']; Actualizado = $props['actualizado']
          Resumen = $resumen; Texto = $texto; Cuerpo = $cuerpo
        }
      }
  }
}

function Get-Enlaces($nota) {
  $limpio = [regex]::Replace($nota.Texto, '(?s)```.*?```', '')
  $limpio = [regex]::Replace($limpio, '`[^`\r\n]*`', '')
  foreach ($m in [regex]::Matches($limpio, '\[\[([^\]|#]+)(?:#[^\]|]*)?(?:\|[^\]]*)?\]\]')) {
    [pscustomobject]@{ Vault = $nota.Vault; Nombre = $m.Groups[1].Value.Trim(); Tipo = 'wikilink'; Ruta = $null }
  }
  foreach ($m in [regex]::Matches($limpio, 'obsidian://open\?vault=(\w+)&file=([^)\s]+)')) {
    $ruta = [Uri]::UnescapeDataString($m.Groups[2].Value)
    [pscustomobject]@{ Vault = $m.Groups[1].Value; Nombre = ($ruta -split '/')[-1]; Tipo = 'otra-vault'; Ruta = $ruta }
  }
}

function Find-Nota([string]$nombre) {
  $todas = Get-Notas
  $n = $todas | Where-Object { $_.Nombre -eq $nombre }
  if (-not $n) { $n = $todas | Where-Object { $_.Nombre -like "*$nombre*" } }
  if (-not $n) { Write-Error "No existe la nota '$nombre'." }
  $n
}

function Write-Fila($n) { "{0,-8} {1,-48} {2,-10} {3}" -f $n.Vault, $n.Ruta, $n.Tipo, $n.Actualizado }

# ---------- búsqueda por pregunta ----------

function Search-Pregunta([string]$pregunta) {
  $terminos = @(Get-Terminos $pregunta)
  if ($terminos.Count -eq 0) { "No entendí la búsqueda. Probá con palabras clave."; return }

  $todas = @(Get-Notas)
  $puntuadas = foreach ($n in $todas) {
    $nombre = ConvertTo-Plano "$($n.Nombre) $($n.Titulo)"
    $meta = ConvertTo-Plano "$($n.Tags) $($n.Tipo)"
    $cuerpo = ConvertTo-Plano $n.Cuerpo
    $encabezados = ConvertTo-Plano (($n.Cuerpo -split '\r?\n' | Where-Object { $_ -match '^#' }) -join ' ')
    $puntos = 0; $cubiertos = 0
    foreach ($t in $terminos) {
      $re = [regex]::Escape($t)
      $p = 0
      if ($nombre -match $re) { $p += 6 }
      if ($meta -match $re) { $p += 3 }
      if ($encabezados -match $re) { $p += 3 }
      $p += [Math]::Min(([regex]::Matches($cuerpo, $re)).Count, 6)
      if ($p -gt 0) { $cubiertos++ }
      $puntos += $p
    }
    $puntos = $puntos * (1 + $cubiertos / $terminos.Count)   # premia cubrir varios términos
    if ($n.Tipo -eq 'indice') { $puntos *= 0.5 }              # los índices solo si no hay nada mejor
    if ($puntos -gt 0) { [pscustomobject]@{ Nota = $n; Puntos = [Math]::Round($puntos, 1) } }
  }
  $orden = @($puntuadas | Sort-Object Puntos -Descending | Select-Object -First $Top)
  if ($orden.Count -eq 0) {
    "Sin resultados para: $($terminos -join ', ')"
    "Notas disponibles:"; $todas | Sort-Object Vault, Ruta | ForEach-Object { Write-Fila $_ }
    return
  }

  "Búsqueda: $pregunta"
  "Términos: $($terminos -join ', ')"
  ""
  $mejor = $orden[0].Nota
  "################ 1. $($mejor.Vault)/$($mejor.Ruta)  (puntos $($orden[0].Puntos))"
  $mejor.Texto.TrimEnd()
  ""

  for ($i = 1; $i -lt $orden.Count; $i++) {
    $n = $orden[$i].Nota
    "################ $($i + 1). $($n.Vault)/$($n.Ruta)  (puntos $($orden[$i].Puntos))"
    "Título:  $($n.Titulo)"
    "Resumen: $($n.Resumen)"
    $lineas = $n.Cuerpo -split '\r?\n' | Where-Object {
      $l = ConvertTo-Plano $_
      $_.Trim() -and ($terminos | Where-Object { $l -match [regex]::Escape($_) })
    } | Select-Object -First 4
    foreach ($l in $lineas) { "  > $($l.Trim())" }
    "  (leer completa: buscar.ps1 leer $($n.Nombre))"
    ""
  }

  $mostradas = $orden | ForEach-Object { "$($_.Nota.Vault)/$($_.Nota.Nombre)" }
  $vecinas = foreach ($o in $orden) { Get-Enlaces $o.Nota }
  $vecinas = $vecinas | ForEach-Object { "$($_.Vault)/$($_.Nombre)" } | Where-Object { $_ -notin $mostradas } | Sort-Object -Unique
  if ($vecinas) { "Notas vecinas (enlazadas desde los resultados): $($vecinas -join ', ')" }
}

# ---------- comandos ----------

$Comandos = 'listar', 'leer', 'backlinks', 'todos', 'vencidos', 'rotos', 'huerfanas', 'ayuda'
$cmd = if ($Entrada -and $Entrada[0] -in $Comandos) { $Entrada[0] } else { 'pregunta' }
$Arg = if ($cmd -eq 'pregunta') { $Entrada -join ' ' } else { ($Entrada | Select-Object -Skip 1) -join ' ' }
if ($cmd -eq 'pregunta' -and -not $Arg) { $cmd = 'ayuda' }

switch ($cmd) {
  'pregunta' { Search-Pregunta $Arg }
  'listar' {
    "{0,-8} {1,-48} {2,-10} {3}" -f 'VAULT', 'NOTA', 'TIPO', 'ACTUALIZADO'
    Get-Notas | Sort-Object Vault, Ruta | ForEach-Object { Write-Fila $_ }
  }
  'leer' { Find-Nota $Arg | ForEach-Object { "===== $($_.Vault)/$($_.Ruta)"; $_.Texto } }
  'backlinks' {
    $obj = Find-Nota $Arg | Select-Object -First 1
    $Vaults = 'negocio', 'tecnica'
    Get-Notas | Where-Object {
      Get-Enlaces $_ | Where-Object { $_.Nombre -eq $obj.Nombre -and $_.Vault -eq $obj.Vault }
    } | ForEach-Object { Write-Fila $_ }
  }
  'todos' {
    Get-Notas | ForEach-Object {
      $n = $_
      Select-String -Path $n.Archivo -Pattern 'TODO' -CaseSensitive | ForEach-Object {
        "{0}/{1}:{2}: {3}" -f $n.Vault, $n.Ruta, $_.LineNumber, $_.Line.Trim()
      }
    }
  }
  'vencidos' {
    $limite = (Get-Date).AddDays(-$Dias)
    Get-Notas | Where-Object {
      $f = [datetime]::MinValue
      -not [datetime]::TryParse($_.Actualizado, [ref]$f) -or $f -lt $limite
    } | ForEach-Object { Write-Fila $_ }
  }
  'rotos' {
    $Vaults = 'negocio', 'tecnica'
    $todas = @(Get-Notas)
    $rotos = foreach ($n in $todas) {
      foreach ($e in Get-Enlaces $n) {
        $ok = if ($e.Tipo -eq 'wikilink') {
          $todas | Where-Object { $_.Vault -eq $n.Vault -and $_.Nombre -eq $e.Nombre }
        } else {
          Test-Path (Join-Path (Join-Path $Raiz $e.Vault) ($e.Ruta + '.md'))
        }
        if (-not $ok) { "{0}/{1} -> {2} ({3}, vault {4})" -f $n.Vault, $n.Ruta, $e.Nombre, $e.Tipo, $e.Vault }
      }
    }
    if ($rotos) { $rotos; exit 1 } else { 'Sin enlaces rotos.' }
  }
  'huerfanas' {
    $Vaults = 'negocio', 'tecnica'
    $todas = @(Get-Notas)
    $destinos = $todas | ForEach-Object { Get-Enlaces $_ } | ForEach-Object { "$($_.Vault)/$($_.Nombre)" }
    $todas | Where-Object { "$($_.Vault)/$($_.Nombre)" -notin $destinos } | ForEach-Object { Write-Fila $_ }
  }
  default {
@'
Uso normal (lo único que necesita un agente):
  buscar.ps1 "<pregunta o palabras clave>" [-Vault negocio|tecnica] [-Top N]

Mantenimiento:
  listar              Lista las notas
  leer <nota>         Muestra una nota completa
  backlinks <nota>    Qué notas la enlazan (incluye la otra vault)
  todos               Líneas con TODO
  vencidos [-Dias N]  Notas sin actualizar hace más de N días
  rotos               Enlaces rotos (exit 1 si hay)
  huerfanas           Notas que nadie enlaza
'@
  }
}
