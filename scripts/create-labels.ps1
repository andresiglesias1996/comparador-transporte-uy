<#
.SYNOPSIS
  Crea (o actualiza) en GitHub las etiquetas de tipo, prioridad y origen de los issues.
  Requiere gh autenticado y correrlo dentro del repo: pwsh -File scripts/create-labels.ps1
#>
$ErrorActionPreference = 'Stop'
$etiquetas = @(
  @{ n = 'type:feature';     c = 'a2eeef'; d = 'Funcionalidad nueva' }
  @{ n = 'type:bug';         c = 'd73a4a'; d = 'Algo no funciona como debería' }
  @{ n = 'type:research'; c = 'c5def5'; d = 'Investigación con fuentes' }
  @{ n = 'type:tech-improvement'; c = 'bfdadc'; d = 'Mejora técnica sin cambio funcional' }
  @{ n = 'type:docs'; c = '0075ca'; d = 'Cambio en la wiki' }
  @{ n = 'type:tech-debt'; c = 'e99695'; d = 'Deuda técnica a eliminar' }
  @{ n = 'priority:high';   c = 'b60205'; d = 'Prioridad alta: se atiende primero' }
  @{ n = 'priority:medium'; c = 'fbca04'; d = 'Prioridad media' }
  @{ n = 'priority:low';    c = 'c2e0c6'; d = 'Prioridad baja' }
  @{ n = 'source:dogfood';  c = '5319e7'; d = 'Encontrado por el dogfooder (skill dogfood)' }
)
foreach ($e in $etiquetas) {
  gh label create $e.n --color $e.c --description $e.d --force
  "OK $($e.n)"
}
