# Plan de construcción paso a paso: IN NAE DO

> Arranque autorizado por el club el 2026-12-02. Las decisiones de la §31 que siguen abiertas se resuelven con **valores provisionales** en el código, marcados con `TODO(club):`. Cambiar cualquiera de ellos no exige rehacer el sitio.
> Cada paso se cierra cuando cumple su criterio de aceptación y los ítems que le aplican de la [QUALITY_CHECKLIST](../QUALITY_CHECKLIST.md).

## Decisiones provisionales adoptadas para arrancar

| Decisión (MASTER §31) | Valor provisional | Por qué |
|---|---|---|
| Logo | **Se usa el logo oficial actual**: taegeuk rojo/azul, wordmark serif, katana y la firma "Camino de la perseverancia · Club de Taekwondo y Hapkido" | Es lo que el club entregó. No se rediseña. |
| Paleta | Se deriva del logo: **Tinta #231F20**, **Rojo taegeuk #E2202A**, **Azul taegeuk #294B98**, Dobok #F4F1EA | Antes se proponía un bermellón genérico; ahora la paleta sale del activo real. Ver DESIGN_SYSTEM §2. |
| Línea de marca | "Camino de la perseverancia" | Es real y ya la usa el club. Las alternativas siguen en evaluación. |
| Grafía | IN NAE DO en logotipo y titulares, In Nae Do en texto | BRAND §9 |
| Tratamiento | Tú | Voz joven. Se puede cambiar en el copy. |
| Bots de IA | Permitir bots de búsqueda y de entrenamiento | SEO §8 |
| Stack | Astro 7 (SSG) + TypeScript estricto + CSS con tokens | TECHNICAL_ARCHITECTURE §2 |
| Datos del club | Se toman de innaedo.com con `fuente` y `verificado: false` hasta recibir documentos | CLAUDE.md, regla 1 |

**Datos que el club debe entregar** (todos aparecen como `TODO(club)` en `src/data/club.ts`):
- Dirección y sede.
- Número de WhatsApp.
- Horarios y precios.
- Copias de las resoluciones y certificados de grado.
- Autorización de publicación de cada maestro.
- Fotografías reales con sus consentimientos.
- Logo en vector (SVG o AI/PDF). Hoy solo hay PNG de 1000×750.

**Observación de marca:** el logo combina el taegeuk coreano con una katana japonesa. Puede leerse como guiño a la formación en Aikidō del equipo, pero conviene que el club confirme su significado para contarlo bien en "El club / filosofía". No se modifica.

## Pasos

| # | Paso | Entregables | Criterio de aceptación | Estado |
|---|---|---|---|---|
| 1 | **Cimientos** | Proyecto Astro, TypeScript estricto, tokens de diseño, fuentes autoalojadas, logo optimizado, favicon, robots.txt y sitemap | `npm run build` sin errores. Nada de JavaScript en el cliente. | ✅ |
| 2 | **Layout base** | `BaseLayout`: SEO, Open Graph, JSON-LD, skip link, header con CTA, menú móvil accesible, footer con NAP y página 404 | Navegable con teclado, `lang="es-CO"` y un único `h1` por página | ✅ |
| 3 | **Inicio** | Hero tipográfico con el logo, significado de 인내도, entradas por audiencia, credenciales, maestros, Estructura Vital, manifiesto y CTA final | Pasa la checklist B y el manifiesto Anti-Slop. Funciona sin fotos. | ✅ (falta fotografía) |
| 4 | **Programas** | `/taekwondo/` (niños, jóvenes y adultos, competencia), `/hapkido/`, `/defensa-personal/` y `/estructura-vital/` | Cada página responde edad, horario, maestro y siguiente paso | ⏳ |
| 5 | **El club** | `/el-club/` (historia y filosofía), `/maestros/`, `/el-club/credenciales/` | Cada dato muestra su fuente. Los no verificados se marcan en desarrollo. | ⏳ |
| 6 | **Práctico** | `/horarios-y-precios/`, `/sede/`, `/preguntas-frecuentes/`, `/clase-de-prueba/` | Agendar una clase de prueba por WhatsApp en menos de 60 s desde el móvil | ⏳ (requiere datos del club) |
| 7 | **Legal** | `/tratamiento-de-datos/` y `/privacidad/` | Borradores revisados por un abogado antes del lanzamiento | ⏳ |
| 8 | **Calidad automatizada** | Playwright + axe + Lighthouse CI en GitHub Actions | Pipeline en verde con los presupuestos de rendimiento | ⏳ |
| 9 | **Formulario de clase de prueba** | Endpoint serverless con validación, anti-spam y casilla de autorización no premarcada | Pruebas E2E del flujo completo | ⏳ (requiere elegir hosting) |
| 10 | **DO JANG** | Colección editorial y 4–6 piezas fundacionales con autor | Autor, fecha y fuentes en cada pieza | ⏳ |
| 11 | **Fotografía e identidad visual** | Sesión fotográfica (CREATIVE_DIRECTION §4) integrada | 0 imágenes de stock o generadas con IA | ⏳ (requiere el club) |
| 12 | **Preview y lanzamiento** | Despliegue de preview, redirecciones 301 desde innaedo.com y checklist H | Puntaje ≥ 85/100 en el framework (MASTER §28) | ⏳ |

## Cómo trabajar cada paso
1. Rama de trabajo, commits pequeños y PR en borrador.
2. Antes de cerrar un paso:
   - `npm run build`.
   - Revisión con la checklist.
   - Captura móvil y desktop.
3. Ningún dato nuevo del club sin `fuente`. Si no hay respaldo, se pone `TODO(club)`.
