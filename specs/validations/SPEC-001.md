# Validación de tests: SPEC-001

Veredicto: requiere-revision
Fecha: 2026-11-30 08:46
Revisado por: Andrés (2026-11-30). Acepta que SPEC-001 vaya sin mutation score: el motor todavía no tiene reglas y Stryker llega con la primera (Fuera de alcance de la SPEC). Cobertura 100 % de líneas y ramas.

Comprobaciones automáticas de `validate.ps1`. La skill `validate-tests` agrega la revisión del criterio de cada test.

## Resumen por escenario

| Escenario | Qué prueba | Resultado esperado | Estado |
| --- | --- | --- | --- |
| E-1 | Scripts de la raíz | `lint` = `eslint .`, `format:check` = `prettier --check .`, `format` = `prettier --write .`, `typecheck` empieza con `tsc -b`, `test` = `vitest run` | aprobado |
| E-2 | Export del motor | `'0.1.0'` | aprobado |
| E-3 | Export de datos | `'0.1.0'` | aprobado |
| E-4 | Regla de motor puro en `engine` | `no-restricted-globals` en nivel error (2) e incluye `fetch` | aprobado |
| E-5 | La regla no aplica a la web | `no-restricted-globals` no incluye `fetch` | aprobado |
| E-6 | Build de la web: HTML | `index.html` contiene `<title>Comparador de transporte</title>` y `lang="es-UY"` | aprobado |
| E-7 | Build de la web: paquetes en el bundle | Algún `.js` de `assets/` contiene `Motor `, `Datos ` y `0.1.0` | aprobado |
| E-8 | Página de inicio en el navegador | Encabezado de nivel 1 "Comparador de transporte" visible y texto "Motor 0.1.0 · Datos 0.1.0" visible | aprobado |

## Trazabilidad

| Escenario | Estado | Detalle |
| --- | --- | --- |
| E-1 | ok | tooling/root-scripts.test.ts:12, tooling/root-scripts.test.ts:20, tooling/root-scripts.test.ts:29 |
| E-2 | ok | packages/engine/test/index.test.ts:5 |
| E-3 | ok | packages/data/test/index.test.ts:5 |
| E-4 | ok | tooling/lint-engine-purity.test.ts:30 |
| E-5 | ok | tooling/lint-engine-purity.test.ts:39 |
| E-6 | ok | apps/web/test/build.test.ts:20 |
| E-7 | ok | apps/web/test/build.test.ts:26, apps/web/test/home-page.test.ts:9 |
| E-8 | ok | e2e/home.e2e.ts:3 |

## Aserciones

| Escenario | Estado | Detalle |
| --- | --- | --- |
| E-1 | ok | aserciones verifican el resultado esperado |
| E-2 | ok | aserciones verifican el resultado esperado |
| E-3 | ok | aserciones verifican el resultado esperado |
| E-4 | ok | aserciones verifican el resultado esperado |
| E-5 | ok | aserciones verifican el resultado esperado |
| E-6 | ok | aserciones verifican el resultado esperado |
| E-7 | ok | aserciones verifican el resultado esperado |
| E-8 | ok | aserciones verifican el resultado esperado |

## Ejecución

| Escenario | Estado | Detalle |
| --- | --- | --- |
| E-1 | ok | 3 ejecutados, 0 fallan, 0 salteados |
| E-2 | ok | 1 ejecutados, 0 fallan, 0 salteados |
| E-3 | ok | 1 ejecutados, 0 fallan, 0 salteados |
| E-4 | ok | 1 ejecutados, 0 fallan, 0 salteados |
| E-5 | ok | 1 ejecutados, 0 fallan, 0 salteados |
| E-6 | ok | 1 ejecutados, 0 fallan, 0 salteados |
| E-7 | ok | 2 ejecutados, 0 fallan, 0 salteados |
| E-8 | ok | 1 ejecutados, 0 fallan, 0 salteados |

## Calidad (cobertura y mutation testing)

| Escenario | Estado | Detalle |
| --- | --- | --- |
| todos | requiere-revision | la evidencia no informa el mutation score |

## TDD (tests antes del código)

| Escenario | Estado | Detalle |
| --- | --- | --- |
| todos | ok | tests antes del código y sin cambios del desarrollo; commit 0970788 exceptuado por el cambio 1, aprobado por Andrés (2026-11-29) |

## Revisión del criterio (skill validate-tests)

Revisé cada test al lado de su escenario. No bajo ningún escenario.

| Escenario | ¿Verifica el resultado del plan? | ¿Comportamiento o copia de la implementación? | Datos y casos borde | Oráculo |
| --- | --- | --- | --- | --- |
| E-1 | Sí: los cinco scripts con el comando exacto del ADR 0010; además, que el `typecheck` cubra los 5 proyectos, que existan sus `tsconfig.json` y que no haya `apps/api` | Comportamiento (lee el `package.json` real) | Sin mocks | ADR 0010; legítimo |
| E-2, E-3 | Sí: `'0.1.0'` exacto, importado por el nombre del paquete (prueba también la resolución del workspace) | Comportamiento | Sin mocks | Interfaces de la SPEC; legítimo |
| E-4 | Sí: nivel 2 con `fetch`, `window` y `document`, y además lintea código real con `fetch` y espera un error | Comportamiento (configuración real de ESLint) | Sin mocks; regresión probada a mano por el trabajo de tests | `eslint.config.js` y ADR 0010; legítimo |
| E-5 | Sí: en `apps/web` la regla no incluye `fetch` y lintear `fetch` no da error | Comportamiento | Sin mocks | `eslint.config.js`; legítimo |
| E-6 | Sí: título exacto y `lang="es-UY"` en el `index.html` construido | Comportamiento (build real de Vite) | Sin mocks | Textos clave de la SPEC; legítimo |
| E-7 | Sí: además del bundle (`Motor `, `Datos `, `0.1.0`), renderiza `HomePage` con los paquetes simulados (9.8.7 y 6.5.4) y espera `Motor 9.8.7 · Datos 6.5.4`, y verifica que las versiones reales son `0.1.0`. Si la versión estuviera escrita a mano, falla (probado a mano por el trabajo de tests) | Comportamiento (render real de React; solo se simulan las versiones de entrada) | Mock acotado a los dos valores de entrada; no vacía el escenario | Textos clave de la SPEC; legítimo |
| E-8 | Sí: encabezado de nivel 1 y el texto completo `Motor 0.1.0 · Datos 0.1.0` visibles en el navegador | Comportamiento (build y `vite preview` reales) | Sin mocks | Textos clave de la SPEC; legítimo |

**E-1, E-4 y E-5 pasaban antes del código de producto:** E-1 por la base del cambio 1 (aprobado), E-4 y E-5 porque la regla ya estaba en
`eslint.config.js` desde el ADR 0010. No es un defecto de los tests: el trabajo de tests mostró a mano que fallan si se rompe lo que protegen.

**Punto para la persona (`requiere-revision`):** la evidencia no tiene mutation score. La SPEC lo declara fuera de alcance porque el motor
no tiene reglas todavía y Stryker llega con la primera. Cobertura: líneas 100 % y ramas 100 % (umbrales 80 % y 75 %).
