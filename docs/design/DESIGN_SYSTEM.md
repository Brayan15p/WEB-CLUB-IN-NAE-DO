# Sistema de diseño (propuesto) — IN NAE DO

> Estado: **propuesta v0** basada en el Territorio D "El Camino". Los valores exactos (hex, escalas) se cierran tras la sesión fotográfica y pruebas de contraste. Todo se implementa como **design tokens** (CSS custom properties) — una sola fuente de verdad.

## 1. Principios de diseño
1. **La foto manda, la interfaz se retira.** UI neutra; emoción desde imagen real.
2. **Convención en lo funcional, carácter en lo expresivo.** Menú, horarios, contacto donde se esperan (prototipicidad); originalidad en tipografía, foto, ritmo y voz.
3. **Precisión visible.** Alineaciones exactas, una grilla, un ángulo, un acento.
4. **Una sola cosa por pantalla.** Jerarquía brutalmente clara.
5. **Movimiento con significado o ninguno.**
6. **Accesible por defecto.** WCAG 2.2 AA mínimo.
7. **Rápido en un Android de gama media con 4G irregular.**

## 2. Color: derivado del logo oficial (actualizado 2026-12-02)

Los colores se midieron sobre el PNG del logo que entregó el club. **Reemplazan** al bermellón genérico que se había propuesto antes.

| Token | Rol | Valor | Contraste |
|---|---|---|---|
| `--color-ink` | Texto y fondos oscuros (tinta del wordmark y la katana) | `#231F20` | 14,45:1 sobre dobok |
| `--color-red` | Acento principal (rojo taegeuk): CTA, titulares grandes, sello | `#E2202A` | 4,16:1 sobre dobok (**solo texto grande o gráficos**); con texto blanco encima, 4,69:1 |
| `--color-red-text` | Rojo para texto pequeño y enlaces | `#C21A23` | 5,37:1 sobre dobok |
| `--color-blue` | Acento secundario (azul taegeuk): bloques institucionales (Estructura Vital) y foco | `#294B98` | 7,29:1 sobre dobok; con texto blanco encima, 8,22:1 |
| `--color-dobok` | Fondo principal | `#F4F1EA` | — |
| `--color-stone` | Texto secundario | `#6B6460` | 5,15:1 sobre dobok |
| `--color-stone-light` | Texto secundario sobre tinta | `#A39C96` | 6,02:1 sobre tinta |
| `--belt-*` | Codificación funcional de niveles | por definir | — |

**Reglas**
- El rojo es el acento de acción. El azul se reserva para bloques institucionales y para el anillo de foco.
- Nunca se usan degradados.
- El logo siempre va sobre fondo claro, para conservar sus colores exactos.
- El color nunca es el único portador de información.
- Origen de la paleta: los colores salen del taegeuk del logo y del rojo y azul de la tradición coreana. No se basan en "psicología del color" (ver PSYCHOLOGY §5).

## 3. Tipografía (propuesta; todas OFL-1.1, autoalojadas vía Fontsource o upstream)

| Rol | Opción A (recomendada) | Opción B | Uso |
|---|---|---|---|
| Display | **Big Shoulders Display** (variable) | Antonio / League Gothic | Titulares en mayúsculas, números grandes |
| Texto / UI | **Schibsted Grotesk** (variable) | Hanken Grotesk / Familjen Grotesk | Párrafos, navegación, formularios |
| Editorial | **Newsreader** o **Fraunces** (variables) | Instrument Serif | Manifiesto, citas, DO JANG |
| Hangul | **Black Han Sans** (gesto display) + **Noto Sans KR** (texto) | Pretendard (paquete upstream; Fontsource solo trae latín) | Sellos y palabras clave, **subset solo de los glifos usados** |
| Datos | JetBrains Mono | Sometype Mono | Fichas, metadatos, horarios |

