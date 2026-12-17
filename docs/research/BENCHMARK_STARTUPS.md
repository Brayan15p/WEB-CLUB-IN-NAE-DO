# Benchmark: lo que hacen bien las webs de startups

> Fase 7. Complementa `BENCHMARKS.md`, que cubre marcas deportivas y clubes. Aquí se miran startups con webs de referencia: qué hacen, qué le sirve a un club de artes marciales en Bogotá y qué no se copia.
> **Método.** Se leyeron las portadas de cuatro sitios el **2026-12-04**, con su HTML y sus cabeceras HTTP. Lo que se cita aquí está en esas páginas. Lo que no se pudo observar se dice.

## 1. Qué se observó

| Sitio | Qué hace bien (observado) | Cómo lo hace |
|---|---|---|
| **Linear** (linear.app) | Muestra el producto real en la portada, no una ilustración. Cifra concreta: "más de **50.000** equipos". Cada testimonio lleva nombre, cargo y empresa, y enlaza a la historia completa. Tiene un changelog con fechas en la portada. | El enlace "Saltar al contenido" es lo primero. La cabecera `Link` ofrece una versión en Markdown de la página (`rel="alternate"; type="text/markdown"`) para agentes de IA. Next.js con precarga de rutas. |
| **Cal.com** | El hero **es** el producto: un calendario para reservar que funciona. Explica el problema en tres pasos ("una semana de correos → un enlace → eligen la hora"). Las cifras van atadas a un cliente con nombre ("Deel: 6.000+ horas a la semana"). Las reseñas enlazan a su fuente (Trustpilot, Product Hunt, X). Quita fricción junto al botón: "sin tarjeta de crédito". | Su cabecera `Link` publica `llms.txt`, un catálogo de API y una tarjeta de servidor MCP. Tiene botones "Continuar con Claude o ChatGPT". JSON-LD `Organization` con `sameAs` a Wikidata. |
| **Platzi** (Colombia) | Español de Latinoamérica sin traducción literal. Entrada por **metas** ("Ganar más", "Hablar inglés", "Cambiar de carrera"). Una clase gratis de muestra antes de pedir registro. Comunidad visible: retos, eventos en vivo, Platzi CONF en Colombia y México. | — |
| **Headspace** | La primera pregunta es **"What kind of headspace are you looking for?"**, con metas: *Stress less*, *Sleep soundly*, *Manage anxiety*… Tiene una colección para familias con hijos. FAQ con JSON-LD. | Selector de idioma con 5 idiomas en el pie. |
| **Duolingo** | **No se pudo observar.** La portada llega vacía sin JavaScript: el HTML trae solo el título. | Eso también es un dato: un buscador o un asistente de IA que no ejecuta JavaScript no ve nada. |

## 2. Lo que ya hacemos igual o mejor

| Patrón | Las startups | IN NAE DO hoy |
|---|---|---|
| Cifras concretas | Linear y Cal.com | `ProofBar`: 7.º Dan, 2 disciplinas con reconocimiento deportivo del IDRD, 13 afiliaciones y la personería de 2017, cada una con su fuente |
| FAQ con JSON-LD | Cal.com y Headspace | `/preguntas-frecuentes/` con `FAQPage` |
| `llms.txt` | Cal.com | `/llms.txt`, generado desde los datos del club |
| Saltar al contenido | Linear | "Saltar al contenido", probado por teclado y por lector de pantalla |
| Terceros y rastreadores | Platzi permite decenas de dominios de terceros en su CSP. Headspace carga varios rastreadores publicitarios. | **Cero terceros.** CSP con hashes y medición sin cookies. |
| Contenido sin JavaScript | Duolingo llega vacío | Todo el contenido está en el HTML (SSG) |

## 3. Lo que se copió y se mejoró en esta fase

### 3.1 Ruta por intención en la portada (Headspace y Platzi)
- **Ellos:** "¿Qué buscas?" con metas en vez de productos.
- **Nosotros:** debajo del botón de la clase de prueba, una lista "¿Qué buscas?" con las cuatro intenciones que ya usaba la sección de programas:
  - "Busco algo bueno para mi hijo o hija" → Niños;
  - "Quiero empezar, o volver" → Jóvenes y adultos;
  - "Quiero competir" → Competencia;
  - "Quiero saber defenderme" → Hapkido.
- **La mejora:** las frases no son nuevas. Salen de los mismos datos de la portada, así que no se inventa nada. Son enlaces reales, sin JavaScript, de 44 px o más, y el lector de pantalla los anuncia como una navegación con nombre.
- **Qué reemplaza:** el botón genérico "Ver programas". Un papá que entra desde el celular llega a la sección de su hijo con un toque, sin bajar tres pantallas.
- **Cómo se mide:** con la analítica activa, se compara cuántos clics recibe cada intención con la clase de prueba de punta a punta.

