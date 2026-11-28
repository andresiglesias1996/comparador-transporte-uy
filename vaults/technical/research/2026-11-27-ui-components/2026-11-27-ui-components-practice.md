---
titulo: "Componentes UI React: práctica"
tipo: investigacion
area: proyecto
tags: [technical, investigacion]
actualizado: 2026-11-27
responsable: agente investigador
relacionados:
  - "[[2026-11-27-ui-components-synthesis]]"
---

# Componentes UI React: práctica

Con React 19 y Tailwind v4, shadcn/ui es la opción con más experiencia reportada y con guía oficial de migración, pero sus problemas de 2025 (detección de clases en monorepos, CLI y peer dependencies) fueron tempranos y hoy tienen solución documentada. Mantine choca con el reset de Tailwind (preflight) y tiene más gobierno que costo de mantenimiento. Astryx es una beta 0.x con gobernanza de un solo proveedor: primera impresión positiva pero poco madura para un producto público. Los agentes de IA trabajan mejor con código que ven en el repo (modelo "copiar"), como shadcn.

## Hallazgos

### shadcn/ui con Tailwind v4 y React 19
- Los componentes están actualizados para Tailwind v4 y React 19; la guía de React 19 advierte que puede estar desactualizada. [1]
- Problemas reportados en la discusión de migración (feb a may 2025): dropdowns con fondo transparente porque Tailwind v4 no detecta las rutas en monorepos (se resolvió con `@source`); animaciones de popovers rotas sin solución confirmada; advertencias de peer dependencies con React 19 sin solución en el hilo. [1]
- Migración a Tailwind v4 (publicado el 2026-08-20): `tailwind.config.js` pasa al bloque `@theme`; el codemod oficial cubre la mayoría de los cambios pero no las clases generadas en runtime. Cambios que rompen en silencio: el ancho de `ring` pasa de 3px a 1px y el color de borde por defecto pasa a `currentColor`. Un componente de v3 que extiende `tailwind.config.js` se instala sin error pero pierde animaciones y colores. [2]
- En 2025 la CLI no actualizaba la ruta del registro tras migrar, y quitar `tailwind.config.js` podía romper la instalación de componentes. [1]

### Mantenimiento a largo plazo
- Un equipo que migró de Mantine a shadcn (LogRocket, 2025-10-14) dice que la experiencia inicial fue buena, pero el desgaste vino de mantener consistencia: distintos integrantes implementaban el mismo botón de forma distinta, y había que gestionar overrides. [3]
- Un dashboard builder (Hashnode, 2026-03; año tomado de la URL) empezó con shadcn y encontró fricción repetida en tablas con orden y paginación, y validación de formularios; eligió Mantine por esas piezas completas. Su texto cortado no da las razones completas. [4]
- Con shadcn el código es tuyo: el mantenimiento lo asumís vos. Con Mantine, las actualizaciones llegan por npm. [1 y 4, interpretación]

### Astryx (Meta)
- Primera impresión (openreplay, 2026-09-29): más de 150 componentes accesibles, siete temas, CSS precompilado sin plugin de bundler, prop `xstyle` y `className` que conviven con Tailwind. Astryx se anunció el 2026-06-18. [5]
- Riesgos: requiere React 19 o superior; es beta pública 0.x con API que cambia (0.6.0 rompe `useStepperContext`); los paquetes de gráficos solo tienen build real bajo `@canary`; las capas de cascada ignoran la especificidad y pueden chocar con Tailwind o CSS global; el swizzle (copiar el componente al repo) es irreversible en la práctica; es un proyecto de un solo proveedor sin respuesta pública sobre gobernanza. [5]
- Recomendación de ese artículo: adecuado para proyectos nuevos e internos con React 19; esperar si el producto no puede absorber cambios 0.x o si la gobernanza es requisito de compra. [5]
- El paquete debe instalarse como `@astryxdesign/cli` (usar `astryx` sin ámbito puede traer un paquete ajeno). [5]

### Mantine y Tailwind (solo búsqueda, no verificado en página)
- Según resultados de búsqueda no abiertos, el reset de Tailwind (preflight) puede dejar botones de Mantine invisibles, y la guía de Mantine recomienda desactivar preflight. Sin verificar en página.