**Implementación (fase 9, 2026-12-04).** Las tres familias latinas van recortadas a lo que se usa (`scripts/fuentes/generar.py` → `src/assets/fonts/`, declaradas en `src/styles/fuentes.css`):
- Big Shoulders Display, eje 400–900; Schibsted Grotesk, eje 400–700; Newsreader, peso 400 en redonda y **cursiva real** (antes el navegador inclinaba la redonda).
- Caracteres: español, macrón y breve de la romanización (*Aikidō*), comillas, rayas y flechas. Total 106 KB en vez de 141 KB, en 4 archivos.
- Se precargan la display, la de texto y la cursiva serif: esta última aparece arriba del pliegue en el pie de la foto y del sello.
- `tests/fuentes.spec.ts` falla si una página usa un carácter o un peso que no está en el recorte.
- La cursiva de Schibsted sigue sintetizada (solo en términos como *dan* o *poom*): una cursiva real sumaría una descarga a `/taekwondo/`.

**Evitar:** Inter/Space Grotesk por defecto (marca "plantilla"), Bebas Neue (sobreexpuesta), Futura condensada (código Nike).

**Escala (fluida con `clamp()`):** base 18 px móvil / 19 px desktop; ratio ~1,25 texto, saltos expresivos en display (hasta 12–18 vw en hero). Interlineado 1,5 texto, 0,9–1,0 display. Medida 60–72 caracteres. `font-display: swap` + `size-adjust` en fallback para evitar CLS. Precargar solo la display y la de texto en peso regular.

## 4. Grilla, espacio y ritmo
- Grilla de 12 columnas desktop, 6 tablet, 4 móvil; márgenes 16 px móvil / 5 vw desktop.
- Escala de espacio base 4: 4, 8, 12, 16, 24, 32, 48, 64, 96, 128, 192.
- **Composición editorial asimétrica**: alternar bloques de 7/5, 8/4, imágenes a sangre; evitar filas de 3 tarjetas idénticas.
- Ritmo vertical: secciones separadas por 96–192 px; la "línea de corte" diagonal como divisor ocasional (máx. 2 por página).

## 5. Fotografía e imagen
- Proporciones del sistema: 3:2 (horizontal), 4:5 (retrato/feed), 9:16 (vertical), 1:1 (avatares/fichas).
- Recortes: foco en gesto; nunca cortar articulaciones en el punto de flexión; aire en dirección del movimiento.
- Formatos: AVIF + WebP + fallback JPEG; `srcset`/`sizes`; `width`/`height` siempre; LCP con `fetchpriority="high"`, resto `loading="lazy"`.
- Texto alternativo descriptivo y no promocional.
- Archivo histórico: blanco y negro + sello bermellón + ficha de metadatos.

## 6. Componentes (inventario inicial)
| Componente | Notas clave |
|---|---|
| Header + nav | Fijo compacto al hacer scroll hacia arriba; CTA "Clase de prueba" siempre visible; nav móvil a pantalla completa, foco atrapado, cierre con Esc |
| Hero editorial | 1 foto, 1 titular, 1 subtítulo, 1–2 CTA |
| Bloque de programa | Edad, días/horas, nivel, instructor, CTA — datos estructurados |
| Ficha de instructor | Retrato, grados con verificación (enlace/QR Kukkiwon si disponible), trayectoria, cita |
| Tarjeta editorial (DO JANG) | Categoría, título, bajada, tiempo de lectura, autor, fecha |
| Línea de tiempo | Archivo histórico; navegación por teclado |
| Calendario de eventos | Lista accesible antes que grid visual |
| Tabla de horarios | Tabla HTML real (no imagen), filtrable por edad/disciplina |
| FAQ | `<details>`/`<summary>` nativo |
| Formulario de clase de prueba | 3–4 campos, consentimiento explícito no premarcado, estados de error útiles |
| Botón WhatsApp | Enlace `wa.me` con mensaje prellenado contextual por página |
| Sello de credencial | Muestra resolución/afiliación con enlace a fuente |
| Footer | NAP completo, horarios, mapa estático enlazado, legal, redes, "Camino de la perseverancia" |
| 404 / vacío / carga / error | Con voz de marca (ver BRAND §6) |

