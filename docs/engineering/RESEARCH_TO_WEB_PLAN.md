# Plan estratégico: de la investigación a la web

> Auditoría del 2026-12-02 de **todos** los documentos de investigación (`docs/`) contra lo que la web ya tiene. Cada elemento queda con estado, ola de ejecución y dependencia.
> **Leyenda:**
> - ✅ hecho
> - 🟡 parcial
> - ⏳ depende del club
> - 🔨 se puede hacer ya
> - ❌ descartado, con razón

## 1. La estrategia en una frase

**Convertir la evidencia real del club en prestigio visible.** El orden de ejecución sigue el impacto: primero lo que la gente necesita para confiar y decidir, después lo que la hace volver y recomendar, y al final lo que construye autoridad fuera de la web.

## 2. Olas de ejecución

```mermaid
flowchart LR
  O1[Ola 1 · Ya<br/>sin datos del club] --> O2[Ola 2 · Con datos<br/>del club]
  O2 --> O3[Ola 3 · Marca viva<br/>y comunidad]
  O3 --> O4[Ola 4 · Autoridad<br/>y crecimiento]
```

| Ola | Objetivo | Cuándo |
|---|---|---|
| 1 | Sitio listo para lanzar: migración sin pérdidas, revista DO JANG, firma visual, medición | Ahora |
| 2 | Responder todas las dudas de decisión con datos reales | Cuando el club entregue la información |
| 3 | Hacer que la web se sienta viva y que la gente vuelva | Primeros 3 meses tras el lanzamiento |
| 4 | Lograr que otros hablen del club: Google, la IA, prensa y aliados | De 3 a 12 meses |

## 3. Matriz completa: investigación → web

### 3.1 Psicología, prestigio y experiencia (`PSYCHOLOGY_PRESTIGE_AND_BRAND_EXPERIENCE.md`)

| Principio | Aplicación en la web | Estado | Ola |
|---|---|---|---|
| Juicio estético en 50 ms | Hero con foto real, titular y un CTA | ✅ | — |
| Prototipicidad | Menú y estructura convencionales; originalidad en la tipografía, la foto y la voz | ✅ | — |
| Credibilidad (Stanford) | Dirección, teléfono, resoluciones, NIT, maestros con grados | ✅ | — |
| Credibilidad: verificación externa | Enlace a la verificación Kukkiwon (Digital ID) de cada maestro | ⏳ números de certificado | 2 |
| Fecha de actualización visible | "Actualizado el…" en horarios y fichas | 🔨 | 1 (junto con los horarios) |
| Information scent | Entradas por necesidad ("Busco algo para mi hijo…") | ✅ | — |
| Brecha de curiosidad | "Por qué nos llamamos así"; artículos DO JANG con preguntas reales | 🟡 | 1 (DO JANG) |
| Transporte narrativo | "Historias del camino": alumnos reales con consentimiento | ⏳ entrevistas | 3 |
| Regla pico-final | Confirmación cálida de la clase de prueba: qué llevar y cómo llegar | 🟡 (WhatsApp) | 2 |
| Autodeterminación: autonomía | Elegir grupo y horario sin llamar | ⏳ horarios | 2 |
| Autodeterminación: competencia | El camino del cinturón | ✅ | — |
| Autodeterminación: vínculo | Mosaico de comunidad, rituales | ✅ | — |
| Identidad social | Nombre colectivo de la comunidad, parche, "Somos IN NAE DO" | ⏳ co-creación | 3 |
| Yo posible y autoeficacia | Trayectorias reales (de cinturón blanco a instructor) | ⏳ historias | 3 |
| Rituales | Saludo, examen, certificado | ✅ | — |
| Ritual nuevo: "primer paso" | Kit de bienvenida digital y foto de la primera clase | ⏳ aprobación | 3 |
| Ritual nuevo: "Libro del camino" | Registro opcional de ascensos de grado | ⏳ aprobación y consentimiento | 3 |
| Brand coolness | Contenido vertical hecho por los alumnos y consejo creativo juvenil | ⏳ | 3 |
| Autenticidad y herencia | Hitos documentados; historia narrada y archivo. `/historia/` está lista y espera la aprobación del club (HISTORIA_REVISION_CLUB) | 🟡 | 2 (historia) |
| Prestigio discreto (*quiet luxury*) | Cifras verificables sin adjetivos; estándares publicados | 🟡 | 2 (estándares de examen) |
| Ciencia honesta | "Lo que dice la investigación" con citas | ✅ | — |
| Ética: sin dark patterns | Sin escasez falsa, temporizadores ni pop-ups | ✅ | — |
| Hipótesis H1–H6 | Pruebas de 5 segundos, tree test, A/B del formulario | 🟡 kit listo (`docs/research/PRUEBAS_CON_USUARIOS.md`) · ⏳ aplicarlo con usuarios reales | 4 |

