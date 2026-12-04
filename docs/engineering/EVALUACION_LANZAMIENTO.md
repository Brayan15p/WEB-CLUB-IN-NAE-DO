# Evaluación de lanzamiento (MASTER §28)

> Fecha: 2026-12-03 (actualizada; la primera evaluación fue el 2026-12-02) · Rama: `claude-code/loving-bohr-c2blhj` · Evaluador: equipo de desarrollo (autoevaluación).
> MASTER §28 pide que el puntaje final lo dé **un revisor externo**. Esta autoevaluación es la línea de partida: cada criterio trae su evidencia para que el revisor la compruebe.
> Regla de puntaje: cada criterio vale una fracción igual de su dimensión. Un criterio sin evidencia vale 0, aunque "probablemente" se cumpla.

## Resultado

| | |
|---|---|
| **Puntaje actual** | **75,5 / 100**: nivel *excelente* (70–84). Antes: 73 |
| Meta de lanzamiento | ≥ 85 (clase mundial) |
| Línea base de innaedo.com | ≈ 23 % de lo evaluable (*mediocre*) |
| Brecha | 9,5 puntos. Casi todos dependen de entregas del club, de activar servicios en Vercel o de pruebas con personas, no de código. |

## Puntaje por dimensión

| Dimensión | Pts | Hoy | Evidencia | Lo que falta |
|---|---:|---:|---|---|
| Branding e identidad | 15 | 13 | NAP único desde `src/data/club.ts`; una sola voz (BRAND_STRATEGY) aplicada en las 17 páginas; códigos de marca (sello, cinturón, corte diagonal); manifiesto en la portada | Aprobar la idea central "La perseverancia es un camino." y el manifiesto (MASTER §31) |
| Diseño y dirección de arte | 15 | 13,5 | 100 % fotos reales del club, 0 stock y 0 IA; tres familias tipográficas con rol definido; tokens y capas CSS; manifiesto Anti-Slop (DESIGN_SYSTEM §14); formulario con todos sus estados (vacío, error con resumen, enviando, recibido, falla con WhatsApp), cubierto por pruebas; regresión visual de 6 páginas, pie y menú | Sesión fotográfica con dirección de arte (paso 11) |
| Storytelling y contenido | 10 | 5 | Maestros reales con grados verificados; hitos con fuente; los beneficios citan su fuente y llevan matices (PSYCHOLOGY §9); glosario del dojang con 26 términos | Historia narrada y verificada; historias de alumnos con consentimiento; **0 de 6** piezas DO JANG publicadas (hay 4 en borrador); glosario revisado por un maestro |
| UX y navegación | 10 | 5,5 | Sin "saber más" (auditoría automática); FAQ con JSON-LD; WhatsApp en ≤ 3 toques desde cualquier página | Tree test ≥ 80 % y tareas < 60 s con personas reales: el kit está listo (`docs/research/PRUEBAS_CON_USUARIOS.md`), y el tree test ya se puede hacer a distancia, sin reunir a nadie (`/prueba-de-uso/` en la vista previa, §3b); horarios y precios en la FAQ |
| Experiencia móvil | 10 | 10 | Objetivos táctiles ≥ 44 px en todas las páginas (auditoría a 360 px; en el formulario: campos de 56 px, opciones de 54 px, botón de 44 px); 0 desbordes horizontales (test a 360 px); CTA visible sin abrir el menú; formulario con teclado numérico para teléfono y edad, autocompletado y etiquetas visibles | Confirmar la comodidad del formulario en las pruebas con personas |
| Performance e ingeniería | 10 | 8 | Lighthouse 99–100 en las 4 categorías; LCP de laboratorio ≤ 2,0 s en las 7 páginas medidas, con error en el CI; JS propio mínimo (≈ 2 KB del formulario, solo en `/clase-de-prueba/`); CI con presupuestos; CLS 0; CSP con hashes y 0 violaciones en todas las páginas (prueba automática) más las 5 cabeceras de seguridad | CWV de campo (Speed Insights sin activar) |
| SEO técnico y semántico | 10 | 9 | 17 páginas indexables con títulos y descripciones únicos; JSON-LD SportsClub, ProfilePage/Person con credenciales, FAQPage y BreadcrumbList; sitemap; 9 redirecciones 301 con prueba | Confirmar con Search Console que no quedan URLs viejas sin redirección |
| GEO, AEO e IA | 5 | 3,5 | `robots.txt` con política explícita; `llms.txt`; respuestas directas en la FAQ; credenciales con su fuente | Medición en Bing AI Performance y asistentes; desambiguar la entidad con GBP |
| Autoridad digital y SEO local | 5 | 1,5 | NAP consistente en web y JSON-LD | Google Business Profile completo; reseñas reales y recientes; ≥ 3 enlaces institucionales (Liga, Federación, Kukkiwon) |
| Accesibilidad | 5 | 3,75 | axe WCAG 2.2 AA: 0 violaciones en todas las páginas; teclado y skip link probados; `prefers-reduced-motion` probado; estructura para lector de pantalla probada en cada página (`tests/lector.spec.ts`: títulos, regiones y nombres de enlaces sin ambigüedad) | Prueba con lector de pantalla (TalkBack y VoiceOver) hecha por una persona: el guion está listo (`docs/research/PRUEBA_LECTOR_PANTALLA.md`) |
| Conversión y comunidad | 5 | 2,75 | WhatsApp con mensaje contextual por programa; 0 dark patterns | Medir la clase de prueba de punta a punta (Analytics sin activar); eventos y newsletter |
| **Total** | **100** | **75,5** | | |