Implementación recomendada: componentes Astro (HTML-first); islas interactivas mínimas. Si se requiere React para algún componente complejo, usar primitivas accesibles (Radix o React Aria) **con estilos 100 % propios**.

## 7. Iconografía
- Set lineal sobrio (p. ej. Lucide, MIT) **solo para funciones** (reloj, mapa, WhatsApp, flecha). Nunca iconos decorativos en filas de "beneficios".
- Pictogramas propios (fase posterior): posiciones/técnicas dibujadas a línea desde fotos reales.

## 8. Motion
| Token | Valor | Uso |
|---|---|---|
| `--dur-instant` | 100 ms | Hover, press |
| `--dur-fast` | 180 ms | UI, menús |
| `--dur-base` | 280 ms | Entradas de contenido |
| `--dur-slow` | 600 ms | Transición de firma ("saludo", "corte") |
| `--ease-strike` | `cubic-bezier(.2,.8,.2,1)` | Movimiento decidido (golpe) |
| `--ease-settle` | `cubic-bezier(.3,0,.2,1)` | Asentamiento |

Reglas: CSS primero (transiciones, `@view-transition`, scroll-driven animations como mejora progresiva); GSAP solo si una secuencia lo justifica; sin scroll-jacking; sin smooth scroll en táctil; `prefers-reduced-motion: reduce` → sin desplazamientos ni parallax, solo fundidos ≤150 ms; nada que parpadee >3 veces/s.

## 9. Accesibilidad integrada
- Contraste AA (4.5:1 texto, 3:1 UI y texto grande).
- Foco visible propio (anillo `--seal` 2–3 px + offset), nunca `outline: none` sin reemplazo.
- Objetivos táctiles ≥ 24×24 CSS px (WCAG 2.2 SC 2.5.8), recomendado 44×44.
- Orden de lectura = orden visual; landmarks; un `h1` por página.
- Idioma: `lang="es-CO"`, fragmentos coreanos con `lang="ko"`.

## 10. Gobernanza
- Tokens en `src/styles/tokens.css`; ningún valor "mágico" en componentes.
- Cada componente nuevo: estados (default, hover, focus, active, disabled, loading, error, empty), versión móvil, prueba axe.
- Revisión contra el **Anti AI-Slop Manifesto** (MASTER §12) antes de merge.

## 11. Liquid glass y metal (aprobado por el club el 2026-12-02)

El club pidió una estética **"metálica y liquid glass"**. Esto reemplaza la prohibición general de vidrio y degradados del manifiesto (MASTER §12) con reglas de uso:

| Elemento | Dónde se usa | Dónde no se usa |
|---|---|---|
| **Vidrio de tinta con filo de metal** | Columnas oscuras de los menús desplegables (cifras en metal). Fue el header en cápsula entre §15 y §16 | Header (desde §16 es de papel); bloques de texto largo |
| **Vidrio claro** (`.glass`) | Paneles puntuales sobre fondo claro | Header (sobre fotos oscuras se veía gris lechoso, §15); bloques de texto largo |
| **Vidrio oscuro** (`.glass--dark`) | Paneles sobre fotos (hero), menú móvil, botón `.btn--glass`. Los pies de foto pasaron a la `.placa` (§15) | Fondos lisos, donde el vidrio no aporta nada |
| **Rojo líquido** (`--red-liquid`) | Botón principal (y el sello sobre la foto de la portada) | Superficies grandes; sellos sobre fondo liso, porque parecerían botones (§14) |
| **Metal** (`--metal`, `--metal-on-dark`, `.metal-text`, `.metal-line`) | Líneas de acento, anillos de los sellos, detalles en secciones de tinta | Texto de lectura |

