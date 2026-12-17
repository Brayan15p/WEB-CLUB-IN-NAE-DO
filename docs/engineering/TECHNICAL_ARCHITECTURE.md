# Arquitectura técnica (propuesta) — IN NAE DO

> **Estado del repositorio (2026-12-17):** el sitio está construido con esta arquitectura y fusionado en `dev`. Al escribir esta propuesta (2026-12-02) el repositorio estaba vacío; la web anterior del club, **innaedo.com**, es WordPress sobre LiteSpeed con 10 páginas, y sus URLs se migran con las redirecciones de `vercel.json`.
> Las versiones y licencias se tomaron de registry.npmjs.org el 2026-12-02. **No se instaló ninguna dependencia.**

## 1. Requisitos que guían la elección

| Requisito | Implicación |
|---|---|
| Es un sitio de contenido (editorial, programas, maestros), con poca interactividad | Generación estática (SSG) con HTML-first y mínimo JavaScript |
| Lo visitan móviles de gama media con 4G irregular en Bogotá | Poco peso, imágenes optimizadas, sin 3D en el camino crítico |
| Lo editan personas no técnicas (staff del club) | Un CMS cómodo o un flujo de edición simple |
| Presupuesto de una organización deportiva | Hosting gratuito o barato y mantenimiento bajo |
| Ambición visual cinematográfica | Transiciones nativas (View Transitions), movimiento con CSS y una librería de animación solo cuando haga falta |
| SEO, GEO y AEO | HTML semántico renderizado en el servidor o en el build, JSON-LD, sitemap |
| Visión global | i18n preparado (es-CO primero, `/en/` en el futuro) |

## 2. Stack recomendado

| Capa | Recomendación | Licencia / estado | Alternativa | Justificación |
|---|---|---|---|---|
| Framework | **Astro 7.x** | MIT. Cloudflare adquirió la empresa el 16-01-2026 y se comprometió a mantenerlo MIT y desplegable en cualquier hosting. | SvelteKit (MIT) / Next.js 16 (MIT) | Es multipágina y HTML-first, genera islas solo donde hacen falta, trae optimización de imágenes (`astro:assets`), content collections con validación de tipos y soporte natural de View Transitions entre documentos. Un competidor directo (Subak) ya lo usa con buenos resultados. |
| Lenguaje | TypeScript estricto | — | — | Contratos de contenido validados con Zod en las content collections |
| Estilos | CSS moderno con design tokens (custom properties, `clamp()`, container queries, cascade layers) | — | Tailwind, solo con tokens propios | Evita el look de plantilla que dejan los valores por defecto |
| CMS (fase 1) | **Content collections en el repo** (Markdown/MDX + YAML) | — | — | Cero costo, versionado en git y validación de esquema |
| CMS (fase 2) | **Sanity** (Studio MIT; plan gratis de 20 usuarios y 10.000 documentos) | Activo | Decap / Sveltia (git, MIT) · Storyblok (Starter gratis, 1–2 usuarios) | Pensado para editores no técnicos y bueno para imágenes. Decap es la opción gratuita y basada en git. **Decisión pendiente** (MASTER §31). |
| Hosting | **Cloudflare** (Pages/Workers) | Plan gratuito | Netlify / Vercel | Alineado con Astro, CDN global con PoP en Bogotá. Hay que **verificar ese PoP** y los límites actuales del plan gratuito antes de decidir. |
| Formularios | Endpoint serverless (Worker o función) que valida, notifica por correo y WhatsApp y guarda lo mínimo | — | Netlify Forms | Ver §8 Privacidad |
| Animación | CSS + View Transitions. **GSAP 3.15** solo si una secuencia lo justifica. | GSAP: licencia "Standard no-charge", gratis incluso para uso comercial, pero **no es OSI** | Motion 14 (MIT) | Primero lo nativo |
| Smooth scroll | **No por defecto.** Lenis 1.3 (MIT) solo en escritorio, si se aprueba. | MIT | — | Riesgos con lectores de pantalla y en pantallas táctiles |
| 3D | Ninguno en la fase 1. Como máximo, un objeto con carga diferida e imagen estática de respaldo (three 0.187, MIT). | MIT | — | Rendimiento en gama media |
| Primitivas accesibles (si hay islas React) | Radix (MIT) / React Aria Components (Apache-2.0) | Activas | HTML nativo (`<details>`, `<dialog>`) | Preferir siempre HTML nativo |
| Fuentes | Fontsource (OFL) como origen; el sitio sirve un recorte propio (`scripts/fuentes/generar.py`) | OFL-1.1 | — | Privacidad y rendimiento: 106 KB en 4 archivos, LCP ≤ 2,0 s |
| Imágenes | `astro:assets` (AVIF/WebP, `srcset`) | — | Cloudinary si el volumen de video lo exige | — |
| Video | MP4 H.264 + WebM, póster, `preload="none"` y carga diferida. Videos largos en YouTube embebido con fachada (lite embed). | — | Cloudflare Stream | Peso |
| Analítica | Herramienta respetuosa de la privacidad, sin cookies (Plausible, Umami o Cloudflare Web Analytics). Hay que **verificar licencias y precios**. | — | GA4 con consentimiento | Cumplimiento y simplicidad |
| Calidad | Playwright 1.65 (Apache-2.0), @axe-core/playwright (MPL-2.0), Lighthouse CI 0.16 (Apache-2.0) | Activas | — | Pruebas E2E, accesibilidad y presupuestos de rendimiento en CI |
| Regresión visual | Capturas de Playwright (`toHaveScreenshot`) | — | — | Sin servicios externos de pago |
| Monitoreo | Core Web Vitals reales (web-vitals.js hacia la analítica) + Search Console + Bing Webmaster | — | — | Combinar datos de laboratorio y de campo |