## Rendimiento medido (Lighthouse CI, 2026-12-02)

Configuración por defecto de Lighthouse (móvil, 4G lento simulado y CPU ×4), mediana de 3 corridas:

| Página | Rendimiento | Accesibilidad | Buenas prácticas | SEO | LCP | CLS |
|---|---:|---:|---:|---:|---:|---:|
| `/` | 100 | 100 | 100 | 100 | 0,91 s | 0 |
| `/taekwondo/` | 99 | 100 | 100 | 100 | **2,03 s** | 0 |
| `/maestros/` | 100 | 100 | 100 | 100 | 0,76 s | 0 |
| `/clase-de-prueba/` | 100 | 100 | 100 | 100 | 1,81 s | 0 |
| `/el-club/` | 100 | 100 | 100 | 100 | 0,76 s | 0 |

**Nota honesta sobre `/taekwondo/`.** El LCP de laboratorio queda 30 ms por encima del presupuesto de 2,0 s:
- Ya se probó **bajar el peso de la foto** (de 33 a 28 KB). El LCP no cambió, así que el peso de la imagen no es el cuello de botella.
- Ya se probó **precargar la fuente serif del sello**. Empeoró `/clase-de-prueba/` (de 1,81 s a 2,25 s), así que se revirtió.
- El presupuesto del proyecto se mide en el **p75 de campo**. El laboratorio simula una red más lenta que el 4G de gama media del público objetivo.

**Actualización del 2026-12-03.** Las escenas y el movimiento nuevo cambian poco el laboratorio:
- `/` sigue en 1,06 s.
- `/taekwondo/` pasa de 2,03 s a 2,11 s.
- `/clase-de-prueba/` queda entre 2,11 s y 2,18 s.

El elemento LCP sigue siendo la foto del encabezado. La diferencia viene del CSS de la escena, que viaja con la página. El CI avisa solo por encima de 2,5 s.

Decisión: se mantiene como está y se valida con Speed Insights en cuanto se active. Si el p75 de campo supera 2,0 s, se prueba primero el sello sin fuente serif.

**Actualización del 2026-12-04 (fase 9): resuelto en laboratorio.**
- **Causa medida.** Con la serif bloqueada, `/taekwondo/` bajaba a 1,88 s. En el simulador de Lighthouse cada descarga que sale antes de que pinte la foto suma de 70 a 150 ms, aunque pese poco.
- **Arreglo.**
  - Fuentes recortadas a los pesos y caracteres que se usan: 106 KB en vez de 141 KB (DESIGN_SYSTEM §3).
  - Precarga de la cursiva serif, que está arriba del pliegue.
  - El CSS propio de cada página va dentro del HTML si pesa menos de 8 KB. En `/clase-de-prueba/` eso quita una petición que bloqueaba el primer pintado.
- **Resultado** (mediana de 5 corridas):

| Página | Antes | Ahora |
|---|---:|---:|
| `/` | 1,06 s | 1,06 s |
| `/taekwondo/` | 2,11 s | **1,96 s** |
| `/clase-de-prueba/` | 2,11 s | **1,95 s** |
| `/defensa-personal/` | 1,88 s | 1,88 s |
| `/sede/` | 1,88 s | 1,88 s |
| `/maestros/`, `/el-club/` | 0,76 s | 0,76 s |

- **El CI ahora bloquea.** Lighthouse CI falla si la mediana de LCP de cualquiera de las 7 páginas medidas pasa de 2,0 s. Antes solo avisaba por encima de 2,5 s.
- **Lo que sigue pendiente:** el p75 de campo, con Speed Insights.

## Ruta a 85: qué mueve el puntaje

Ordenado por puntos por esfuerzo.

