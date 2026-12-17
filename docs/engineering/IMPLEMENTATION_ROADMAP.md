# Roadmap de implementación — IN NAE DO

> Orden no negociable: **Investigación → Estrategia → Identidad → Arquitectura → Diseño → Desarrollo**.
> Las duraciones son estimaciones orientativas para un equipo pequeño (1 dev + 1 diseñador/a + apoyo del club); dependen sobre todo de la disponibilidad de fotografía y validación del club.

## Fase 0 — Investigación ✅ (este paquete)

## Fase 1 — Validación y decisiones (1–2 semanas)
| Tarea | Responsable | Dependencia |
|---|---|---|
| Revisión de este paquete con dirección del club | Club | — |
| Responder **Decisiones pendientes** (MASTER §31) | Club | — |
| Verificar datos institucionales (resoluciones, grados, afiliaciones, dirección) y entregar respaldos | Club | — |
| Corregir/validar relato histórico (ITF vs. Kukkiwon/WT) | Maestros | — |
| Entrevistas: 5 padres, 5 jóvenes, 3 adultos, 2 exalumnos | Estrategia | — |
| Test de comprensión/preferencia de líneas de marca | Estrategia | Entrevistas |
| **Quick wins en la web actual**: dirección, horarios y WhatsApp en texto; meta descriptions; reclamar/optimizar Google Business Profile | Club/dev | — |

## Fase 2 — Identidad (2–4 semanas)
- Sesión fotográfica profesional (brief en CREATIVE_DIRECTION §4) + consentimientos firmados.
- Cierre de tipografía, paleta (validación de contraste), logotipo (¿se mantiene o se refina? decisión pendiente), códigos de marca.
- Manifiesto y sistema verbal finales.
- Moodboards y 2–3 "key screens" (home móvil, programa, ficha de maestro) para test de 5 segundos.

## Fase 3 — Arquitectura y contenido (2–3 semanas, en paralelo con Fase 2)
- Sitemap final, tree test (≥80 % éxito).
- Wireframes móviles primero.
- Redacción de páginas núcleo con datos reales: programas, horarios, precios, maestros, sede, FAQ, legal.
- Esquemas de contenido (Zod) y JSON-LD.
- Mapa de redirecciones 301.

## Fase 4 — Diseño UI (3–4 semanas)
- Sistema de diseño en tokens + componentes con todos sus estados.
- Diseño de páginas núcleo; motion spec; revisión Anti AI-Slop.
- Test de usabilidad con prototipo (5–8 usuarios por audiencia principal).

## Fase 5 — Desarrollo MVP (4–6 semanas)
**Alcance MVP (lanzable):** Inicio · El club (historia, filosofía, credenciales) · Taekwondo (niños / adultos / competencia) · Hapkido · Defensa personal · Estructura Vital · Maestros · Horarios y precios · Clase de prueba · Sede · FAQ · Legal · 404 · DO JANG con 4–6 piezas fundacionales.
- CI: build, tipos, Playwright, axe, Lighthouse CI con presupuestos, capturas visuales.
- Analítica + eventos de conversión (WhatsApp, formulario, llamada, cómo llegar).

## Fase 6 — Lanzamiento (1 semana)
- QUALITY_CHECKLIST completo · redirecciones · Search Console + Bing Webmaster · GBP enlazado · anuncio a comunidad, Liga y aliados.

## Fase 7 — Post-lanzamiento (continuo)
| Horizonte | Iniciativas |
|---|---|
| 0–3 meses | 2 piezas DO JANG/mes; eventos con schema; campaña de reseñas honesta; PR local; medición base de KPIs |
| 3–6 meses | Archivo histórico interactivo; perfiles de competidores (con consentimiento); newsletter; Pagefind |
| 6–12 meses | Mini-documental de temporada; CMS para staff (Sanity/Decap); iteraciones A/B (hipótesis H1–H6); evaluación de versión en inglés |
| 12 m + | Experimentos de IA (asistente con fuentes del sitio, API pública de horarios) si hay señales |

## Matriz de priorización

Escala 1–5 (Impacto, Esfuerzo, Costo, Riesgo, Evidencia). **Prioridad** = juicio combinado.

| Iniciativa | Imp. | Esf. | Costo | Riesgo | Evid. | Mant. | Prioridad |
|---|---:|---:|---:|---:|---:|---:|---|
| Google Business Profile completo y verificado | 5 | 1 | 1 | 1 | 5 | 2 | **Fundamento** |
| Datos prácticos visibles (dirección, horarios, precios, WhatsApp) | 5 | 1 | 1 | 1 | 5 | 2 | **Fundamento** |
| Credenciales verificables visibles (RD, grados, afiliaciones) | 5 | 2 | 1 | 1 | 4 | 1 | **Fundamento** |
| Sitio nuevo Astro rápido y accesible | 5 | 4 | 2 | 2 | 5 | 2 | **Fundamento** |
| JSON-LD SportsClub/Organization/Person/Event | 4 | 2 | 1 | 1 | 4 | 1 | **Fundamento** |
| Política de datos + consentimientos de menores | 5 | 2 | 2 | 1 | 5 | 1 | **Fundamento** |
| Fotografía profesional propia | 5 | 3 | 3 | 2 | 4 | 2 | **Alto impacto** |
| Entradas por audiencia + clase de prueba en 3–4 campos | 5 | 2 | 1 | 1 | 4 | 1 | **Alto impacto** |
| Páginas de maestros con E-E-A-T | 4 | 2 | 1 | 1 | 4 | 2 | **Alto impacto** |
| Identidad "El Camino" + códigos de marca | 4 | 3 | 2 | 2 | 3 | 1 | **Diferenciador** |
| DO JANG (2 piezas/mes) | 4 | 3 | 2 | 2 | 4 | 4 | **Diferenciador** |
| Rituales digitales (bienvenida, libro del camino) | 3 | 2 | 1 | 2 | 3 | 2 | **Diferenciador** |
| Archivo histórico interactivo | 3 | 3 | 2 | 2 | 3 | 2 | **Capacidad avanzada** |
| PR local / alianzas colegios y JAC | 4 | 3 | 1 | 1 | 4 | 3 | **Alto impacto** |
| Mini-documental anual | 4 | 4 | 4 | 2 | 3 | 1 | **Capacidad avanzada** |
| Versión en inglés | 2 | 3 | 2 | 1 | 2 | 3 | **Futuro** |
| llms.txt / Markdown alternativo | 1 | 1 | 1 | 1 | 1 | 1 | **Experimento** |
| Asistente IA sobre contenido | 2 | 4 | 3 | 3 | 1 | 4 | **Experimento (12 m+)** |
| Gesto 3D único (cinturón 360°) | 2 | 3 | 2 | 3 | 1 | 2 | **Experimento** |
| Sitio WebGL completo / scroll-jacking | 1 | 5 | 4 | 5 | 1 | 4 | **Descartar** |
| Chatbot genérico en la home | 1 | 2 | 2 | 3 | 1 | 3 | **Descartar** |
| Blog masivo generado con IA | — | — | — | 5 | — | — | **Descartar (spam policy)** |
| Compra de enlaces / reseñas incentivadas | — | — | — | 5 | — | — | **Descartar** |
