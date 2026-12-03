# Experiencia inmersiva de historia: guion y storyboard

**Fecha:** 2026-12-03 · **Estado:** PROPUESTA (fase 1), escrita para la **dirección C, Gil 길** (`KOREAN_MARTIAL_ART_DIRECTION.md` §4). **No modifica producción.**
**Datos:** cada hecho viene de `docs/research/KOREAN_MARTIAL_HERITAGE.md` con su marca de certeza: documentado, discutido o mito.

---

## 1. La página

| Campo | Definición |
|---|---|
| URL | `/historia/`, en español (MASTER). Título SEO propuesto: "Historia del Taekwondo y el Hapkido: de Corea a Bogotá · IN NAE DO" |
| Objetivo | Que la persona entienda **de dónde viene lo que va a entrenar**, que confíe en un club que cuenta la verdad, y que termine en "Clase de prueba" |
| Públicos | Padres (confianza y profundidad), adultos curiosos, jóvenes (energía) y buscadores con preguntas como "origen del taekwondo" o "historia del hapkido" (SEO/AEO) |
| Extensión | 6 capítulos y unas 1.400 palabras de relato. **Se puede leer en 6 minutos o recorrer en 60 segundos** con el índice y los titulares |
| Arquitectura | HTML real con un `<h2>` por capítulo y anclas. El índice está fijo en escritorio y plegable en móvil. Sin scroll secuestrado |
| Línea del camino | Un trazo de tinta en el carril izquierdo (24 px en móvil, 64 px en escritorio) que avanza con la lectura y conecta los capítulos. Ver LIVING_INK §2, "Trazo" |
| Notas y fuentes | Cada fecha lleva un superíndice que abre la nota con su fuente. Hay una sección final "Fuentes" con todas, y cada hecho discutido lleva la etiqueta visible **"En discusión"** |

### 1.1 Numeración de capítulos con trigramas

Los capítulos se numeran con los trigramas de las formas **Taegeuk** (1 a 6), que todo alumno de Kukkiwon aprende en orden. El significado de cada trigrama acompaña el tema del capítulo.

| Cap. | Trigrama | Significado tradicional | Tema |
|---|---|---|---|
| I | 건 *geon* ☰ | Cielo, el comienzo | El nombre: 인내도 |
| II | 태 *tae* ☱ | Lago, la alegría | Antes del nombre: juegos y manuales de Corea |
| III | 리 *ri* ☲ | Fuego | Los kwan: la forja de la posguerra |
| IV | 진 *jin* ☳ | Trueno | Un nombre, una casa, un deporte |
| V | 손 *son* ☴ | Viento | El mundo, y el Hapkido |
| VI | 감 *gam* ☵ | Agua, la constancia | Bogotá, y tú |

`TODO(club)`: un maestro confirma los significados que se enseñan en el club. El de Il Jang (geon, cielo) está verificado; los otros se confirman con el texto de Kukkiwon.

---

## 2. Storyboard

Formato de cada cuadro: **qué se ve** en móvil (M) y escritorio (E), **qué se mueve**, **texto** (borrador, voz de marca), **recurso** y su origen, y **qué pasa sin movimiento**.

### Capítulo I · 건 · El nombre

| Cuadro | Detalle |
|---|---|
| **I.1 Apertura** | **M/E:** papel hanji y mucho aire. Arriba, pequeño: "HISTORIA". En el centro, 인내도 en caligrafía (contornos de Nanum Brush Script, como `TintaSol`), en vertical en escritorio y en horizontal en móvil. Debajo, el titular en Big Shoulders: **"La perseverancia es un camino."** (*pendiente de aprobación*, BRAND §3). |
| Movimiento | La caligrafía se pinta con el scroll; en el último trazo se estampa el sello rojo. El titular (LCP) **no se anima**. |
| Texto | "인내 (*in-nae*) es perseverancia: aguantar y seguir. 도 (*do*) es camino. Nuestro nombre no habla de ganar. Habla de volver." |
| Recurso | Código (OFL) · sello en código. |
| Sin movimiento | La caligrafía y el sello aparecen completos. |
| **I.2 El pacto con el lector** | **M/E:** dos columnas cortas (una sola en móvil): "Lo que está documentado" y "Lo que se discute". |
| Texto | "Esta es la historia del Taekwondo y el Hapkido contada con fuentes. Donde los historiadores no se ponen de acuerdo, te lo decimos." |
| Por qué | Es la promesa que distingue al club: **la honestidad como prestigio** (PSYCHOLOGY §9). |