| Entrega | Quién | Dimensión | Puntos estimados |
|---|---|---|---:|
| Aplicar el kit de pruebas con usuarios (5 s, tree test, tareas) | Club + equipo | UX | +3,5 |
| Revisar y publicar las 3 piezas DO JANG, más 3 nuevas | Maestros | Storytelling | +2,5 |
| Activar Web Analytics y Speed Insights en Vercel (LAUNCH.md §4) | Dueño de la cuenta Vercel | Performance, Conversión, GEO | +2,5 |
| Historia narrada y 2–3 historias de alumnos con consentimiento | Club | Storytelling | +2,5 |
| Google Business Profile, primeras reseñas reales y enlaces de Liga y Federación | Club | Autoridad local | +2,5 |
| Aprobar la idea central y el manifiesto | Dirección del club | Branding | +2 |
| Sesión fotográfica con dirección de arte | Club | Diseño | +1,5 |
| Prueba con TalkBack y VoiceOver | Equipo (una persona con celular) | Accesibilidad | +1,25 |
| Configurar el correo del formulario (LAUNCH.md §6) y medir la clase de prueba de punta a punta | Dueño de la cuenta Vercel | Conversión | +1 |
| **Potencial** | | | **≈ 94** |

Con solo las cuatro primeras filas, el sitio pasa de 85.

## Vista con la rúbrica del paquete Fase 0

El paquete `IN_NAE_DO_PHASE_0` (QUALITY_CHECKLIST, "Rúbrica de 100 puntos") usa **las mismas 11 dimensiones y los mismos pesos** que MASTER §28. Cambia tres reglas:

1. Cada dimensión se puntúa en escalones de 0, 25, 50, 75 o 100 % de su peso. Aquí el escalón se redondea **hacia abajo**: no se sube de escalón sin cumplir sus criterios.
2. Lo **no medido** queda *pendiente*, no en cero. Se reporta aparte y no entra al total evaluable.
3. Un bloqueo crítico (seguridad, accesibilidad, privacidad o datos falsos) impide lanzar aunque el total sea alto.

Umbrales del paquete: < 60 insuficiente · 60–74 funcional · 75–89 excelente · 90–100 aspiración mundial. No son una certificación externa.

| Dimensión | Peso | Escalón (sobre lo medido) | Puntos | Pendiente de medir |
|---|---:|---:|---:|---|
| Marca | 15 | 75 % | 11,25 | — (falta *aprobar*, no medir) |
| Diseño | 15 | 75 % | 11,25 | — |
| Storytelling | 10 | 50 % | 5 | — |
| UX | 10 | 100 % de 2 de 4 criterios | 5 | Tree test y tareas con personas (5 pts) |
| Móvil | 10 | 100 % | 10 | — |
| Rendimiento | 10 | 100 % de 4 de 5 | 8 | CWV de campo (2 pts) |
| SEO | 10 | 100 % de 4 de 6 | 6,67 | Indexación limpia y 301 en Search Console (3,33 pts) |
| GEO/AEO | 5 | 75 % de 4 de 5 | 3 | Correr el [protocolo de 20 preguntas](../seo/PROTOCOLO_VISIBILIDAD_IA.md) (1 pt) |
| Autoridad local | 5 | 25 % | 1,25 | — |
| Accesibilidad | 5 | 100 % de 3 de 4 | 3,75 | Lector de pantalla con una persona (1,25 pts) |
| Conversión y comunidad | 5 | 50 % de 3 de 4 | 1,88 | Clase de prueba medida de punta a punta (1,25 pts) |
| **Total** | **100** | | **67 de 86 evaluables (78 %)** | **14 pts pendientes** |

**Lectura.** Sobre lo que ya se puede medir, el sitio está en **78 %: excelente** según el paquete. Los 14 puntos pendientes no son defectos: son mediciones que necesitan personas, datos de campo o Search Console.

**Bloqueos de lanzamiento (regla 3), hoy:**
- **Privacidad:** la política de tratamiento (v1.1) y el aviso de privacidad no tienen revisión de abogado (`legal.revisadoPorAbogado = false`), ni fecha de vigencia ni responsable de atención.
- **Datos:** quedan marcadores `TODO(club)` en páginas no indexadas (horarios y precios). No se publica ninguno a la vista: lo vigila la prueba "páginas públicas sin callejones".
- **Seguridad y accesibilidad:** sin bloqueos. Hay CSP activa y 0 violaciones de axe.

## Cómo repetir esta evaluación

1. Ejecuta `npm run build`, luego `npm test` y luego `npx @lhci/cli@0.16.1 autorun`.
2. Revisa los resultados de `docs/research/RESULTADOS_PRUEBAS.md` cuando existan.
3. Vuelve a puntuar cada criterio con evidencia. Si no hay evidencia, el criterio vale 0.
4. Guarda la nueva fecha y el nuevo puntaje en este archivo. No borres el histórico.

| Fecha | Puntaje | Evaluador |
|---|---:|---|
| 2026-12-02 | 73 | Autoevaluación del equipo |
| 2026-12-03 | 75,5 (rúbrica Fase 0: 67 de 86 evaluables, 78 %) | Autoevaluación del equipo |
