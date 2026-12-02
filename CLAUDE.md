# CLAUDE.md: Club IN NAE DO (web)

Este repositorio es la nueva experiencia digital del **Club IN NAE DO**, un club de Taekwondo, Hapkido y defensa personal en Bogotá. Hoy la web del club es innaedo.com, hecha en WordPress.

**La fuente de verdad del proyecto es `docs/IN_NAE_DO_MASTER_WEB_GUIDE.md`.** Léela antes de cualquier tarea de diseño, contenido, SEO o código.

## Fase actual
Fase 0 (investigación) terminada. **No empieces a construir hasta que el club apruebe las decisiones pendientes** (MASTER §31). El orden es: investigación → estrategia → identidad → arquitectura → diseño → desarrollo.

## Reglas no negociables
1. **No inventes información institucional.** Eso incluye historia, fechas, grados, logros, testimonios, cifras y reseñas. Todo dato del club necesita respaldo y queda marcado `verificado` en el contenido. Si no hay respaldo, se deja un marcador `TODO(club): …`.
2. **Menores de edad.** No se publica foto, video, nombre ni historia sin un consentimiento del acudiente registrado (Ley 1581/2012, Decreto 1377/2013 art. 12, Ley 1098/2006). Nunca se combinan nombre completo, colegio, horario y foto.
3. **Afirmaciones sobre beneficios.** Solo se publican con cita y con matices (ver `docs/research/PSYCHOLOGY_PRESTIGE_AND_BRAND_EXPERIENCE.md` §9). Por ejemplo, nunca "reduce la agresividad".
4. **Anti AI-Slop.** Cumple el manifiesto de MASTER §12. Eso significa:
   - Nada de Inter por defecto, degradados, glassmorphism, filas de tres tarjetas iguales, bento sin razón, pills, fotos de stock o generadas con IA, ni frases vacías.
   - Antes de aprobar, haz la prueba del logo tapado.
5. **Accesibilidad.** WCAG 2.2 AA como mínimo y respeto a `prefers-reduced-motion`. Nunca sacrifiques la accesibilidad por la estética.
6. **Performance.** El sitio debe funcionar bien en un Android de gama media con 4G. Presupuestos: LCP ≤ 2,0 s, INP ≤ 150 ms, CLS ≤ 0,05 y JS inicial ≤ 50 KB. Sin scroll-jacking, sin smooth scroll en pantallas táctiles y sin 3D en el camino crítico.
7. **SEO honesto.** Nada de compra de enlaces, reseñas falsas ni contenido masivo generado con IA, y no se prometen posiciones. El schema debe coincidir con el contenido visible.
8. **Dependencias.** Agrega solo las necesarias y justifícalas. Antes de introducir una, revisa su licencia y su mantenimiento.

## Marca (resumen; detalle en docs/brand/BRAND_STRATEGY.md)
- Significado del nombre: 인내 (perseverancia) + 도 (camino), es decir, "Camino de la perseverancia".
- Idea central propuesta: **"La perseverancia es un camino."** Está pendiente de aprobación.
- Voz: corta, precisa, cálida y concreta. La evidencia va antes que el adjetivo. Usa español de Colombia. Las palabras coreanas siempre van traducidas y marcadas con `lang="ko"`.
- Dirección creativa propuesta: **"El Camino"** (docs/design/CREATIVE_DIRECTION.md). Paleta: Tinta, Dobok y un único acento Sello (bermellón).

## Stack propuesto (docs/engineering/TECHNICAL_ARCHITECTURE.md)
- **Base:** Astro (SSG) con TypeScript estricto. El contenido va en content collections con esquemas Zod.
- **Estilos y movimiento:** CSS con design tokens (`src/styles/tokens.css`) y View Transitions nativas. GSAP o Motion solo si hacen falta de verdad.
- **Calidad:** Playwright, axe y Lighthouse CI.
- **Formularios:** un endpoint serverless.
- **Analítica:** sin cookies.

## Flujo de trabajo
- Cada cambio de UI se revisa con `docs/QUALITY_CHECKLIST.md`, secciones A–F.
- Las URLs van en español. Antes del lanzamiento hay que mantener el mapa de redirecciones 301 desde innaedo.com.
- No metas en el repo ningún dato personal real ni secretos.
