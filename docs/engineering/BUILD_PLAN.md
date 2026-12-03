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

**Recibido del club (2026-12-02):**
- Autorización de los acudientes para publicar las fotos con menores: confirmada. `CONSENTIMIENTO_MENORES = true`.
- Dirección: Transversal 82B # 83A-47, código postal 111021.
- Teléfono: +57 321 319 7029.
- Aval de los maestros para publicar su información.
- El club no tiene el logo en vector.

**Datos que el club aún debe entregar** (aparecen como `TODO(club)` o como "Por confirmar"):
- Confirmar que el +57 321 319 7029 tiene WhatsApp.
- Confirmar la localidad (Engativá).
- Edades, horarios y precios de cada grupo.
- Copias de las resoluciones y de la vigencia de las afiliaciones.
- Fotografías reales con sus consentimientos.
- Cómo se trabaja Estructura Vital en clase.
- Si existe o se abrirá un grupo de defensa personal solo para mujeres.

**Logo sin vector:** se puede vectorizar el PNG actual (con trazado automático y retoque) o redibujarlo. Queda pendiente de decisión. Mientras tanto se usa el PNG, que se optimiza a WebP.

**Títulos académicos sin publicar:** innaedo.com lista para el Sensei José Mauricio Rodríguez títulos de psicología, doctorados y títulos en medicina. Son afirmaciones de salud y profesiones reguladas, así que se guardan en `pendientes` y no se publican hasta que el club entregue los diplomas o la tarjeta profesional. Los grados marciales sí se publican, con el aval del maestro.

**Decisión pendiente sobre Estructura Vital:** innaedo.com la presenta como programa "pedagógico y terapéutico" que integra medicina tradicional, medicina bioenergética, psicología transpersonal y neurociencias. Eso son afirmaciones de salud. La web nueva la describe de forma neutral, con un aviso de que no reemplaza atención médica ni psicológica, hasta que el club defina el enfoque y su respaldo.

**Coherencia del nombre del club en internet (SEO local):** en los mapas de Bing el club figura como "Club Innaedo de Taekwondo". Conviene unificar con el nombre que se elija (MASTER §31-4) en Google Business Profile, Bing, Apple y el IDRD.

**Observación de marca:** el logo combina el taegeuk coreano con una katana japonesa. Puede leerse como guiño a la formación en Aikidō del equipo, pero conviene que el club confirme su significado para contarlo bien en "El club / filosofía". No se modifica.

**Plan estratégico completo (toda la investigación → web):** [`RESEARCH_TO_WEB_PLAN.md`](RESEARCH_TO_WEB_PLAN.md).

## Pasos

