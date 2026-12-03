# Biblioteca de recursos visuales editoriales

**Fecha:** 2026-12-03 · **Estado:** PROPUESTA (fase 1).
**Regla madre:** cada recurso tiene un **origen** y una **licencia** registrados antes de entrar al sitio. Sin licencia escrita, el recurso no entra.

---

## 1. Los cuatro orígenes posibles

| Origen | Qué incluye | Quién lo hace | Licencia |
|---|---|---|---|
| **1. Archivo histórico** | Grabados del *Muyedobotongji*, pintura de género de Joseon (Kim Hong-do, *Daekwaedo*) | Museos y bibliotecas | Obra de dominio público, más la licencia de **la reproducción** (foto o escaneo), que puede tener sus propias condiciones |
| **2. Encargo humano** | Figuras en tinta (maestros, practicantes), paisajes y caligrafía | Pintor o calígrafo contratado | Cesión de derechos por escrito al club |
| **3. Generado en código** | Trazos no figurativos, manchas geométricas, sellos, numeración, mapa | Yo, en SVG/CSS | Propio del club. Datos del mapa: Natural Earth (dominio público) |
| **4. Fotografía del club** | Entrenamiento real, dojang, maestros | Fotógrafo | Cesión escrita y consentimientos (CREATIVE_DIRECTION §4; CLAUDE.md #2) |

**Prohibido:** imágenes generadas con IA de personas, de entrenamientos o "estilo tinta"; ilustraciones de stock; obras de terceros sin licencia (como las de samuráis que se descartaron en §15); y el logo redibujado o sobre uniformes en fotos.

---

## 2. Archivo histórico: candidatos y verificación de licencias

| Obra | Qué muestra | Dónde está | Estado de la obra | Reproducción y licencia a verificar | Uso propuesto |
|---|---|---|---|---|---|
| *Muyedobotongji* (1790), capítulo de **gwonbeop** | Grabados de posturas de combate sin armas | Bibliotecas coreanas (Kyujanggak de la Universidad Nacional de Seúl, Biblioteca Nacional de Corea) y reproducciones en Wikimedia Commons | Dominio público (s. XVIII) | Confirmar la licencia de cada escaneo. Si es de un museo coreano, buscar **KOGL tipo 1** | Capítulo II: el grabado como "primera ilustración de un manual coreano de combate" |
| Kim Hong-do, ***Ssireum*** (álbum *Danwon pungsokdo cheop*, Tesoro Nacional 527) | Lucha de ssireum con público alrededor | Museo Nacional de Corea | Dominio público (s. XVIII) | Página del objeto en el e-Museum: verificar si es **KOGL tipo 1** (uso comercial con atribución) | Capítulo II: el combate como fiesta del pueblo |
| ***Daekwaedo*** (1846, atribuido a Yu Suk) | Ssireum arriba y taekkyeon abajo | Museo de la Universidad Nacional de Seúl; otra versión, atribuida a Shin Yun-bok, en el Museo Nacional | Dominio público (s. XIX) | **Pedir permiso** al Museo de la Universidad Nacional de Seúl, o usar la versión del Museo Nacional si es KOGL 1 | Capítulo II: el taekkyeon en una pintura |
| Murales de Goguryeo (Gakjeochong, ssireum) | Lucha | Ji'an (China) y Corea del Norte | Dominio público (s. IV–VI) | **Las fotos de los murales sí tienen derechos**: solo con licencia | Opcional. Si no hay licencia, se nombra el mural sin imagen |
| Fotografías del siglo XX (Song Deok-gi, kwans, Kukkiwon 1972) | Personas y lugares | Archivos de prensa, Kukkiwon, Archivo Nacional de Corea | **Con derechos** | Licencia explícita o no se usan | Capítulos III y IV, si se consigue |

**Ficha obligatoria de cada imagen de archivo.** Va visible en el pie y además en la lista `archivo` de `src/data/historia.ts`:

```ts
// Esquema resumido; el completo está en src/data/historia.ts (fase 3). Igual que club.ts: fuente y verificado.
// Mientras `verificado` sea false (o falte la imagen), la página muestra una ficha tipográfica.
type ObraArchivo = {
  id: string;
  titulo: string;           // "Ssireum"
  tituloKo?: string;        // "씨름" (se muestra con lang="ko")
  autor: string;            // "Kim Hong-do (Danwon)"; "atribuido a" cuando aplique
  fecha: string;            // "finales del s. XVIII"
  institucion: string;      // "Museo Nacional de Corea"
  licencia: 'dominio-publico' | 'KOGL-1' | 'permiso-escrito';
  urlFuente: string;        // página del objeto, no la imagen suelta
  credito: string;          // texto exacto que pide la institución
  verificado: boolean;      // true solo con la licencia leída y archivada
};
```

**Pasos para verificar** cada imagen:
1. Abrir la página del objeto en la institución.
2. Leer la licencia de la reproducción.
3. Guardar una captura con fecha en la carpeta de licencias del club, **fuera del repositorio**.
4. Copiar el texto de crédito exacto.
5. Marcar `verificado: true`.

**Tratamiento editorial del archivo:**
- Se recorta solo lo necesario.
- No se colorea.
- No se "restaura" con IA.
- No se anima la figura.

Se permite un **marco de museo** (filete fino, ficha técnica, número de lámina) y un fondo hanji detrás.

---

## 3. Encargo humano: brief para el pintor de tinta (si el club lo contrata)

**Técnica.** Tinta *meok* sobre papel hanji (o papel de arroz si no hay hanji), con pincel. Escaneo a 600 ppp en escala de grises; el archivo original lo conserva el club.

| # | Pieza | Para qué | Referencia real |
|---|---|---|---|
| 1 | Patada lateral en un solo trazo (silueta) | Portada de la página de historia | Foto del club, con permiso del practicante adulto |
| 2 | Las manos amarrando el cinturón | Capítulo VI y transición al presente | Foto de manos de un adulto |
| 3 | Saludo (*kyeongnye* 경례) | Capítulo "valores" | Foto real |
| 4 | Llave de Hapkido (luxación) en dos trazos | Lado Hapkido de la historia | Foto real de los maestros |
| 5 | Paisaje: montaña y camino (*sansuhwa* 산수화) | Fondo del capítulo I | Libre |
| 6 | Cerros Orientales de Bogotá en el mismo estilo | Cierre en Bogotá: Corea y Colombia en un mismo lenguaje | Foto de los cerros |
| 7 | 8 a 12 pinceladas sueltas (trazos, manchas, gotas) | Máscaras de revelado y separadores | — |
| 8 | Caligrafía de 인내도, 태권도 y 합기도 | Sellos y títulos | Solo con calígrafo que sepa Hangul |

**Reglas para el encargo:**
- Las figuras **se basan en fotos reales del club**, con el permiso de las personas fotografiadas.
- **No se inventan rostros de personas históricas.**
- No se pintan menores sin consentimiento del acudiente.
- **Contrato:** cesión de derechos patrimoniales al club, con uso en web, redes e impresos y sin límite de tiempo; crédito al artista en `/historia/` y en el pie de cada obra.
- **Presupuesto:** `TODO(club)`.
- **Alternativa sin pintor:** la dirección C funciona solo con archivo, código y fotografía (ART_DIRECTION §4).

---

## 4. Generado en código

| Recurso | Cómo | Peso objetivo |
|---|---|---|
| **Línea del camino** (dirección C) | Un `<path>` SVG largo con ancho variable mediante máscara; ver LIVING_INK §2 | ≤ 4 KB |
| **Sellos** | Rectángulo rojo con texto Hangul real en fuente OFL (subset); no se dibujan letras | ≤ 1 KB c/u |
| **Trigramas** de capítulo | 3 líneas SVG por trigrama (enteras o partidas), con su nombre y significado en texto | ≤ 0,5 KB c/u |
| **Manchas geométricas** | Círculo con borde irregular hecho de un trazado fijo (no `feTurbulence`) | ≤ 2 KB |
| **Caligrafía** | Contornos de *Nanum Brush Script* (OFL), como `TintaSol` | ≤ 3 KB por palabra |

### 4.1 Mapa de Corea

- **Datos.** Natural Earth 1:10 m (*Admin 0 countries* y *coastline*), de dominio público. Se recorta la península y se simplifica **una sola vez** en desarrollo (con mapshaper como herramienta puntual, sin dependencia en `package.json`). El SVG resultante se guarda en el repositorio con un README de origen.
- **Estilo.** Costa en trazo de tinta (stroke 1,5 px, extremos redondeados) sobre hanji, sin relleno. El mar es el papel.
- **Frontera.** Se muestra la península completa, con la línea de demarcación en trazo fino punteado y el rótulo "Península de Corea". No se toma posición política; las ubicaciones del norte (tumbas de Goguryeo) se nombran con su nombre histórico.
- **Lugares.** Botones nativos accesibles por teclado, con una ficha de texto:

| Lugar | Por qué | Capítulo | Certeza |
|---|---|---|---|
| Ji'an (China) y Pyongyang (Corea del Norte) | Tumbas de Goguryeo (UNESCO 2004) | II | D |
| Seúl | Kukkiwon (1972); YMCA Kwon Bop Bu y Chang Moo Kwan (linaje del club) | III, IV | D |
| Suwon | Fortaleza de Hwaseong, construida por el rey Jeongjo, el mismo del *Muyedobotongji* | II | D (falta citar la fuente de Hwaseong) |
| Daegu | Primera enseñanza del Hapkido (1948) | V | D |
| Muju | Taekwondowon, donde se formó uno de los maestros del club | VI | V (`club.ts`) |
| Chungju | Centro del taekkyeon actual | II | por confirmar |

- **Corea y Colombia.** **No hay línea de vuelo entre países.** La conexión se cuenta como cronología (1951 · 1962 · 1964 · 2017) en un "hilo de tinta" que baja por la página. Bogotá aparece en un segundo mapa pequeño (Natural Earth 1:50 m) con el punto en Engativá, sin dirección exacta (`club.ts`).
- **Accesibilidad.** El mapa tiene una alternativa en texto: la lista de lugares, que también es el contenido SEO. Funciona sin JS (los lugares son anclas a la lista).

---

## 5. Fotografía del club en la página de historia

Se mantiene el brief de CREATIVE_DIRECTION §4 y se añaden estas tomas:
1. Manos sobre un libro o certificado antiguo del club, si existe.
2. Un maestro escribiendo 인내도 con pincel. Solo si sabe hacerlo: no se finge.
3. El dojang vacío al amanecer, que sirve de "papel en blanco" para el capítulo VI.

---

## 6. Logo

- Es el archivo oficial `src/assets/brand/in-nae-do-logo.png`, el mismo que publica innaedo.com (`Logo-IND.png`).
- Se usa vía `<Logo />`, sobre fondo claro, sin efectos.
- En los capítulos de fondo meok, el logo **no aparece**. La marca está en el header, sobre papel. Si hace falta, va en una placa de papel (DESIGN_SYSTEM §15), nunca invertido ni recoloreado.
- **Nunca:** vectorizar a mano, repintar en tinta, animar sus partes, ponerlo sobre uniformes en fotos o regenerarlo con IA.

---

## 7. Checklist por recurso (antes de que entre al sitio)

- [ ] El origen es uno de los 4 de §1.
- [ ] La licencia está leída y archivada fuera del repositorio, y la ficha existe en `archivo` (`src/data/historia.ts`).
- [ ] El crédito es visible en el pie.
- [ ] Hay `alt` descriptivo. Si es una obra de arte, el `alt` dice qué muestra; la ficha dice qué es.
- [ ] No aparecen menores sin consentimiento.
- [ ] El peso está dentro del presupuesto (AVIF y WebP, `srcset`, tamaño reservado).
- [ ] Pasa la prueba del logo tapado: ¿por qué esta imagen es de IN NAE DO?
