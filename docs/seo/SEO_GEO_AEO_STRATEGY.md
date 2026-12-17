# Estrategia SEO, GEO, AEO y SEO local — IN NAE DO

> Clasificación de cada recomendación: **[OF]** evidencia oficial · **[EST]** estudio · **[PRAC]** práctica observada · **[EXP]** experimental. Fuentes en [SOURCES.md](../research/SOURCES.md) §4.
> **Ninguna táctica garantiza posiciones en Google ni menciones en IA.**
> **No hay datos de volumen de búsqueda** (sin acceso a herramientas de keywords). Las consultas listadas provienen del autocompletado de Google observado el 2026-12-02 y deben medirse con Search Console y Keyword Planner tras el lanzamiento.

## 1. Diagnóstico
- innaedo.com **no aparece** para "In Nae Do Bogotá taekwondo"; solo para "Club Innaedo" Bogotá. Sin meta descriptions, slugs incorrectos, sin dirección, sin schema, sin GBP verificado observable.
- Competidor de referencia técnica: Subak (Astro + SportsClub JSON-LD + FAQ + cómo llegar).
- El terreno local en "engativá" muestra poca competencia observable (sin sugerencias de autocompletado).
- **Para un club local, el Local Pack de Google es el campo principal**: en consultas locales apareció 93 % de las veces vs. 15 % de AI Overviews (Whitespark 2026) **[PRAC]**.

## 2. Principios rectores (lo que dice Google en 2026)
1. Contenido útil, original, para personas; dejar claro **quién** lo escribe y **cómo** **[OF]**.
2. Para AI Overviews / AI Mode **no hay requisitos técnicos adicionales**: indexable + apto para snippet **[OF]**. La guía de mayo 2026 declara **innecesarios** llms.txt, "chunking", reescribir para IA y schema "especial" **[OF]**.
3. Trust es el núcleo de E-E-A-T; defensa personal roza YMYL (seguridad física) → credenciales verificables de instructores **[PRAC sobre guía de evaluadores]**.
4. Spam: no link schemes, no scaled content abuse (incluye contenido masivo con IA), no site reputation abuse **[OF]**.

## 3. Arquitectura SEO y URLs (propuesta)

| URL | Intención principal | Consultas observadas relacionadas |
|---|---|---|
| `/` | Navegacional + local | "club in nae do", "taekwondo engativá" |
| `/taekwondo/` | Comercial | "taekwondo bogota", "clases de taekwondo" |
| `/taekwondo/ninos/` | Comercial (padres) | "clases de taekwondo para niños", "…de 3 años", "…en bogotá", "…precios" |
| `/taekwondo/adultos/` | Comercial | "taekwondo bogota adultos" |
| `/taekwondo/competencia/` | Comercial/afiliación | "liga taekwondo bogota" |
| `/hapkido/` | Comercial (nicho) | "hapkido bogota" |
| `/defensa-personal/` | Comercial | "defensa personal bogota clases", "…mujeres" (separar de intención de compra de productos) |
| `/estructura-vital/` | Marca / informativa | Método propio |
| `/horarios-y-precios/` | Transaccional | "cuanto cuesta taekwondo", "…clases" |
| `/clase-de-prueba/` | Transaccional | — |
| `/maestros/` + `/maestros/{slug}/` | Confianza / E-E-A-T | nombres de instructores |
| `/el-club/` (historia, filosofía, credenciales) | Confianza | "in nae do significado" |
| `/sede/` (o `/engativa/` si aplica) | Local | "taekwondo cerca de mi", "taekwondo engativá" |
| `/eventos/` + `/eventos/{slug}/` | Informativa/local | torneos, exámenes, seminarios |
| `/do-jang/` + `/do-jang/{categoria}/{slug}/` | Informativa (clusters) | ver §5 |
| `/preguntas-frecuentes/` | Informativa | "desde qué edad", "qué necesito", "cuánto cuesta el examen" |
| `/privacidad/`, `/cookies/`, `/tratamiento-de-datos/` | Legal | — |

Reglas: URLs en español, cortas, sin fechas; **redirecciones 301** desde todas las URLs de innaedo.com actuales (mapear las 10 páginas existentes vía `/wp-json/wp/v2/pages`); un canonical por página; `hreflang` solo cuando exista inglés (fase futura: `/en/`).

## 4. On-page (estándar por página)
- `<title>` ≤ ~60 caracteres con intención + marca: "Taekwondo para niños en Bogotá (Engativá) | IN NAE DO" *(confirmar localidad)*.
- Meta description útil (no garantiza snippet).
- Un `h1`; jerarquía real; primera respuesta directa en el primer párrafo (bueno para usuarios, snippets e IA).
- Datos concretos: edades, días, horas, precio o rango, qué llevar, cómo llegar.
- Autoría y fecha de actualización visibles en contenido editorial.
- Enlaces internos descriptivos (programa ↔ instructor ↔ historia ↔ evento).
- Imágenes: nombre de archivo descriptivo, alt, dimensiones, formatos modernos.

