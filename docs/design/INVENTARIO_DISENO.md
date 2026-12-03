# Inventario de diseño: todo lo que dio la investigación y dónde está

> Fecha: 2026-12-03. Lista cada recurso de diseño de la investigación (MASTER, CREATIVE_DIRECTION, PSYCHOLOGY, BENCHMARKS y DESIGN_SYSTEM) y su estado en la web.
> Estados: **✅ en uso** · **🟡 parcial** · **⏳ falta material del club** · **⛔ descartado por una regla**.
> Mantener al día: cada ronda de diseño actualiza esta tabla.

## 1. Códigos de marca (CREATIVE_DIRECTION §3, PSYCHOLOGY §6)

| Código | Estado | Dónde está | Qué falta |
|---|---|---|---|
| Línea de corte diagonal (ángulo fijo de 8°) | ✅ | Transición entre páginas, saludo de entrada, botón "Clase de prueba", subrayado del menú, fotos de programas (`revela-corte`), placas de pie de foto | — |
| Titular condensado + Hangul pequeño como sello | ✅ | Sellos de las páginas internas, sello de la portada, escenas (인내도, 태권도, 합기도), menús del encabezado | — |
| Sello bermellón (firma de autenticidad) | 🟡 | Sello que se **estampa** al cargar cada página interna | Usarlo en fotos de archivo y certificados cuando se publique DO JANG |
| Cinturones como color funcional | 🟡 | Camino del cinturón: las cintas se extienden y la línea se llena de color con el scroll | ⏳ Secuencia exacta de colores del club (TODO(club)) para codificar programas y niveles |
| Numeración editorial 01 / 02 / 03 | ✅ | Menú *Entrenar*, programas de la portada, camino del cinturón, placas del mosaico | — |
| Metadatos tipo ficha (FECHA · LUGAR · GRADO) | 🟡 | Fichas de maestros (grados) | ⏳ Fechas y lugares de las fotos y los eventos |
| Momento de firma "saludo" | ✅ | Portada, una vez por sesión (0,9 s) | Validar con la prueba H4 (PRUEBAS_CON_USUARIOS §5b) |
| Sonido diegético en video | ⏳ | — | Video del club (nunca con sonido automático) |

## 2. Motion (MASTER §21)

