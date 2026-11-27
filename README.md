# Comparador de medios de transporte (Uruguay)

Web que compara medios de transporte para los recorridos habituales de cada persona en Uruguay
(auto eléctrico, auto a nafta usado o nuevo, ómnibus, bici, bici eléctrica, monopatín eléctrico y moto)
y muestra la viabilidad y el costo de cada uno, con foco en si conviene un auto eléctrico.

## Estado

Etapa 0: base de conocimiento, investigaciones y flujo de trabajo armados. El código todavía no existe.

## Cómo se trabaja

Cada cambio sigue el flujo **issue → SPEC → desarrollo → wiki** (ver `vaults/tecnica/decisiones/0007-flujo-spec-wiki-agentes.md`):

1. **Planificación** (skill `especificar`, en el chat): preparamos el issue y la SPEC juntos. **Vos la aprobás:**
   `pwsh -NoProfile -File scripts/spec.ps1 estado SPEC-001 aprobada -Por <tu nombre>` y la etiqueta `estado:aprobado`.
2. **Desarrollo** (skill `desarrollar`): el chat lanza el agente `desarrollador` en segundo plano. **Vos revisás y mergeás el PR.**
3. **Documentación** (Action `documentar`, al mergear): actualiza la wiki con lo construido, archiva la SPEC y abre un PR de docs. **Vos lo mergeás y el issue se cierra.**

## Primera vez en GitHub

1. Subir el repo y agregar el secreto `ANTHROPIC_API_KEY` (lo usa la Action de documentación).
2. Etiquetas: `pwsh -File scripts/crear-etiquetas.ps1`.
3. En Settings → Security: activar Dependabot alerts, Dependabot security updates y el dependency graph.
4. Esperar a que corran una vez `ci` y `seguridad` (los checks tienen que existir antes de exigirlos).
5. Proteger `main` en Settings → Rules (o Branches): exigir PR, los checks obligatorios del ADR 0008, rama al día,
   conversaciones resueltas, sin force push ni borrado, y revisión humana.
   Si los agentes usan tu cuenta, leé "Revisión humana y agentes" en el ADR 0008 antes de exigir aprobaciones.

Controles obligatorios en cada PR: Gitleaks, revisión de dependencias, CodeQL, actionlint, lint, tests y validaciones (ADR 0008).

## Estructura

```
AGENTS.md                         ← entrada para agentes de IA
.github/
├── ISSUE_TEMPLATE/issue.yml      ← plantilla de issue (solo el objetivo es obligatorio)
├── pull_request_template.md      ← trazabilidad y evidencia de pruebas
├── dependabot.yml                ← actualizaciones de dependencias vulnerables
└── workflows/
    ├── ci.yml                    ← SPEC y wiki · Lint (ESLint, Prettier, tipos) · Tests (+ validar tests)
    ├── seguridad.yml             ← Gitleaks · actionlint · revisión de dependencias · CodeQL
    └── documentar.yml            ← al mergear: actualiza la wiki con Claude Code
.claude/
├── agents/                       ← trabajadores en segundo plano: desarrollador, investigador
└── skills/                       ← entradas a cada tarea
    ├── buscar-conocimiento/      ← buscar.ps1: le pasás la pregunta y devuelve notas
    ├── investigar/               ← lanza 3 investigadores Haiku
    ├── especificar/              ← de issue a SPEC, conversando
    ├── desarrollar/              ← lanza el desarrollador en segundo plano
    ├── testing/                  ← cómo diseñar, correr, mutar y mejorar tests (la usa el desarrollador)
    ├── validar-tests/            ← QA independiente: valida los tests contra el plan (validar.ps1)
    └── documentar-cambios/       ← de PR mergeado a wiki (la usa la Action)
scripts/
├── spec.ps1                      ← ciclo de vida de las SPEC (nueva, estado, validar, archivar)
└── crear-etiquetas.ps1           ← crea las etiquetas en GitHub
specs/
├── _plantilla.md
├── active/                       ← SPEC en curso
├── validaciones/                 ← informes de validación de tests
└── archive/                      ← SPEC implementadas (registro histórico)
apps/  packages/                   ← código (todavía vacío): web, API, motor y datos (ADR 0009)
testing.config.json               ← comandos y umbrales de tests, cobertura y mutation testing
eslint.config.js · .prettierrc.json · tsconfig.base.json · .editorconfig   ← lint, formato y TypeScript (ADR 0010)
vaults/
├── negocio/                      ← vault de Obsidian: el problema
│   ├── inicio-negocio.md
│   ├── proyecto · factores · perfiles-usuario · reglas-calculo · glosario
│   ├── datos/  (fuentes, valores-actuales)
│   └── _plantillas/nota.md
└── tecnica/                      ← vault de Obsidian: el software
    ├── inicio-tecnica.md
    ├── arquitectura · convenciones
    ├── decisiones/  testing/  agentes/
    └── _plantillas/nota.md
```

## Abrir en Obsidian

1. En Obsidian: **Abrir carpeta como vault** → `vaults/negocio`. Repetí con `vaults/tecnica`.
2. No renombres las vaults: los enlaces entre vaults usan los nombres `negocio` y `tecnica`.
3. Empezá por `inicio-negocio` o `inicio-tecnica`.

## Buscar desde la terminal

```powershell
pwsh -NoProfile -File .claude/skills/buscar-conocimiento/buscar.ps1 "cómo se calcula el costo por km"
pwsh -NoProfile -File .claude/skills/buscar-conocimiento/buscar.ps1 rotos
pwsh -NoProfile -File .claude/skills/buscar-conocimiento/buscar.ps1 ayuda
```

## Investigar un tema

En Claude Code: "investigá las tarifas de UTE para cargar un auto eléctrico en casa". La skill `investigar` lanza
3 agentes Haiku por caminos distintos y deja las notas con fuentes en `vaults/<vault>/investigaciones/`.

## Agregar una nota

1. Copiá `_plantillas/nota.md` de la vault que corresponda.
2. Completá las propiedades y enlazá con `[[otra-nota]]`.
3. Sumala a la nota de inicio de su vault y corré `buscar.ps1 rotos`.
