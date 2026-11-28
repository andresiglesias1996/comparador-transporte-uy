---
titulo: Sistema de diseño
tipo: regla
area: proyecto
tags: [technical, regla]
actualizado: 2026-11-27
responsable: Andrés
relacionados:
  - "[[0011-shadcn-tailwind-components]]"
  - "[[0012-screen-design-by-alternatives]]"
  - "[[architecture]]"
  - "[[conventions]]"
  - "[[strategy]]"
  - "[[initial-backlog]]"
---

# Sistema de diseño

El estilo de **toda la aplicación** en un solo lugar. Todo prototipo y toda pantalla lo respetan: las alternativas de una pantalla
difieren en **cómo** se hace la tarea, nunca en el estilo. Base técnica: shadcn/ui + Tailwind v4, Recharts, Leaflet y la galería de prototipos
([[0011-shadcn-tailwind-components]]). Cómo se diseña cada pantalla: [[0012-screen-design-by-alternatives]].

Lo marcado como **pendiente** se define en la SPEC del sistema de diseño (backlog, issue 8). Cuando esté implementado, esta nota describe lo real.

## 1. Principios

| Principio | Cómo se aplica |
| --- | --- |
| Celular primero | Se diseña a 375 px y después se amplía; la mayoría va a entrar desde el teléfono |
| Accesible | Contraste AA, etiquetas en todos los campos, foco visible, uso completo con teclado; se controla con axe |
| Español de Uruguay | Textos claros y cortos, sin tecnicismos |
| Honestidad con los datos | Todo número muestra de dónde sale; lo `por-revalidar`, `aproximado` o `pendiente` se marca a la vista; una estimación dice que es estimación |
| Comparar de un vistazo | Mismo formato para todos los medios: costo mensual, costo a N años, tiempo semanal, viable sí/no y el motivo |
| Avisos que importan | Seguridad en moto, IMESI desde 2027, supuestos editables: visibles, no escondidos |

## 2. Voz y tono

- Cercano y directo, de vos a vos ("Cargá tus recorridos"), sin jerga técnica ni de marketing.
- Explicar el porqué en una línea ("No es viable: no tenés dónde cargar el auto").
- Nunca culpar a la persona en un error; decir qué hacer.

## 3. Tokens

| Token | Valor |
| --- | --- |
| Colores semánticos (fondo, texto, primario, éxito, advertencia, peligro, sin verificar) | **Pendiente** (variables CSS de shadcn/Tailwind) |
| Un color fijo por medio de transporte (para gráficos y tarjetas) | **Pendiente**; distinguibles también sin color (ícono y etiqueta) |
| Tipografía (familia, escala) | **Pendiente** |
| Espaciado y radios | Escala de Tailwind; radios **pendientes** |
| Modo oscuro | **Pendiente** de decidir si entra en el MVP |
| Puntos de quiebre | Celular 375 px · tableta 768 px · escritorio 1280 px |

## 4. Cómo se muestran los datos

| Dato | Regla |
| --- | --- |
| Montos | UYU con separador de miles y sin decimales en totales (`$ 4.200`); USD solo si la fuente lo publica en dólares, indicándolo |
| Distancias y tiempos | km con un decimal; minutos, y horas desde 60 min |
| Estado de verificación | Etiqueta junto al valor: verificado (sin marca), `aproximado`, `por-revalidar`, `pendiente`, con la fuente al pasar el mouse o tocar |
| Medio no viable | Se muestra igual, atenuado, con el motivo; nunca se oculta |
| Estimaciones | Rótulo "estimado" (ej. tiempo en ómnibus) |

## 5. Componentes

| Componente | Origen | Uso |
| --- | --- | --- |
| Botón, campo, select, diálogo, toast, tabs, tarjeta, tabla | shadcn/ui | Uso estándar |
| Gráfico de costo acumulado | shadcn Chart (Recharts) | Comparar medios en el tiempo |
| Mapa de recorridos | Leaflet | Marcar origen y destino; ver rutas y ciclovías |
| Tarjeta de medio | Propio (**pendiente**) | Un medio con costo, tiempo y viabilidad |
| Tabla comparativa | Propio (**pendiente**) | Todos los medios lado a lado |
| Etiqueta de verificación | Propio (**pendiente**) | Estado del dato y su fuente |
| Aviso | Propio sobre Alert de shadcn (**pendiente**) | Avisos que importan |

## 6. Estados que toda pantalla contempla

Normal · vacío (todavía sin datos de la persona) · cargando · error (con qué hacer) · sin datos (servicio caído o sin ruta) ·
medio no viable (con el motivo) · valor sin verificar.

## 7. Patrones establecidos

Patrones que ya se eligieron al diseñar pantallas. **Las alternativas nuevas parten de acá**: se pueden proponer variantes, pero
contradecir un patrón establecido exige decirlo y justificarlo. Así la aplicación converge a un estilo propio.

| Patrón | Decisión | Origen (SPEC) |
| --- | --- | --- |
| *(todavía ninguno)* | | |