**Descartados por ahora:**
- WordPress con un tema premium: arrastra la deuda actual y el look de plantilla, y exige más mantenimiento de seguridad.
- Next.js como app completa: más complejidad de la necesaria.
- SPA o WebGL como base del sitio: rendimiento e indexación.
- Chatbot de IA en la fase 1: ver §6.

## 3. Estructura propuesta del proyecto

```
/
├─ CLAUDE.md
├─ docs/                      # estrategia (este paquete)
├─ public/                    # robots.txt, favicons, og por defecto
├─ src/
│  ├─ content/                # collections: programas, maestros, eventos, do-jang, faq, archivo
│  ├─ content.config.ts       # esquemas Zod (contratos de contenido)
│  ├─ components/             # Astro components (+ islas mínimas)
│  ├─ layouts/
│  ├─ pages/                  # rutas en español
│  ├─ lib/seo/                # generadores JSON-LD tipados, metadatos
│  ├─ styles/tokens.css       # design tokens
│  └─ styles/global.css
├─ tests/                     # Playwright + axe + visual
└─ lighthouserc.json          # presupuestos
```

## 4. Modelo de contenido

```mermaid
erDiagram
  PROGRAMA ||--o{ HORARIO : tiene
  PROGRAMA }o--o{ MAESTRO : imparte
  MAESTRO ||--o{ CREDENCIAL : posee
  EVENTO }o--o{ MAESTRO : participa
  ARTICULO }o--|| MAESTRO : autor
  ARTICULO }o--o{ PROGRAMA : relacionado
  HITO_ARCHIVO }o--o{ MAESTRO : involucra
  SEDE ||--o{ HORARIO : aloja
```

| Colección | Campos clave |
|---|---|
| `programas` | disciplina, público, edadMin, edadMax, nivel, descripción, beneficios (con fuente), precio o rango, CTA de WhatsApp |
| `horarios` | programa, sede, día, horaInicio, horaFin, cupoMax, vigencia |
| `maestros` | nombre, rol, grados[] (organización, grado, número de certificado, URL de verificación), bio, foto, consentimientoPublicación |
| `credenciales-club` | tipo (resolución o afiliación), número, fecha, entidad, URL o documento de respaldo |
| `eventos` | título, tipo, fecha, lugar, resultados (con fuente oficial) |
| `do-jang` | título, categoría, autor, fechaPublicación, fechaRevisión, fuentes[], imagen, consentimientos |
| `archivo` | fecha, título, descripción, imagen, fuente o respaldo, verificado (booleano) |
| `faq` | pregunta, respuesta, páginaRelacionada |
| `sede` | nombre, dirección, geo, cómo llegar, fotos, horarios de atención |

**Regla técnica de integridad:** los campos `verificado`, `fuente` y `consentimiento` son obligatorios en los esquemas que aplican. El build falla si falta alguno.

## 5. Rendering y rutas
- SSG para todo el sitio. Un endpoint serverless solo para el formulario.
- View Transitions entre documentos (`@view-transition { navigation: auto; }`) como mejora progresiva. Firefox aún tiene soporte parcial.
- Prefetch de los enlaces internos al hacer hover o tocar, sin exagerar.
- i18n: `es-CO` por defecto en la raíz. Estructura preparada para `/en/`, pero **no se construye hasta que exista demanda**.

## 6. IA como capacidad del sitio: evaluación

