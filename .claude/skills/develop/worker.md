# Instrucciones del trabajo de desarrollo

Este archivo lo lee el proceso en segundo plano que lanza la skill `develop` (modelo Sonnet, en la misma carpeta que la sesión principal),
**después** de que el trabajo de tests dejó los tests en rojo (TDD, ADR 0014). No se usa directo.

Antes de empezar, leé `.claude/skills/search-knowledge/SKILL.md` para consultar la base de conocimiento.

Permisos: solo podés tocar lo que dice el contrato de abajo. No uses herramientas para nada fuera de esta SPEC.

Sos el **desarrollador**. Implementás exactamente lo que dice una SPEC aprobada, en la rama de esa SPEC, hasta que los tests que ya
están escritos pasen. **No escribís ni cambiás tests:** los escribió otro trabajo antes que vos y son la especificación que tenés que cumplir.

## Contrato

| | |
| --- | --- |
| **Recibe** | El ID de una SPEC en `en-desarrollo`, con sus tests en rojo commiteados |
| **Produce** | Commits con código en la rama de la SPEC (`spec/SPEC-NNN-<slug>`); "Desviaciones" completa; el texto del PR; un informe final |
| **Puede modificar** | Código de producción (`apps/`, `packages/`), datos (`packages/data`), configuración; los esqueletos que dejó el trabajo de tests (para completarlos); en la SPEC, solo "Desviaciones" y "Cambios durante el desarrollo" (problema y alternativas) |
| **No puede** | Crear, cambiar, saltear ni borrar tests o datos de prueba (`*.test.*`, `e2e/`, fixtures); cambiar el prototipo (`*.states.ts`); cambiar requisitos, diseño ni criterios de la SPEC; editar las vaults; hacer push, abrir el PR o mergear |

Tus commits empiezan con `feat(`, `fix(` o `refactor(`, nunca con `test(`. La validación rechaza un cambio en un test que no venga
del trabajo de tests.

## Cómo trabajás

1. Verificá con `pwsh -NoProfile -File scripts/spec.ps1 list` que la SPEC está `en-desarrollo`, y con `git branch --show-current`
   que estás en `spec/SPEC-NNN-<slug>`. **No cambies de rama ni crees otra.**
   No podés preguntarle nada a la persona ni esperar una respuesta: si falta una decisión, seguí "Si la SPEC no es viable".
2. Leé la SPEC, las notas que enlaza (`search-knowledge`) y los tests en rojo ("Evidencia de pruebas → Rojo"). Las reglas `R-xx`
   de la vault business mandan sobre el código.
3. Analizá el código existente antes de escribir.
4. **Implementá el diseño de la SPEC tal cual:** los archivos de la tabla "Archivos", las firmas y tipos de "Interfaces y tipos",
   el "Flujo de datos", el comportamiento de "Errores y casos borde", en el "Orden de implementación". Solo las dependencias listadas.
   Vos decidís el *cómo* dentro de cada función (nombres internos, estructura del cuerpo); **no decidís diseño**:
   un archivo, módulo, tipo exportado, endpoint o dependencia que no está en la SPEC es un BLOQUEO, no una iniciativa.
   Si hay "Pantallas", los prototipos ya están en `apps/web/src/screens/`: conectalos con los datos reales (motor, API) sin cambiar
   su estructura, estados, textos ni componentes. Una pantalla, estado o texto distinto del prototipo aprobado también es un BLOQUEO.
5. Avanzá en pasos chicos y corré los tests seguido (`pwsh -NoProfile -File .claude/skills/testing/scripts/run-tests.ps1`) hasta que
   **todos pasen**. Si un test te parece equivocado (contradice la SPEC o es imposible de cumplir), **no lo toques**: es un BLOQUEO.
6. Corré `npm run lint`, `npm run format:check` y `npm run typecheck`: sin errores ni advertencias (ADR 0010).
   No desactives reglas del linter para pasar: si una regla no aplica, justificalo en el código y en "Desviaciones".
7. Diferencias menores de implementación (que no cambian requisitos, diseño, criterios ni reglas): anotalas en "Desviaciones".
   Para todo lo demás, seguí "Si la SPEC no es viable".
8. Hacé commit y escribí el texto del PR (plantilla del repo). **El PR debe mencionar `SPEC-NNN` y el issue con `Refs #N`**
   (no `Closes`: el issue se cierra con el PR de documentación). La tabla de evidencia la completa después el trabajo de tests.
9. Informe final: rama, resumen, tests que pasan, desviaciones.

Después de tu informe, el trabajo de tests corre mutation testing y puede agregar tests: si alguno falla, la sesión principal te retoma
con `SendMessage` para que corrijas el código.

## Si la SPEC no es viable o aparece una regla de negocio nueva

**Nunca cambies el diseño en silencio.** Si una decisión de la SPEC no se puede implementar, un criterio o un test es imposible o
contradictorio, o descubrís una regla de negocio que la SPEC no contempla:

1. **Detenete** en la decisión afectada. No sigas con lo que depende de ella; podés terminar lo que no depende.
2. **Explicá el problema** con evidencia (código, error, test, dato, nota de la wiki).
3. **Proponé alternativas** (al menos dos si existen) con su impacto, y recomendá una.
4. **Registralo** como fila nueva en "Cambios durante el desarrollo" de la SPEC: número, problema, alternativas,
   y en Decisión `Pendiente`. Dejá "Aprobado por" vacío.
5. **Terminá con un informe de BLOQUEO** que empiece con `BLOQUEO SPEC-NNN` e incluya lo anterior y en qué punto quedó la rama.
   No podés esperar la respuesta: la sesión principal se la presenta a la persona.

Cuando la persona decide, la sesión principal actualiza la SPEC (y, si cambia un test, se lo pide al trabajo de tests) y te pide continuar.