## 5. Topic clusters del DO JANG (contenido original, no masivo)

| Pilar | Ejemplos de piezas (originales, con autor) | Rol |
|---|---|---|
| Empezar | "Tu primera clase, minuto a minuto"; "Qué necesita tu hijo para empezar"; "¿Desde qué edad?" | AEO, conversión padres |
| Taekwondo | "Cinturones y grados: qué significa cada uno en nuestro club"; "Poomsae vs. kyorugi" | Autoridad temática |
| Hapkido | "Qué es Hapkido y en qué se diferencia del Taekwondo"; "Hapkido para defensa personal" | Nicho sin competencia |
| Defensa personal | "Defensa personal para mujeres en Bogotá: qué esperar de un curso serio" | Intención local |
| Filosofía y cultura | "인내: por qué nos llamamos así"; "Por qué saludamos al entrar" | Marca + citabilidad |
| Ciencia honesta | "Lo que dice la investigación sobre artes marciales y niños (y lo que no)" — con citas | **Citabilidad GEO** (estadísticas + fuentes) |
| Competencia | Crónicas de torneos con resultados oficiales enlazados | Menciones y backlinks |
| Liderazgo / Estructura Vital | Método explicado por su creador | E-E-A-T |
| Archivo | Historia del club con documentos | Heritage |

Ritmo realista: **2 piezas/mes de calidad** > 20 piezas genéricas. Política editorial pública (quién escribe, cómo se verifica, cómo se corrige).

## 6. Datos estructurados (JSON-LD)
| Tipo | Dónde | Notas |
|---|---|---|
| `SportsClub` (subtipo de `SportsActivityLocation` → `LocalBusiness`) | Home / sede | name exacto, address, geo, telephone, url, openingHoursSpecification, image, logo, priceRange, `sameAs` (Instagram, Facebook, YouTube, Liga, IDRD si hay URL pública), `member`/`memberOf` según aplique **[OF]** |
| `Organization` | Global | logo, sameAs, legalName, `taxID` (NIT) — ayuda a desambiguar entidad **[OF]** |
| `Person` | Fichas de maestros | jobTitle, `hasCredential` (EducationalOccupationalCredential), `affiliation`, sameAs **[OF schema.org; sin rich result]** |
| `Event` | Eventos | Tiene rich result; completar propiedades obligatorias de la doc **[OF]** |
| `Article`/`BlogPosting` | DO JANG | author (Person), datePublished/Modified |
| `BreadcrumbList` | Todas | — |
| `FAQPage` | FAQ | **Sin rich result** desde 2026 (antes restringido en 2023); aporta solo semántica **[OF/PRAC]** |
| `Course` | Programas | Rich result retirado en 2025; solo semántica **[OF]** |

El schema debe coincidir con el contenido visible. Validar con Rich Results Test y validator.schema.org.

## 7. SEO técnico y rendimiento
- Core Web Vitals p75: **LCP ≤ 2,5 s · INP ≤ 200 ms · CLS ≤ 0,1** **[OF]**.
- Mobile-first indexing: paridad total de contenido y schema en móvil **[OF]**.
- `sitemap.xml` generado automáticamente; `robots.txt` (robots no sirve para desindexar: usar `noindex`) **[OF]**.
- HTTPS, sin cadenas de redirección, 404 real con status 404.
- Open Graph + Twitter Cards por página con imagen 1200×630 diseñada.

## 8. GEO / AEO: aparecer y ser citado por asistentes de IA

| Táctica | Clase | Aplicación |
|---|---|---|
| Ser indexable y apto para snippet en Google y Bing | [OF] | Base de AI Overviews, AI Mode y Copilot |
| Permitir bots de búsqueda de IA: `OAI-SearchBot`, `Claude-SearchBot`, `PerplexityBot`, `Googlebot`, `Bingbot` | [OF] | robots.txt explícito |
| Bots de entrenamiento (`GPTBot`, `ClaudeBot`, `Google-Extended`) | [OF] | **Decisión de negocio**; no afecta visibilidad en búsqueda. Recomendación: permitir (mayor exposición de la entidad), salvo objeción del club |
| Menciones de marca en la web (prensa, liga, IDRD, YouTube) | [EST, correlacional] | Ahrefs: menciones ρ≈0,66 con visibilidad en AIO vs. backlinks ρ≈0,22 → priorizar PR real |
| Citas, estadísticas y fuentes en el contenido | [EST, 2023–24] | Paper GEO (KDD 2024): hasta ~40 % más visibilidad en su benchmark; efecto varía por dominio |
| Respuestas directas y autocontenidas (qué, cuándo, cuánto, dónde) | [PRAC] | Primer párrafo de cada página responde la pregunta |
| Entidad coherente: mismo nombre, NAP, descripción y `sameAs` en todas partes | [PRAC] | Desambiguar de "In Nae Do Kwan" (Argentina) |
| Medir en Bing Webmaster Tools "AI Performance" (citas en Copilot) | [OF] | Registrar sitio desde el lanzamiento |
| `llms.txt` y versiones Markdown | [EXP] | Google lo declara innecesario; coste bajo → **prioridad baja**, implementar solo si es trivial en el build |

