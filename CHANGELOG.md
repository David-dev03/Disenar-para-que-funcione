# CHANGELOG - Registro de Actividades y Asistencia de IA

## Proyecto: Sistema Visual MyGaraje (Órbita 2)

### 2026-11-08 · Sesión de Diseño de Sistema Visual y Mockups
- **Qué se le pidió a la IA**: 
  - Asistencia para calcular contrastes WCAG de la paleta Orange/Gray.
  - Estructuración de la escala de tokens semánticos (Light/Dark) y nomenclatura CSS.
  - Tabla de correspondencia entre los 8 niveles tipográficos de Roboto y etiquetas semánticas de HTML.
  - Revisión estricta de jerarquía visual y accesibilidad en las 6 pantallas del Happy Path.
- **Qué devolvió la IA**:
  - Lista de tokens primitivos y semánticos con sintaxis `var(--color-...)`.
  - Mediciones de contraste Stark para la Guía de estilo.
  - Justificaciones técnicas basadas en leyes de Gestalt (proximidad), Ley de Fitts y criterios WCAG 2.5.5.
- **Qué se conservó**:
  - Los nombres y sintaxis de variables semánticas.
  - Las tablas de contraste y correspondencia HTML para la página `🎨 Guía de estilo`.
  - La estructura de variantes de estado en componentes maestros (`Default`, `Hover`, `Pressed`, `Disabled`, `Focus`, `Error`).
- **Qué se cambió**:
  - Ajuste visual manual de componentes en Figma para adaptarse a la estética de taller/dashboard motero.
  - Creación y afinado de Auto Layout en tarjetas, inputs y botones.
  - Implementación práctica de modos claro y oscuro en Figma mediante el selector de colecciones.

## Proyecto: Maquetación HTML5, Sass, ITCSS y BEM (Órbita 3)

### 2026-12-11 / 2026-12-12 · Maquetación Semántica, Arquitectura ITCSS y Despliegue
- **Qué se le pidió a la IA**:
  - Guía paso a paso para organizar Sass con las 7 capas de ITCSS (`@layer`) y nomenclatura BEM.
  - Ayuda para adaptación de `js/almacen.js` para leer `db.json` cuando la web está publicada en Vercel sin servidor local.
  - Ayuda con algunas cosas que fallaron.
- **Qué devolvió la IA**:
  - Estructura de parciales en `scss/`, uso de `light-dark()` con `:root[data-theme]`, `@container` en `.card` y `@scope` en listas `<dl>`.
  - Detección de ajustes visuales en la cabecera móvil, encuadre de fotos verticales y comparativa de modos en `componentes.html`.
- **Qué se conservó**:
  - La organización en 7 carpetas de `scss/` y los ajustes de lo que fallaba.
- **Qué se cambió**:
  - Catálogo `db.json` personalizado con mis 4 motos (Kawasaki Z900 con foto propia, BMW S 1000 RR, Yamaha YZF-R7 y Ducati Monster) y mapa de Cádiz.
  - Rediseño del header en móvil con menú desplegable, botón con icono Sol/Luna e incorporación de vídeo tutorial real en la guía interactiva por pasos.
