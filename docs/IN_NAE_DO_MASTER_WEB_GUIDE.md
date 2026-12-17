# IN NAE DO: guía maestra de la experiencia digital

**Versión:** 0.1 (Fase 0, investigación y estrategia) · **Fecha:** 2026-12-02 · **Estado:** pendiente de aprobación del club

Este documento es la **fuente de verdad** del proyecto y sirve de índice para el resto de documentos. Cuando otro documento entra en detalle, aquí se resume y se enlaza.

| Documento | Contenido |
|---|---|
| [research/SOURCES.md](research/SOURCES.md) | Todas las fuentes, con su nivel de verificación |
| [research/BENCHMARKS.md](research/BENCHMARKS.md) | Benchmark nacional e internacional |
| [research/PSYCHOLOGY_PRESTIGE_AND_BRAND_EXPERIENCE.md](research/PSYCHOLOGY_PRESTIGE_AND_BRAND_EXPERIENCE.md) | Psicología, prestigio y pertenencia |
| [brand/BRAND_STRATEGY.md](brand/BRAND_STRATEGY.md) | Plataforma de marca, voz, manifiesto |
| [design/CREATIVE_DIRECTION.md](design/CREATIVE_DIRECTION.md) | Territorios creativos y dirección recomendada |
| [design/DESIGN_SYSTEM.md](design/DESIGN_SYSTEM.md) | Tokens, tipografía, componentes, motion |
| [seo/SEO_GEO_AEO_STRATEGY.md](seo/SEO_GEO_AEO_STRATEGY.md) | SEO, GEO, AEO, SEO local, autoridad |
| [engineering/TECHNICAL_ARCHITECTURE.md](engineering/TECHNICAL_ARCHITECTURE.md) | Stack, contenido, seguridad, privacidad |
| [engineering/IMPLEMENTATION_ROADMAP.md](engineering/IMPLEMENTATION_ROADMAP.md) | Fases y matriz de priorización |
| [QUALITY_CHECKLIST.md](QUALITY_CHECKLIST.md) | Checklist por PR y de lanzamiento |

**Cómo leer las etiquetas** (se usan en todo el paquete):
- **[EVIDENCIA]**: verificado en fuente oficial o estudio.
- **[CASO]**: observado en casos reales.
- **[HIPÓTESIS]**: inferencia estratégica que hay que validar.
- **[PROPUESTA]**: decisión creativa sujeta a aprobación.

---

## 1. Resumen ejecutivo

1. **El problema no es la falta de prestigio, sino que no se ve.** [EVIDENCIA] IN NAE DO ya tiene:
   - Personería jurídica.
   - Reconocimiento Deportivo del IDRD en Taekwondo y en Hapkido.
   - Maestros de 6.º y 7.º Dan.
   - Certificación Kukkiwon.
   - Más de 10 afiliaciones.
   - Un método pedagógico propio, Estructura Vital.

   Su web actual (innaedo.com, WordPress) no muestra dirección, horarios ni precios. Además, no aparece al buscar "In Nae Do Bogotá taekwondo". **La oportunidad central es convertir esa evidencia en experiencia.**
2. **El nombre ya es la estrategia.** [EVIDENCIA + PROPUESTA] 인내도 significa "camino de la perseverancia". Ningún competidor en Bogotá tiene un significado tan propio y tan verdadero. Por eso proponemos:
   - Idea central: **"La perseverancia es un camino"**.
   - Firma institucional: **"Camino de la perseverancia"**.
   - "Formamos líderes" deja de ser el eslogan y pasa a ser un **pilar de prueba**, porque como eslogan es genérico.
3. **Dirección creativa recomendada: "El Camino" (perseverancia contemporánea).** [PROPUESTA] Combina la gravedad del legado con la energía juvenil y pone a las personas en primer plano. Fotografía documental propia, tipografía condensada como código de marca, un único acento rojo bermellón y movimiento preciso.
4. **El terreno de búsqueda local se puede ganar.** [EVIDENCIA/CASO]
   - En búsquedas locales, el mapa de Google (Local Pack) aparece mucho más que los resúmenes de IA: 93 % frente a 15 %.
   - Solo un competidor (Subak) hace bien el SEO local técnico.
   - "Taekwondo engativá" no muestra competencia observable en el autocompletado.
   - Hapkido es un nicho casi vacío.
5. **Para GEO/AEO, la prioridad es ser una entidad coherente y citable, no aplicar trucos.** [EVIDENCIA] Google declaró en mayo de 2026 que llms.txt y el schema "especial para IA" no son necesarios. Lo que más se asocia a aparecer en respuestas de IA son las menciones de marca (correlacional). Por eso:
   - Relaciones públicas reales con la Liga, el IDRD, colegios y prensa local.
   - Contenido original con fuentes.
   - JSON-LD correcto.
   - Nombre, dirección y teléfono idénticos en todas partes.
6. **Stack técnico: Astro (SSG) + CSS con tokens + View Transitions nativas.** Mínimo JavaScript, CMS ligero (en el repo en la fase 1, Sanity o Decap en la fase 2) y hosting gratuito. Sin WebGL ni chatbot en la fase 1. [PROPUESTA]
7. **La honestidad es parte del prestigio.** [EVIDENCIA] La ciencia respalda mejoras en atención, autorregulación y bienestar, pero **no** en reducción de la agresividad. Solo se promete lo que el club controla y se cita lo que la evidencia sostiene.
8. **Hay requisitos legales con peso.** [EVIDENCIA] Ley 1581, Decreto 1377 (art. 12, menores) y Ley 1098: hacen falta consentimientos de imagen de menores, una política de datos y casillas de aceptación no premarcadas.

**Decisiones que necesitan aprobación:** ver §31.

---

## 2. Metodología

- **Cuatro equipos de investigación en paralelo** (subagentes), consolidados y contrastados después:
  1. El club y Colombia: el club, la competencia, las instituciones y el marco legal.
  2. SEO, GEO y AEO.
  3. Diseño, benchmarks y tecnología.
  4. Psicología y ciencia del prestigio.