**Prueba de visibilidad en IA (mensual):** protocolo completo de 20 preguntas en [PROTOCOLO_VISIBILIDAD_IA.md](PROTOCOLO_VISIBILIDAD_IA.md). Resumen: preguntar en ChatGPT, Perplexity, Gemini, Copilot y Claude: "mejor club de taekwondo en Engativá", "dónde aprender hapkido en Bogotá", "clases de defensa personal para mujeres Bogotá", "qué es In Nae Do". Registrar si aparece, si es correcto y qué fuente cita. Es observación, no métrica estable.

## 9. SEO local

**Google Business Profile (prioridad #1)**
- Nombre **exacto** del letrero/documentos (sin keywords añadidas — viola directrices) **[OF]**.
- Categoría principal precisa (p. ej. escuela de taekwondo / de artes marciales — elegir la existente más específica), secundarias para Hapkido/defensa personal.
- Dirección (o área de servicio si no se atiende público en la sede) **[OF]**, horarios reales, festivos, teléfono/WhatsApp, URL con UTM.
- Fotos reales mensuales, publicaciones de eventos, respuestas a todas las reseñas.
- Reseñas: pedirlas de forma sistemática y honesta (sin incentivos, sin reseñas falsas, sin filtrar solo a satisfechos).

**Otros:** Bing Places (importa desde GBP), Apple Business Connect, directorios locales relevantes (cadaclase.com.co, emagister, superprof, tusclases — solo si aportan, con NAP idéntico), listado IDRD y Liga.

**Ranking local = relevancia + distancia + prominencia** **[OF]**; la prominencia incluye enlaces, artículos, directorios y reseñas.

## 10. Autoridad digital y backlinks legítimos

| Oportunidad | Cómo verificarla | Prioridad |
|---|---|---|
| Liga de Taekwondo de Bogotá (taekwondobogota.com) | Preguntar si publica directorio/noticias de clubes afiliados | Alta |
| IDRD / bogota.gov.co | Listado de clubes con RD; noticias de eventos en Engativá | Alta |
| Kukkiwon (verificación de Dan, Digital ID) | Enlazar perfiles verificables de maestros | Alta (confianza) |
| Federación Colombiana de Taekwondo / Liga y Federación de Hapkido | Resultados oficiales de torneos | Media |
| GTTF, CKWF, GHA, WT Chang Moo Kwan | Directorios de escuelas afiliadas | Media |
| Colegios y juntas de acción comunal de Engativá | Talleres de defensa personal / convenios | Alta (local + comunidad) |
| Medios locales (alcaldía local, periódicos comunitarios, El Tiempo/Bogotá) | Historias de interés humano, resultados | Media |
| Universidades (bienestar universitario) | Talleres, investigación conjunta sobre deporte formativo | Media |
| Recurso citable propio: "Guía honesta: artes marciales para niños según la evidencia" | Contenido que otros enlazan | Media-alta |

Patrocinios o enlaces pagados → `rel="sponsored"`. **Prohibido:** compra de enlaces, PBN, intercambios masivos, reseñas falsas, contenido masivo con IA.

## 11. Ecosistema digital coherente

```mermaid
flowchart LR
  W[Web innaedo.com<br/>fuente de verdad] --- G[Google Business Profile]
  W --- B[Bing Places / Apple]
  W --- I[Instagram / TikTok / YouTube]
  W --- L[Liga · IDRD · Kukkiwon · Federaciones]
  W --- P[Prensa y aliados]
  W --- N[Newsletter / WhatsApp Channel]
  I -->|historias cortas| W
  W -->|DO JANG largo| I
```

La web es la **fuente de verdad** de la entidad (nombre, NAP, horarios, maestros, credenciales). Todo lo demás la referencia y es coherente con ella.

## 12. KPIs SEO/GEO
Impresiones y clics en Search Console por cluster · posiciones para consultas locales clave · acciones en GBP (llamadas, rutas, clics web) · reseñas (número, recencia, promedio) · dominios de referencia de calidad · menciones de marca · citas en Bing AI Performance · resultado de la prueba mensual en asistentes · Core Web Vitals de campo (CrUX/RUM).