### 3.2 Navegación instantánea (Linear y Cal.com)
- **Ellos:** Next.js precarga las rutas con su propio JavaScript.
- **Nosotros:** Speculation Rules, una función nativa de Chrome, entregada por cabecera HTTP (`vercel.json` → `/reglas-especulacion.json`):
  - cuando el dedo o el ratón se acerca a un enlace, Chrome descarga solo el HTML de la página siguiente (`prefetch`, `moderate`);
  - al tocar el enlace, la deja lista (`prerender`, `conservative`).
- **La mejora:** **0 KB de JavaScript.** Chrome es el navegador de la mayoría en Android, que es nuestro público. Además, Chrome desactiva la función solo en Ahorro de datos y Ahorro de batería. Los navegadores sin soporte navegan normal.
- **Qué nunca se precarga:** el envío del formulario, sus páginas de resultado (`/clase-de-prueba/recibido/` y `/no-enviado/`), la medición (`/_vercel/`) y los archivos `.xml`, `.txt` o `.json`.
- **Cómo se comprueba:** `tests/especulacion.spec.ts` revisa que Chrome acepta las reglas sin error y que precarga `/taekwondo/` al pasar sobre el enlace. También verifica las exclusiones y la cabecera de Vercel.

## 4. Propuestas que necesitan al club

| Patrón | De dónde | Versión IN NAE DO | Qué falta |
|---|---|---|---|
| Quitar fricción junto al botón ("sin tarjeta de crédito") | Cal.com y Headspace | Bajo "Agenda tu clase de prueba": por ejemplo, "Sin costo · no necesitas dobok". Solo si es verdad. | Pregunta `c-prueba` del formulario de decisiones |
| Reseñas que enlazan a su fuente | Cal.com | La calificación de Google con enlace a las reseñas reales | Google Business Profile con reseñas reales. Nunca reseñas escritas por nosotros (CLAUDE.md, regla 7). |
| Cifras atadas a un caso con nombre | Cal.com | "Del cinturón blanco al negro en N años", contado por un alumno o un acudiente | Historia real con consentimiento. Con menores, sin nombre completo (regla 2). |
| Changelog con fechas | Linear | "Novedades del dojang": exámenes, seminarios y torneos, con fecha | Que el club publique al menos una novedad al mes. Sin eso, una sección vacía hace más daño que no tenerla. |
| Muestra antes del compromiso | Platzi (clase gratis) | Un video corto de una clase real | Grabación con autorización de los acudientes |
| El producto funciona en el hero | Cal.com | Elegir el día de la clase de prueba sobre el horario real | Horarios verificados (`c-horarios`) |

## 5. Lo que NO se copia

| Patrón | Dónde se vio | Por qué no |
|---|---|---|
| Cuenta regresiva de oferta ("Termina en 05d 14h 24m") | Platzi | Urgencia artificial. Es un *dark pattern*, y el sitio tiene 0 (EVALUACION_LANZAMIENTO). |
| "50 % de descuento" con renovación automática a precio completo | Headspace | El precio real queda en letra pequeña. No va con un club que trabaja con familias. |
| Testimonios con aumentos de sueldo ("+300 %") | Platzi | El equivalente marcial serían promesas de beneficios sin cita. Va contra la regla 3. |
| Docenas de rastreadores de terceros | Platzi y Headspace | Contradice la privacidad que le prometemos a las familias (Ley 1581/2012) y el presupuesto de rendimiento |
| Página que solo existe con JavaScript | Duolingo | Invisible para buscadores simples y asistentes de IA |
| Inter como fuente (la precarga en su cabecera `Link`) | Linear | Es exactamente el "Inter por defecto" del manifiesto Anti-Slop |

## 6. Señales a seguir (próximos 12 a 24 meses)

- **Webs leídas por agentes.** Linear ofrece Markdown por cabecera, y Cal.com publica `llms.txt`, MCP y "Continuar con Claude o ChatGPT". La apuesta razonable para el club ya está hecha: `llms.txt` con datos verificados y JSON-LD coherente. Sería especulativo, por ahora, publicar un servidor MCP para reservar clases.
  - **Señal para actuar:** que los asistentes empiecen a mandar visitas o reservas medibles. Eso se ve en el protocolo de visibilidad en IA (`docs/seo/PROTOCOLO_VISIBILIDAD_IA.md`).
- **Navegación instantánea en más navegadores.** Si Safari adopta Speculation Rules, el beneficio llega solo, sin tocar código.
