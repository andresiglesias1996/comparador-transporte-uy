<#
.SYNOPSIS
  Publica la revisión de Alfred en un PR, como Copilot: un resumen corto (un comentario que se actualiza en cada push) y una review
  de tipo "comentario" con un comentario por hallazgo en su línea. Lo corre el job "publicar" de la Action review (ADR 0015).
.DESCRIPTION
  - Un hallazgo va en su línea solo si esa línea está en el diff del PR (GitHub no acepta otras); si no, va en el resumen.
  - Un hallazgo ya publicado en un push anterior (misma ruta y título) no se repite.
  - Con -DryRun solo lee de GitHub y muestra lo que publicaría.
  Requiere gh autenticado (GH_TOKEN) y GH_REPO.
#>
param(
  [Parameter(Mandatory)] [int] $Pr,
  [string] $Summary = 'review-comment.md',
  [string] $Findings = 'review-findings.json',
  [string] $RunUrl = '',
  [switch] $DryRun
)
$ErrorActionPreference = 'Stop'
$repo = $env:GH_REPO
if (-not $repo) { throw 'Falta GH_REPO (owner/repo).' }
$marca = '<!-- review-pr -->'
$etiqueta = @{ high = 'alta'; medium = 'media'; low = 'baja' }

function Invoke-Gh([string[]] $Arguments) {
  $salida = & gh @Arguments
  if ($LASTEXITCODE -ne 0) { throw "gh $($Arguments -join ' ') falló" }
  $salida
}

function Get-Huella([string] $Path, [string] $Title) {
  $bytes = [Text.Encoding]::UTF8.GetBytes("$Path|$($Title.Trim().ToLowerInvariant())")
  ([BitConverter]::ToString([Security.Cryptography.SHA1]::HashData($bytes)) -replace '-', '').Substring(0, 12).ToLowerInvariant()
}