| Recurso | Estado | Dónde está |
|---|---|---|
| "Corte" diagonal entre páginas | ✅ | View Transitions (`global.css`) |
| "Saludo" de entrada | ✅ | `home/Saludo.astro` |
| Entradas decididas (ease-strike) | ✅ | Títulos que suben por líneas, menús, botones |
| Contadores con datos reales | ✅ | Cifras de la portada: 7.º Dan, 2 disciplinas y 13 afiliaciones suben desde 0. El año no se cuenta |
| Video documental bajo demanda | ⏳ | Necesita clips del club (DESIGN_SYSTEM §17) |
| Escena fijada estilo Apple | ✅ | Portada, Taekwondo y Hapkido (`home/Escena.astro`) |
| Texto que se enciende al leerlo | ✅ | Manifiesto de la portada |
| Katana 3D en CSS | ✅ | Portada (`Katana.astro`), fuera del camino crítico |
| Tinta y sol rojo | ✅ | Sección del significado de 인내도 |
| Encabezado que se aparta al bajar y vuelve al subir (MASTER #78) | ✅ | Todas las páginas |
| Progreso de lectura rojo → azul | ✅ | Borde inferior del encabezado |

**Prohibiciones que se respetan:**
- No hay scroll-jacking: las escenas usan `sticky` y el scroll es el nativo.
- No hay smooth scroll en pantallas táctiles.
- No hay parallax gratuito.
- No hay 3D en el camino crítico.
- Con movimiento reducido no hay animaciones.

**Tensión abierta.** El manifiesto Anti-Slop (MASTER §12, #11) prohíbe el "fade-up en cada bloque". Hoy los títulos de sección entran con una animación corta, que el club pidió en la ronda 3. **No se debe agregar más movimiento genérico.** Lo que se agregue debe significar algo del club, como el corte, el sello, el cinturón o el saludo.

## 3. Psicología y percepción (PSYCHOLOGY)

| Hallazgo | Estado | Dónde está |
|---|---|---|
| Prototipicidad: convención en la estructura y carácter en lo expresivo (§1.2) | ✅ | Encabezado "Papel y sello" y menús |
| Information scent: cada opción dice qué hay detrás (§2.1) | ✅ | Descripciones en los menús, sin "saber más" |
| Regla pico-final (§2.6) | ✅ | El formulario cierra con una confirmación cálida: título con foco, el número al que escribiremos y tres pasos (revisión del maestro, mensaje, llegada) |
| Autoeficacia y meta visible (§3) | ✅ | Camino del cinturón |
| Rituales como activos de marca (§3) | ✅ | Sección de rituales en la portada |
| Evidencia antes que adjetivo (§4) | ✅ | Cifras verificadas, credenciales con fuente |
| Lujo silencioso y prestigio (§4) | ✅ | Papel, tinta, un solo rojo y metal solo en cifras |
| Beneficios con cita y matices (§9) | ✅ | Bloque de ciencia honesta para padres |

## 4. Referentes (BENCHMARKS y pedido del club)

| Referente | Qué se tomó | Dónde |
|---|---|---|
| Nike | La interfaz se retira y la foto habla. Titulares condensados | Encabezado de papel, portada |
| Apple (pedido del club) | Escena fijada, objeto que crece a pantalla completa, texto que se enciende, tipografía enorme | Escenas y manifiesto |
| Revistas editoriales | Numeración, placas tipo ficha de museo, serif itálica en pies de foto | Mosaico, menús, pies de foto |

## 5. Sistema visual (DESIGN_SYSTEM y MASTER §26)

| Recurso | Estado | Nota |
|---|---|---|
| Paleta del logo (tinta, rojo, azul, dobok) | ✅ | `tokens.css` |
| Tres familias tipográficas con rol (display condensada, texto y serif) | ✅ | Ninguna es Inter |
| Escala fluida con `clamp()` (#56) | ✅ | — |
| Vidrio y metal según §11 | ✅ | Solo sobre fotografía o tinta, con respaldo sólido |
| Foco visible con color de marca (#71) | ✅ | — |
| Hero con una sola foto real, sin carrusel (#11, #12) | ✅ | — |
| Significado de 인내도 en la portada (#27) | ✅ | — |
| 404 con voz de marca (#80) | ✅ | — |
| Imágenes Open Graph por página (#83) | ✅ | Fotos reales de 1200×630 |
| Microcopy específico (#84) | ✅ | "Agenda tu clase de prueba" |
| Estados vacíos y de carga diseñados (#81) | ✅ | Sin "Por confirmar" a la vista (hay prueba). Formulario con estados de error, enviando, recibido y falla con WhatsApp, todos con prueba |
| Favicon con el sello (#82) | 🟡 | Hoy es el taegeuk del logo. Una versión sello es decisión del club |
| Manifiesto en página propia y en video (#28) | ⏳ | Está en la portada. El video necesita grabación |
| Fotografía profesional propia (#29) | ⏳ | El brief existe (CREATIVE_DIRECTION §4). Falta la sesión |
| Videos con póster y `preload="none"` (#65) | ⏳ | Listo para cuando haya video |
| Mini-documental anual (#95) | ⏳ | — |

## 6. Descartado, y por qué

| Idea | Motivo |
|---|---|
| Ilustraciones de samuráis de terceros | Derechos de autor y manifiesto Anti-Slop (DESIGN_SYSTEM §15). Alternativa: encargar una ilustración original de un *hwarang* |
| Animar fotos de personas con IA | Prohibido por el manifiesto (imágenes de IA de personas) y riesgoso con menores |
| Pantalla de carga que bloquea | Retrasa el contenido y el LCP. El saludo no bloquea nada |
| Carrusel en el hero | MASTER #12 |
| Animaciones en cada bloque | MASTER §12 #11 y §21 |

## 7. Lo que destraba cada entrega del club

| Entrega | Qué se puede hacer con ella |
|---|---|
| Clips de video (6–10 s, horizontal y vertical) | Video de portada con pausa, patada que avanza con el scroll y manifiesto en video |
| Secuencia de cinturones del club | Color funcional por programa y nivel en toda la web |
| Sesión fotográfica con el brief | Escenas con fotos dirigidas y retratos de maestros |
| Fechas y lugares de fotos y eventos | Metadatos tipo ficha y agenda de eventos |
| Números de certificado Kukkiwon | Sello de verificación junto a cada grado |
| Aprobación de la idea central y del manifiesto | Pasan de "propuesta" a definitivos |
