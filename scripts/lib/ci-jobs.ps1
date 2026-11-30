# Nombres de los jobs de los workflows de GitHub Actions (jobs.<id>.name), compartido por spec.ps1 y validate-tests.
# Lee `jobs.<id>.name` de cada workflow sin depender de una sangría fija: el `name:` que está al nivel de las propiedades del job
# (no los de los pasos). Los nombres con expresiones de GitHub (`${{ }}`) no se pueden nombrar en una SPEC y se ignoran.
function Get-NombresJobs([string]$yaml) {
  $enJobs = $false; $sangJob = -1; $sangProp = -1
  foreach ($l in $yaml -split '\r?\n') {
    if ($l -match '^\s*(#|$)') { continue }
    $sang = $l.Length - $l.TrimStart().Length
    if ($l -match '^jobs:\s*$') { $enJobs = $true; $sangJob = -1; continue }
    if (-not $enJobs) { continue }
    if ($sang -eq 0) { $enJobs = $false; continue }
    if ($sangJob -lt 0) { $sangJob = $sang }
    if ($sang -eq $sangJob) { $sangProp = -1; continue }            # nueva clave de job
    if ($sangProp -lt 0) { $sangProp = $sang }                     # primera propiedad del job: fija su sangría
    if ($sang -eq $sangProp -and $l -match '^\s*name:\s*["'']?([^"''\r\n#]+?)["'']?\s*$' -and $Matches[1] -notmatch '\$\{\{') { $Matches[1].Trim() }
  }
}

function Get-ChecksCi([string]$raiz) {
  @(Get-ChildItem (Join-Path $raiz '.github/workflows') -Include *.yml, *.yaml -Recurse -ErrorAction SilentlyContinue |
    ForEach-Object { Get-NombresJobs ([IO.File]::ReadAllText($_.FullName)) } | Where-Object { $_ } | Select-Object -Unique)
}
