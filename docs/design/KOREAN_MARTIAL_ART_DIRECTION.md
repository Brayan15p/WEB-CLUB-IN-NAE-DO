# Dirección de arte coreana: "The Art of Perseverance"

**Fecha:** 2026-12-03 · **Estado:** PROPUESTA (fase 1). Necesita aprobación del club. **No modifica producción.**
**Base factual:** `docs/research/KOREAN_MARTIAL_HERITAGE.md`. **Base de marca:** `CREATIVE_DIRECTION.md` (Territorio D, "El Camino") y `DESIGN_SYSTEM.md`.

---

## 1. Qué es y qué no es

**Qué es.** Es la capa **cultural y editorial** de la dirección "El Camino" que el club ya tiene: tinta coreana y diseño editorial contemporáneo al servicio de una idea, *인내도, camino de la perseverancia*. Se aplica con fuerza en **una página nueva de historia** (`/historia/`, ver `IMMERSIVE_HISTORY_EXPERIENCE.md`) y en **detalles medidos** del resto del sitio: sellos, trazos, numeración y papel.

**Qué no es:**
- **No es un rediseño.** Inicio, programas, horarios y el formulario siguen siendo claros y rápidos, porque esas páginas convierten. La tinta acompaña, no estorba.
- **No es "Oriente genérico".** Nada de bambú, dragones, faroles rojos, fuentes "chinescas" ni samuráis: el club enseña artes **coreanas** (DESIGN_SYSTEM §15).
- **No es ilustración generada con IA.** La figura humana viene de **archivo histórico de dominio público** o de un **pintor de tinta humano**. Detalle en `EDITORIAL_VISUAL_ASSETS.md`.

---

## 2. Restricciones que no se negocian

| Restricción | Origen | Cómo se aplica aquí |
|---|---|---|
| Logo oficial intacto | CLAUDE.md; brief §3 | El logo se usa **siempre** desde `src/assets/brand/in-nae-do-logo.png` vía `<Logo />`, sobre fondo claro. No se redibuja, no se vectoriza "a mano", no se pasa por IA, no se pinta en tinta y no se compone sobre uniformes en fotos |
| Cero imágenes de IA de personas o entrenamientos | MASTER §12.8 | Figuras de archivo o de pintor humano. Lo que hago en código: trazos, manchas, sellos y mapa, siempre **no figurativos** |
| Verdad histórica | CLAUDE.md #1; HERITAGE §5 | Cada fecha con fuente y marca de certeza. Nada de "2.000 años de Taekwondo" |
| WCAG 2.2 AA y movimiento reducido | CLAUDE.md #5 | Todo efecto de tinta tiene un estado final estático legible |
| Presupuestos: LCP ≤ 2,0 s, INP ≤ 150 ms, CLS ≤ 0,05, JS inicial ≤ 50 KB | CLAUDE.md #6 | Son **más estrictos** que los del brief (2,5 s, 200 ms, 0,1), y se mantienen los nuestros |
| Menores | CLAUDE.md #2 | La página de historia no necesita fotos de menores. Las del club siguen la regla `CONSENTIMIENTO_MENORES` |

---

## 3. Principios de la dirección

1. **La tinta significa algo o no aparece.** Un trazo es camino, progreso o firma, nunca adorno de fondo.
2. **El papel guarda, la tinta se mueve.** El hanji es memoria (archivo, fuentes, fechas). La tinta es acción (el entrenamiento hoy).
3. **Archivo con pie de foto.** Toda imagen histórica lleva una ficha con obra, autor, año, institución y licencia. El prestigio viene de la evidencia (MASTER §12, obligatorio 4).
4. **Silencio y golpe.** Mucho aire y un solo gesto fuerte por pantalla, como en la pintura de tinta (*sumukhwa* 수묵화), donde el vacío también compone.
5. **Coreano traducido siempre.** Toda palabra en Hangul va con `lang="ko"` y su traducción visible.
6. **Contemporáneo, no folclórico.** La tipografía y la grilla son de revista actual. Lo tradicional entra por la materia (papel, tinta, sello), no por pastiche.

---

## 4. Tres direcciones creativas

