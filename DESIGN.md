# DESIGN.md

Fuente de verdad de las decisiones visuales de la web. Todo cambio de frontend lo lee antes de empezar. Si una pantalla necesita algo
que este archivo no tiene, se propone acá con su porqué, la persona lo acepta, y se cambian este archivo y el tema
(`packages/ui/src/styles/globals.css`) en el mismo commit.

## Principios

- **La conclusión primero.** Lo que la persona vino a saber (qué auto le conviene y cuánto le cuesta por mes) va arriba; el detalle,
  debajo y a pedido.
- **Claro y corto.** Español de Uruguay, frases cortas, sin jerga. Un número se lee sin tener que interpretarlo.
- **Celular primero.** Se diseña a 375 px y se amplía a 1280 px. Nada de scroll horizontal.
- **El dato dice de dónde sale.** Un valor no verificado lleva su aviso junto al número que afecta, no solo al pie.
- **Sin estilo propio todavía.** La base es el tema `neutral` de shadcn/ui. La identidad visual (marca, color principal, tipografía
  propia) se define en una SPEC aparte; hasta entonces no se suman colores, fuentes ni efectos decorativos.

## Tokens

Viven en `packages/ui/src/styles/globals.css` y se usan con las clases de Tailwind que generan (`bg-card`, `text-muted-foreground`,
`border-warning-border`…). Una pantalla **no** usa colores de la paleta de Tailwind directo (`amber-*`, `emerald-*`, `slate-*`…) ni
valores arbitrarios (`text-[10px]`, `#hex`).

### Color

| Token | Uso |
| --- | --- |
| `background` / `foreground` | Fondo de la página y texto principal |
| `card` / `card-foreground` | Superficies: tarjetas, filas del catálogo, lugares de la arena |
| `primary` / `primary-foreground` | La acción principal y lo elegido (botón principal, lugar lleno, opción activa) |
| `secondary`, `accent` | Fondos suaves: opciones no elegidas, hover |
| `muted` / `muted-foreground` | Texto secundario: unidades, fechas, ayudas |
| `destructive` | Errores de validación y quitar algo |
| `border`, `input`, `ring` | Bordes, campos y foco |
| `warning` / `warning-foreground` / `warning-border` | Aviso de un dato no verificado (`por-revalidar`, `aproximado`, `pendiente`) |
| `success` / `success-muted` / `success-foreground` | El más barato del vs: total y su tarjeta |

`warning` y `success` se suman al tema base porque la web los necesita: el estado del dato y el ganador del vs son el centro de la
pantalla. Siempre van con texto ("por revalidar", "(menor)", "Te conviene…"): el color nunca es la única señal.

### Tipografía

- Fuente del sistema (la que trae Tailwind por defecto). No se cargan fuentes web.
- Escala de Tailwind: `text-xs` (12 px, mínimo para cualquier texto), `text-sm` (cuerpo en el vs), `text-base`, `text-lg`, `text-xl`
  (título de la página) y `text-2xl` o más para un total destacado.
- Pesos: `font-normal`, `font-medium` para etiquetas, `font-semibold` para títulos y nombres de auto, `font-bold` solo para montos.
- Montos con `tabular-nums` y alineados a la derecha en tablas, para que se comparen columna con columna.

### Espaciado, bordes y sombras

- Escala de Tailwind; separación habitual `gap-2` dentro de un bloque y `gap-4` o `space-y-4` entre bloques. Margen de página `px-4`.
- Radio: `--radius` (0,625 rem) y sus derivados (`rounded-md`, `rounded-lg`). No se usan radios arbitrarios.
- Bordes de 1 px con `border`; `border-2` solo para lo elegido. Sombras: solo las que traen los componentes (`shadow-sm` de `Card`).
- Sin gradientes, imágenes de fondo ni animaciones decorativas. Las transiciones de los componentes de shadcn se mantienen.

## Componentes

Se usan los de `packages/ui` (shadcn/ui) antes de crear uno: `Button`, `Input`, `Label`, `Select`, `Card`, `Alert`, `Badge` y
`Switch`. Si falta uno de shadcn (por ejemplo `RadioGroup`, `ToggleGroup` o `Checkbox`), se suma a `packages/ui` con la CLI de
shadcn, sin cambiar su estilo. Un componente propio va en `packages/ui` solo si lo usa más de una pantalla.

Íconos: `lucide-react`, tamaño `size-4` (o `size-3.5` dentro de texto chico), con `aria-hidden` si hay texto al lado.

## Patrones

| Patrón | Cómo |
| --- | --- |
| Tipo de auto | Ícono `Zap` (eléctrico) o `Fuel` (nafta) en `text-muted-foreground`, más el texto "Eléctrico" o "Nafta" y "0 km" o "Usado" en `Badge` |
| Estado del dato | Insignia junto al número con `bg-warning text-warning-foreground border-warning-border` y el texto del estado ("Dato de Brasil, por revalidar", "Aproximado", "Falta el dato"). Los `secundario` no llevan insignia: se ven en las fuentes |
| Monto | `Intl.NumberFormat('es-UY')`, redondeado al peso solo al mostrar: `$ 7.839`. Los precios de autos en USD: `USD 18.990` |
| El más barato | Tarjeta con `border-success bg-success-muted` y total en `text-success-foreground`, más "(menor)" para lectores de pantalla |
| Recomendación | Bloque arriba del resultado: título "Te conviene el …" y una frase con la diferencia por mes y en qué gana. Si están parejos, "Están parejos" |
| Error de validación | El campo con `aria-invalid` y el mensaje debajo en `text-destructive text-xs`; no se muestran resultados |
| Fuentes | Lista desplegable al final: valor, fecha y estado. El nombre de la fuente solo si es un organismo oficial uruguayo, sin link |
| Resumen fijo | Los totales del vs quedan fijos arriba (`sticky top-0 bg-background`) mientras se editan los recorridos |

## Accesibilidad

- Contraste AA en texto y controles, también en las insignias.
- Cada campo con su `Label`; grupos con `fieldset` y `legend`.
- Foco visible (el `ring` de los componentes); orden de teclado igual al orden visual.
- El color nunca es la única señal.

## Responsive y modo oscuro

- Se revisa a 375 px y a 1280 px. Un solo corte para pasar a dos columnas: `md:`.
- El tema tiene valores para `.dark`, pero el MVP no ofrece modo oscuro. Un token nuevo igual lleva su valor oscuro.

## Cómo se verifica

Antes de dar por terminado un cambio de frontend: abrir la pantalla en `/galeria` (en desarrollo), recorrer sus estados a 375 px y a
1280 px, mirar que no haya errores en la consola y comparar lo que se ve con este archivo.
