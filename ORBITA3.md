# Órbita 3: maquetación de MyGaraje

## Enlaces

| Qué | Enlace |
|---|---|
| Aplicación publicada | https://disenar-para-que-funcionee.vercel.app/ |
| Página de componentes | https://disenar-para-que-funcionee.vercel.app/componentes.html |
| Archivo de Figma | https://www.figma.com/design/XzMeFn16ll7OgHR8nLjnHi/Plantilla-para-iniciar-proyectos--Community-?node-id=547-513 |

## Decisiones

**Sass.** Además de los parciales organizados por las 7 capas de ITCSS y cargados con `@use` y `meta.load-css()` dentro de `@layer` (`settings`, `generic`, `elements`, `objects`, `components`, `utilities`), uso variables de Sass solo para lo que CSS no me deja hacer con `var()` en tiempo de ejecución: los breakpoints (`$bp-md: 42rem` y `$bp-lg: 64rem` en `settings/_breakpoints.scss`). En `tools/_mixins.scss` uso dos mixins pequeños y reutilizables: `from($width)` para media queries *mobile-first* y `focus-ring()` para unificar el anillo de foco accesible por teclado (`:focus-visible`) en toda la interfaz.

**Del sistema al código.** Todos los primitivos y semánticos de Figma se han pasado a `settings/_custom-properties.scss` con los mismos nombres (`--color-primary`, `--color-surface`, `--color-on-surface`, `--color-border`, etc.) y unidades convertidas de `px` a `rem` con alturas de línea sin unidad y `clamp()` fluido en `h1` y `h2`. Al llevarlo al código añadí tokens semánticos suaves (`--color-primary-soft`, `--color-success-soft`, `--color-warning-soft`, `--color-error-soft`) para fondos de etiquetas y alertas sin escribir colores a mano, `--sp-6` (`0.375rem`) y `--sp-48` (`3rem`, altura mínima táctil de 48px para usar con guantes mientras haces lo que sea en la moto), el token de duración `--duration-fast` (`150ms`, anulado a `0ms` con `prefers-reduced-motion`) y tokens de componente (`--button-bg`, `--field-border`, `--badge-bg`, `--alert-bg`, `--card-border`) para resolver variantes y estados sin repetir reglas.

**Componentes.** Todos nombrados con BEM en inglés, selectores de una sola clase, un parcial por componente y reunidos en `componentes.html` en modo claro y oscuro:
- `Navbar` (`.navbar`): navegación principal con estado de página activa mediante `[aria-current="page"]`, `:hover` y `:focus-visible`.
- `Button` (`.button`): variantes primaria, `--secondary`, `--danger` y `--full`; estados por defecto, `:hover`, `:active`, `:focus-visible` y `:disabled`.
- `Field` (`.field`): campos de texto, búsqueda, fecha, selector, área de texto con contador y casillas (`--check` con `accent-color`); estados normal, `:focus-visible`, `:disabled` y error accesible (`[aria-invalid="true"]` / `:user-invalid` + mensaje asociado con `aria-describedby`).
- `Badge` (`.badge`): variantes `--success` (*Al día*), `--warning` (*Revisión próxima*) y `--error` (*Alerta urgente* / *Cerrado*).
- `Alert` (`.alert`): variantes `--info`, `--warning` y `--error` con el borde mas gordito para hacerse destacar.
- `Card` (`.card`): tarjeta adaptable para motos, talleres, opciones de seguimiento OBD/estimado e historial, con variante `--featured` y estado `:hover`.
- `Panel` y bloques de vista (`.panel`, `.filter-bar`, `.detail-header`, `.spec-list` y `.data-grid` con `@scope`, `.map-preview`, `.site-footer`).

**Diseño adaptable.** Construido *mobile-first* con Flexbox y Grid (`gap`, sin alturas fijas ni márgenes externos en componentes) a partir de los dispositivos de mis dos Personas:
- Base móvil desde `24.5rem` (`393px`), motivada por **El Motero "Manitas"**, que consulta herramientas y pasos desde el móvil en el garaje subterráneo (1 columna, botones táctiles de `3rem` / `48px` y vídeo desplegable con `<details>` bajo demanda para ahorrar datos 4G).
- Breakpoint `$bp-md: 42rem` (`672px`) y contenedor de hasta `75rem` (`1200px`–`1440px`), motivados por **El Motero Práctico**, que gestiona sus motos, alertas y talleres desde el portátil en casa (la barra de filtros pasa a 3 columnas `2fr 1fr 1fr`, la cabecera de detalle a 2 columnas y la rejilla `.grid` distribuye las tarjetas automáticamente).
- **Container Query (`@container`)**: aplicada en `.card` sobre el contenedor `.card-slot` (`container-type: inline-size`). Cuando el hueco supera `17rem`, `.card__header` alinea título y etiqueta en fila horizontal y amplía el relleno; cuando se coloca en una columna lateral estrecha (como `.card-slot--narrow` en `componentes.html`), apila título y etiqueta en vertical sin depender del ancho de la pantalla.

**Modo oscuro.** Implementado en `:root` con `color-scheme: light dark`, `<meta name="color-scheme" content="light dark">` y la función `light-dark()` en todos los tokens semánticos. Al revisar todas las pantallas en oscuro se evitó el negro puro usando `--gray-900` (`#1a1d20`) en el fondo general, superficies elevadas más claras (`#2b3238` en `.panel`/`.card` y `#3e464e` en bloques internos), naranja ajustado de alto contraste (`#ff8655` con texto oscuro `#1a1d20`, ratio 6.2:1) y fondos oscuros suaves (`-900`) con texto claro (`-300`) en badges y alertas para mantener legibilidad WCAG AA/AAA.

## Uso de IA y pendientes

Se ha utilizado IA como guía de estudio y revisión técnica para estructurar las 7 capas de ITCSS con `@layer`, repasar la semántica HTML5 sin etiquetas `<div>`, adaptar la carga estática de `db.json` para el despliegue web y realizar una auditoría visual de contraste y diseño adaptable. El detalle completo figura en el [CHANGELOG.md](CHANGELOG.md). Todas las pantallas del *happy path*, las vistas adicionales y el catálogo de componentes están terminados y operativos con fotografías propias y mapa OpenStreetMap.