### 3.2 Marca (`BRAND_STRATEGY.md`, `CREATIVE_DIRECTION.md`)

| Elemento | Aplicación | Estado | Ola |
|---|---|---|---|
| Significado 인내도 | Inicio y El club | ✅ | — |
| Manifiesto | Inicio | ✅ | — |
| Manifiesto en video | Pieza audiovisual corta | ⏳ | 3 |
| Valores (respeto, perseverancia, autocontrol, servicio, excelencia) | Página o bloque "Lo que nos guía" | ⏳ confirmar los valores reales con los maestros | 2 |
| Línea de marca | "Camino de la perseverancia" (provisional) | 🟡 decisión | 2 |
| Códigos de marca | Línea de corte, sello Hangul, cinturones como color, numeración editorial | ✅ | — |
| Firma de movimiento: transición "corte" entre páginas | View Transition diagonal de marca, solo CSS; sin movimiento con `prefers-reduced-motion` | ✅ | — |
| Equipo de competencia como sub-marca | Página propia con logros oficiales | ⏳ resultados | 2 |
| Emblema explicado (taegeuk y katana) | El club → emblema | ⏳ significado | 2 |
| Brief fotográfico profesional | Sesión fotográfica | ⏳ presupuesto | 3 |

### 3.3 Diseño (`DESIGN_SYSTEM.md`, `BENCHMARKS.md`)

| Elemento | Estado | Ola |
|---|---|---|
| Tokens, tipografía, paleta del logo, *liquid glass* y metal | ✅ | — |
| Inicio v2 con arquitectura emocional | ✅ | — |
| Imágenes Open Graph por página: foto real 1200×630, recorte por zona de interés y alt propio (al compartir en WhatsApp y redes) | ✅ | — |
| Fichas de maestro con foto | ⏳ fotos | 3 |
| Archivo histórico interactivo (referente: FC Porto Memorial) | ⏳ archivo | 3 |
| Calendario de eventos con RSVP (referente: Strava) | ⏳ eventos | 2 |
| Revista editorial con taxonomía (referente: Patagonia Stories) | ✅ | — |
| Documental por temporada (referente: Salomon) | ⏳ | 3 |
| Objeto 3D (cinturón 360°) | ❌ Experimento de bajo valor y alto costo en móvil | — |

### 3.4 SEO, GEO y AEO (`SEO_GEO_AEO_STRATEGY.md`)