### Capítulo II · 태 · Antes del nombre

| Cuadro | Detalle |
|---|---|
| **II.1 Los juegos del pueblo** | **E:** a la izquierda, *Ssireum* de Kim Hong-do en marco de museo con su ficha; a la derecha, el relato. **M:** la imagen a todo el ancho y la ficha debajo. |
| Movimiento | La obra entra con un revelado de pincel (480 ms); la ficha, con respiración. |
| Texto | "Mucho antes de que existiera la palabra *Taekwondo*, en Corea ya se luchaba por deporte y por fiesta. A finales del siglo XVIII, el pintor Kim Hong-do dibujó un combate de ssireum rodeado de público." |
| Recurso | Archivo: Museo Nacional de Corea, **licencia por verificar** (ASSETS §2). |
| Sin licencia | El texto se queda y la imagen se sustituye por una ficha tipográfica grande ("SSIREUM · 씨름 · Kim Hong-do · s. XVIII") con enlace a la obra en el museo. |
| **II.2 El manual del rey** | **M/E:** dos o tres grabados del capítulo de gwonbeop del *Muyedobotongji* en secuencia horizontal (en móvil, carrusel con scroll nativo y *snap*; nunca automático). |
| Texto | "En 1790, el rey Jeongjo encargó un manual ilustrado con 24 disciplinas de combate. Su capítulo de mano vacía tomó técnicas de un tratado chino: Corea siempre aprendió de sus vecinos y las hizo suyas." |
| Recurso | Archivo con licencia por verificar. |
| **II.3 El taekkyeon** | **M/E:** cita grande del *Daekwaedo* (1846), ampliando el detalle del taekkyeon. Nota sobre Song Deok-gi. |
| Texto | "El taekkyeon, un arte de piernas ágil y rítmico, sobrevivió al siglo XX casi solo gracias a un maestro: Song Deok-gi (1893–1987). Hoy es Patrimonio Inmaterial de la Humanidad (UNESCO, 2011). Es patrimonio de Corea por derecho propio, aunque no es el origen técnico del Taekwondo." |
| Etiqueta | La última frase lleva una nota que explica el mito (HERITAGE §5.4). |
| **II.4 Mapa** | **M/E:** el mapa de la península en tinta sobre hanji (ASSETS §4.1), con los lugares de los capítulos II a VI. Al tocar un lugar se abre su ficha; la lista en texto queda debajo. |
| Movimiento | La costa se dibuja con el scroll (trazo); los puntos se estampan como sellos pequeños. |
| Sin JS | Los puntos son enlaces a la lista. |

### Capítulo III · 리 · Los kwan (1944–1955)

**Transición.** El papel se oscurece: de hanji a meok. Es el paso de lo que fue a lo que se forjó.

| Cuadro | Detalle |
|---|---|
| **III.1 La forja** | **M/E:** fondo meok y un titular enorme: **"1944"**. Debajo, el relato. La línea del camino se vuelve blanca. |
| Texto | "Corea salía de 35 años de ocupación japonesa. Varios coreanos que habían aprendido karate en Japón abrieron escuelas en Seúl: los *kwan*. De ahí nació el Taekwondo moderno." |
| Etiqueta | **"En discusión":** "Algunos autores sostienen un origen coreano más antiguo; la investigación académica más sólida documenta la base en el karate." Con nota y fuente. |
| **III.2 Nuestro linaje** | **M/E:** un solo dato destacado en una ficha: "YMCA Kwon Bop Bu (1946) → Chang Moo Kwan (c. 1953)". Debajo, el texto. |
| Texto | "Yoon Byung-in fundó en 1946 una escuela en la YMCA de Seúl. Cuando él desapareció en la guerra, su alumno Lee Nam-suk la llamó **Chang Moo Kwan**. Hoy el club está afiliado a World Taekwondo Chang Moo Kwan." |
| Condición | **Solo si el club lo aprueba** (HERITAGE §6.1). Si no, este cuadro desaparece. |
| Recurso | Solo tipografía, sin fotos con derechos. |

### Capítulo IV · 진 · Un nombre, una casa, un deporte