**Reglas de calidad**
- **Legibilidad primero.** Sobre fotos hay un velo degradado que garantiza contraste. El texto del panel de vidrio es blanco sobre un fondo de tinta al 48 % o más.
- **Respaldo.** Sin soporte de `backdrop-filter`, o con `prefers-reduced-transparency: reduce`, las superficies pasan a ser sólidas.
- **Rendimiento.** Máximo unas 4 superficies con desenfoque por vista. No se usa vidrio dentro de listas largas.
- **Técnica.** Un `backdrop-filter` vuelve al elemento el contenedor de sus hijos `position: fixed`. Por eso el vidrio del header va en un `::before`.
- **Formas.** Radio de 22 px para vidrio y fotos, botones en forma de píldora. El contenido editorial (listas, fichas) conserva las líneas rectas.

## 12. Fotografía del club

- Las fotos están en `src/assets/fotos/`, sin EXIF, y se registran en `src/data/fotos.ts`.
- Cada foto lleva `menores: boolean`. Las fotos con menores solo se renderizan cuando `CONSENTIMIENTO_MENORES = true`, es decir, cuando el club confirma por escrito la autorización de los acudientes. Para revisar el diseño en local: `FOTOS_REVISION=1 npm run build`.
- Nunca se asocian nombres a fotos de menores. El texto alternativo describe la escena, no identifica a las personas.

## 13. Inicio v2: arquitectura emocional aplicada (2026-12-02)

Orden de secciones según la arquitectura emocional (PSYCHOLOGY §7):

| # | Sección | Componente | Emoción | Principio |
|---|---|---|---|---|
| 1 | Hero con foto real y panel de vidrio | `index.astro` | Descubrimiento | Juicio en 50 ms (Lindgaard 2006) |
| 2 | Franja de cifras verificables | `home/ProofBar` | Confianza | Evidencia antes que adjetivo |
| 3 | Banda cinética 인내 · 도 | `home/Marquee` | Identidad | Único momento cinético; código de marca |
| 4 | Significado del nombre | `index.astro` | Curiosidad | Brecha de información (Loewenstein) |
| 5 | Programas tipo revista, una entrada por necesidad | `index.astro` | Identificación | Information scent (Pirolli & Card) |
| 6 | El camino del cinturón | `home/BeltPath` | Aspiración | Autoeficacia y yo posible |
| 7 | Rituales del dojang | `home/Rituals` | Pertenencia | Rituales (Hobson 2018) |
| 8 | Mosaico Comunidad | `index.astro` | Pertenencia | Prueba social real |
| 9 | Credenciales y maestros | `index.astro` | Admiración y confianza | Credibilidad (Fogg 2003) |
| 10 | Lo que dice la investigación | `home/Evidence` | Confianza (padres) | Honestidad y E-E-A-T |
| 11 | Estructura Vital, manifiesto y CTA | `index.astro`, `ContactCTA` | Acción | Regla pico-final |

Movimiento: aparición al hacer scroll solo con CSS (`.reveal`, `animation-timeline: view()`) y sin JavaScript. Se desactiva con `prefers-reduced-motion`. La línea de corte diagonal (`.cut-top`) marca las transiciones de sección.

## 14. Ronda de diseño del 2026-12-02: affordances y callejones sin salida

Revisión con capturas a 360, 390 y 1440 px de ancho. Cada cambio responde a un problema observado.