| Elemento | Estado | Ola |
|---|---|---|
| Arquitectura de URLs en español, títulos y descripciones únicos | ✅ | — |
| JSON-LD: SportsClub, Person, BreadcrumbList, FAQPage, ItemList | ✅ | — |
| JSON-LD: Article (DO JANG) y Event (eventos) | ✅ Article / ⏳ Event | — / 2 |
| `openingHoursSpecification` | ⏳ horarios | 2 |
| Redirecciones 301 desde innaedo.com | ✅ `vercel.json` + prueba | — |
| Sitemap y robots con política de bots de IA | ✅ | — |
| Topic clusters del DO JANG | 🟡 3 borradores | 1 |
| RSS del DO JANG | ✅ | — |
| `llms.txt` (experimental, bajo costo): se genera desde `src/data`, solo páginas indexables | ✅ | — |
| Google Business Profile, Bing Places, Apple Business Connect | ⏳ cuenta del club | Lanzamiento |
| Search Console y Bing Webmaster (AI Performance) | ⏳ cuenta del club | Lanzamiento |
| Mismo nombre en todas partes (hoy Bing dice "Club Innaedo de Taekwondo") | ⏳ decisión del nombre | Lanzamiento |
| Reseñas reales enlazadas | ⏳ GBP | 2 |
| Backlinks: Liga, IDRD, Kukkiwon, colegios, juntas de acción comunal, prensa | ⏳ relaciones | 4 |
| Guía citable "Artes marciales y niños: lo que dice la evidencia" | 🟡 borrador | 1 (revisión) |
| Prueba mensual en asistentes de IA | ⏳ después del lanzamiento | 4 |

### 3.5 Ingeniería y calidad (`TECHNICAL_ARCHITECTURE.md`, `QUALITY_CHECKLIST.md`)

| Elemento | Estado | Ola |
|---|---|---|
| Astro SSG, TypeScript estricto, CI (Playwright, axe, Lighthouse) | ✅ | — |
| Ramas `dev` → `qa` → `main` y Vercel | ✅ | — |
| Analítica sin cookies (Vercel Web Analytics) | 🟡 código listo; falta activarla en Vercel y poner `PUBLIC_ANALITICA_SRC` (LAUNCH §4) | 1 |
| Datos de campo de Core Web Vitals (Speed Insights) | 🟡 código listo; falta `PUBLIC_VELOCIDAD_SRC` (LAUNCH §4) | 1 |
| Formulario de clase de prueba (serverless) | ❌ por ahora: WhatsApp cubre el flujo. Se reevalúa con datos | 4 |
| CMS para el staff (Decap o Sanity) | ⏳ cuando el DO JANG tenga ritmo | 3 |
| Versión en inglés | ❌ hasta que haya demanda medida | 4 |
| Revisión legal | ⏳ abogado | Lanzamiento |

## 4. Ola 1: ejecución inmediata (orden)

1. **Lanzamiento:**
   - Redirecciones 301 desde las URLs de innaedo.com.
   - `docs/engineering/LAUNCH.md`, con los pasos de dominio, GBP, Search Console y Bing.
2. **DO JANG:**
   - Colección de contenido y página índice.
   - 3 piezas fundacionales en borrador, que se ven solo en previews hasta que las aprueben los maestros:
     - "인내도: por qué nos llamamos así".
     - "Tu primera clase, paso a paso".
     - "Artes marciales y niños: lo que dice la evidencia".
   - Política editorial, Article JSON-LD y RSS.
3. ✅ **Imágenes Open Graph por página:** se generan en el build con las fotos reales del club.
4. ✅ **Firma de movimiento:** transición "corte" diagonal entre páginas (View Transitions, respeta el movimiento reducido).
5. ✅ **`llms.txt`.** 🟡 **Medición:** Vercel Web Analytics y Speed Insights; el código está listo y falta activarlos en el panel (LAUNCH §4).

## 5. Lo que el club debe entregar (desbloquea la Ola 2)

| Dato | Desbloquea |
|---|---|
| Horarios, edades y precios | Tabla de horarios, autonomía, `openingHours` |
| Números de certificado Kukkiwon de los maestros | Sello de verificación externa |
| Fotos de los maestros (retrato) | Fichas completas |
| Historia narrada y fotos de archivo | Archivo histórico |
| Valores y estándares de examen | Páginas "Lo que nos guía" y "Exámenes" |
| Resultados de competencia oficiales | Equipo de competencia y eventos |
| Significado del emblema (katana) | Página del emblema |
| Revisión del abogado | Publicar los textos legales |
| Cuenta de Google Business Profile | Reseñas y SEO local |