| Cuadro | Detalle |
|---|---|
| **IV.1 El nombre** | **M/E:** 태권도 enorme en tinta blanca y su traducción: "Tae, el pie · Kwon, el puño · Do, el camino". Año: **1955**. |
| Texto | "En 1955 el arte recibió el nombre de Taekwondo. Se atribuye al general Choi Hong-hi; otros pioneros reclamaron la idea." |
| **IV.2 La casa** | **M/E:** cronología corta, con sello en cada fecha: 1972 Kukkiwon · 1973 Federación Mundial · 1988 Seúl (exhibición) · 2000 Sídney (olímpico). |
| Texto | "El 30 de noviembre de 1972 abrió en Seúl el **Kukkiwon**, la sede mundial que certifica los grados Poom y Dan. Es la institución que avala a los maestros de IN NAE DO." |
| Nota | Una línea neutral: "En 1966 Choi Hong-hi fundó la ITF, que sigue otro camino técnico." |
| Movimiento | Un sello por fecha al entrar a la vista (220 ms, escalonado de 60 ms). |

### Capítulo V · 손 · El mundo, y el Hapkido

| Cuadro | Detalle |
|---|---|
| **V.1 Del dojang al estadio** | **M/E:** foto del club en competencia (cuando exista; con consentimiento si hay menores), revelada con pincel. |
| Texto | "Desde Sídney 2000, el Taekwondo es deporte olímpico. En 2018, Corea lo declaró por ley su arte marcial nacional." |
| **V.2 La otra mitad: Hapkido** | **M/E:** cambia la composición: menos aire, dos columnas que se cruzan (la distancia corta). 합기도 con su traducción. |
| Texto | "El Hapkido se enseñó por primera vez en Daegu, en 1948. Su fundador, Choi Yong-sul, decía haber aprendido en Japón con un maestro de aiki-jūjutsu; los registros de esa escuela no lo confirman. Lo que no está en duda es el arte que dejó: controlar sin oponerse." |
| Etiqueta | **"En discusión"**, con nota. |

### Capítulo VI · 감 · Bogotá, y tú

**Transición clave: herencia → presente.** Un **revelado de pincel** convierte la última obra de archivo en la foto del dojang del club. Es la única vez que el archivo y el presente comparten pantalla.

| Cuadro | Detalle |
|---|---|
| **VI.1 El lazo** | **M/E:** cronología vertical de cuatro fechas en el hilo de tinta: **1951** Batallón Colombia · **1962** relaciones diplomáticas · **196x** llega el Taekwondo (*por confirmar*) · **2017** personería jurídica del club. |
| Texto | "Colombia fue el único país de América Latina que envió tropas a la Guerra de Corea. Once años después, los dos países abrieron relaciones, y en los años 60 llegaron los primeros maestros coreanos." |
| Regla | No se afirma que el Taekwondo llegó con los veteranos (HERITAGE §5.6). |
| **VI.2 Nuestro eslabón** | **M/E:** foto real de los maestros (con su aval, como en `/el-club/`) y la cadena de maestros hasta Corea. |
| Contenido | Viene de la entrevista (HERITAGE §6.2). Mientras no exista: `TODO(club)` y el cuadro no se publica. |
| **VI.3 Valores** | **M/E:** según lo que decida el club (HERITAGE §1.1). Recomendado: los valores de *Estructura Vital* con las palabras del club, una por pantalla en móvil. Cada una con un trazo corto. |
| **VI.4 Tu primera clase** | **M/E:** la línea del camino, que recorrió toda la página, **termina y se vuelve el subrayado rojo del botón "Reserva tu clase de prueba"**. |
| Texto | "La historia que acabas de leer tiene más de 80 años y empezó con gente que volvía al dojang cada día. El próximo capítulo lo escribes tú." |
| Movimiento | El trazo termina en el CTA (600 ms). Con movimiento reducido, el CTA ya está subrayado. |

### Cierre · Fuentes

Lista numerada de fuentes con enlace, y créditos de las obras de archivo y del pintor. Al final, "Revisado por: [maestro]", **obligatorio para publicar**.

---

## 3. Interacción

| Pieza | Comportamiento | Teclado y lector de pantalla |
|---|---|---|
| Índice | Fijo en escritorio, `<details>` en móvil. Marca el capítulo actual con `scroll-target-group` o, si no hay soporte, con un IntersectionObserver de ≤ 1 KB | Enlaces normales y `aria-current="location"` |
| Notas | `<a href="#nota-3">` con retorno; en escritorio, opcionalmente como *popover* | Navegables y anunciadas |
| Etiqueta "En discusión" | Texto visible, no solo color | Es texto real |
| Mapa | Botones sobre el SVG y lista en texto | Tab entre lugares; Enter abre la ficha |
| Carrusel de grabados | Scroll horizontal nativo con *snap*, flechas como botones y sin autoplay | Las flechas tienen `aria-label` y los grabados `alt` |

