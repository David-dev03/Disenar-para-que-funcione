# CHANGELOG - Registro de Actividades y Asistencia de IA (Órbita 2)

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

### 2026-12-11 · Sesión de Arquitectura CSS, Maquetación Semántica y Auditoría
- **Qué se le pidió a la IA**:
  - Guía paso a paso sobre cómo organizar el proyecto con Dart Sass, las 7 capas de ITCSS con `@layer` y nomenclatura BEM.
  - Revisión de etiquetas de HTML5 semántico para eliminar todos los `<div>` tanto en `index.html` y `componentes.html` como en el renderizado dinámico de `js/ui.js`.
  - Respaldo de lectura local sobre `db.json` para que la aplicación funcione publicada sin depender de `json-server`.
  - Auditoría visual en navegador para detectar fallos de encuadre, contraste en superficies forzadas y Container Queries.
- **Qué devolvió la IA**:
  - Explicación de cada capa ITCSS, tokens de componente, uso de `light-dark()`, `@container` en `.card` y `@scope` en listas de definición `<dl>`.
  - Detección de tres ajustes visuales (orden de `.container` respecto a `.stack`, recalculo de `color` en `.theme-box` y columna fija en la demo de Container Query).
- **Qué se conservó**:
  - La arquitectura de carpetas `scss/`, la estructura semántica sin `<div>`, los tokens sincronizados con la Guía de estilo de Figma y el catálogo `componentes.html` con comparativa en vivo de modos.
- **Qué se cambió**:
  - Personalización del catálogo real de motocicletas en `db.json` con fotografías propias (Kawasaki Z900, BMW S 1000 RR, Yamaha YZF-R7 y Ducati Monster) y captura libre de OpenStreetMap de Cádiz, ajustando la proporción de imagen a `4 / 3` para encuadrar fotografías verticales reales.