- **Unas 130 fuentes únicas**:
  - Documentación oficial de Google, Bing, OpenAI, Anthropic, Perplexity, Apple, W3C, MDN y web.dev.
  - Unos 40 artículos académicos con DOI.
  - Estudios de la industria (Pew, Ahrefs, Seer, Whitespark).
  - El registro de npm (licencias y fechas de publicación).
  - Normativa colombiana.
  - 10 webs de competidores en Bogotá revisadas.
- **18 experiencias internacionales analizadas en detalle.** La meta eran 30; las 12 restantes quedan pendientes para la revisión visual humana (BENCHMARKS §4).
- **Cada hallazgo lleva su categoría** ([EVIDENCIA], [CASO], [HIPÓTESIS], [PROPUESTA]) y su nivel de verificación (SOURCES.md).
- **Limitaciones** (detalle en SOURCES §7):
  - Sin acceso directo a X, Instagram, TikTok, Facebook, Behance ni Dribbble.
  - Algunos dominios oficiales solo se pudieron leer por extractos, por las restricciones de red del entorno.
  - Sin herramientas de volumen de palabras clave.
  - Los sitios de referencia no se inspeccionaron visualmente en vivo.

---

## 3. Estado actual del ecosistema web

| Activo | Estado | Fuente |
|---|---|---|
| Web innaedo.com | WordPress, 10 páginas, faltan datos clave, slugs incorrectos, sin meta descriptions, sin política de datos, relato histórico ITF/WT incoherente | BENCHMARKS §1.1 |
| Repositorio de este proyecto | Vacío (sin commits) | — |
| Google Business Profile | No encontrado (no verificado) | — |
| Instagram @club_tkd_innaedo / Facebook clubinnaedo | Existen (no se pudieron abrir) | SOURCES §1 |
| TikTok / YouTube | No encontrados | — |
| Listado de clubes del IDRD | Aparece en Engativá (no verificado) | SOURCES §1 |
| Prensa o resultados con mención al club | No encontrados | — |
| Riesgo de entidad | Homónimo "In Nae Do Kwan" (Argentina, ITF) y varias grafías del nombre | BRAND §9 |

**Puntuación de referencia:** ver §28.

---

## 4. Principales hallazgos

| # | Hallazgo | Tipo | Implicación |
|---|---|---|---|
| 1 | El juicio estético de una web se forma en unos 50 ms | EVIDENCIA | La primera pantalla debe ser impecable: una sola foto real y un solo mensaje |
| 2 | Lo típico de su categoría y poco complejo se percibe como más bello | EVIDENCIA | Estructura convencional; originalidad en la capa expresiva |
| 3 | El "look" es el factor de credibilidad más citado | EVIDENCIA (2003) | El diseño es un asunto de confianza, no de decoración |
| 4 | Las marcas "cool" son auténticas, originales y subculturales | EVIDENCIA | La juventud se co-crea con los alumnos, no se impone desde marketing |
| 5 | Autenticidad = credibilidad, integridad, simbolismo y continuidad | EVIDENCIA | Contar el linaje y la continuidad con documentos |
| 6 | Rituales: aumentan el disfrute y la cohesión | EVIDENCIA (media) | Los rituales del dojang se tratan como activos de marca |
| 7 | Artes marciales: mejoran atención y bienestar; no reducen la agresión | EVIDENCIA | Comunicación honesta con padres |
| 8 | AI Overviews y AI Mode no tienen requisitos técnicos extra | EVIDENCIA | Los fundamentos de SEO bastan |
| 9 | Las menciones de marca se correlacionan con visibilidad en IA (ρ≈0,66) | ESTUDIO | Relaciones públicas reales > backlinks |
| 10 | Local Pack 93 % frente a AIO 15 % en búsquedas locales | CASO | Google Business Profile es la prioridad #1 |
| 11 | Los rich results de FAQ y Course están retirados | EVIDENCIA | La FAQ sigue siendo útil, pero no da un resultado especial |
| 12 | Patrones de "AI slop": Inter, degradados, 3 tarjetas, bento, pills | CASO | Manifiesto Anti-Slop (§12) |
| 13 | View Transitions y scroll-driven animations ya son nativas (Interop 2026) | EVIDENCIA | Movimiento premium sin peso de JavaScript |
| 14 | Ningún club de Bogotá ocupa el territorio "carácter, perseverancia y liderazgo" con evidencia | CASO | Hay espacio de posicionamiento libre |

---

## 5. Benchmark nacional e internacional
→ [BENCHMARKS.md](research/BENCHMARKS.md). Las lecciones clave:
- Nike: la foto manda.
- Rapha: la membresía como identidad y ritual.
- FC Porto Memorial: el archivo con prestigio.
- Salomon: el documental.
- Kukkiwon: la legitimidad verificable.
- Subak: la ejecución técnica de SEO local que hay que igualar.

---

## 6. Análisis de audiencias

| Audiencia | Motivación | Dudas y barreras | Qué necesita para confiar | Entrada y CTA |
|---|---|---|---|---|
| Padres de niños (4–12) | Que su hijo gane confianza, foco y amigos, en un lugar seguro | Seguridad, golpes, costo, horario, quién enseña, "¿es violento?" | Maestros con grado y antecedentes, protocolo de seguridad, grupos pequeños, precio claro, ubicación, reseñas reales | "Taekwondo para niños" → clase de prueba / WhatsApp |
| Adolescentes y Gen Z | Ser buenos en algo, identidad, grupo, competir, verse bien haciéndolo | Miedo a no encajar, al nivel, al "cringe" | Ver gente como ellos, cultura auténtica, progreso visible, competencia real | Instagram/TikTok → página de competencia o jóvenes → WhatsApp |
| Jóvenes adultos y adultos que empiezan | Ejercicio con sentido, defensa personal, desconectar, disciplina | "Ya estoy mayor", "no estoy en forma", horarios | "Sin límite de edad para empezar", primera clase explicada, horarios nocturnos o de fin de semana | Defensa personal / adultos → clase de prueba |
| Mujeres interesadas en defensa personal | Seguridad real y confianza | Entornos machistas, enfoques poco realistas | Instructores y enfoque serio, testimonios, grupo cómodo | "Defensa personal para mujeres" (validar si el club lo ofrece) |
| Practicantes avanzados y competidores | Nivel técnico, linaje, exámenes de Dan, torneos | Calidad técnica, afiliación oficial | Grados Kukkiwon, afiliación a la Liga, resultados | Maestros / competencia → contacto directo |
| Exalumnos | Nostalgia y orgullo | — | Archivo, historias | DO JANG / archivo → compartir |
| Aliados (colegios, IDRD, empresas, universidades) | Un socio serio y legal | Legalidad, capacidad, trayectoria | Resoluciones, NIT, maestros, propuestas | "El club" / credenciales → contacto institucional |