Las tres usan la misma paleta base del logo (tinta #231F20, rojo #E2202A, azul #294B98, dobok #F4F1EA) y las mismas fuentes del sistema. Cambian el **peso** de cada material, el **tono** y el **movimiento**.

### Dirección A: Hanji 한지, "El papel que guarda"

| Campo | Definición |
|---|---|
| Concepto | La historia como **archivo vivo**: un museo editorial sobre papel, donde cada documento es una prueba. |
| Narrativa | "Esto no lo inventamos: está escrito." Grabados del *Muyedobotongji*, pintura de Kim Hong-do y fichas de museo. |
| Paleta | Fondo **hanji** (propuesto `#EDE5D3`, más cálido que el dobok) · tinta · **sello rojo** solo en fechas clave · azul solo en enlaces y foco. |
| Contraste medido | Tinta sobre hanji 13,0:1 · `--color-stone` 4,63:1 (AA texto normal) · `--color-red-text` 4,83:1 · rojo de marca 3,74:1 (**solo texto grande o gráficos**) · azul 6,56:1. |
| Tipografía | Newsreader (serif editorial) como protagonista; Big Shoulders solo en años y números de capítulo; Hangul en serif (**Song Myung** o **Gowun Batang**, OFL, subset). |
| Textura | Fibra de hanji **escaneada de una hoja real** (un solo AVIF repetible, ≤ 25 KB), con opacidad baja. |
| Movimiento | Mínimo: las fichas entran con un fundido de 280 ms y el sello se estampa. Casi sin trazos. |
| Imagen | Archivo histórico grande, con marco de museo y ficha técnica. Fotos del club en blanco y negro solo al final. |
| A quién le habla | A los padres (confianza), a los adultos y al SEO (contenido profundo y citado). |
| Riesgos | Que parezca **museo dormido** y aleje a los jóvenes; que la página dependa de archivo con licencias por confirmar. |
| Prueba del logo tapado | **Media.** Un museo coreano podría verse igual. Lo salva el sello 인내도 y el final en Bogotá. |
| Costo y rendimiento | El más bajo. 0 KB de JS. |

### Dirección B: Meok 먹, "La tinta que se mueve"

| Campo | Definición |
|---|---|
| Concepto | El entrenamiento como **gesto de pincel**: fondo de tinta, trazos que se pintan con el scroll y fotos del club en claroscuro. |
| Narrativa | "Cada patada es un trazo. Mil trazos son un camino." |
| Paleta | Fondo **meok** (propuesto `#151213`) · texto dobok (16,5:1) · `--color-stone-light` (6,87:1) · rojo de marca 3,97:1 (**solo grande**; para texto pequeño, un rojo claro `#FF4A50`, 5,63:1) · azul solo en el anillo de foco, con borde claro. |
| Tipografía | Big Shoulders en tamaño enorme, blanca sobre tinta; caligrafía *Nanum Brush Script* convertida en trazado SVG (como `TintaSol`); Schibsted para el texto. |
| Textura | Manchas y salpicaduras de tinta **pintadas a mano y escaneadas** por el pintor o un calígrafo. Sin ruido generado. |
| Movimiento | Alto: trazos que se dibujan con el scroll, revelados con máscara de pincel y el sello. Ver `LIVING_INK_MOTION_SYSTEM.md`. |
| Imagen | Fotografía del club en alto contraste. Las ilustraciones del pintor en tinta blanca sobre negro. |
| A quién le habla | A jóvenes y competidores: energía, épica y redes sociales. |
| Riesgos | **Cliché de película de artes marciales** y aire "samurái"; un fondo oscuro largo cansa la lectura; las fotos oscuras pesan más; si no hay pintor, se queda sin figuras. |
| Prueba del logo tapado | **Baja.** Cualquier marca de artes marciales podría usar tinta negra. |
| Costo y rendimiento | El más alto. Necesita pintor y un presupuesto estricto de SVG (≤ 15 KB gzip de tinta por página). |

### Dirección C (RECOMENDADA): Gil 길, "El camino"

| Campo | Definición |
|---|---|
| Concepto | **Una sola línea de tinta recorre la página de historia** de principio a fin: nace como un trazo de pincel en la Corea del siglo XVIII, atraviesa los kwan, se vuelve la línea de tiempo y termina en la puerta del dojang de Engativá, donde se convierte en el botón "Clase de prueba". |
| Narrativa | **La perseverancia es un camino**: la idea central de la marca, hecha forma. Lo que dice el nombre (인내 + 도) lo dibuja la línea. |
| Paleta | **Alterna** según el capítulo: papel hanji para el **archivo** (lo que fue) y tinta meok para el **presente** (lo que se entrena hoy). El paso del papel a la tinta *es* la transición "herencia → presente". La paleta y los contrastes son los mismos medidos en A y B. |
| Tipografía | La del sistema: Big Shoulders (años y capítulos), Newsreader (relato), Schibsted (datos y UI) y Hangul serif para las palabras sello. Numeración de capítulos con los **trigramas** de las formas Taegeuk, siempre con su significado escrito. |
| Textura | Hanji escaneado en los capítulos de archivo; ninguna en los de tinta. |
| Movimiento | **Uno solo protagonista**: la línea que avanza con el scroll (`stroke-dashoffset` con línea de tiempo de scroll, en CSS). Todo lo demás es discreto: sellos y revelados cortos. |
| Imagen | Archivo con ficha en los capítulos II a IV; fotos del club en los capítulos V y VI; pintor humano solo para las **transiciones** (opcional, ver ASSETS §3). |
| A quién le habla | A todos: padres (archivo), jóvenes (tinta y movimiento) y SEO (texto real y citado). |
| Riesgos | Más complejidad de maquetación que A. La línea debe esquivar el texto en móvil (se resuelve con un carril lateral fijo de 24 px). Si falta archivo, la línea sostiene la página igual. |
| Prueba del logo tapado | **Alta.** La línea que termina en "tu primera clase en Engativá", los trigramas y 인내도 no sirven a ningún otro club. |
| Costo y rendimiento | Medio. 0 KB de JS para la línea (CSS) y unos 3 KB para el mapa interactivo. Funciona aunque nunca llegue el pintor. |

---

## 5. Matriz de decisión

Los criterios y pesos son los mismos de `CREATIVE_DIRECTION.md` §2, más dos propios de este brief.

| Criterio (peso) | A · Hanji | B · Meok | **C · Gil** |
|---|---:|---:|---:|
| Autenticidad con el club (20 %) | 4 | 3 | **5** |
| Diferenciación en Bogotá (15 %) | 3 | 3 | **5** |
| Atractivo joven (15 %) | 2 | 5 | **4** |
| Confianza para padres (15 %) | 5 | 3 | **4** |
| Verdad histórica visible (10 %) | 5 | 3 | **5** |
| Rendimiento y accesibilidad (15 %) | 5 | 3 | **4** |
| Factible sin pintor (10 %) | 4 | 2 | **5** |
| **Total ponderado (/5)** | 3,95 | 3,20 | **4,60** |

Los puntajes son **juicio experto (hipótesis)**. Se validan con un test de preferencia de 5 segundos entre las tres láminas, con 8 a 12 personas de los públicos reales (padres, adultos y jóvenes), según `PRUEBAS_CON_USUARIOS.md`.

---

## 6. Tokens nuevos propuestos (solo si se aprueba)

| Token | Valor | Uso | Nota |
|---|---|---|---|
| `--color-hanji` | `#EDE5D3` | Fondo de capítulos de archivo | Con `--color-stone` da 4,63:1. Si se usa mucho texto secundario, cambiar a `#5E5853` (5,59:1) |
| `--color-meok` | `#151213` | Fondo de capítulos de presente | Más profundo que `--color-ink`, para que la tinta del logo no "desaparezca" contra el fondo |
| `--color-red-on-meok` | `#FF4A50` | Texto rojo pequeño sobre meok | El rojo de marca no llega a 4,5:1 sobre meok |
| `--font-korean-serif` | Song Myung o Gowun Batang (OFL-1.1) | Palabras sello en Hangul dentro del relato | Subset de los glifos usados (unos 40), en un archivo de pocos KB |

Cualquier token nuevo entra en `tokens.css` con su contraste documentado en `DESIGN_SYSTEM.md` §2, como los actuales.

---

## 7. Qué hace cada quien

| Pieza | Quién | Estado |
|---|---|---|
| Trazos, línea de camino, manchas geométricas, sellos y numeración | Yo, en SVG y CSS | Puedo empezar en el prototipo |
| Mapa de Corea | Yo, desde Natural Earth (dominio público) | Puedo empezar en el prototipo |
| Caligrafía de palabras clave | Contornos de fuentes OFL (ya hecho con *Nanum Brush Script*) o un **calígrafo humano** | Hay fuente OFL; el calígrafo es opcional |
| Grabados del *Muyedobotongji* y pintura de género | Archivo público, con licencia verificada imagen por imagen | Falta la verificación de licencias (ASSETS §2) |
| Figuras humanas en tinta: maestros, practicantes, paisajes | **Pintor de tinta humano**, con cesión de derechos | `TODO(club)`: ¿hay o se contrata? |
| Fotografía del club | Fotógrafo (brief en CREATIVE_DIRECTION §4) | Pendiente |
| Revisión histórica | Un maestro del club | Pendiente |

---

## 8. Siguientes pasos (fase 2 en adelante)

1. El club elige una dirección; recomiendo la C.
2. El club responde las preguntas de `KOREAN_MARTIAL_HERITAGE.md` §6.
3. **Prototipo privado**: la página `/historia/` en una rama, con `noindex`, solo en la vista previa de Vercel. Se mide con Lighthouse CI y se prueba con axe y con movimiento reducido.
4. Revisión con el club y con 5 usuarios.
5. Se construye en producción solo después de aprobar.