| Capacidad | Impacto | Complejidad | Costo | Mant. | Privacidad | Veredicto |
|---|---|---|---|---|---|---|
| Contenido legible por máquinas (HTML semántico, JSON-LD, sitemap, feeds RSS) | Alto | Baja | 0 | Bajo | — | **Fase 1** |
| Política explícita de bots en robots.txt | Medio | Baja | 0 | Bajo | — | **Fase 1** |
| `llms.txt` / Markdown alternativo | Incierto | Baja | 0 | Bajo | — | Fase 2, experimental |
| Búsqueda en el sitio (Pagefind, estática) | Medio | Baja | 0 | Bajo | Alta | Fase 2, cuando el DO JANG supere unas 30 piezas. Verificar licencia de Pagefind. |
| Búsqueda semántica o asistente sobre el contenido del club (RAG) | Medio-bajo hoy | Media-alta | Recurrente | Medio | Riesgo con datos de menores | **Fase 3**, solo si hay volumen de consultas repetidas. Respuestas solo con fuentes del sitio y sin datos personales. |
| Automatizar consultas administrativas por WhatsApp (horarios, precios) | Medio | Media | Bajo-medio | Medio | Datos personales | Fase 3, con revisión legal |
| Servidor MCP o API pública de horarios y eventos para agentes | Bajo-medio hoy, creciente | Media | Bajo | Medio | Solo datos públicos | **Experimento**. Señal para activarlo: agentes de reserva que de verdad consulten este tipo de API. |
| Apoyo editorial con IA (transcripción de entrevistas, alt text en borrador, revisión de estilo) | Medio | Baja | Bajo | Bajo | Revisar las herramientas | Sí, como asistencia interna **siempre con revisión humana**. Nunca contenido masivo. |
| Personalización por audiencia | Bajo | Media | — | Medio | Perfilado | No. Mejor dar entradas claras por audiencia. |

## 7. Seguridad
- Sitio estático, lo que reduce mucho la superficie de ataque frente a WordPress.
- Cabeceras: CSP estricta (sin `unsafe-inline` donde se pueda), HSTS, `X-Content-Type-Options`, `Referrer-Policy: strict-origin-when-cross-origin`, `Permissions-Policy` mínima.
- Formulario: validación en servidor, honeypot y Turnstile o rate limiting, sin almacenar más de lo necesario.
- Secretos solo en variables de entorno del hosting, nunca en el repo.
- Dependencias: pocas y fijadas con lockfile, con Dependabot o Renovate.
- Copias de seguridad del contenido: git, más la exportación del CMS en la fase 2.

## 8. Privacidad y protección de menores (Colombia)

Base legal (ver SOURCES §3): **Ley 1581/2012** y **Decreto 1377/2013** (compilado en el 1074/2015), con atención especial al art. 12 sobre menores, y **Ley 1098/2006** (Código de Infancia), arts. 33 y 47.

| Requisito | Implementación |
|---|---|
| Autorización previa, expresa e informada (Decreto 1377, arts. 5 y 7) | Casilla **no premarcada** con enlace a la política. El silencio no cuenta como autorización. |
| Prueba de la autorización (art. 8) | Registrar fecha, versión de la política y canal |
| Política de tratamiento (art. 13) y aviso de privacidad (art. 15) | Páginas `/tratamiento-de-datos/` y `/privacidad/` |
| Responsable de datos (art. 23) | Designarlo en el club y publicar el canal de contacto |
| Menores (art. 12; Ley 1098) | La autorización la da el representante legal, escuchando la opinión del menor. **Consentimiento de imagen aparte** para web y redes. Usar preferiblemente fotos grupales o sin rostro identificable. **Nunca juntar nombre completo, colegio, horario exacto y foto.** |
| Datos sensibles (salud, EPS, lesiones) | Fuera del formulario web. Solo presencialmente y con consentimiento expreso. |
| Cookies | Por defecto, analítica sin cookies. Si se usa analítica o marketing con cookies, banner de consentimiento real (rechazar debe ser igual de fácil que aceptar) y una política de cookies. |
| Minimización | El formulario de clase de prueba pide solo nombre del acudiente o adulto, edad del alumno, WhatsApp y programa o horario |
| Derechos ARCO | Canal visible para consultar, actualizar o suprimir datos |

⚠️ **Recomendación:** que un abogado colombiano revise la política de datos y los consentimientos antes del lanzamiento. Este documento no es asesoría legal.

## 9. Presupuestos de rendimiento (hipótesis: se validan en CI)

| Métrica | Objetivo |
|---|---|
| LCP (p75, campo, móvil) | ≤ 2,0 s (el umbral oficial es 2,5 s) |
| INP (p75) | ≤ 150 ms (umbral oficial: 200 ms) |
| CLS (p75) | ≤ 0,05 (umbral oficial: 0,1) |
| JavaScript inicial (comprimido) | ≤ 50 KB en páginas de contenido |
| Peso total de la home en la primera carga | ≤ 1 MB, sin contar el video bajo demanda |
| Fuentes | ≤ 2 archivos precargados, ≤ 120 KB en total en la primera carga |
| Lighthouse móvil (laboratorio) | ≥ 95 en Performance, Accessibility, Best Practices y SEO |

Probar en un perfil de Android de gama media con red "4G lenta". Lighthouse es una medición de laboratorio; la verdad la dan los datos de campo (RUM y CrUX).

## 10. Migración desde innaedo.com
1. Inventariar las 10 páginas (`/wp-json/wp/v2/pages`), sus imágenes y documentos.
2. Revisar con los maestros todo el contenido histórico (ver la incoherencia ITF/WT en BENCHMARKS §1.1).
3. Mapear las redirecciones 301 de las URLs antiguas a las nuevas, incluidos los slugs mal asignados.
4. Conservar el dominio `innaedo.com`.
5. Hacer el cambio con el sitemap enviado a Search Console y a Bing, y vigilar errores 404 durante 30 días.