---

## 4. SEO y AEO (honesto)

- **Contenido real en HTML**, no en imágenes. Los titulares responden preguntas que la gente busca: "¿De dónde viene el Taekwondo?", "¿Qué es el Hapkido?", "¿Cuándo llegó el Taekwondo a Colombia?".
- **Schema `Article`**, con `author` (el club), `reviewedBy` (el maestro) y `citation` (las fuentes). Debe coincidir con el contenido visible (CLAUDE.md #7). Nada de `HistoricalEvent` inventado.
- Enlaces internos a `/taekwondo/`, `/hapkido/`, `/glosario/` y el artículo del DO JANG "Taekwondo o Hapkido".
- **Un solo `<h1>`**. Las palabras coreanas llevan `lang="ko"`.

---

## 5. Rendimiento y medición

| Meta | Cómo |
|---|---|
| LCP ≤ 2,0 s en 4G | El LCP es el titular de I.1 (texto). Las imágenes de archivo cargan con `loading="lazy"`, salvo ninguna arriba del pliegue |
| CLS ≤ 0,05 | Todas las imágenes con `width`/`height`; la tinta fuera del flujo |
| INP ≤ 150 ms | El mapa usa delegación de eventos y el índice, IntersectionObserver |
| JS de la página ≤ 5 KB | El mapa (≤ 3 KB) y el índice (≤ 1 KB); todo lo demás es CSS |
| Peso total | ≤ 900 KB en móvil, contando 6 o 7 imágenes de archivo en AVIF |

**Éxito** (con analítica sin cookies, ya configurada):
- porcentaje que llega al capítulo VI;
- clics en "Clase de prueba" desde `/historia/`;
- tiempo en página;
- búsquedas de origen que llegan a la página (Search Console).

**Hipótesis a validar:** quien lee la historia y llega al capítulo VI agenda más que el promedio.

---

## 6. Prototipo (hecho el 2026-12-03, fase 2)

**Dónde está.** En `src/pages/historia/[...ruta].astro` (antes `[...prototipo].astro`). Los datos y las fuentes viven en `src/data/historia.ts` y el mapa en `src/data/mapa-corea.ts`, generado una sola vez con `scripts/mapa-corea.mjs` a partir de Natural Earth.

**Puerta.** La página se genera solo en desarrollo, en las vistas previas de Vercel y con `PROTOTIPOS=1` (`src/lib/prototipos.ts`). Lleva `noindex`, no aparece en el menú ni en el sitemap y muestra un aviso visible de que es un prototipo. La fase 3 (§7) cambió cómo se publica.

**Qué tiene.** Los seis capítulos, no solo el I, el III y el VI: el contenido con fuente alcanzaba para todos. Lo que depende del club aparece como marca roja "Pendiente":
- la frase de marca;
- el linaje Chang Moo Kwan;
- la licencia de *Ssireum*;
- el eslabón de maestros y los valores (VI.2 y VI.3);
- la fecha de 1964;
- la firma del maestro.

**Decisiones tomadas al construir:**
1. **La línea del camino es roja en toda la página**, no blanca sobre meok como decía III.1. Sobre meok el rojo marca 3,97:1 y sobre hanji 3,74:1, así que cumple el contraste no textual (≥ 3:1). Además, una sola línea del mismo color se lee como un solo camino y es la misma que termina subrayando el botón.
2. **La línea va por tramos**, uno por capítulo y todos en la misma x. Cada tramo se dibuja con su propio `view()`, con la punta siempre a media pantalla (`animation-range: cover 50vh cover calc(100% - 50vh)`), y usa `scale`, que no repinta. El último tramo termina en el borde del botón, gira y lo subraya.
3. **El mapa no usa JS** (antes se calculaban ≤ 3 KB). Los puntos son enlaces a fichas y la ficha elegida se resalta con `:target`. La página no envía nada de JS propio.
4. **Las obras de archivo son fichas tipográficas** mientras no haya licencia (ASSETS §2).
5. **Los capítulos son `h2`** y el índice está en la portada. En la fase 3 se sumó el índice fijo con el capítulo actual (§7).

**Medición** (Lighthouse en local, un móvil simulado):
- rendimiento 100 y accesibilidad 100;
- LCP 1,1 s, CLS 0 y TBT 0 ms;
- 182 KB en total.

El SEO marca 0,69 solo por el `noindex`, como corresponde. Pruebas en `tests/historia.spec.ts`: línea viva y alineada, movimiento reducido, mapa sin JS, orden de las notas y `lang="ko"`. Además, la página pasa por todo `calidad.spec.ts`.

**Siguiente:**
1. Revisión con el club.
2. Prueba con 5 personas (PRUEBAS_CON_USUARIOS).
3. Entrevista con los maestros (HERITAGE §6) para completar VI.2 y VI.3.

---

## 7. Validación y camino a producción (fase 3, 2026-12-03)

**Puerta de publicación** (`src/lib/historia.ts`):
- La página tiene dos estados: en revisión y publicada.
- Pasa a publicada solo cuando `src/data/historia.ts` tiene la fecha de aprobación del club (`decisiones.aprobadaPorClub`) y el nombre del maestro que firma (`decisiones.revisadoPor`).
- Al publicarse:
  - se genera también en producción;
  - pierde el `noindex` y el aviso;
  - entra al sitemap, al menú y a `llms.txt`;
  - su JSON-LD lleva `reviewedBy`.
- Si en ese momento queda algo que bloquea, **el build falla** y lista lo que falta. Así nunca sale a la web pública un "por confirmar".

**Una sola lista de pendientes.** `pendientes()` produce, a la vez, las marcas rojas de la página y la lista que lee el club (`docs/design/HISTORIA_REVISION_CLUB.md`). Una prueba vigila que coincidan.

**Piezas nuevas:**
- `Pendiente.astro`: la marca roja, que en producción no imprime nada.
- `ObraArchivo.astro`: la imagen con su crédito si la licencia está verificada; si no, la ficha tipográfica.
- `IndiceFijo.astro`: una barra `<details>` que dice en qué capítulo vas (`aria-current="location"`). Usa < 1 KB de JS y funciona igual sin JS.
- Tokens `--color-hanji`, `--color-meok` y `--color-red-on-meok` en `tokens.css`.

**Simulaciones hechas, con datos de prueba que luego se descartaron:**
- Aprobada pero con bloqueos: el build falla con 5 bloqueos (frase, trigramas, linaje, 1964 y Polideportes).
- Todo resuelto: la página sale en producción, en el sitemap, en el menú y en `llms.txt`, sin `noindex` ni marcas, con `reviewedBy`.

**Pruebas:**
- `tests/historia-publicacion.spec.ts`: la lógica de la puerta, con estados de ejemplo. Corre también sin prototipos.
- `tests/historia.spec.ts`: las marcas coinciden con la lista, y el índice fijo se prueba con y sin JS.

**Validación con personas:** PRUEBAS_CON_USUARIOS §5c.

**Siguiente** (depende del club):
1. Reunión de revisión con la tabla de HISTORIA_REVISION_CLUB §2.
2. Prueba con 5 personas.
3. Entrevista con los maestros.
4. Licencia de *Ssireum*.

## 8. Lista para producción (fase 4, 2026-12-03)

La fase 4 del plan era "construir después de la aprobación". La aprobación todavía no llega, así que todo lo de producción quedó hecho y en espera tras la puerta de §7. Cuando el club apruebe, publicar consiste en escribir sus respuestas en `src/data/historia.ts` y agregar la URL a `lighthouserc.json` (HISTORIA_REVISION_CLUB §3).

**Qué se activa al publicarse:**
- **Enlaces:**
  - desde El club, debajo de los hitos documentados;
  - desde Taekwondo, después de "Qué es";
  - desde Hapkido, después de "Origen";
  - desde el pie de página;
  - desde el menú (§7).
- **Medición:** Lighthouse ya mide `/historia/` en cada PR, con todo menos el SEO (`lighthouserc.historia.json`). El primer resultado, en local: dentro de todos los presupuestos.
- **Garantías:**
  - una prueba impide que otra página enlace a `/historia/` mientras está en revisión;
  - otra exige que, al publicarla, pase a `lighthouserc.json` con SEO.

**Lo que sigue dependiendo del club:** las preguntas de HISTORIA_REVISION_CLUB §2, la prueba con 5 personas y la entrevista con los maestros.

