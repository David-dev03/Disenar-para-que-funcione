# Órbita 3: maquetación de MyGaraje

## Enlaces

| Qué | Enlace |
|---|---|
| Aplicación publicada | https://mygaraje.vercel.app/ |
| Página de componentes | https://mygaraje.vercel.app/componentes.html |
| Archivo de Figma (versión "Entrega Órbita 2") | https://www.figma.com/design/XzMeFn16ll7OgHR8nLjnHi/Plantilla-para-iniciar-proyectos--Community-?node-id=547-513 |

## Decisiones

**Sass.** Uso Sass para dividir el CSS en parciales ordenados en las 7 carpetas de ITCSS y compilarlos en un único `css/main.css` comprimido (`npm run build`), garantizando el orden de cascada con `@layer` (`settings`, `generic`, `elements`, `objects`, `components`, `utilities`) y `meta.load-css()`. Las variables `$` de Sass solo las uso donde CSS no permite meter `var()`, que es en la condición de las media queries (`$bp-md: 42rem` y `$bp-lg: 64rem` en `settings/_breakpoints.scss`). En `tools/_mixins.scss` solo tengo dos mixins cortos para no repetir código: `from($width)` para los cortes de pantalla *mobile-first* y `focus-ring()` para que todos los botones, enlaces e inputs tengan el mismo borde de foco al navegar con el teclado (`:focus-visible`).

**Del sistema al código.** He pasado los primitivos y semánticos de mi Figma a `settings/_custom-properties.scss` manteniendo sus nombres (`--color-primary`, `--color-surface`, `--color-on-surface`, `--color-border`, etc.), convirtiendo los tamaños de `px` a `rem`, dejando los `line-height` sin unidad y usando `clamp()` en `h1` y `h2` para que escalen solos entre móvil y escritorio. Al pasarlo al código vi que me hacían falta fondos suaves para etiquetas y alertas sin poner colores a mano (`--color-primary-soft`, `--color-success-soft`, `--color-warning-soft`, `--color-error-soft`), `--color-error-hover` para el botón de borrar, `--sp-6` (`0.375rem`), `--sp-48` (`3rem`, los 48px mínimos para poder pulsar bien en el móvil o con guantes mientras tocas la moto), `--duration-fast` (`150ms`, que baja a `0ms` si el usuario tiene `prefers-reduced-motion`) y tokens propios en cada componente (`--button-bg`, `--field-border`, `--badge-bg`, `--alert-bg`, `--card-border`).

**Componentes.** Todos siguen BEM en inglés, con selectores de una sola clase, un parcial por componente en `scss/components/` y su muestrario completo en `componentes.html`:
- `Navbar` (`.navbar`): cabecera fija con enlace activo mediante `[aria-current="page"]`, botón de cambio de tema y menú desplegable en móvil controlado con `[aria-expanded]`.
- `Button` (`.button`): variantes primaria, `--secondary`, `--danger`, `--full` e `--icon`; estados normal, `:hover`, `:active`, `:focus-visible` y `:disabled`.
- `Field` (`.field`): inputs, buscadores, fechas, `<select>`, `<textarea>` con contador y checkboxes (`--check` con `accent-color`); estados normal, `:focus-visible`, `:disabled` y error accesible (`[aria-invalid="true"]` / `:user-invalid` unido al texto de error con `aria-describedby`).
- `Badge` (`.badge`): variantes `--success` (*Al día*), `--warning` (*Revisión próxima*) y `--error` (*Alerta urgente* / *Cerrado*).
- `Alert` (`.alert`): variantes `--info`, `--warning` y `--error` con el borde izquierdo más grueso para que no dependa solo del color.
- `Card` (`.card`): tarjeta reutilizada en motos, talleres, tipos de seguimiento e historial, con variante `--featured` y `:hover`.
- `Step Guide` (`.step-guide` y `.video-frame`): asistente interactivo de mantenimiento por pasos con barra `<progress>`, indicador de paso actual con `[aria-current="step"]` y vídeo de apoyo.
- `Panel` y bloques de estructura de vista (`.panel`, `.filter-bar`, `.detail-header`, `.spec-list` y `.data-grid` con `@scope`, `.map-preview`, `.site-footer`).

**Diseño adaptable.** Maquetado *mobile-first* con Flexbox y Grid usando `gap` (cero alturas fijas, cero `!important` y cero etiquetas `<div>` en el HTML) pensando en mis dos Personas:
- **Móvil desde `24.5rem` (`393px`) — El Motero "Manitas":** usa el móvil en el garaje subterráneo con cobertura justa. Todo va en una sola columna cómoda, cabecera compacta de una fila con menú desplegable, botones de `3rem` (`48px`) fáciles de pulsar y vídeo con `loading="lazy"` para no gastar datos hasta entrar en la guía.
- **Cortes en `$bp-md: 42rem` (`672px`) y `$bp-lg: 64rem` (`1024px`, contenedor hasta `75rem`) — El Motero Práctico:** consulta sus motos, alertas y talleres desde el portátil en casa. A partir de `42rem` los filtros pasan a 3 columnas (`2fr 1fr 1fr`) y la ficha técnica a 2 columnas; a partir de `64rem` el menú superior se despliega entero en horizontal.
- **Container Query (`@container`):** aplicada en `.card` dentro de `.card-slot` (`container-type: inline-size`). Si el hueco donde meto la tarjeta mide `17rem` o más, `.card__header` coloca el nombre y la etiqueta en la misma fila; si el hueco es estrecho (como la barra lateral `.card-slot--narrow` de `componentes.html`), los apila en vertical sin mirar el ancho de la pantalla.

**Modo oscuro.** Configurado en `:root` con `color-scheme: light dark`, `<meta name="color-scheme" content="light dark">` y `light-dark()` en todos los tokens semánticos, además de un botón Sol/Luna en la cabecera que cambia `:root[data-theme="light"]` o `:root[data-theme="dark"]` al hacer clic y recuerda la elección. En oscuro evité el negro puro usando `#1a1d20` de fondo, cajas más claras (`#2b3238` y `#3e464e`) para dar profundidad y naranja `#ff8655` con texto oscuro `#1a1d20` para mantener buen contraste en todas las vistas.

## Uso de IA y pendientes

He usado la IA como apoyo y tutoría para organizar las 7 capas de ITCSS con `@layer`, revisar que todo el HTML (incluido el que pinta JavaScript) fuera semántico sin usar `<div>`, comentar el código y revisar fallos visuales en distintos tamaños. Todo el detalle está anotado en el [CHANGELOG.md](CHANGELOG.md). Las pantallas del proyecto, la guía interactiva con fotos propias de las motos y el catálogo `componentes.html` han quedado terminados.