| # | Paso | Entregables | Criterio de aceptación | Estado |
|---|---|---|---|---|
| 1 | **Cimientos** | Proyecto Astro, TypeScript estricto, tokens de diseño, fuentes autoalojadas, logo optimizado, favicon, robots.txt y sitemap | `npm run build` sin errores. Nada de JavaScript en el cliente. | ✅ |
| 2 | **Layout base** | `BaseLayout`: SEO, Open Graph, JSON-LD, skip link, header con CTA, menú móvil accesible, footer con NAP y página 404 | Navegable con teclado, `lang="es-CO"` y un único `h1` por página | ✅ |
| 3 | **Inicio** | Hero tipográfico con el logo, significado de 인내도, entradas por audiencia, credenciales, maestros, Estructura Vital, manifiesto y CTA final | Pasa la checklist B y el manifiesto Anti-Slop. Funciona sin fotos. | ✅ (falta fotografía) |
| 4 | **Programas** | `/taekwondo/` (con las secciones niños, jóvenes y adultos, y competencia), `/hapkido/`, `/defensa-personal/` (con FAQ) y `/estructura-vital/`. Además, migas de pan con JSON-LD, ficha "Lo esencial" y llamado a la acción contextual. | Cada página responde edad, horario, maestro y siguiente paso. Lo que falta aparece como "Por confirmar". | ✅ (faltan edades y horarios del club) |
| 5 | **El club** | `/el-club/`: filosofía en palabras del club, hitos documentados, registros, 13 afiliaciones, emblema y sede. `/maestros/` y una ficha por maestro en `/maestros/{slug}/`, con JSON-LD `ProfilePage`/`Person`. | Cada dato muestra su fuente. Los no verificados se marcan en desarrollo. | ✅ (falta la historia narrada y las fotos) |
| 6 | **Práctico** | `/clase-de-prueba/` (3 pasos y WhatsApp), `/sede/` (Google Maps y Waze), `/preguntas-frecuentes/` (FAQ + JSON-LD), `/horarios-y-precios/` (tabla con `noindex` y fuera del sitemap hasta tener datos) | Agendar una clase de prueba por WhatsApp en menos de 60 s desde el móvil | ✅ (faltan horarios, precios y edades) |
| 7 | **Legal** | `/tratamiento-de-datos/` (Decreto 1377, art. 13: responsable, finalidades, menores, derechos, plazos de consulta y reclamo) y `/privacidad/` (art. 15) | Borradores revisados por un abogado antes del lanzamiento | ✅ borrador (falta revisión jurídica, fecha de vigencia y persona responsable) |
| 8 | **Calidad automatizada** | GitHub Actions `Calidad`: tipos y build, Playwright (axe WCAG 2.2 AA en todas las páginas, SEO, enlaces, menú, teclado, movimiento reducido y presupuesto de JS) y Lighthouse CI (rendimiento ≥ 90, accesibilidad, buenas prácticas y SEO ≥ 95, CLS ≤ 0,05, TBT ≤ 200 ms) | Pipeline en verde | ✅ (local: 117 pruebas OK; Lighthouse 99–100) |
| 9 | **Formulario de clase de prueba** | Endpoint serverless con validación, anti-spam y casilla de autorización no premarcada | Pruebas E2E del flujo completo | ✅ código y pruebas (función de Vercel `api/clase-de-prueba.ts`, 32 pruebas: validación, endpoint, navegador y sin JS). ⏳ Falta configurar el correo (LAUNCH.md §6); mientras tanto ofrece WhatsApp |
| 10 | **DO JANG** | Colección con esquema Zod (exige autor, fuentes y revisión de un maestro para publicar). Índice, plantilla de artículo con JSON-LD `Article`, política editorial y RSS. 3 piezas fundacionales en borrador, visibles solo en previews | Autor, fecha y fuentes en cada pieza | ✅ estructura · ⏳ revisión de los maestros |
| 10b | **Fotos del club y liquid glass** | 12 fotos reales con candado de consentimiento de menores. Header de vidrio, hero con foto, mosaico Comunidad y fotos en encabezados internos. | 0 imágenes de stock o generadas con IA. Fotos con menores ocultas sin consentimiento. | ✅ |
| 11 | **Fotografía e identidad visual** | Sesión fotográfica (CREATIVE_DIRECTION §4) integrada | 0 imágenes de stock o generadas con IA | ⏳ (requiere el club) |
| 12 | **Preview y lanzamiento** | Preview en Vercel ✅; redirecciones 301 desde innaedo.com en `vercel.json` con prueba ✅; cabeceras de seguridad ✅; guía `LAUNCH.md` ✅ | Puntaje ≥ 85/100 en el framework (MASTER §28) | 🟡 **73/100** (autoevaluación con evidencia en `EVALUACION_LANZAMIENTO.md`). Objetivos táctiles ≥ 44 px y 0 desbordes a 360 px ✅. La ruta a 85 depende sobre todo del club: pruebas con usuarios, DO JANG, historias, GBP y analítica |
| 13 | **Historia (/historia/)** | Seis capítulos con fuentes, en la dirección Gil. Tiene una puerta de publicación: aprobación del club, firma de un maestro y ningún pendiente que bloquee. Al publicarse, se activan solos el sitemap, el menú, el pie, los enlaces desde El club, Taekwondo y Hapkido, y `llms.txt`. | El build falla si se publica con algo pendiente. Lighthouse dentro del presupuesto. | ✅ construida · ⏳ aprobación del club (`docs/design/HISTORIA_REVISION_CLUB.md`) |

## Cómo trabajar cada paso
1. Rama de trabajo, commits pequeños y PR en borrador.
2. Antes de cerrar un paso:
   - `npm run build`.
   - Revisión con la checklist.
   - Captura móvil y desktop.
3. Ningún dato nuevo del club sin `fuente`. Si no hay respaldo, se pone `TODO(club)`.
