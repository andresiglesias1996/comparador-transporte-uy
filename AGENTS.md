# AGENTS.md

Punto de entrada para cualquier agente (Claude Code, Copilot, Codex, etc.) que trabaje en este repo.
Léelo completo antes de hacer cualquier tarea.

## Qué es este proyecto

Una **web para personas en Uruguay que compara medios de transporte** para sus recorridos habituales
y muestra si es viable cada opción, con foco en el auto eléctrico.

Medios que compara: auto eléctrico, auto a nafta usado, auto a nafta nuevo, ómnibus, bicicleta,
bicicleta eléctrica, monopatín eléctrico y moto.

La persona ingresa sus recorridos (por ejemplo casa–trabajo) y su situación; la web calcula distancias y tiempos
por medio, considera ciclovías, costos y otros factores, y muestra una comparación con una recomendación explicada.

### El negocio es en Uruguay

Todo dato, precio, tarifa o norma que use el proyecto es el de Uruguay:

| Tema | En Uruguay |
| --- | --- |
| Moneda | UYU; los autos suelen cotizarse en USD |
| Nafta | Precios publicados por URSEA / ANCAP |
| Electricidad y carga pública | UTE (planes simple, doble y triple horario; red de cargadores) |
| Transporte público | Ómnibus: STM en Montevideo y sistemas de cada departamento |
| Impuestos a la compra | IMESI (DGI), IVA, aranceles |
| Patente | SUCIVE e intendencias |
| Normativa | IMPO, MIEM |

No uses datos de otros países (Argentina, Brasil, Europa) salvo que se pida comparar, y en ese caso aclaralo.
Más detalle en la nota `proyecto` de la vault negocio.

## Base de conocimiento: dos vaults de Obsidian

| Vault | Carpeta | Qué tiene | Nota de inicio |
| --- | --- | --- | --- |
| negocio | `vaults/negocio/` | Proyecto, factores, perfiles, reglas de cálculo, glosario, fuentes y valores | `inicio-negocio` |
| tecnica | `vaults/tecnica/` | Arquitectura, convenciones, decisiones, testing, roles de agentes y playbooks | `inicio-tecnica` |

## Cómo buscar

Skill **`buscar-conocimiento`**. Pasale la pregunta tal cual; devuelve las notas más relevantes:

```powershell
pwsh -NoProfile -File .claude/skills/buscar-conocimiento/buscar.ps1 "<tu pregunta>"
```

## Cómo investigar algo nuevo

Orden: **primero buscar en la base; si no está, investigar.** Nunca completar de memoria.

Skill **`investigar`**: lanza 3 agentes `investigador` (Haiku) en paralelo, cada uno por un camino distinto
(oficial, datos, práctica). Cada uno documenta sus fuentes en `vaults/<vault>/investigaciones/`
y después se escribe una nota de síntesis.

## Flujo de trabajo: issue → SPEC → desarrollo → wiki

Todo cambio sigue tres fases, con aprobación humana entre cada una (ver ADR `0007-flujo-spec-wiki-agentes`).
**Las skills son la entrada**; el chat principal lanza agentes en segundo plano cuando hace falta.

| Fase | Skill | Quién trabaja | Produce | Aprueba |
| --- | --- | --- | --- | --- |
| 1 · Planificación | `especificar` | Chat principal, conversando con la persona | Issue preparado + SPEC en `specs/active/` | La persona: SPEC `aprobada` + etiqueta `estado:aprobado` |
| 2 · Desarrollo | `desarrollar` | Agente `desarrollador` en segundo plano (worktree) | Código, tests, rama y PR con `SPEC-NNN` y `Refs #N` | — |
| 2b · Validación de tests | `validar-tests` | Chat principal (+ parte automática en CI); nunca el desarrollador | Informe `aprobado` / `rechazado` / `requiere-revision` en `specs/validaciones/` | La persona decide los `requiere-revision`, revisa y mergea el PR |
| 3 · Documentación | `documentar-cambios` | GitHub Action `documentar`, al mergear | Vaults actualizadas, SPEC archivada, PR de docs con `Closes #N` | La persona revisa y mergea el PR de docs |

Estados del issue (etiquetas): `estado:inicial` → `estado:preparado` → `estado:aprobado`. El issue se cierra con el PR de documentación.

**Trazabilidad obligatoria:** cada issue termina con un comentario `## Trazabilidad` (y la misma tabla en la SPEC archivada) que lo relaciona con
su SPEC, PR de implementación, PR de documentación, tests, ADR y páginas de la wiki modificadas. Lo que no corresponde se marca "No aplica".

Dónde vive cada cosa (sin duplicar):

| Elemento | Ubicación | Función |
| --- | --- | --- |
| Necesidad | GitHub Issues | Trabajo pendiente |
| SPEC | `specs/active/` → `specs/archive/` | Lo que se acordó construir (registro histórico) |
| Código y tests | `apps/` (web y API) y `packages/` (motor y datos) | Lo que el sistema hace |
| Reglas de negocio | `vaults/negocio/` | Qué hace y qué reglas aplica |
| Arquitectura | `vaults/tecnica/` | Cómo funciona el software |
| Decisiones | `vaults/tecnica/decisiones/` | Por qué se eligió cada solución |

Las SPEC se manejan con `pwsh -NoProfile -File scripts/spec.ps1` (nueva, listar, estado, validar, archivar).
**Solo una persona aprueba una SPEC**; un agente nunca la pasa a `aprobada`.

## Reglas para agentes

- **No inventes datos.** Precios, tarifas, consumos y rendimientos salen de `valores-actuales`.
  Si un dato falta, dejalo como `pendiente` y avisá; nunca lo completes "de memoria".
- **Todo dato tiene procedencia y vigencia:** valor, contexto de aplicación, fuente, fecha de consulta, vigencia y estado de verificación
  (`verificado`, `secundario`, `aproximado`, `por-revalidar`, `pendiente`). Distinguí lo actual de lo histórico; no uses un valor
  `por-revalidar` o `pendiente` sin avisar. Formato en la nota `convenciones`.
- **Toda regla de cálculo vive en `reglas-calculo`.** Si el código y esa nota no coinciden, la nota manda: avisá la diferencia.
- **Formato Obsidian:** enlaces `[[nota]]` dentro de la vault y `obsidian://open?...` hacia la otra (ver `convenciones`).
- **Actualizá `actualizado:`** en cada nota que modifiques y corré `buscar.ps1 rotos` antes de terminar.
- **Un cambio en una regla de cálculo requiere un test** (ver `estrategia`).
- **Terminado = con evidencia.** Un cambio funcional no está terminado porque el código funcione: cada escenario del plan de pruebas
  de la SPEC tiene su test automatizado y su resultado registrado (ver la nota `estrategia`).
- **Controles obligatorios en cada PR** (ADR `0008-controles-obligatorios-pr`): Gitleaks, revisión de dependencias, CodeQL, lint, tests y
  validaciones del proyecto, actionlint sobre los workflows, con `main` protegida. Nunca escribas secretos en el código ni en notas (van en variables de entorno o secretos de GitHub).
  Si un control falla, se corrige la causa: no se desactiva el control ni se saltea el PR.
- **La wiki describe el sistema real.** Lo planificado vive en la SPEC; pasa a la wiki solo cuando está implementado.
- Escribí en español de Uruguay, claro y corto.
