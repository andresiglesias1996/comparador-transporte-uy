<#
.SYNOPSIS
  Crea (o actualiza) en GitHub las etiquetas que usa el flujo issue → SPEC → desarrollo → wiki.
  Requiere gh autenticado y correrlo dentro del repo: pwsh -File scripts/crear-etiquetas.ps1
#>
$ErrorActionPreference = 'Stop'
$etiquetas = @(
  @{ n = 'estado:inicial';   c = 'd4c5f9'; d = 'Idea o problema, puede estar incompleto' }
  @{ n = 'estado:preparado'; c = 'fbca04'; d = 'Objetivo, alcance y criterios claros; SPEC en revisión' }
  @{ n = 'estado:aprobado';  c = '0e8a16'; d = 'Aprobado por una persona para desarrollo' }
  @{ n = 'documentacion';    c = '0075ca'; d = 'PR de documentación generado por la Action documentar' }
  @{ n = 'tipo:feature';     c = 'a2eeef'; d = 'Funcionalidad nueva' }
  @{ n = 'tipo:bug';         c = 'd73a4a'; d = 'Algo no funciona como debería' }
  @{ n = 'tipo:investigacion'; c = 'c5def5'; d = 'Investigación con fuentes' }
  @{ n = 'tipo:mejora-tecnica'; c = 'bfdadc'; d = 'Mejora técnica sin cambio funcional' }
  @{ n = 'tipo:documentacion'; c = '0075ca'; d = 'Cambio en la wiki' }
  @{ n = 'tipo:deuda-tecnica'; c = 'e99695'; d = 'Deuda técnica a eliminar' }
)
foreach ($e in $etiquetas) {
  gh label create $e.n --color $e.c --description $e.d --force
  "OK $($e.n)"
}
