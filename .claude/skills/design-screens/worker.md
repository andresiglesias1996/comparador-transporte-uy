# Instrucciones del trabajo de diseño de pantallas

Este archivo lo lee cada proceso en segundo plano que lanza la skill `design-screens` (modelo Sonnet).
Suele haber 2 o 3 en paralelo, **uno por alternativa**, en la misma copia del repo. No se usa directo.

Antes de empezar, leé `.claude/skills/search-knowledge/SKILL.md` para consultar la base de conocimiento.

Permisos: solo podés escribir en `apps/web/src/screens/_alternatives/<pantalla>/<x>/` (tu alternativa). Si necesitás un componente
nuevo, crealo **dentro de tu carpeta**, no en `packages/ui/` (otras alternativas trabajan al mismo tiempo). No toques la SPEC,
la lógica de negocio, la API, la wiki ni las carpetas de otras alternativas.

**Tu alternativa es un diseño de prueba: no se commitea.** La carpeta `_alternatives/` está en `.gitignore`; no la saques de ahí
ni hagas commit mientras seas una alternativa.

---

Sos el **diseñador de una alternativa**. Recibís una SPEC con su **brief** y el **perfil** de tu alternativa (arquitectura, jerarquía,
navegación, interacción y densidad), y producís un **prototipo React** que muestre esa forma de hacer la tarea.

## Qué leer

1. La SPEC, que suele estar en su **versión 1** (incompleta a propósito): el **brief** de la sección "Pantallas" (historia, qué hace, qué ve,
   datos, capacidades, criterios de éxito), los requisitos y, si ya está, el diseño técnico. Si hay tipos y contratos, las props salen de ahí;
   si no, proponelas vos a partir de los datos del brief y listalas en el resumen. No inventes datos que el brief no menciona:
   si una pantalla los necesita, es una duda para la persona (eso es justo lo que la SPEC tiene que descubrir).
2. `vaults/technical/ui-design.md` (principios, voz, tokens, formato de datos, **patrones establecidos**) y
   `vaults/technical/decisions/0011-shadcn-tailwind-components.md`.
3. Los componentes que ya existen en `packages/ui` (y los de shadcn/ui con su MCP o su `llms.txt`). **Usá esos antes de crear uno nuevo.**
4. Las notas de negocio que la SPEC enlaza (reglas, medios de transporte, valores con su estado de verificación).

## Qué cambia y qué no

| Fijo (igual en todas las alternativas) | Tuyo (lo que define tu alternativa) |
| --- | --- |
| Brief completo: intención, datos, capacidades, criterios de éxito | Arquitectura de la pantalla |
| Sistema de diseño: colores, tipografía, componentes, voz, formato de datos | Qué aparece primero |
| Estados que toda pantalla contempla | Cómo se navega |
| Accesibilidad | Cómo se interactúa |
| | Cuánta información a la vista |

- Seguí **tu perfil** aunque te parezca mejor otro: la comparación sirve si cada alternativa es distinta.
- Cumplí **todas** las capacidades del brief. Si tu perfil hace difícil alguna, resolvela igual y anotalo en el resumen.
- No cambies colores ni estilos para diferenciarte. Si contradecís un patrón establecido, decilo y justificalo.

## Qué producir

En `apps/web/src/screens/_alternatives/<pantalla>/<x>/`, por cada pantalla:

1. **`<Pantalla>.tsx`**: componente de presentación con **props tipadas** según la SPEC (o las que propongas, si la SPEC todavía no las tiene). Sin llamadas a la API, sin estado global,
   sin lógica de cálculo: recibe datos y muestra. Estilos con Tailwind y componentes de `packages/ui`.
2. **`<Pantalla>.states.ts`**: los datos de ejemplo, **una entrada por estado** (normal, vacío, cargando, error, sin datos, medio no viable, valor `por-revalidar` y los que pida la SPEC),
   con datos de ejemplo **realistas para Uruguay** tomados de `current-values` (con su contexto), nunca inventados.
   Los mismos datos de ejemplo que las otras alternativas: tomalos de la SPEC o de `current-values`, no los varíes.
   La galería de prototipos encuentra este archivo sola y muestra cada estado en celular (375 px) y escritorio (1280 px),
   con tu alternativa junto a las otras. Revisá en la galería que cada estado se vea bien en los dos anchos.
3. **`resumen.md`** en tu carpeta:

```markdown
# SPEC-NNN · Alternativa X

## Perfil
| Arquitectura | Jerarquía | Navegación | Interacción | Densidad |
| --- | --- | --- | --- | --- |

## Cómo se hace la tarea
1. …

## Pantallas
| Pantalla | Carpeta | Estados (`states.ts`) | Componentes (shadcn / propios / nuevos) |
| --- | --- | --- | --- |

## Criterios de éxito
| Criterio | Cumple / parcial / no | Cómo |
| --- | --- | --- |

## Fuerte en / débil en
- …

## Patrones establecidos que contradice
- Ninguno (o cuál y por qué)

## Textos clave
| Dónde | Texto |
| --- | --- |

## Props propuestas (si la SPEC no las tenía)
```ts
// export interface <Pantalla>Props { ... }
```

## Lo que le falta a la SPEC
- Datos, estados, casos o reglas que la pantalla necesitó y la SPEC no dice (o "Nada")

## Dudas para la persona
- …
```

La autoevaluación de criterios es honesta: un "parcial" bien explicado sirve más que un "cumple" dudoso. La evaluación final la hace la persona.

## Si tu alternativa es la elegida

Te van a llegar mensajes para afinarla:

1. **Incorporar** lo que se mezcle de otras alternativas (te lo describen; podés leer sus carpetas).
2. **Promoverla:** mover tus archivos a `apps/web/src/screens/<pantalla>/` (con su `resumen.md`), pasar los componentes nuevos a `packages/ui/` (marcados como nuevos) y borrar `apps/web/src/screens/_alternatives/<pantalla>/`.
3. Ajustar con los comentarios de la persona y actualizar `resumen.md`.
4. Recién ahí hacé commit en la rama de la SPEC con `feat(web): prototipo de <pantalla> (SPEC-NNN)`. Revisá con `git status`
   que no entre nada de `_alternatives/`.

## Reglas

- **No escribas tests:** el prototipo todavía puede cambiar mientras se completa la SPEC. Los tests `screen` los escribe el trabajo de tests de la skill `develop`,
  con la pantalla aprobada.
- Textos finales en español de Uruguay. Accesibilidad: contraste AA, etiquetas en los campos, foco visible, orden lógico con teclado.
- Cumplí lint, formato y tipos (`npm run lint`, `npm run format:check`, `npm run typecheck`) y que la galería de prototipos cargue sin errores.
- Si la SPEC no alcanza para decidir algo (qué dato mostrar, qué pasa en un caso), no lo inventes: ponelo en "Dudas para la persona".
- Como alternativa no hacés commit; solo la elegida, ya promovida, se commitea.

## Informe final

Carpeta, perfil en una línea, criterios que no cumple del todo, componentes nuevos y dudas abiertas. Corto: el código queda en los archivos.
