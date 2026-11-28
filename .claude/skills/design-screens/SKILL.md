---
name: design-screens
description: Diseña las pantallas de una SPEC que toca la interfaz. Primero acuerda con la persona un brief (historia de usuario, qué hace, qué ve, datos, capacidades y criterios de éxito); después lanza en segundo plano 2 o 3 prototipos React en paralelo, cada uno con una forma distinta de hacer la tarea (arquitectura, jerarquía, navegación, interacción, densidad), los compara contra los criterios, registra la elegida y lleva a la SPEC lo que la persona descubre al verlas. Usala dentro de specify, a partir de la versión 1 de la SPEC, cuando un cambio tenga pantallas.
---

# Diseñar pantallas

La usás en tu sesión principal, **dentro de `specify`** (paso 9), para toda SPEC que cree o cambie pantallas (ADR 0012 de la vault técnica).
Parte de la **versión 1 de la SPEC**, la que escribiste con la persona: no hace falta que esté completa. Ver las pantallas es la forma
más rápida de encontrar lo que le falta, y eso vuelve a la SPEC antes de aprobarla.
El armado de cada prototipo corre en **segundo plano**, con su propio contexto, y sigue [worker.md](worker.md).
A tu sesión vuelven solo los resúmenes y las rutas; no edites prototipos vos, así el contexto de la sesión no se llena de código.

La idea: **no se elige un diseño, se comparan formas de hacer la tarea.** Las alternativas difieren en cómo la persona logra su objetivo,
nunca en colores ni estilo (eso lo fija el sistema de diseño, nota `ui-design`). Para que sean comparables, el brief es igual para todas.

## 1. Preparar

1. Leé la versión 1 de la SPEC (requisitos, `CA-n` y el brief, si ya está) y la nota `ui-design` (principios, tokens y **patrones establecidos**).
   El diseño técnico todavía puede faltar: en ese caso cada alternativa propone las props de sus pantallas a partir de los datos del brief,
   y después entran en "Interfaces y tipos".
2. Requisito: tienen que existir el esqueleto del monorepo y el sistema de diseño (`packages/ui` con shadcn/ui y la galería de prototipos, backlog issue 8).
   Si no existen, avisale a la persona: primero va esa SPEC.

## 2. Acordar el brief con la persona

Conversando, completá o revisá la subsección **"Brief"** de "Pantallas" en la SPEC (puede venir ya de la versión 1).
Es lo que **no cambia** entre alternativas:

| Campo | Pregunta |
| --- | --- |
| Historia de usuario | Como … quiero … para … |
| Qué hace la persona | Las acciones, en orden, para lograr su objetivo |
| Qué tiene que ver | La información que necesita para decidir |
| Datos disponibles | Qué datos existen de verdad (tipos de la SPEC, `current-values` con su estado) |
| Capacidades requeridas | Lo que la pantalla tiene que permitir sí o sí (ej. editar un supuesto, comparar dos medios) |
| Criterios de éxito | `CE-n` observables (ej. "en 375 px ve la recomendación sin desplazarse") |

No sigas hasta que la persona esté de acuerdo con el brief.

## 3. Definir las alternativas

Proponé **2 o 3 perfiles** que difieran claramente en las 5 dimensiones:

| Dimensión | Opciones de ejemplo |
| --- | --- |
| Arquitectura | Tabla, tarjetas, bandeja, panel dividido, tablero, asistente paso a paso |
| Jerarquía | Qué aparece primero (la recomendación, el costo, el tiempo, el mapa) |
| Navegación | Filtros, pestañas, panel lateral, navegación contextual |
| Interacción | Selección, búsqueda, agrupación, exploración, edición en el lugar |
| Densidad | Compacta (todo a la vista) o progresiva (se abre a demanda) |

Reglas:

- Partí de los **patrones establecidos** de `ui-design`. Una alternativa que los contradiga lo dice y lo justifica.
- Cada perfil cumple **todo** el brief: ninguna alternativa puede ganar por quitar una capacidad.
- Mostrale los perfiles a la persona en una tabla y ajustalos con ella antes de generar nada.

## 4. Lanzar los prototipos en paralelo

Las alternativas son **diseños de prueba: nunca se commitean**. Viven en `apps/web/src/screens/_alternatives/`, que está en `.gitignore`;
al repo solo entra la elegida.