Principio: **no reducir a nadie a un estereotipo generacional.** Las entradas se definen por **necesidad**, no por edad.

---

## 7. Estrategia de marca
→ [BRAND_STRATEGY.md](brand/BRAND_STRATEGY.md).

| Elemento | Propuesta |
|---|---|
| Propósito | Formar personas que no se rinden, en el tatami y fuera de él |
| Idea central | La perseverancia es un camino |
| Promesa | Cada clase te deja un paso más adelante en el camino |
| Arquetipos | El Maestro (sabio) + el Héroe |
| Personalidad | Firme sin ser autoritario, preciso sin ser frío, cálido sin ser infantil, contemporáneo sin seguir la moda |

---

## 8. Narrativa y storytelling

**Estructura narrativa:** **la persona que vuelve** es la protagonista y el club es el camino que la sostiene. Se trata de un viaje del héroe en pequeño: el cinturón blanco mal amarrado, el error, la vuelta, el examen, enseñar a otros.

| Formato | Contenido | Activo de marca | Canal |
|---|---|---|---|
| Retratos del camino | Alumno real, de 1 a 10 años de trayectoria (con consentimiento) | Aspiración (possible selves) | DO JANG + redes |
| La voz del sabom nim | Reflexiones cortas de los maestros | Autoridad y E-E-A-T | DO JANG + video |
| Crónica de examen o torneo | Foto documental y resultados oficiales | Prestigio y backlinks | DO JANG + prensa |
| Archivo | Documentos, fotos históricas y fechas verificadas | Heritage | /el-club/historia |
| Rituales explicados | Saludo, juramento, cinturón | Pertenencia | DO JANG |
| Ciencia honesta | Evidencia sobre las artes marciales | Citabilidad GEO | DO JANG |
| Mini-documental anual | 2–4 min | Momento emocional y viralidad orgánica | YouTube + home |

**Cómo convertir el material en activos:** cada foto, video o entrevista se cataloga con fecha, personas, consentimiento, créditos y una etiqueta temática. El archivo crece con cada clase.

---

## 9. Dirección creativa
→ [CREATIVE_DIRECTION.md](design/CREATIVE_DIRECTION.md). Se evaluaron cuatro territorios: A (Modern Martial Culture), B (Discipline & Legacy), C (Human Potential) y D (El Camino). **Recomendado: D**, con 4,65 sobre 5 en la matriz ponderada (juicio experto, pendiente de validar con usuarios).

---

## 10. Principios de diseño
1. La foto manda y la interfaz se retira.
2. Convención en lo funcional, carácter en lo expresivo.
3. La precisión se ve: una grilla, un ángulo, un acento.
4. Una sola cosa por pantalla.
5. Movimiento con significado o ninguno.
6. Accesible por defecto.
7. Rápido en un Android de gama media.
8. Evidencia antes que adjetivo.

---

## 11. Sistema de diseño propuesto
→ [DESIGN_SYSTEM.md](design/DESIGN_SYSTEM.md).

| Elemento | Propuesta |
|---|---|
| Paleta | Tinta, Dobok, Sello (acento único) y cinturones como color funcional |
| Tipografía | Big Shoulders Display, Schibsted Grotesk, Newsreader o Fraunces, Black Han Sans y Noto Sans KR (todas OFL) |
| Grilla | 12, 6 o 4 columnas según el ancho, con composición editorial asimétrica |
| Implementación | Tokens de movimiento y de estilo |

---

## 12. Anti AI-Slop Design Manifesto

> La tecnología puede ayudarnos a construir. La identidad debe sentirse humana.

> **Actualización del 2026-12-02:** el club aprobó una estética *liquid glass* y metálica. Los puntos 2 y 6 se aplican ahora según las reglas de uso de DESIGN_SYSTEM §11: vidrio y degradados con propósito, sobre fotografía, con respaldo accesible. Sigue prohibido usarlos como decoración genérica.

**Prohibido:**
1. Fuentes por defecto (Inter, Space Grotesk o Bebas Neue sin razón). Cada tipo de letra se elige y se justifica.
2. Degradados de marca (morado, azul o cualquier otro), texto con degradado y glassmorphism.
3. Filas de tres tarjetas idénticas con ícono, título y dos líneas de texto.
4. Bento grids cuando el contenido no es realmente heterogéneo.
5. Badges tipo pill sobre los titulares ("✨ Nuevo", "🔥 Top").
6. Esquinas redondeadas en todo. El radio es un token con intención: 0 en lo editorial, mínimo en la UI.
7. Iconos decorativos en filas de "beneficios". Los iconos solo indican una función.
8. Fotos de stock, imágenes generadas por IA de personas o de entrenamientos e ilustraciones 3D genéricas.
9. Frases vacías: "Transformamos tu futuro", "Desbloquea tu potencial", "Experiencia de clase mundial", "Únete a nuestra familia", "Lleva tu X al siguiente nivel".
10. Heroes intercambiables: si cambias el logo por el de otro club y la página sigue funcionando, está mal.
11. Animaciones que no comunican nada: fade-up en cada bloque, parallax gratuito, cursores personalizados sin razón.
12. Estética de dashboard SaaS: tarjetas con sombras suaves, grises neutros, botones fantasma.
13. Contadores inflados ("+1000 alumnos felices") sin dato real.
14. Contenido masivo generado por IA.

**Obligatorio:**
1. Fotografía propia con dirección de arte.
2. Al menos un código de marca reconocible por pantalla (línea de corte, sello, titular condensado con Hangul).
3. Copy específico: nombres, grados, días, horas, barrio y precios.
4. Evidencia verificable visible.
5. Composición editorial con jerarquía real y ritmo variado.
6. Cada decisión visual responde a la pregunta "¿por qué esto es IN NAE DO y no otro club?".
7. Revisión humana de todo texto o imagen asistido por IA.

**Prueba antes de aprobar:** tapar el logo, leer los titulares en voz alta y preguntar: "¿podría ser de cualquier otra academia?". Si la respuesta es sí, se rehace.