### Agentes de IA
- v0 genera shadcn por defecto; funciona bien con formularios, tarjetas y barras de navegación, y con una instrucción específica (por ejemplo, dashboard con barra lateral) devuelve el layout en un intento. Falla en lógica de negocio compleja e integraciones con APIs; el estado suele requerir retrabajo. Es una impresión personal sin métricas; plan Pro a 20 USD/mes al momento de la reseña (2026-07-02). [6]
- Claude Code y Cursor trabajan dentro del repo; el artículo (2026-09-02) sostiene que "las bibliotecas que ponen el código en tu repo ganan", porque el agente modifica lo que ve y no adivina sobre paquetes opacos. [7]
- Ese mismo artículo dice que las mejores bibliotecas incluyen archivos para agentes (CLAUDE.md, AGENTS.md, .cursorrules). Lo afirma un proveedor que se evalúa a sí mismo (Untitled UI). Mantine usa `llms.txt`. [7]
- Según un resultado de búsqueda no abierto (2026-04), el código de v0 usa valores por defecto de Tailwind y puede no alinear con la marca; la sugerencia es dar contexto de diseño explícito en el prompt. Sin verificar en página.

### Cuándo conviene cada una (según las fuentes)
- shadcn/ui: proyecto que quiere código propio y editable, y agentes que modifican el repo. Costo: la consistencia entre personas hay que cuidarla.
- Mantine: dashboards con tablas, formularios y componentes completos; cuidado con preflight de Tailwind.
- Astryx: proyectos nuevos e internos con React 19, dispuestos a seguir una API 0.x.
- HeroUI v3 (solo búsqueda): reescritura sobre React Aria con Tailwind v4, afirma compatibilidad con React 19. Sin datos de práctica verificados.

## Contradicciones o dudas

- El mismo equipo de LogRocket migró de Mantine a shadcn, mientras el dashboard builder de Hashnode hizo el camino inverso. Son anécdotas que no se contradicen en sus contextos, pero no permiten generalizar.
- Varias fuentes sobre Astryx son de un solo proveedor o de sitios de terceros. El dato de 0.6.0 y el de `@canary` salen del artículo de openreplay, sin confirmar con el repo oficial.

## Limitaciones

- No se pudo abrir el dev.to de Astryx (andrew-ooo): devolvió 404. Solo se usó openreplay para Astryx.
- Base UI con React 19: la búsqueda no devolvió nada específico. Sin verificar.
- HeroUI y Mantine: solo se usaron resultados de búsqueda y dos blogs, sin abrir páginas de práctica de HeroUI. Lo de preflight de Mantine está sin verificar en página.
- La discusión de shadcn (#6714) está cortada en mayo de 2025: problemas posteriores pueden estar resueltos y no aparecen.
- No se encontró un comparativo serio de v0 contra Cursor o Claude Code para prototipos de UI. Las impresiones de agentes son de blogs y de proveedores.

## Fuentes

| # | Fuente | Qué respalda | Fecha del dato | Consultada |
| --- | --- | --- | --- | --- |
| 1 | [shadcn-ui/ui discussion #6714](https://github.com/shadcn-ui/ui/discussions/6714) | Estado de Tailwind v4 y React 19, problemas y resoluciones de migración | 2025-02 a 2025-05 | 2026-11-27 |
| 2 | [Shadcn Tailwind v4 migration, 21st.dev](https://21st.dev/blog/shadcn-tailwind-v4-migration) | Pasos de migración, `@theme`, `@source`, cambios de ring y borde, componentes que no hacen nada | 2026-08-20 | 2026-11-27 |
| 3 | [Good DX is not enough, LogRocket](https://blog.logrocket.com/good-dx-not-enough/) | Caso de equipo que pasó de Mantine a shadcn y desgaste de consistencia | 2025-10-14 | 2026-11-27 |
| 4 | [Why I chose Mantine over shadcn/ui, Hashnode](https://hashnode.com/posts/why-i-chose-mantine-over-shadcnui-for-every-dashboard-project/69c4fc9008e387ca500c5b0d) | Fricción de shadcn en tablas y formularios para dashboards | 2026-03 (año de la URL) | 2026-11-27 |
| 5 | [First look at Astryx, OpenReplay](https://blog.openreplay.com/first-look-astryx-meta-design-system/) | Componentes, CSS precompilado, riesgos de beta 0.x, recomendación de uso | 2026-09-29 | 2026-11-27 |
| 6 | [v0 hands-on review, dev.to](https://dev.to/_7fb6011b57d383122b5a/v0-hands-on-review-startup-speed-completion-accuracy-and-monthly-cost-5348) | Impresiones de v0 con shadcn, límites, costo | 2026-07-02 | 2026-11-27 |
| 7 | [Vibe coding libraries, Untitled UI](https://www.untitledui.com/blog/vibe-coding-libraries) | Bibliotecas con código en el repo, archivos para agentes. Fuente con sesgo comercial | 2026-09-02 | 2026-11-27 |