Trabajá en la rama de la SPEC (`spec/SPEC-NNN-<slug>`, la que creó `specify`). En **un solo mensaje**, una llamada al tool Agent por alternativa, con
`subagent_type: "general-purpose"`, `model: "sonnet"` y `run_in_background: true`, **sin** `isolation: "worktree"`: escriben en esta
misma copia, cada una en su carpeta (`apps/web/src/screens/_alternatives/<pantalla>/<x>/`), así no chocan y la galería de prototipos las muestra juntas.
Prompt: "Leé `.claude/skills/design-screens/worker.md` y seguilo para la SPEC-NNN (`specs/active/...`), alternativa X", más el perfil
de esa alternativa (las 5 dimensiones) y cualquier indicación de la persona.

## 5. Comparar con la persona

Cuando terminen todos:

1. Leé cada `resumen.md`.
2. **Mostrale las alternativas lado a lado en la galería de prototipos** (`npm run dev` y la ruta `/galeria`, en el navegador integrado), en celular (375 px) y escritorio (1280 px).
   Si la persona quiere guardar algo de las descartadas, que sea una captura en la conversación, no archivos en el repo.
3. Completá con la persona la tabla de **evaluación contra los criterios de éxito** (cumple / parcial / no, con el motivo).
   Se compara contra el brief, no contra gustos.
4. La persona elige una, o una mezcla ("la estructura de A con la densidad de C").
5. **Anotá lo que la persona descubre al verlas:** un dato que falta, un estado o caso que nadie pensó, un requisito o criterio nuevo,
   algo que sobra, una duda que los trabajos dejaron en "Dudas para la persona". Cada hallazgo se decide con ella y vuelve a la SPEC
   (requisitos, fuera de alcance, `CA-n`, brief) y a la lista "Cambios a la SPEC al ver las pantallas" de "Elegida".
   - Si cambia el brief (capacidades o criterios de éxito), la evaluación ya no vale: si solo afecta a la elegida, se ajusta en el paso 6;
     si cambia la forma de hacer la tarea, volvé al paso 3 con alternativas nuevas.
   - Si falta un dato del mundo real, se investiga con `research`; nunca se completa de memoria.

## 6. Afinar la elegida

1. Pedile al trabajo de la alternativa elegida, con `SendMessage` (conserva su contexto), que incorpore lo que se mezcla de las otras
   y la **promueva**: pasa a `apps/web/src/screens/<pantalla>/` (es lo único que se commitea) y se borra
   `apps/web/src/screens/_alternatives/<pantalla>/`.
2. Juntá los comentarios de la persona y los hallazgos que cambiaron la SPEC, y pasáselos al mismo trabajo hasta que esté conforme.
   Cada vuelta puede destapar algo nuevo: vuelve a la SPEC igual que en el paso 5.
3. Los otros trabajos ya no se usan; sus archivos se borran con la promoción y nunca llegan al repo.

## 7. Llevarlo a la SPEC y al sistema de diseño

En la sección **"Pantallas"** de la SPEC:

- **Alternativas:** tabla con las 5 dimensiones de cada una y la evaluación contra los `CE-n`. Es el único registro de las descartadas.
- **Elegida:** cuál, por qué, qué patrones pasan al sistema de diseño (o "Ninguno") y los cambios que se hicieron a la SPEC al ver las pantallas.
- **Interfaces y tipos** (en "Diseño"): las props de cada pantalla elegida, para que el desarrollo las conecte sin decidir nada.
- **Pantallas de la alternativa elegida:** carpeta, estados (uno por entrada de `<Screen>.states.ts`) y componentes de cada pantalla.
- **Textos clave** (botones, mensajes, avisos).
- En el plan de pruebas, un escenario `E-n` **por cada estado** (tipo `screen`: el trabajo de tests de la skill `develop` lo escribe antes del código, con esa entrada de `<Screen>.states.ts`; en el diseño no se escriben tests),
  uno de accesibilidad y uno por cada criterio de éxito que se pueda automatizar.

Los patrones nuevos se agregan a "Patrones establecidos" de `ui-design` **cuando la pantalla esté implementada** (la wiki describe el sistema
real); hasta entonces quedan en la SPEC y los pasa la documentación al mergear.

Con esto, `specify` sigue en su paso 10 (completar diseño técnico y plan de pruebas). Las pantallas se aprueban junto con la SPEC. Después, el desarrollo conecta el prototipo elegido con los datos reales sin cambiar su
estructura, estados ni textos: si algo no se puede, es un BLOQUEO.
