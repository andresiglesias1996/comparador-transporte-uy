# Comparador de medios de transporte (Uruguay)

Web que compara medios de transporte para los recorridos habituales de cada persona en Uruguay
(auto eléctrico, auto a nafta usado o nuevo, ómnibus, bici, bici eléctrica, monopatín eléctrico y moto)
y muestra la viabilidad y el costo de cada uno, con foco en si conviene un auto eléctrico.

## Estado

Etapa 0: el esqueleto del monorepo y el flujo de trabajo están armados; las vaults están vacías por ahora.

## Cómo se trabaja

Todo cambio empieza con un issue. La sesión te guía y se frena solo donde decidís vos:

1. **Camino** (skill `start-change`): si es un bug, primero lo diagnostica. Propone el tamaño con la evidencia del código:
   **chico** (un camino evidente: rama y PR), **mediano** (SPEC y desarrollo con TDD) o **grande** (SPEC con plan de trabajo, por tareas
   y un PR por fase).
2. **Planificación** (skill `specify`, mediano y grande): acordamos los requisitos y lo que queda afuera, investigamos, diseñamos
   juntos (con un prototipo interactivo si hay pantallas) y un agente verifica el diseño contra el código. **Vos la aprobás
   comentando "Aprobada" en el issue** (queda el registro) y pedís el desarrollo en la sesión.
3. **Desarrollo** (skill `develop`): un subagente escribe los tests y otro implementa, en segundo plano. La sesión principal revisa
   el resultado contra la SPEC, actualiza la wiki y el `DESIGN.md` en la misma rama y abre el PR.
4. **PR:** Alfred lo revisa y la sesión te trae cada hallazgo para aplicar o descartar. **Vos lo mergeás** y el issue se cierra solo.

## Primera vez en GitHub

1. Subir el repo y crear en Settings → Secrets and variables → Actions:
   - para Claude (`review` y `dogfood` corren `claude -p`), uno de los dos:
     - `CLAUDE_CODE_OAUTH_TOKEN`: token de tu suscripción Pro o Max, generado con `claude setup-token`. Gasta el cupo del plan;
     - `ANTHROPIC_API_KEY`: clave de la API (console.anthropic.com), que se paga aparte según el uso. Si están los dos, se usa el token;
   - variable `PROD_URL` para el dogfooder (y opcionales `DOGFOOD_ASSIGNEE` y `CLAUDE_CODE_VERSION`).
   En Settings → Actions → General: "Workflow permissions" en **solo lectura** y sin "Allow GitHub Actions to create and approve pull requests":
   cada job pide lo que necesita.
2. Etiquetas: `pwsh -File scripts/create-labels.ps1`.
3. En Settings → Security: activar Dependabot alerts, Dependabot security updates y el dependency graph.
4. Crear la rama `develop` desde `main` (git flow). `main` sigue siendo la rama principal.
5. Esperar a que corran una vez `ci` y `security` (los checks tienen que existir antes de exigirlos).
6. Proteger `main` y `develop` en Settings → Rules (o Branches), con las mismas reglas: exigir PR, los checks obligatorios (los jobs de `ci` y `security`), rama al día,
   conversaciones resueltas, sin force push ni borrado, y revisión humana.

Controles obligatorios en cada PR: Gitleaks, revisión de dependencias, CodeQL, actionlint, lint (con los enlaces de la wiki) y tests.

## Estructura

```
AGENTS.md                         ← entrada para agentes de IA
CONTRIBUTING.md                   ← cómo se agrega algo al repo: git flow, ramas, commits y lo que hace la persona
.github/
├── ISSUE_TEMPLATE/issue.yml      ← plantilla de issue (solo el objetivo es obligatorio)
├── pull_request_template.md      ← trazabilidad y evidencia de pruebas
├── dependabot.yml                ← actualizaciones de dependencias vulnerables (PR a develop)
└── workflows/
    ├── ci.yml                    ← Lint (enlaces de la wiki, ESLint, Prettier, tipos) · Tests (unit, screen, e2e…)
    ├── security.yml              ← Gitleaks · actionlint · revisión de dependencias · CodeQL
    ├── review.yml                ← Claude comenta cada PR: qué cambia y qué prueban los tests (no bloquea)
    ├── dogfood.yml               ← un usuario nuevo (Haiku) prueba la web: PR, producción y a mano
    └── close-issues.yml          ← al mergear en develop, cierra los issues del PR (Closes #N)
.claude/
├── agents/                       ← subagentes de los trabajos en segundo plano (tests, desarrollo, diseño, investigación)
└── skills/                       ← las instrucciones de cada tarea
    ├── start-change/             ← issue, diagnóstico de bugs y tamaño del cambio (chico, mediano o grande)
    ├── issues/                   ← buscar, crear, actualizar y cerrar issues (con su plantilla)
    ├── open-pr/                  ← abre el PR como lo espera el repo
    ├── search-knowledge/         ← search.ps1: le pasás la pregunta y devuelve notas
    ├── research/                 ← lanza 3 investigadores Haiku
    ├── specify/                  ← diseña el cambio conversando y arma la SPEC por rondas (plantillas de SPEC y de plan)
    ├── design-screens/           ← estados y transiciones + un prototipo interactivo que sigue el DESIGN.md
    ├── develop/                  ← TDD: trabajo de tests (rojo) y después desarrollo (verde); por tareas en los grandes
    ├── testing/                  ← cómo diseñar, escribir, mutar y mejorar tests (la sigue el trabajo de tests)
    ├── review-pr/                ← la usa la Action review para comentar cada PR
    └── dogfood/                  ← usuario nuevo con Playwright CLI: local, PR y producción (publish.ps1 publica)
scripts/
└── create-labels.ps1             ← crea las etiquetas de tipo, prioridad y origen en GitHub
specs/                            ← registro de cada cambio mediano o grande (SPEC-NNN-<slug>/spec.md y plan.md)
DESIGN.md                         ← sistema visual de la web (todavía no existe: es un cambio propio)
apps/  packages/                  ← código: web, motor y datos (la API todavía no existe)
testing.config.json               ← comandos y umbrales de tests, E2E, cobertura y mutation testing
eslint.config.js · .prettierrc.json · tsconfig.base.json · .editorconfig   ← lint, formato y TypeScript
vaults/
├── business/                     ← vault de Obsidian: el problema
│   └── _templates/note.md
└── technical/                    ← vault de Obsidian: el software
    └── _templates/note.md
```

## Abrir en Obsidian

1. En Obsidian: **Abrir carpeta como vault** → `vaults/business`. Repetí con `vaults/technical`.
2. No renombres las vaults: los enlaces entre vaults usan los nombres `business` y `technical`.

## Buscar desde la terminal

```powershell
pwsh -NoProfile -File .claude/skills/search-knowledge/search.ps1 "cómo se calcula el costo por km"
pwsh -NoProfile -File .claude/skills/search-knowledge/search.ps1 broken
pwsh -NoProfile -File .claude/skills/search-knowledge/search.ps1 ayuda
```

## Investigar un tema

En Claude Code: "investigá las tarifas de UTE para cargar un auto eléctrico en casa". La skill `research` lanza
3 trabajos Haiku en segundo plano por caminos distintos y deja las notas con fuentes en `vaults/<vault>/research/`.

## Agregar una nota

1. Copiá `_templates/note.md` de la vault que corresponda.
2. Completá las propiedades y enlazá con `[[otra-nota]]`.
3. Sumala a la nota de inicio de su vault y corré `search.ps1 broken`.