---

## 13. Arquitectura de información

**Propuesta, a validar con tree testing:**

```mermaid
flowchart TD
  H[Inicio] --> E[Entrenar]
  H --> C[El club]
  H --> DJ[DO JANG]
  H --> EV[Eventos]
  H --> CTA[Clase de prueba]
  E --> TK[Taekwondo]
  TK --> TKN[Niños]
  TK --> TKA[Jóvenes y adultos]
  TK --> TKC[Competencia]
  E --> HK[Hapkido]
  E --> DP[Defensa personal]
  E --> HP[Horarios y precios]
  E --> EVI[Estructura Vital - método]
  C --> HI[Historia y archivo]
  C --> FI[Filosofía y significado]
  C --> MA[Maestros]
  C --> CR[Credenciales y afiliaciones]
  C --> SE[Sede y cómo llegar]
  C --> COM[Comunidad]
  DJ --> CAT[Técnica · Filosofía · Comunidad · Competencia · Ciencia · Archivo]
  H --> FAQ[Preguntas frecuentes]
```

Menú principal: **Entrenar · El club · DO JANG · Eventos · [Clase de prueba]**. Son 4 ítems más un CTA, con etiquetas claras (information scent).

| Página | Propósito | Emoción buscada | Conversión | SEO / IA |
|---|---|---|---|---|
| Inicio | Mostrar quiénes somos en 10 s y dar acceso a cada audiencia | Esto es distinto y es serio | Clase de prueba, WhatsApp | Entidad, local |
| Programa (por ejemplo Niños) | Responder edad, horario, precio, maestro y qué se aprende | Confianza | Clase de prueba | Comercial y local |
| Maestros | Mostrar la autoridad humana | Admiración y confianza | Contacto | E-E-A-T, Person |
| El club e historia | Legado y prestigio | Respeto | — | Entidad, heritage |
| Credenciales | Evidencia institucional | Confianza (padres y aliados) | Contacto institucional | Desambiguación |
| DO JANG | Valor recurrente | Curiosidad y pertenencia | Newsletter | Topic clusters, citabilidad |
| Eventos | Comunidad viva | Pertenencia | Inscribirse o asistir | Event |
| Horarios y precios | Tarea rápida | Claridad | WhatsApp | Transaccional |
| Sede | Llegar | Tranquilidad | Cómo llegar | Local |
| FAQ | Quitar barreras | Alivio | Clase de prueba | AEO |

---

## 14. Estrategia de contenido

Pilares:
- Empezar.
- Taekwondo.
- Hapkido.
- Defensa personal.
- Filosofía y cultura.
- Ciencia honesta.
- Competencia.
- Liderazgo y Estructura Vital.
- Archivo.

El detalle de los clusters está en SEO §5.

**DO JANG como medio:** revista digital del club. El nombre juega con 도장 (dojang, "lugar del camino").
- **Política editorial pública**: autoría, verificación, correcciones y consentimientos.
- **Ritmo**: 2 piezas al mes.
- **Distribución**: cada pieza se corta en 3–5 formatos (reel, carrusel, historia, newsletter, WhatsApp Channel).

**Cada pieza sirve a la vez a:**
- Branding: voz.
- Comunidad: protagonistas reales.
- SEO: cluster.
- GEO: datos y fuentes.
- Autoridad: autor experto.

**No se hará:** publicar en volumen, notas genéricas tipo "10 beneficios del taekwondo" ni texto generado por IA sin autor.

---

## 15. Experiencia de usuario

**Recorridos clave:**
1. **Padre/madre (Google, móvil):** búsqueda "taekwondo niños engativá" → página Niños (edad, horario, precio, maestro, seguridad, FAQ) → "Agenda una clase de prueba" (3–4 campos) → confirmación con qué llevar, mapa y WhatsApp → recordatorio el día anterior.
2. **Joven (Instagram):** reel → bio → página de Competencia o Jóvenes (cultura, equipo, logros) → WhatsApp con mensaje prellenado.
3. **Adulto:** "defensa personal bogotá" → Defensa personal (qué se aprende, para quién, primera clase) → clase de prueba.
4. **Aliado:** Credenciales (resoluciones, NIT, afiliaciones) → propuesta institucional → correo.

**Reglas de conversión:**
- El CTA persistente es "Clase de prueba".
- El WhatsApp es contextual: el mensaje cambia según la página.
- Divulgación progresiva: lo esencial arriba y el detalle en acordeones nativos.
- Nada de dark patterns.

---

## 16. Estrategia SEO
→ [SEO_GEO_AEO_STRATEGY.md](seo/SEO_GEO_AEO_STRATEGY.md) §1–7.

| Elemento | Propuesta |
|---|---|
| URLs | En español, con redirecciones 301 desde la web actual |
| Datos estructurados | SportsClub, Organization, Person, Event, Article y Breadcrumb |
| Core Web Vitals | Por debajo de los umbrales oficiales |
| Contenido | Original y con autor |

---

## 17. Estrategia GEO y AEO
→ SEO §8.

| Prioridad | Acciones |
|---|---|
| Alta | Ser indexable, permitir los bots de búsqueda de IA, mantener la entidad coherente (con desambiguación del homónimo argentino), conseguir menciones reales, escribir respuestas directas, citar fuentes y estadísticas |
| Baja, experimental | llms.txt |
| Medición | Bing AI Performance y una prueba mensual en asistentes |

**Sin promesas de posicionamiento.**

---

## 18. Backlinks y autoridad digital
→ SEO §10. Las prioridades son:
- La Liga de Taekwondo de Bogotá.
- El IDRD.
- La verificación de Kukkiwon.
- Colegios y juntas de acción comunal (JAC) de la localidad.
- Prensa local.
- Un recurso citable propio: la guía honesta sobre artes marciales para niños.

Cero enlaces comprados.

---

## 19. SEO local
→ SEO §9.