| Problema observado | Cambio | Principio |
|---|---|---|
| El sello coreano de las páginas internas (placa roja brillante con sombra) **parecía un botón**, sobre todo en el celular | Sello de tinta (도장): sílabas apiladas en vertical, doble filete rojo, sin brillo ni sombra (`PageHeader`) | Affordance: lo que parece tocable debe serlo (Norman). El rojo líquido queda reservado a acciones. |
| En el celular, el botón "Clase de prueba" estaba escondido dentro del menú | CTA compacto visible en la cápsula del encabezado en todas las páginas. Por debajo de 26rem, la palabra "Menú" queda solo para lectores de pantalla | CTA persistente (MASTER §13); ley de Fitts |
| "Por confirmar" en edades, horarios y foto: un callejón sin salida | Si falta un dato, se ofrece "Pregúntanos por WhatsApp", con el programa ya escrito en el mensaje (`Essentials`). La fila "Foto" de los maestros se quita | Information scent (Pirolli & Card); nunca se inventa el dato (CLAUDE.md #1) |
| Las fichas de los maestros eran solo texto (aún no hay retratos) | Cinturón negro con el grado principal bordado en números romanos (`Cinturon`). El texto completo del grado va en el pie de figura | Evidencia antes que adjetivo; códigos de marca (cinturones como color) |
| En escritorio, "Por qué nos llamamos así" dejaba media pantalla vacía | La ecuación ocupa la columna ancha y la explicación va a la derecha, con filete rojo. El "=" viaja junto al resultado al bajar de línea | Equilibrio visual; brecha de curiosidad |

Lección: un elemento decorativo con forma de control (pastilla con sombra o barra con tirador) se lee como control. Antes de aprobar un adorno, hay que preguntarse si alguien intentaría tocarlo.

## 15. Tercera ronda (2026-12-02): metal, tinta, katana y scroll

Pedido del club: "se ve barato", más metal y vidrio con color, pies de foto más bonitos, que la web se descubra con el scroll, objetos en 3D que se muevan y algo de samurái.

| Problema o pedido | Solución | Por qué así |
|---|---|---|
| El header de vidrio claro se veía gris lechoso sobre las fotos oscuras | Cápsula de **vidrio de tinta** (78–86 %) con filo de metal que termina en el rojo y el azul del taegeuk. El logo va en una **placa de papel** con brillo (no se modifica el logo). El subrayado de navegación es de acero y rojo en la página actual | Contraste AA con texto blanco sobre cualquier fondo. El logo tiene tinta oscura y necesita fondo claro |
| Pies de foto en cápsula, poco cuidados | **Placa** (`.placa`): tinta casi opaca, filete rojo a la izquierda, filo de metal arriba, corte diagonal a la derecha, serif itálica y número de acero (01, 02…) en el mosaico | Ficha de museo: lo editorial se lee como archivo, no como botón |
| "Que la web se vaya descubriendo con el scroll" | Títulos que suben, fotos de programas que entran con el **corte diagonal**, mosaico que se **endereza en 3D**, barra de progreso roja→azul en el header, foto de portada que se acerca al salir | Solo CSS (scroll-driven animations), 0 KB de JS. Nunca sobre la imagen LCP |
| "Objetos en 3D que se muevan" | **La katana del logo** (`Katana`): sale de la empuñadura, gira de canto a plano en perspectiva y la recorre un destello de acero. Geometría calculada: curvatura (sori), punta (kissaki), línea de temple (hamon) y trenzado del mango como en el logo | 3D con `perspective` de CSS, sin WebGL ni librerías (CLAUDE.md #6: sin 3D en el camino crítico) |
| "Meter samuráis" | **Tinta y sol rojo** (`TintaSol`): 인내도 a pincel, en vertical como un rollo colgante, sobre un sol rojo de borde de tinta que sube mientras la tinta "se pinta" de arriba abajo | Ver la nota de abajo |

**Nota sobre los samuráis.** Las ilustraciones de referencia que envió el club **no se usan**:
1. **Derechos.** Son obras de terceros: una lleva la firma de su autor y la otra circula como ilustración de stock. Publicarlas sin licencia es un riesgo legal, y el manifiesto Anti-Slop prohíbe imágenes de stock.
2. **Coherencia.** El samurái es japonés y el club enseña artes coreanas. Lo que sí es del club es la **katana del logo** y el **trazo de pincel del taegeuk**: el sitio toma su lenguaje samurái de ahí y lo escribe en coreano.
3. **Si el club quiere una figura de guerrero**, la ruta correcta es encargar una ilustración original. Puede ser un guerrero *hwarang* (la tradición guerrera coreana) o los propios maestros en tinta a partir de fotos reales, con cesión de derechos por escrito.

**Créditos.** La caligrafía de `TintaSol` son los contornos de tres sílabas de *Nanum Brush Script* (© 2010 NHN Corporation, diseño de Sandoll Communications), con licencia SIL Open Font License 1.1. Se convirtieron a trazados SVG: no se descarga ninguna fuente.

**Lección técnica.** El minificador de CSS une `animation` con `animation-timeline` en un solo shorthand, y Chrome lo descarta: **ninguna animación con scroll funcionaba**, incluido el `.reveal` anterior. Ahora se escriben con propiedades largas (`animation-name`, `animation-timeline`…), y una prueba (`tests/interaccion.spec.ts`) verifica que las líneas de tiempo existen y que con movimiento reducido no hay ninguna.

## 16. Encabezado "Papel y sello" (2026-12-03)

Pedido del club: la cápsula oscura con el logo en una placa blanca "se ve fea". Se pidió algo encantador, con buenos colores, que use toda la investigación.

| Hallazgo de la investigación | Fuente | Cómo se aplicó |
|---|---|---|
| Convención en lo funcional y originalidad en lo expresivo (prototipicidad) | PSYCHOLOGY §1.2 | El logo va a la izquierda, el menú en el centro y el CTA a la derecha. El carácter viene de la tipografía, el color y el corte |
| La interfaz se retira y la foto habla | BENCHMARKS (Nike), lujo silencioso | Barra de papel del dobok (93 % con desenfoque y respaldo sólido), tinta y una línea fina. Sin cápsula ni brillos |
| El logo necesita su papel | Prueba del logo, CLAUDE.md | El logo se ve sobre papel, sin placa, y no se modifica |
| Rojo como único acento de acción | CREATIVE_DIRECTION §3 | Solo el CTA es un bloque rojo. El rojo se repite como subrayado, filete superior de los menús y números |
| Códigos de marca: línea de corte, numeración editorial y sello en Hangul | CREATIVE_DIRECTION §3 | El CTA y el subrayado llevan corte diagonal. Los programas van numerados 01–04, y 태권도, 합기도, 인내도, 사범님 y 도장 aparecen como sello pequeño con `lang="ko"`. Defensa personal y Estructura Vital no tienen nombre coreano y no se les inventa uno |
| Estructura del menú: Entrenar · El club · CTA | MASTER §13 | Dos menús desplegables, más "Cómo llegar" en el primer nivel. DO JANG entra solo si hay piezas publicadas (`piezasPublicadas()`). Eventos entra cuando exista |
| "Poesía en titulares, claridad en menús" | PSYCHOLOGY §2.1 | Las etiquetas son literales: *Entrenar*, *El club*, *Cómo llegar* |
| Information scent | PRUEBAS_CON_USUARIOS (tree test) | Cada opción lleva una línea que dice qué hay detrás. *El club* muestra cifras verificadas (`src/lib/cifras.ts`, las mismas de la barra de prueba de la portada) |
| Primera visita: decir qué llevar y a qué grupo llegar | PSYCHOLOGY §2.1 ("Cómo es tu primera clase") y §2.6 (pico-final) | Columna "¿Primera vez?" en *Entrenar*, con el texto de la página de clase de prueba |
| Encabezado compacto, CTA siempre visible, navegación móvil a pantalla completa con Esc | DESIGN_SYSTEM §6 | 4,75 rem de alto, CTA visible también en móvil y hoja de papel a pantalla completa con los programas numerados |
| Progreso de lectura | §15 | La línea roja→azul avanza sobre el borde del papel (CSS con línea de tiempo de scroll, propiedades largas) |

**Técnica.** Los menús de escritorio son `popover` nativos activados por `<button popovertarget>`:
- el navegador da `aria-expanded`, cierre con Esc y cierre al tocar fuera, sin JavaScript;
- la entrada usa `@starting-style` y no hay movimiento con `prefers-reduced-motion`;
- el CTA pierde el recorte mientras tiene foco para que el anillo se vea completo, y en `forced-colors` lleva borde.

El JS del sitio no cambió: sigue siendo el script pequeño que cierra el menú móvil.

**Pendiente de validar.** El tree test (PRUEBAS_CON_USUARIOS §3) ya usa este árbol. Si "Horarios y precios" queda bajo 80 % de acierto, sube al primer nivel.

## 17. Movimiento de entrada y escena estilo Apple (2026-12-03)

Pedido del club: que la web no aparezca "plana" al entrar, que tenga movimiento, que se anime con personas y que tome como referencia las páginas de Apple.

| Pieza | Qué hace | Reglas que respeta |
|---|---|---|
| **Saludo de entrada** (`home/Saludo.astro`) | Papel del dobok con el logo. Una línea roja corta la pantalla en el ángulo de la marca (8°), y las dos mitades se abren hacia la portada. Dura 0,9 s | Solo en la portada y una vez por sesión. No recibe clics. No aparece sin JS ni con movimiento reducido. El LCP no cambia (1,06 s medido). El logo no se recorta: se desvanece antes del corte |
| **Título que sube por líneas** | "Camino de la / perseverancia" entra por líneas desde una máscara | Solo `transform`: el texto se pinta desde el primer cuadro |
| **Escena** (`home/Escena.astro`) | Sección fijada (sticky) de 3 pantallas. Se encienden "Un dojang. / Todas las edades. / Un mismo camino." y luego la foto real del grupo crece de tarjeta a pantalla completa, con zoom inverso | Scroll nativo, sin scroll-jacking. El texto se apaga antes de que la foto lo cubra, así que nunca va sobre las caras. Sin soporte o con movimiento reducido es una sección normal |
| **Manifiesto que se enciende** | Cada frase pasa de gris piedra a tinta al leerla, y "Vuelves." entra con un golpe de escala | El gris inicial ya cumple AA (5,2:1): nunca queda ilegible |

**Qué se tomó de Apple y qué no.**
- Se tomaron las secciones fijadas que cuentan una idea por pantalla, la tipografía enorme, el objeto que crece hasta llenar la pantalla y el texto que se enciende al leerlo.
- No se tomaron el scroll secuestrado ni los videos pesados en el camino crítico. Tampoco las secuencias de cientos de imágenes: Apple las usa con fotos de producto, y aquí no hay material para eso.

**"Animar con personas": lo que falta es material, no código.** Para que las personas se muevan de verdad hace falta video del club. La fotografía fija no se anima con IA: lo prohíbe el manifiesto Anti-Slop y podría alterar a menores. La ruta, cuando el club entregue clips:
1. **Video de portada.** Clip de 6–10 s, silencioso y en bucle (saludo grupal o patada a cámara lenta), con la foto actual como póster. Se carga después del LCP, nunca con *Save-Data* ni con movimiento reducido, y lleva botón de pausa (WCAG 2.2.2).
2. **Secuencia ligada al scroll.** Una patada de 2 s filmada a 60 fps se recorre con el scroll, al estilo Apple. Pide más peso: ir solo en una sección y medir con LHCI.
3. **Consentimiento.** Los clips con menores siguen las mismas reglas que las fotos (`CONSENTIMIENTO_MENORES` y lista de exclusiones fuera del repositorio).

**Ampliación del 2026-12-03.**
- La escena también está en Taekwondo y Hapkido. Las frases salen de la traducción de cada nombre que ya se muestra en la página, y el prop `enfoque` evita cortar caras.
- Se sumaron cuatro movimientos con significado:
  - el sello que se estampa (`PageHeader`);
  - los contadores con datos reales (`ProofBar`, con `@property` y el valor real en texto oculto para lectores de pantalla);
  - el cinturón que se amarra (`BeltPath`);
  - el encabezado que se aparta al bajar (`Header`, unas 30 líneas de JS con `requestAnimationFrame` y escucha pasiva).

El inventario completo de recursos está en `INVENTARIO_DISENO.md`.

