<#
.SYNOPSIS
  Publica el informe del dogfooder (skill dogfood, ADR 0016). Lo usa la Action dogfood; no lee la web, solo el informe JSON.

  publish.ps1 -Mode pr      -Report dogfood-report.json -Pr <n>                  Comentario único en el PR (se actualiza)
  publish.ps1 -Mode prod    -Report dogfood-report.json [-Confirm dogfood-confirm.json] [-Assignee <login>]
                                                                                 Issues de los critical/high confirmados + issue de resumen
  publish.ps1 -Mode summary -Report dogfood-report.json                          Solo el resumen en Markdown (salida estándar)
  -RunUrl <url>  enlace a la corrida (capturas).  -DryRun  muestra los comandos gh sin ejecutarlos.
#>
param(
  [Parameter(Mandatory)][ValidateSet('pr', 'prod', 'summary')][string]$Mode,
  [Parameter(Mandatory)][string]$Report,
  [string]$Confirm,
  [string]$Pr,
  [string]$Assignee,
  [string]$RunUrl,
  [switch]$DryRun
)
$ErrorActionPreference = 'Stop'
[Console]::OutputEncoding = [Text.Encoding]::UTF8
$r = Get-Content $Report -Raw | ConvertFrom-Json
$findings = @($r.findings)
$orden = @{ critical = 0; high = 1; medium = 2; low = 3 }
$findings = @($findings | Sort-Object { $orden[$_.severity] })

function Invoke-Gh([string[]]$argumentos) {
  if ($DryRun) { "gh $($argumentos -join ' ')" | Write-Host; return '' }
  & gh @argumentos
  if ($LASTEXITCODE) { throw "gh falló: $($argumentos -join ' ')" }
}

function Get-Huella($f) { "$($f.page)|$($f.category)" }

function Format-Hallazgo($f) {
  $pasos = (@($f.steps) | ForEach-Object -Begin { $i = 0 } -Process { $i++; "$i. $_" }) -join "`n"
  @"
**$($f.title)** · ``$($f.severity)`` · $($f.category) · $($f.origin) · ``$($f.page)`` · $($f.viewport)

$pasos

- Esperado: $($f.expected)
- Pasó: $($f.actual)
- Evidencia: $($f.evidence)
"@
}

function Format-Resumen {
  $conteo = ($orden.Keys | Sort-Object { $orden[$_] } | ForEach-Object { $s = $_; "$s $(@($findings | Where-Object severity -eq $s).Count)" }) -join ' · '
  $logro = if ($r.goal_achieved) { 'sí' } else { 'no' }
  $intencion = if ($r.intent) { $r.intent } else { '(objetivo propio)' }
  $lineas = @(
    "**Usuario nuevo:** $($r.persona)"
    "**Intención:** $intencion · **¿Lo logró?** $logro"
    "**Primera impresión:** $($r.first_impression)"
    ''
    $r.summary
    ''
    "Hallazgos: $conteo"
  )
  if ($RunUrl) { $lineas += "Capturas: $RunUrl" }
  $lineas -join "`n"
}

