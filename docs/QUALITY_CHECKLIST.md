# Checklist de calidad y lanzamiento — IN NAE DO

> Se usa en cada PR (secciones A–F) y antes del lanzamiento (todas). ✅ = verificado con evidencia, no "creo que sí".

## A. Integridad de contenido (bloqueante)
- [ ] Cada afirmación institucional (resolución, grado, afiliación, logro, fecha) tiene respaldo documental registrado en el CMS (`fuente`/`verificado`).
- [ ] Nada inventado: historia, testimonios, cifras, medallas.
- [ ] Beneficios de salud/conducta solo con cita y matiz (PSYCHOLOGY §9); sin "reduce la agresividad".
- [ ] Menores: consentimiento de imagen del acudiente archivado para cada foto/video/nombre publicado; nunca nombre completo + colegio + foto + horario.
- [ ] Términos coreanos traducidos en su primera aparición y con `lang="ko"`.
- [ ] Ortografía y estilo revisados (español colombiano, guía verbal).

## B. Diseño y marca
- [ ] Pasa el **Anti AI-Slop Manifesto** (MASTER §12) punto por punto.
- [ ] Prueba del logo tapado: la página sigue siendo reconocible.
- [ ] Una sola acción principal por vista; un solo acento de color por vista.
- [ ] Fotografía real del club (sin stock, sin IA); recortes correctos; alt descriptivo.
- [ ] Todos los estados de componentes diseñados (hover, focus, active, disabled, loading, error, empty).
- [ ] Revisión en 320 px, 360 px, 390 px, 768 px, 1280 px, 1920 px, y celular horizontal.
  - Automático en `tests/movil.spec.ts` (320–412 px): sin desborde a lo ancho, sin palabras partidas a la mitad, toques ≥ 24 px y campos ≥ 16 px. Lo que la prueba no ve (jerarquía, cortes de foto, ritmo) se revisa a ojo.

## C. Accesibilidad (WCAG 2.2 AA)
- [ ] axe-core: 0 violaciones serias/críticas.
- [ ] Contraste 4.5:1 texto / 3:1 UI y texto grande.
- [ ] Navegación completa por teclado; foco visible; sin trampas de foco (salvo modal con Esc).
- [ ] Objetivos táctiles ≥ 24×24 px (recomendado 44).
- [ ] Lector de pantalla probado (NVDA o VoiceOver + TalkBack) en home, programa y formulario.
- [ ] `prefers-reduced-motion` respetado; nada parpadea >3/s; sin autoplay con audio.
- [ ] Formularios: labels visibles, errores asociados (`aria-describedby`), sin depender del color.
- [ ] Video y audio (automático en `tests/calidad.spec.ts`, "regla de medios"): todo video con contenido lleva subtítulos en español (`<track kind="captions" srclang="es">`, archivo `.vtt` revisado por una persona, no solo el automático) y controles; si tiene información que solo se ve, también audiodescripción o una transcripción descriptiva al lado. Un video decorativo va `aria-hidden="true"`, `muted` y sin controles. Audio con controles y transcripción enlazada. Iframes con `title`.
- [ ] `lang="es-CO"`; un `h1`; landmarks; skip link.

## D. Rendimiento
- [ ] Lighthouse CI móvil ≥ 95 en las 4 categorías (laboratorio).
- [ ] LCP ≤ 2,0 s · INP ≤ 150 ms · CLS ≤ 0,05 en perfil gama media / 4G lenta.
- [ ] JS inicial ≤ 50 KB en páginas de contenido; fuentes precargadas ≤ 2.
- [ ] Imágenes AVIF/WebP con `srcset`, `width/height`; LCP con `fetchpriority="high"`.
- [ ] Videos con póster y carga diferida; YouTube con fachada.

## E. SEO / GEO / AEO
- [ ] `title` y meta description únicos; canonical correcto; un `h1`.
- [ ] JSON-LD válido (Rich Results Test + validator.schema.org) y coherente con lo visible.
- [ ] `sitemap.xml` y `robots.txt` según política de bots aprobada.
- [ ] Open Graph / Twitter Card con imagen 1200×630 diseñada.
- [ ] Enlaces internos descriptivos (sin "saber más").
- [ ] NAP idéntico en web, GBP, Bing, Apple, IDRD, Liga, redes.
- [ ] Contenido editorial con autor, fecha y fuentes.

## F. Seguridad y privacidad
- [ ] Cabeceras CSP, HSTS, Referrer-Policy, Permissions-Policy, X-Content-Type-Options.
- [ ] Formulario con validación servidor + anti-spam; sin secretos en repo.
- [ ] Casilla de autorización de datos **no premarcada** con enlace a la política; registro de prueba.
- [ ] Política de tratamiento, aviso de privacidad, (cookies si aplica) publicadas y revisadas por abogado.

## G. Conversión y UX
- [ ] Recorridos probados: padre (horario niños → clase de prueba), joven (competencia → WhatsApp), adulto (defensa personal → clase), aliado (credenciales → contacto).
- [ ] Clase de prueba agendable en < 60 s desde móvil.
- [ ] Confirmación útil (qué llevar, cómo llegar, a quién preguntar) + mensaje WhatsApp.
- [ ] Sin dark patterns (falsa escasez, temporizadores, confirmshaming).
- [ ] 404, errores y estados vacíos con voz de marca y salida clara.

## H. Lanzamiento
- [ ] Redirecciones 301 desde todas las URLs de innaedo.com probadas.
- [ ] Search Console y Bing Webmaster verificados; sitemap enviado.
- [ ] Google Business Profile con URL nueva (UTM) y horarios actualizados.
- [ ] Analítica y eventos de conversión verificados en producción.
- [ ] Monitor de errores 404 y Core Web Vitals de campo activo.
- [ ] Copia de seguridad del sitio anterior (exportación WordPress) archivada.
- [ ] Comunicación a comunidad, Liga, aliados.
- [ ] Revisión a 7 y 30 días post-lanzamiento agendada.
