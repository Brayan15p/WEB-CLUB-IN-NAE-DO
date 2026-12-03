# Evaluación de lanzamiento (MASTER §28)

> Fecha: 2026-12-02 · Rama: `claude-code/loving-bohr-c2blhj` · Evaluador: equipo de desarrollo (autoevaluación).
> MASTER §28 pide que el puntaje final lo dé **un revisor externo**. Esta autoevaluación es la línea de partida: cada criterio trae su evidencia para que el revisor la compruebe.
> Regla de puntaje: cada criterio vale una fracción igual de su dimensión. Un criterio sin evidencia vale 0, aunque "probablemente" se cumpla.

## Resultado

| | |
|---|---|
| **Puntaje actual** | **73 / 100**: nivel *excelente* (70–84) |
| Meta de lanzamiento | ≥ 85 (clase mundial) |
| Línea base de innaedo.com | ≈ 23 % de lo evaluable (*mediocre*) |
| Brecha | 12 puntos. De ellos, unos 11 dependen de entregas del club o de pruebas con personas, no de código. |

## Puntaje por dimensión

| Dimensión | Pts | Hoy | Evidencia | Lo que falta |
|---|---:|---:|---|---|
| Branding e identidad | 15 | 13 | NAP único desde `src/data/club.ts`; una sola voz (BRAND_STRATEGY) aplicada en las 17 páginas; códigos de marca (sello, cinturón, corte diagonal); manifiesto en la portada | Aprobar la idea central "La perseverancia es un camino." y el manifiesto (MASTER §31) |
| Diseño y dirección de arte | 15 | 12,5 | 100 % fotos reales del club, 0 stock y 0 IA; tres familias tipográficas con rol definido; tokens y capas CSS; manifiesto Anti-Slop (DESIGN_SYSTEM §14) | Sesión fotográfica con dirección de arte (paso 11); estados de formulario (paso 9) |
| Storytelling y contenido | 10 | 5 | Maestros reales con grados verificados; hitos con fuente; los beneficios citan su fuente y llevan matices (PSYCHOLOGY §9) | Historia narrada y verificada; historias de alumnos con consentimiento; **0 de 6** piezas DO JANG publicadas (hay 3 en borrador) |
| UX y navegación | 10 | 5,5 | Sin "saber más" (auditoría automática); FAQ con JSON-LD; WhatsApp en ≤ 3 toques desde cualquier página | Tree test ≥ 80 % y tareas < 60 s con personas reales: el kit está listo (`docs/research/PRUEBAS_CON_USUARIOS.md`); horarios y precios en la FAQ |
| Experiencia móvil | 10 | 9 | Objetivos táctiles ≥ 44 px en las 17 páginas (auditoría a 360 px); 0 desbordes horizontales (test a 360 px); CTA visible sin abrir el menú; enlaces prácticos en el menú | Formulario propio cómodo (paso 9; hoy la conversión va por WhatsApp) |
| Performance e ingeniería | 10 | 7,5 | Lighthouse 99–100 en las 4 categorías; 0 KB de JS propio; CI con presupuestos; CLS 0 | CWV de campo (Speed Insights sin activar); CSP (hay 5 cabeceras de seguridad, pero falta `Content-Security-Policy`) |
| SEO técnico y semántico | 10 | 9 | 17 páginas indexables con títulos y descripciones únicos; JSON-LD SportsClub, ProfilePage/Person con credenciales, FAQPage y BreadcrumbList; sitemap; 9 redirecciones 301 con prueba | Confirmar con Search Console que no quedan URLs viejas sin redirección |
| GEO, AEO e IA | 5 | 3,5 | `robots.txt` con política explícita; `llms.txt`; respuestas directas en la FAQ; credenciales con su fuente | Medición en Bing AI Performance y asistentes; desambiguar la entidad con GBP |
| Autoridad digital y SEO local | 5 | 1,5 | NAP consistente en web y JSON-LD | Google Business Profile completo; reseñas reales y recientes; ≥ 3 enlaces institucionales (Liga, Federación, Kukkiwon) |
| Accesibilidad | 5 | 3,75 | axe WCAG 2.2 AA: 0 violaciones en todas las páginas; teclado y skip link probados; `prefers-reduced-motion` probado | Prueba con lector de pantalla (TalkBack y VoiceOver) hecha por una persona |
| Conversión y comunidad | 5 | 2,75 | WhatsApp con mensaje contextual por programa; 0 dark patterns | Medir la clase de prueba de punta a punta (Analytics sin activar); eventos y newsletter |
| **Total** | **100** | **73** | | |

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
| CSP en modo *Report-Only* y luego estricta | Equipo | Performance | +0,5 |
| **Potencial** | | | **≈ 91** |

Con solo las cuatro primeras filas, el sitio llega a ≈ 84. Con las seis primeras pasa de 85.

## Cómo repetir esta evaluación

1. Ejecuta `npm run build`, luego `npm test` y luego `npx @lhci/cli@0.16.1 autorun`.
2. Revisa los resultados de `docs/research/RESULTADOS_PRUEBAS.md` cuando existan.
3. Vuelve a puntuar cada criterio con evidencia. Si no hay evidencia, el criterio vale 0.
4. Guarda la nueva fecha y el nuevo puntaje en este archivo. No borres el histórico.

| Fecha | Puntaje | Evaluador |
|---|---:|---|
| 2026-12-02 | 73 | Autoevaluación del equipo |