# Líneas del lado derecho (versión del PR) que aparecen en el diff de cada archivo: solo ahí se puede comentar.
function Get-LineasDelDiff {
  $mapa = @{}
  $archivos = Invoke-Gh @('api', "repos/$repo/pulls/$Pr/files", '--paginate', '--jq', '.[] | {filename, patch}') |
    ForEach-Object { $_ | ConvertFrom-Json }
  foreach ($a in $archivos) {
    $lineas = [Collections.Generic.HashSet[int]]::new()
    $actual = 0
    foreach ($l in (($a.patch ?? '') -split "`n")) {
      if ($l -match '^@@ -\d+(?:,\d+)? \+(\d+)(?:,\d+)? @@') { $actual = [int]$Matches[1]; continue }
      if ($l.StartsWith('-') -or $l.StartsWith('\')) { continue }
      if ($actual -gt 0) { [void]$lineas.Add($actual); $actual++ }
    }
    $mapa[$a.filename] = $lineas
  }
  $mapa
}

# --- Datos de entrada ---
if (-not (Test-Path $Summary) -or -not (Get-Content $Summary -Raw).Trim()) { Write-Warning "Claude no generó $Summary."; exit 0 }
$resumen = (Get-Content $Summary -Raw).Trim()
$hallazgos = @()
if (Test-Path $Findings) {
  try { $hallazgos = @(Get-Content $Findings -Raw | ConvertFrom-Json) } catch { Write-Warning "$Findings no es JSON válido: se ignora." }
}
$hallazgos = @($hallazgos | Where-Object { $_.title -and $_.body } | Select-Object -First 10)

$sha = Invoke-Gh @('api', "repos/$repo/pulls/$Pr", '--jq', '.head.sha')
$diff = Get-LineasDelDiff
$publicadas = @(Invoke-Gh @('api', "repos/$repo/pulls/$Pr/comments", '--paginate', '--jq', '.[].body') |
  Select-String -Pattern 'alfred:fp:([0-9a-f]{12})' -AllMatches | ForEach-Object { $_.Matches.Groups[1].Value })

# --- Clasificar los hallazgos ---
$enLinea = @(); $generales = @(); $repetidos = 0
foreach ($h in $hallazgos) {
  $sev = if ($etiqueta.ContainsKey("$($h.severity)")) { "$($h.severity)" } else { 'low' }
  $huella = Get-Huella "$($h.path)" "$($h.title)"
  if ($publicadas -contains $huella) { $repetidos++; continue }
  $texto = "**[$($etiqueta[$sev])] $($h.title)**`n`n$($h.body)`n`n<!-- alfred:fp:$huella -->"
  $linea = $h.line -as [int]
  if ($h.path -and $linea -and $diff.ContainsKey("$($h.path)") -and $diff["$($h.path)"].Contains($linea)) {
    $enLinea += [ordered]@{ path = "$($h.path)"; line = $linea; side = 'RIGHT'; body = $texto }
  } else {
    $donde = if ($h.path) { " (``$($h.path)$(if ($linea) { ":$linea" })``)" } else { '' }
    $generales += "- **[$($etiqueta[$sev])] $($h.title)**$donde. $($h.body)"
  }
}
# Sin hallazgos, Group-Object -AsHashTable devuelve $null: se cuenta sin él.
$severidades = @($hallazgos | ForEach-Object { if ($etiqueta.ContainsKey("$($_.severity)")) { "$($_.severity)" } else { 'low' } })
$porSeveridad = ('high', 'medium', 'low' | ForEach-Object { $s = $_; "$(@($severidades | Where-Object { $_ -eq $s }).Count) $($etiqueta[$s])" }) -join ', '

# --- Resumen (un comentario que se actualiza) ---
$partes = @($marca, $resumen, '', '### Hallazgos')
if (-not $hallazgos.Count) { $partes += 'Ninguno.' }
else {
  $partes += "$($hallazgos.Count) en total ($porSeveridad)."
  if ($enLinea.Count) { $partes += "$($enLinea.Count) nuevos en este push, cada uno comentado en su línea: respondé y resolvé en su hilo." }
  if ($repetidos) { $partes += "$repetidos ya comentados en un push anterior (siguen en sus hilos)." }
  if ($generales.Count) { $partes += ''; $partes += 'Sin línea propia en el diff:'; $partes += $generales }
}
$partes += ''; $partes += "_Alfred, el agente del repo (Claude, Action ``review``). No aprueba ni reemplaza la revisión de una persona._$(if ($RunUrl) { " [Corrida]($RunUrl)" })"
$cuerpo = $partes -join "`n"

$review = [ordered]@{
  commit_id = $sha
  event     = 'COMMENT'
  body      = "Alfred: $($enLinea.Count) hallazgo(s) nuevo(s) en este push. El resumen está en el comentario de Alfred del PR."
  comments  = $enLinea
}

if ($DryRun) {
  "=== Resumen (comentario) ==="; $cuerpo
  "=== Review: $($enLinea.Count) comentario(s) en línea, $($generales.Count) en el resumen, $repetidos repetido(s) ==="
  $enLinea | ForEach-Object { "- $($_.path):$($_.line) · $(($_.body -split "`n")[0])" }
  exit 0
}

$archivo = New-TemporaryFile
[IO.File]::WriteAllText($archivo, $cuerpo)
$id = Invoke-Gh @('api', "repos/$repo/issues/$Pr/comments", '--paginate', '--jq', ".[] | select(.body | startswith(`"$marca`")) | .id") |
  Select-Object -Last 1
if ($id) { Invoke-Gh @('api', '-X', 'PATCH', "repos/$repo/issues/comments/$id", '-F', "body=@$archivo") | Out-Null; 'Resumen actualizado.' }
else { Invoke-Gh @('pr', 'comment', "$Pr", '--repo', $repo, '--body-file', $archivo) | Out-Null; 'Resumen publicado.' }

if ($enLinea.Count) {
  $json = New-TemporaryFile
  [IO.File]::WriteAllText($json, ($review | ConvertTo-Json -Depth 5))
  Invoke-Gh @('api', '-X', 'POST', "repos/$repo/pulls/$Pr/reviews", '--input', $json) | Out-Null
  "Review publicada con $($enLinea.Count) comentario(s) en línea."
} else { 'Sin hallazgos nuevos en línea: no se publica review.' }