switch ($Mode) {
  'summary' { Format-Resumen; $findings | ForEach-Object { ''; Format-Hallazgo $_ } }

  'pr' {
    if (-not $Pr) { throw 'Falta -Pr' }
    $cuerpo = @('<!-- dogfood -->', '## Alfred · dogfooding: un usuario nuevo probó este PR', '', (Format-Resumen))
    foreach ($f in $findings) { $cuerpo += ''; $cuerpo += (Format-Hallazgo $f) }
    $cuerpo += ''; $cuerpo += '_Alfred, el agente del repo (Claude Haiku, Action `dogfood`). Puede equivocarse: no bloquea el PR. Antes de corregir algo, reproducilo._'
    $archivo = New-TemporaryFile; [IO.File]::WriteAllText($archivo, ($cuerpo -join "`n"))
    $repo = $env:GH_REPO
    $id = if ($DryRun) { '' } else {
      gh api "repos/$repo/issues/$Pr/comments" --paginate --jq '.[] | select(.body | startswith("<!-- dogfood -->")) | .id' | Select-Object -Last 1
    }
    if ($id) { Invoke-Gh @('api', '-X', 'PATCH', "repos/$repo/issues/comments/$id", '-F', "body=@$archivo") | Out-Null; 'Comentario actualizado.' }
    else { Invoke-Gh @('pr', 'comment', $Pr, '--body-file', $archivo); 'Comentario creado.' }
    if ($DryRun) { Get-Content $archivo -Raw }
  }

  'prod' {
    $confirmados = @{}
    if ($Confirm -and (Test-Path $Confirm)) {
      foreach ($c in @((Get-Content $Confirm -Raw | ConvertFrom-Json).confirmed)) { if ($c.reproduced) { $confirmados[$c.title] = $true } }
    }
    $graves = @($findings | Where-Object { $_.severity -in 'critical', 'high' -and $confirmados[$_.title] })
    $resto = @($findings | Where-Object { $_ -notin $graves })
    $fecha = Get-Date -Format 'yyyy-MM-dd'

    foreach ($f in $graves) {
      $huella = Get-Huella $f
      $existente = if ($DryRun) { '' } else {
        gh issue list --label source:dogfood --state open --search "`"dogfood-fingerprint: $huella`" in:body" --json number --jq '.[0].number'
      }
      if ($existente) {
        Invoke-Gh @('issue', 'comment', $existente, '--body', "Se volvió a ver el $fecha (confirmado en una segunda corrida). $($f.actual) $RunUrl")
        "Issue #${existente}: comentado."
        continue
      }
      $cuerpo = @(
        'Encontrado por Alfred (el dogfooder) en producción y **confirmado en una segunda corrida** (skill `dogfood`, ADR 0016).'
        '', (Format-Hallazgo $f), ''
        "Usuario nuevo: $($r.persona)"
        $(if ($RunUrl) { "Capturas: $RunUrl" })
        '', "<!-- dogfood-fingerprint: $huella -->", "dogfood-fingerprint: $huella"
      ) -join "`n"
      $archivo = New-TemporaryFile; [IO.File]::WriteAllText($archivo, $cuerpo)
      $argumentos = @('issue', 'create', '--title', "[dogfood] $($f.title)", '--body-file', $archivo,
        '--label', 'type:bug,priority:high,source:dogfood,status:new')
      if ($Assignee) { $argumentos += @('--assignee', $Assignee) }
      Invoke-Gh $argumentos
      "Issue creado: $($f.title)"
    }

    # Resumen único: lo no confirmado y lo de severidad media o baja, para revisar sin ruido
    $titulo = 'Dogfood: hallazgos de producción para revisar'
    $cuerpo = @("Alfred (el dogfooder). Última corrida: $fecha. Se reemplaza en cada corrida; no son issues confirmados.", '', (Format-Resumen))
    foreach ($f in $resto) { $cuerpo += ''; $cuerpo += (Format-Hallazgo $f) }
    $archivo = New-TemporaryFile; [IO.File]::WriteAllText($archivo, ($cuerpo -join "`n"))
    $resumen = if ($DryRun) { '' } else {
      gh issue list --label source:dogfood --state open --search "`"$titulo`" in:title" --json number,title --jq ".[] | select(.title == `"$titulo`") | .number" | Select-Object -First 1
    }
    if ($resumen) { Invoke-Gh @('issue', 'edit', $resumen, '--body-file', $archivo); "Resumen #$resumen actualizado." }
    elseif ($resto.Count) { Invoke-Gh @('issue', 'create', '--title', $titulo, '--body-file', $archivo, '--label', 'source:dogfood'); 'Resumen creado.' }
    "Confirmados con issue: $($graves.Count) · para revisar: $($resto.Count)"
  }
}