| Plataforma o práctica | Acción |
|---|---|
| Google Business Profile (prioridad #1) | Nombre exacto sin palabras clave añadidas, categorías precisas, fotos reales, reseñas honestas |
| Otras plataformas | Bing Places y Apple Business Connect |
| Consistencia | Nombre, dirección y teléfono idénticos en todas partes |

---

## 20. Preparación para agentes e IA
→ TECHNICAL_ARCHITECTURE §6.

| Fase | Qué se hace |
|---|---|
| Fase 1 | HTML semántico, JSON-LD, sitemap, RSS y una política de bots explícita |
| Fase 2 | Búsqueda estática (Pagefind) y llms.txt de forma experimental |
| Fase 3 o más | Asistente con fuentes del sitio y API pública de horarios, **solo si aparecen señales**: consultas repetidas o agentes que realmente las usen |

---

## 21. Motion design

| Motion | Significado | Implementación |
|---|---|---|
| "Corte" diagonal entre secciones o páginas | Precisión de una patada | View Transitions con clip-path |
| "Saludo" de entrada (≤600 ms, opcional) | El rito de entrar al dojang | CSS, se omite con movimiento reducido |
| Entradas decididas (ease-strike de 180–280 ms) | Respuesta inmediata | CSS |
| Contadores de grado o tiempo en fichas | Progreso | CSS o JS mínimo, solo con datos reales |
| Video documental bajo demanda | Emoción | `<video>` con póster |

**Prohibido:**
- Scroll-jacking.
- Smooth scroll en pantallas táctiles.
- Parallax gratuito.
- Animaciones en cada bloque.
- 3D en el camino crítico.

**`prefers-reduced-motion`:** solo fundidos de 150 ms o menos.

---

## 22. Repositorios y herramientas recomendadas

| Herramienta | Licencia | Último release (npm) | Uso | Decisión |
|---|---|---|---|---|
| astro | MIT | 2026-12-01 (7.4.14) | Framework | ✅ Recomendado |
| @fontsource/* | OFL-1.1 | — | Fuentes | ✅ |
| @playwright/test | Apache-2.0 | 2026-12-01 (1.65.2) | E2E y capturas | ✅ |
| axe-core | MPL-2.0 | 2026-11-16 (4.14.1) | Accesibilidad | ✅ |
| @lhci/cli | Apache-2.0 | 2026-11-11 (0.16.1) | Presupuestos de rendimiento | ✅ |
| gsap | Standard no-charge (no OSI, gratis) | 2026-11-04 (3.15.1) | Secuencias complejas | ⚠️ Solo si hace falta |
| motion | MIT | 2026-11-13 (14.14.0) | Alternativa a GSAP | ⚠️ Solo si hace falta |
| lenis | MIT | 2026-12-01 (1.3.30) | Smooth scroll | ⚠️ Solo en escritorio, si se aprueba |
| sanity | MIT (Studio) | 2026-12-01 (6.26.0) | CMS fase 2 | 🔶 Decisión pendiente |
| decap-cms | MIT | 2026-11-18 (3.18.0) | CMS fase 2, gratis y basado en git | 🔶 Decisión pendiente |
| radix-ui / react-aria-components | MIT / Apache-2.0 | 2026-10 | Primitivas accesibles | ⚠️ Solo si hay islas en React |
| three / @react-three/fiber | MIT | 2026-10 | 3D | ❌ Fase 1 · 🧪 experimento después |
| pretendard | OFL-1.1 | 2023-11 | Hangul | 🔶 Alternativa a Noto Sans KR |

Los datos de stars y actividad en GitHub no se pudieron consultar porque la API estaba bloqueada en el entorno. Las fechas son de los releases en npm.

---

## 23. Arquitectura técnica
→ [TECHNICAL_ARCHITECTURE.md](engineering/TECHNICAL_ARCHITECTURE.md).

| Elemento | Propuesta |
|---|---|
| Base | Astro SSG con TypeScript y content collections validadas con Zod |
| Formulario | Endpoint serverless |
| Hosting | Cloudflare o Netlify |
| Analítica | Sin cookies |
| CI | Playwright, axe y Lighthouse CI |
| Integridad | Campos `verificado`, `fuente` y `consentimiento` obligatorios en los esquemas de contenido |

---

## 24. Performance y accesibilidad

| Objetivo | Oficial ("bueno") | Meta del proyecto |
|---|---|---|
| LCP p75 | ≤ 2,5 s | ≤ 2,0 s |
| INP p75 | ≤ 200 ms | ≤ 150 ms |
| CLS p75 | ≤ 0,1 | ≤ 0,05 |
| JavaScript inicial | — | ≤ 50 KB |
| Lighthouse móvil | — | ≥ 95 ×4 |
| Accesibilidad | WCAG 2.2 AA | AA + 0 violaciones serias en axe + prueba con lector de pantalla |

**Laboratorio frente a campo:** Lighthouse sirve como guía; los datos de campo (CrUX y web-vitals) son los que deciden. Hay que probar en Android de gama media con 4G lenta, que es el contexto real de muchas familias en Bogotá.

---

## 25. Seguridad y privacidad
→ TECHNICAL_ARCHITECTURE §7–8.

| Área | Medidas |
|---|---|
| Seguridad del sitio | Sitio estático, CSP y HSTS, anti-spam en el formulario |
| Privacidad | Ley 1581, Decreto 1377 (art. 12, menores) y Ley 1098: casilla de autorización no premarcada, prueba de la autorización, consentimiento de imagen aparte para menores y minimización de datos |
| Revisión | Revisión legal profesional recomendada |

---

## 26. Inventario de 100 mejoras

Leyenda:
- **Imp** (impacto) y **Esf** (esfuerzo): de 1 a 5.
- **Ev** (evidencia): A = alta, M = media, B = baja o criterio experto.
- Todas aplican a IN NAE DO salvo que se indique lo contrario.

| # | Mejora | Área | Imp | Esf | Ev |
|---:|---|---|---:|---:|:-:|
| 1 | Dirección, horarios y WhatsApp en texto en toda la web | UX/Local | 5 | 1 | A |
| 2 | Google Business Profile verificado y completo | Local | 5 | 1 | A |
| 3 | Nombre, dirección y teléfono idénticos en todas las plataformas | Local | 4 | 1 | M |
| 4 | Credenciales con número de resolución y respaldo | Confianza | 5 | 1 | M |
| 5 | Grados de los maestros con enlace de verificación (Kukkiwon Digital ID, si existe) | Confianza | 4 | 2 | M |
| 6 | Página de precios clara (o rango) | Conversión | 5 | 1 | M |
| 7 | Clase de prueba en 3–4 campos | Conversión | 5 | 2 | A |
| 8 | Confirmación con qué llevar, cómo llegar y quién te recibe | UX (pico-final) | 4 | 1 | M |
| 9 | WhatsApp con mensaje prellenado según la página | Conversión | 4 | 1 | M |
| 10 | Entradas por audiencia en la home | IA/UX | 5 | 2 | A |
| 11 | Hero con una sola foto real, un titular y un CTA | Diseño | 5 | 2 | A |
| 12 | Nada de carruseles en el hero | Diseño | 3 | 1 | M |
| 13 | Etiquetas de enlace descriptivas (sin "saber más") | UX | 4 | 1 | A |
| 14 | Tabla de horarios en HTML real, filtrable | UX/A11y | 4 | 2 | A |
| 15 | FAQ con `<details>` nativo | UX/AEO | 4 | 1 | A |
| 16 | Primer párrafo de cada página = respuesta directa | AEO | 4 | 1 | M |
| 17 | JSON-LD SportsClub con horarios y `sameAs` | SEO | 4 | 2 | A |
| 18 | JSON-LD Person para los maestros | SEO/E-E-A-T | 3 | 1 | M |
| 19 | JSON-LD Event para eventos | SEO | 3 | 1 | A |
| 20 | Redirecciones 301 desde las URLs viejas | SEO | 4 | 1 | A |
| 21 | Title y meta description únicos por página | SEO | 4 | 1 | A |
| 22 | Política explícita de bots en robots.txt | GEO | 3 | 1 | A |
| 23 | Bing Webmaster con AI Performance | GEO | 3 | 1 | A |
| 24 | Prueba mensual en asistentes de IA | GEO | 2 | 1 | B |
| 25 | Desambiguación frente a "In Nae Do Kwan" | Entidad | 3 | 1 | M |
| 26 | Grafía oficial del nombre unificada | Marca | 4 | 1 | M |
| 27 | Significado de 인내도 explicado en la home | Marca | 4 | 1 | M |
| 28 | Manifiesto en página propia y en video | Marca | 4 | 2 | M |
| 29 | Fotografía profesional propia | Diseño | 5 | 3 | A |
| 30 | Brief fotográfico con lista de planos | Diseño | 4 | 1 | M |
| 31 | Consentimientos de imagen firmados | Legal | 5 | 1 | A |
| 32 | Política de tratamiento de datos | Legal | 5 | 2 | A |
| 33 | Casilla de autorización no premarcada | Legal | 5 | 1 | A |
| 34 | Analítica sin cookies | Privacidad | 3 | 1 | M |
| 35 | Revisión del relato histórico ITF/WT | Contenido | 4 | 1 | M |
| 36 | Línea de tiempo con documentos | Heritage | 4 | 3 | M |
| 37 | Rituales documentados (saludo, juramento, examen) | Pertenencia | 4 | 2 | M |
| 38 | Ceremonia de bienvenida digital y presencial | Ritual | 3 | 2 | M |
| 39 | "Libro del camino" con los ascensos de grado (opt-in) | Orgullo | 3 | 2 | B |
| 40 | Página de Estructura Vital explicada por su creador | E-E-A-T | 4 | 2 | M |
| 41 | Estándares de examen publicados | Prestigio | 4 | 2 | B |
| 42 | Protocolo de seguridad e infancia publicado | Confianza (padres) | 5 | 2 | M |
| 43 | Ratio instructor/alumnos visible (si es real) | Confianza | 4 | 1 | M |
| 44 | Ruta de progreso por cinturones con lo que se aprende | Motivación (SDT) | 4 | 2 | A |
| 45 | Historias reales del camino (con consentimiento) | Narrativa | 4 | 3 | M |
| 46 | Cita honesta de la evidencia científica | Confianza/GEO | 4 | 2 | M |
| 47 | Nada de promesas sin respaldo ("reduce la agresividad") | Ética | 4 | 1 | A |
| 48 | Reseñas reales enlazadas a Google | Prueba social | 4 | 1 | M |
| 49 | Campaña honesta de reseñas, sin incentivos | Local | 4 | 2 | M |
| 50 | Tipografía display condensada como código de marca | Diseño | 4 | 1 | B |
| 51 | Hangul como sello, siempre traducido | Diseño | 3 | 1 | B |
| 52 | Un único color de acento | Diseño | 3 | 1 | M |
| 53 | Línea de corte diagonal como código de marca | Diseño | 3 | 2 | B |
| 54 | Cinturones como sistema de color funcional | Diseño | 3 | 1 | B |
| 55 | Metadatos tipo ficha (FECHA · LUGAR · GRADO) | Diseño | 2 | 1 | B |
| 56 | Escala tipográfica fluida con `clamp()` | Diseño | 3 | 1 | M |
| 57 | Medida de línea de 60–72 caracteres | Legibilidad | 3 | 1 | A |
| 58 | Cuerpo de texto ≥ 18 px en móvil | Legibilidad | 3 | 1 | M |
| 59 | Fallback de fuente con `size-adjust` (sin CLS) | Performance | 3 | 1 | A |
| 60 | Fuentes autoalojadas con subset | Performance/Privacidad | 3 | 1 | A |
| 61 | Hangul con subset por `unicode-range` | Performance | 3 | 1 | A |
| 62 | Imágenes AVIF/WebP con `srcset` | Performance | 4 | 1 | A |
| 63 | `fetchpriority="high"` en la imagen LCP | Performance | 3 | 1 | A |
| 64 | `width` y `height` en todas las imágenes | Performance | 3 | 1 | A |
| 65 | Videos con póster y `preload="none"` | Performance | 3 | 1 | A |
| 66 | Fachada para los embeds de YouTube | Performance | 3 | 1 | A |
| 67 | JavaScript inicial ≤ 50 KB | Performance | 4 | 2 | A |
| 68 | View Transitions entre páginas | Motion | 3 | 2 | M |
| 69 | `prefers-reduced-motion` respetado | A11y | 4 | 1 | A |
| 70 | Sin smooth scroll en táctil | UX | 3 | 1 | M |
| 71 | Foco visible con color de marca | A11y | 4 | 1 | A |
| 72 | Skip link | A11y | 3 | 1 | A |
| 73 | Objetivos táctiles ≥ 44 px | A11y | 4 | 1 | A |
| 74 | Errores de formulario útiles y asociados al campo | A11y/UX | 4 | 1 | A |
| 75 | `lang="ko"` en el texto coreano | A11y | 2 | 1 | A |
| 76 | Alt text descriptivo, no promocional | A11y/SEO | 3 | 1 | A |
| 77 | Menú móvil a pantalla completa, con cierre por Esc | UX | 3 | 2 | M |
| 78 | Header compacto que reaparece al hacer scroll hacia arriba | UX | 2 | 1 | M |
| 79 | CTA "Clase de prueba" persistente | Conversión | 4 | 1 | M |
| 80 | 404 con voz de marca y salidas claras | Detalle | 2 | 1 | B |
| 81 | Estados vacíos y de carga diseñados | Detalle | 2 | 1 | M |
| 82 | Favicon y app icon con el sello | Detalle | 2 | 1 | B |
| 83 | Imágenes Open Graph diseñadas por página | Social | 3 | 2 | M |
| 84 | Microcopy de botones específico ("Agenda tu clase de prueba") | UX | 3 | 1 | M |
| 85 | Footer completo (dirección, horarios, legal, redes, firma) | Confianza/Local | 3 | 1 | M |
| 86 | Mapa estático enlazado, no un iframe pesado | Performance | 2 | 1 | M |
| 87 | Fecha de actualización visible en horarios | Confianza | 3 | 1 | M |
| 88 | DO JANG con política editorial pública | E-E-A-T | 3 | 1 | M |
| 89 | Autor, fecha y fuentes en cada artículo | E-E-A-T/GEO | 4 | 1 | A |
| 90 | Enlaces internos entre historia, programa y maestro | SEO/Exploración | 4 | 1 | A |
| 91 | Calendario de eventos con "añadir al calendario" | Comunidad | 3 | 2 | M |
| 92 | Newsletter o canal de WhatsApp mensual | Recurrencia | 3 | 2 | M |
| 93 | Consejo creativo juvenil | Coolness | 3 | 2 | M |
| 94 | Contenido vertical hecho por pares | Coolness/Gen Z | 4 | 2 | M |
| 95 | Mini-documental anual | Marca | 4 | 4 | M |
| 96 | Alianzas con colegios y JAC de la localidad | Autoridad/Local | 4 | 3 | M |
| 97 | Presencia en las listas de la Liga y del IDRD | Autoridad | 4 | 2 | M |
| 98 | Guía citable "Artes marciales y niños: lo que dice la evidencia" | GEO/Backlinks | 4 | 2 | M |
| 99 | CI con Playwright, axe y Lighthouse con presupuestos | Calidad | 4 | 2 | A |
| 100 | Tests de 5 segundos y de usabilidad antes del lanzamiento | Validación | 5 | 2 | A |

---

## 27. Roadmap de implementación
→ [IMPLEMENTATION_ROADMAP.md](engineering/IMPLEMENTATION_ROADMAP.md).

| Fase | Contenido |
|---|---|
| 0 | Investigación ✅ |
| 1 | Validación y quick wins en la web actual |
| 2 | Identidad y fotografía |
| 3 | Arquitectura y contenido |
| 4 | Diseño UI |
| 5 | MVP |
| 6 | Lanzamiento |
| 7 | Evolución |

**Categorías de priorización:** fundamentos, alto impacto, diferenciadores, avanzadas, experimentos, futuro y descartadas. La matriz completa está en el roadmap.

---

## 28. Framework de evaluación (100 puntos)

**Niveles:** <50 mediocre · 50–69 buena · 70–84 excelente · ≥85 clase mundial.

| Dimensión | Pts | Criterios verificables (cada uno vale una fracción de los puntos de la dimensión) |
|---|---:|---|
| Branding e identidad | 15 | Idea central clara y propia · grafía y NAP coherentes · voz consistente en 10 páginas al azar · pasa la prueba del logo tapado · códigos de marca aplicados · manifiesto publicado |
| Diseño y dirección de arte | 15 | Fotografía propia con dirección de arte (≥80 % de las imágenes) · sistema tipográfico intencional · grilla y ritmo consistentes · pasa el Anti-Slop (§12) · estados de componentes completos |
| Storytelling y contenido | 10 | Protagonistas reales · historia verificada · ≥6 piezas editoriales con autor · cero afirmaciones sin respaldo |
| UX y navegación | 10 | Tree test ≥80 % · tareas clave <60 s · information scent (sin "saber más") · FAQ útil |
| Experiencia móvil | 10 | Diseño móvil primero · objetivos ≥44 px · sin scroll horizontal · menú usable con una mano · formulario cómodo |
| Performance e ingeniería | 10 | CWV de campo "bueno" en p75 · Lighthouse ≥95 · JS ≤50 KB · CI con presupuestos · cabeceras de seguridad |
| SEO técnico y semántico | 10 | Indexación limpia · títulos y meta únicos · JSON-LD válido · 301 completas · sitemap · enlazado interno |
| GEO, AEO e IA | 5 | Política de bots · entidad desambiguada · respuestas directas · fuentes citadas · medición en Bing AI y asistentes |
| Autoridad digital y SEO local | 5 | GBP completo · reseñas recientes y reales · NAP consistente · ≥3 menciones o enlaces institucionales |
| Accesibilidad | 5 | 0 violaciones serias en axe · teclado completo · lector de pantalla probado · reduced-motion |
| Conversión y comunidad | 5 | Clase de prueba medida de punta a punta · WhatsApp contextual · eventos y newsletter · cero dark patterns |

**Línea base de innaedo.com (2026-12-02).** Es una evaluación **provisional**: se hizo sobre la estructura y el contenido observados, y **sin una auditoría visual ni de rendimiento en vivo**. Hay que confirmarla con Lighthouse y una revisión visual.

| Dimensión | Pts | Base | Justificación |
|---|---:|---:|---|
| Branding | 15 | 5 | Nombre y lema con significado real, pero grafía inconsistente y voz genérica |
| Diseño | 15 | — | Sin auditar visualmente (estimación de 3–5: tema WordPress) |
| Storytelling | 10 | 3 | Tiene filosofía y Estructura Vital; no tiene historias, personas ni archivo, y el relato histórico es incoherente |
| UX | 10 | 2 | Faltan dirección, horarios y precios; slugs incorrectos |
| Móvil | 10 | — | Sin auditar |
| Performance | 10 | — | Sin auditar |
| SEO técnico | 10 | 2 | Sin meta descriptions, sin schema, slugs mal asignados |
| GEO/AEO | 5 | 1 | La entidad es ambigua y no aparece en búsquedas por el nombre |
| Autoridad/Local | 5 | 2 | Tiene autoridad institucional real, pero GBP y reseñas no son visibles |
| Accesibilidad | 5 | — | Sin auditar |
| Conversión | 5 | 1 | Solo correo y un ícono de WhatsApp en imagen |
| **Total observado** | | **16 de 70 evaluables** | ≈ 23 % de lo evaluable → **mediocre**. Con un potencial alto por los activos reales que ya tiene. |

**Meta para el lanzamiento: ≥85/100 (clase mundial).** La evaluación la hace un revisor externo con la evidencia de cada criterio.

---

## 29. KPIs

| Categoría | KPI | Fuente | Meta inicial (hipótesis, ajustar con la línea base) |
|---|---|---|---|
| Conversión | Clases de prueba agendadas al mes | Formulario y eventos | Medir la línea base el mes 1 |
| Conversión | % de agendadas que asisten | Registro del club | ≥70 % |
| Conversión | % de asistentes que se inscriben | Registro del club | Medir |
| Local | Acciones en GBP (llamadas, rutas, clics) | GBP | +X % trimestral |
| Local | Reseñas nuevas al mes, promedio | GBP | Constancia > volumen |
| SEO | Impresiones y clics por cluster | Search Console | Crecimiento trimestral |
| GEO | Citas en Copilot/Bing AI y aparición en la prueba mensual | Bing WMT, registro manual | Aparecer correctamente para "taekwondo engativá" y "hapkido bogotá" |
| Autoridad | Dominios de referencia de calidad y menciones | Search Console, alertas | ≥3 institucionales en 6 meses |
| Experiencia | Éxito de tarea, tiempo para agendar | Tests de usabilidad | ≥80 %, <60 s |
| Performance | CWV de campo en p75 | web-vitals, CrUX | Las metas de §24 |
| Marca | Credibilidad y prestigio percibidos (1–7), recordación, comprensión de la propuesta | Encuestas pre y post | Mejora significativa |
| Comunidad | Visitantes recurrentes, lectura completa del DO JANG, suscriptores | Analítica | Crecimiento |
| Satisfacción | NPS de la clase de prueba y de los miembros | Encuesta | Medir |

**Advertencias:**
- Más tiempo en el sitio no equivale a una mejor experiencia.
- Correlación no es causalidad.
- Con muestras pequeñas, los resultados son direccionales, no concluyentes.

---

## 30. Riesgos y limitaciones

| Riesgo | Prob. | Impacto | Mitigación |
|---|---|---|---|
| Fotografía insuficiente o de baja calidad | Alta | Alto | Presupuestar una sesión profesional **antes** del diseño UI |
| Datos institucionales sin respaldo documental | Media | Alto | Validarlos en la fase 1 y que el build falle si falta `verificado` |
| Publicar imágenes de menores sin consentimiento | Media | Muy alto | Flujo de consentimiento obligatorio y revisión legal |
| Que nadie mantenga el contenido después del lanzamiento | Alta | Alto | Ritmo realista (2 piezas al mes), CMS fácil y un responsable designado |
| La dirección creativa resulta demasiado solemne para los jóvenes | Media | Medio | Consejo juvenil y test de "coolness" |
| Que el homónimo argentino confunda a los buscadores | Media | Medio | `sameAs`, NIT y datos verificables |
| Dependencia de un proveedor (Cloudflare/Astro) | Baja | Medio | Astro es MIT y se puede desplegar en cualquier hosting |
| Que cambien las reglas de búsqueda e IA | Alta | Medio | Apostar por fundamentos, no por trucos, y revisar cada trimestre |
| Limitaciones de esta investigación (§2) | — | Medio | Revisión visual humana de los benchmarks y medición de volúmenes de búsqueda |

---

## 31. Decisiones pendientes (requieren aprobación del club)

1. **Línea de marca:** "Persevera. Ese es el camino." / "Camino de la perseverancia" / "Más que Taekwondo, formamos líderes" / otra.
2. **Dirección creativa:** confirmar el Territorio D, "El Camino".
3. **Logotipo:** mantener, refinar o rediseñar.
4. **Grafía oficial del nombre:** IN NAE DO / In Nae Do / Innaedo.
5. **Datos que se publican:** dirección exacta, precios (exactos o rango) y horarios.
6. **Datos de los maestros:** confirmar grados y entregar respaldos; autorizar la publicación de su foto y su biografía.
7. **Relato histórico del Taekwondo:** corregir la incoherencia ITF frente a Kukkiwon/WT. Propuesta del 2026-12-03: contarlo en línea Kukkiwon con linaje Chang Moo Kwan, según las afiliaciones que declara el club (ver `research/KOREAN_MARTIAL_HERITAGE.md` §1). Pendiente la confirmación de un maestro.
8. **Política sobre bots de entrenamiento de IA:** permitirlos (recomendado) o bloquearlos.
9. **CMS de la fase 2:** Sanity (más cómodo para editores) o Decap (gratis y basado en git).
10. **Hosting:** Cloudflare o Netlify.
11. **Presupuesto:** fotografía profesional y, más adelante, un mini-documental.
12. **Tratamiento en la web:** "tú" o "usted".
13. **Defensa personal para mujeres:** ¿existe o se creará un programa específico?
14. **Sub-marca del equipo de competencia:** sí o no.
15. **Nombre colectivo de la comunidad:** co-crearlo con los miembros, sí o no.
16. **Revisión legal:** ¿quién revisa la política de datos y los consentimientos?
17. **Responsable editorial del DO JANG.**

---

## 32. Fuentes y referencias verificadas
→ [research/SOURCES.md](research/SOURCES.md): unas 130 fuentes, con su categoría y nivel de verificación.

---

## 33. Checklist de lanzamiento
→ [QUALITY_CHECKLIST.md](QUALITY_CHECKLIST.md), secciones A–H.
