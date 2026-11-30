# Comparador de medios de transporte (Uruguay)

Web que compara medios de transporte para los recorridos habituales de cada persona en Uruguay
(auto eléctrico, auto a nafta usado o nuevo, ómnibus, bici, bici eléctrica, monopatín eléctrico y moto)
y muestra la viabilidad y el costo de cada uno, con foco en si conviene un auto eléctrico.

## Estado

Etapa 0: base de conocimiento, investigaciones y flujo de trabajo armados. El código todavía no existe.

## Cómo se trabaja

Cada cambio sigue el flujo **issue → SPEC → desarrollo → wiki** (ver `vaults/technical/decisions/0007-spec-wiki-agents-flow.md`):

1. **Planificación** (skill `specify`, en el chat): preparamos el issue y la SPEC juntos. **Vos la aprobás:**
   `pwsh -NoProfile -File scripts/spec.ps1 status SPEC-001 aprobada -By <tu nombre>` y la etiqueta `status:approved`.
2. **Desarrollo** (skill `develop`): la skill lanza el desarrollo en segundo plano. **Vos revisás y mergeás el PR.**
3. **Documentación** (Action `document`, al mergear): actualiza la wiki con lo construido, archiva la SPEC y abre un PR de docs. **Vos lo mergeás y el issue se cierra.**

## Primera vez en GitHub

1. Subir el repo y crear en Settings → Secrets and variables → Actions:
   - para Claude (`review`, `dogfood` y `document` corren `claude -p`), uno de los dos:
     - `CLAUDE_CODE_OAUTH_TOKEN`: token de tu suscripción Pro o Max, generado con `claude setup-token`. Gasta el cupo del plan;
     - `ANTHROPIC_API_KEY`: clave de la API (console.anthropic.com), que se paga aparte según el uso. Si están los dos, se usa el token;
   - secreto `DOCS_PR_TOKEN`: token de grano fino solo para este repo, con Contents y Pull requests de lectura y escritura e Issues de escritura.
     Con él `document` abre el PR de documentación, y ese PR dispara el CI (con el token por defecto no lo haría);
   - variable `PROD_URL` para el dogfooder (y opcionales `DOGFOOD_ASSIGNEE` y `CLAUDE_CODE_VERSION`).
   En Settings → Actions → General: "Workflow permissions" en **solo lectura** y sin "Allow GitHub Actions to create and approve pull requests":
   cada job pide lo que necesita.
2. Etiquetas: `pwsh -File scripts/create-labels.ps1`.
3. En Settings → Security: activar Dependabot alerts, Dependabot security updates y el dependency graph.
4. Crear la rama `develop` desde `main` (git flow, ADR 0013). `main` sigue siendo la rama principal.
5. Esperar a que corran una vez `ci` y `security` (los checks tienen que existir antes de exigirlos).
6. Proteger `main` y `develop` en Settings → Rules (o Branches), con las mismas reglas: exigir PR, los checks obligatorios del ADR 0008, rama al día,
   conversaciones resueltas, sin force push ni borrado, y revisión humana.
   Si los agentes usan tu cuenta, leé "Revisión humana y agentes" en el ADR 0008 antes de exigir aprobaciones.

Controles obligatorios en cada PR: Gitleaks, revisión de dependencias, CodeQL, actionlint, lint, tests y validaciones (ADR 0008).

## Estructura

```
AGENTS.md                         ← entrada para agentes de IA
CONTRIBUTING.md                   ← cómo se agrega algo al repo: git flow, ramas, commits y lo que hace la persona
.github/
├── ISSUE_TEMPLATE/issue.yml      ← plantilla de issue (solo el objetivo es obligatorio)
├── pull_request_template.md      ← trazabilidad y evidencia de pruebas
├── dependabot.yml                ← actualizaciones de dependencias vulnerables (PR a develop)
└── workflows/
    ├── ci.yml                    ← SPEC y wiki · Lint (ESLint, Prettier, tipos) · Tests (unit, screen, e2e… + validación y TDD)
    ├── security.yml              ← Gitleaks · actionlint · revisión de dependencias · CodeQL
    ├── review.yml                ← Claude comenta cada PR: qué cambia y qué prueban los tests (no bloquea)
    ├── dogfood.yml               ← un usuario nuevo (Haiku) prueba la web: PR, producción y a mano
    └── document.yml              ← al mergear en develop: documenta la implementación final y cierra el issue
.claude/
└── skills/                       ← todo es una skill; las que trabajan en segundo plano traen sus instrucciones
    ├── search-knowledge/         ← search.ps1: le pasás la pregunta y devuelve notas
    ├── research/                 ← lanza 3 investigadores Haiku
    ├── specify/                  ← de issue a SPEC, por versiones, conversando
    ├── design-screens/           ← brief + 2 o 3 prototipos alternativos en paralelo; se elige uno
    ├── develop/                  ← TDD: trabajo de tests (rojo) y después desarrollo (verde)
    ├── testing/                  ← cómo diseñar, escribir, mutar y mejorar tests (la sigue el trabajo de tests)
    ├── validate-tests/           ← QA independiente: valida los tests contra el plan (validate.ps1)
    ├── review-pr/                ← la usa la Action review para comentar cada PR
    ├── dogfood/                  ← usuario nuevo con Playwright CLI: local, PR y producción (publish.ps1 publica)
    └── document-changes/         ← de PR mergeado a wiki (la usa la Action document)
scripts/
├── spec.ps1                      ← ciclo de vida de las SPEC (new, list, status, validate, archive)
└── create-labels.ps1             ← crea las etiquetas en GitHub
specs/
├── _template.md
├── active/                       ← SPEC en curso (viva solo durante su PR)
├── validations/                  ← informes de validación de tests
└── archive/                      ← SPEC implementadas (registro histórico, no se edita)
apps/  packages/                  ← código (todavía vacío): web, API, motor y datos (ADR 0009)
testing.config.json               ← comandos y umbrales de tests, E2E, cobertura y mutation testing
eslint.config.js · .prettierrc.json · tsconfig.base.json · .editorconfig   ← lint, formato y TypeScript (ADR 0010)
vaults/
├── business/                     ← vault de Obsidian: el problema
│   ├── business-home.md
│   ├── project · factors · user-profiles · calculation-rules · glossary
│   ├── data/  (sources, current-values)
│   └── _templates/note.md
└── technical/                    ← vault de Obsidian: el software
    ├── technical-home.md
    ├── architecture · conventions · ui-design
    ├── decisions/  testing/  agents/
    └── _templates/note.md
```

## Abrir en Obsidian

1. En Obsidian: **Abrir carpeta como vault** → `vaults/business`. Repetí con `vaults/technical`.
2. No renombres las vaults: los enlaces entre vaults usan los nombres `business` y `technical`.
3. Empezá por `business-home` o `technical-home`.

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
