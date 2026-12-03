# Herencia marcial coreana: investigación para "The Art of Perseverance"

**Fecha:** 2026-12-03 · **Estado:** investigación (fase 1). Nada de este documento está publicado en la web.
**Revisión obligatoria:** un maestro del club revisa este documento antes de que una sola línea pase al sitio. Además, `TODO(club)` marca lo que solo el club puede confirmar.

Este documento es la base factual de `KOREAN_MARTIAL_ART_DIRECTION.md`, `IMMERSIVE_HISTORY_EXPERIENCE.md` y `EDITORIAL_VISUAL_ASSETS.md`. Si una afirmación no está aquí, con su fuente, no se escribe en la web.

---

## 0. Cómo leer este documento

Cada hecho lleva dos marcas.

**Certeza histórica** (qué tan firme es el hecho):
- **D**, documentado: hay registro primario u oficial, o consenso académico.
- **Dis**, discutido: las fuentes serias no se ponen de acuerdo. En la web se cuenta *como discusión*.
- **M**, mito o narrativa construida: se repite mucho, pero la investigación lo desmiente o no lo respalda. En la web solo aparece para aclararlo.

**Verificación de la fuente**, con los mismos niveles de `SOURCES.md`:
- **V:** página leída.
- **S:** extracto del buscador o metadatos.
- **NV:** fuente única o secundaria que no se pudo abrir.

**Regla editorial.** En la web, todo dato **S** o **NV** necesita una segunda fuente o la firma de un maestro antes de publicarse.

---

## 1. Qué tradición sigue el club (decide el relato)

| Hecho | Fuente | Verif. |
|---|---|---|
| El club declara afiliación a **Kukkiwon** (World Taekwondo Headquarters), KMS, Liga de Taekwondo de Bogotá, **World Taekwondo Chang Moo Kwan**, Chang Moo Kwan Colombia, **GTTF** y, en Hapkido, **CKWF** (Cheong Kyum Hapkido World Federation). | innaedo.com/membresias-o-afiliaciones (en `src/data/club.ts`, `afiliaciones`) | V |
| Los maestros tienen grados **Kukkiwon**, y uno de ellos se formó en el Taekwondowon de Muju (Corea del Sur). | innaedo.com/equipo-humano (en `club.ts`, `maestros`) | V |

**Conclusión de trabajo.** El club es de línea **Kukkiwon / World Taekwondo**, con linaje **Chang Moo Kwan**. Hay que corregir la incoherencia que ya registraba BENCHMARKS §1.1: la web actual cuenta la historia en clave ITF.
`TODO(club)`: que un maestro confirme esta lectura y diga si el club quiere mencionar el linaje Chang Moo Kwan en la historia.

### 1.1 Los "5 valores" del brief son de la ITF

Cortesía, integridad, perseverancia, autocontrol y espíritu indomable son los **principios (tenets) de la ITF** (International Taekwon-Do Federation, fundada por Choi Hong-hi en 1966).

| Principio ITF | Coreano (romanización ITF) | Hangul |
|---|---|---|
| Cortesía | Ye Ui | 예의 |
| Integridad | Yom Chi | 염치 |
| Perseverancia | In Nae | 인내 |
| Autocontrol | Guk Gi | 극기 |
| Espíritu indomable | Baekjul Boolgool | 백절불굴 |

Fuente: ITF Brand Book 2025 (itf-tkd.org) y páginas de clubes ITF. Verif. **S**.

**Consecuencia honesta.** 인내 (*in-nae*), "perseverancia", es una palabra común del coreano: no es propiedad de la ITF, y el nombre del club la usa con todo derecho. Lo que **no** hacemos es presentar la lista ITF completa como "los valores del club". Un club Kukkiwon que la usa así repite la misma incoherencia que hay que corregir.

**Opciones para la sección de valores** (decide el club; `TODO(club)`):
1. **Los valores propios del club**, tomados del programa *Estructura Vital* (`club.ts`, `filosofia`). Es la opción recomendada: es lo único que nadie más tiene.
2. **Un solo valor**, 인내: la sección entera desarrolla la perseverancia, que es el nombre. Así se evita el problema de las listas.
3. **La lista ITF, citada como lo que es**: "Estos cinco principios, formulados por la ITF, son patrimonio común del Taekwondo". Solo si el club los enseña de verdad.

---

## 2. Línea de tiempo verificada

### 2.1 Antes del Taekwondo: las artes de combate de Corea

| Año | Hecho | Cert. | Fuente | Verif. |
|---|---|---|---|---|
| s. IV–VII | **Tumbas de Goguryeo.** UNESCO las inscribió en 2004 como *Complex of Koguryo Tombs*, primer sitio de Patrimonio Mundial de Corea del Norte. Tienen pinturas murales de caza, danza y vida cotidiana. | D | UNESCO WHC; worldhistory.org/article/966 | S |
| s. IV–VII | El mural de la tumba **Gakjeochong** (각저총, "tumba de los luchadores") muestra una escena de **ssireum** (lucha coreana). La tumba está en Ji'an (China actual), en el antiguo territorio de Goguryeo. | D | guri.go.kr (museo de Goguryeo de Guri); encykorea | S |
| s. IV–VII | **Mito frecuente:** "el mural de Muyongchong muestra Taekwondo o *subak*". No encontramos fuente académica que identifique *subak* en esos murales. Muyongchong es famosa por la danza y la caza. **No se usa.** | M | búsqueda en coreano sin resultado | — |
| s. VI | **Hwarang** (화랑): cuerpo de jóvenes de élite de Silla, mencionado en el *Samguk sagi*. Su relación con un "Taekwondo antiguo" es una **narrativa construida después de 1945**, un caso de *invención de la tradición* (Moenig y Kim, *Acta Koreana*, 2016). | D (existencia) / M (vínculo con el TKD) | Moenig y Kim 2016; Wikipedia "Hwarang" | S |
| 1759 | **Muyesinbo** (무예신보): manual militar de 18 disciplinas. Algunas fuentes dicen 1758. | D | wikiwand "Muyedobotongji" | S |
| 1790 | **Muyedobotongji** (무예도보통지, *Manual ilustrado completo de artes marciales*). Lo encargó el rey **Jeongjo** y lo compilaron **Yi Deok-mu** (1741–1793), **Pak Je-ga** (1750–1805) y el maestro de armas **Baek Dong-su** (1743–1816). Son **24 disciplinas**: armas, lucha a caballo y un capítulo de **gwonbeop** (권법, combate sin armas). Está ilustrado con grabados en madera. Las fuentes discuten si la orden fue en 1789 o 1790 y si se publicó en 1790 o 1795. | D | Wikipedia "Gwonbeop" y "Baek Dong-soo"; Korea JoongAng Daily; asiae.co.kr 2023 | S |
| 1790 | El capítulo de gwonbeop **viene de un tratado chino**, el *Jixiao xinshu* de Qi Jiguang (1560s). El manual es coreano, pero recoge técnicas de China y Japón. Contarlo así es más honesto y más interesante. | D | Wikipedia "Gwonbeop"; *Acta Periodica Duellatorum* (2020) discute la autenticidad | S |
| 2017 | El *Muyedobotongji* entró en el registro *Memoria del Mundo* de UNESCO por nominación de Corea del Norte. **Falta confirmar si es el registro internacional o el regional de Asia-Pacífico (MOWCAP).** | D / por confirmar | asiae.co.kr 2023; MOWCAP | NV |
| s. XVIII | **Kim Hong-do** (Danwon), *Ssireum*. Es una hoja del álbum *Danwon pungsokdo cheop* (Tesoro Nacional n.º 527, Museo Nacional de Corea). | D | Wikipedia "Danwon pungsokdo cheop"; metmuseum.org (ensayo) | S |
| 1846 | ***Daekwaedo*** (대쾌도), pintura atribuida a **Yu Suk** (1827–1873) en el Museo de la Universidad Nacional de Seúl. Muestra arriba una lucha de **ssireum** y abajo un juego con los pies descalzos (en *beoseon*) que se identifica como **taekkyeon**. La atribución a Yu Suk está en discusión, y el Museo Nacional tiene una versión casi igual atribuida a Shin Yun-bok. | D (obra) / Dis (autor) | encykorea.aks.ac.kr/Article/E0014857 | S |

### 2.2 El taekkyeon

| Año | Hecho | Cert. | Fuente | Verif. |
|---|---|---|---|---|
| s. XIX–XX | **Taekkyeon** (택견): juego y arte de combate tradicional, de movimientos fluidos y rítmicos. | D | UNESCO ICH 00452 | S |
| 1893–1987 | **Song Deok-gi** (송덕기), último maestro del taekkyeon tradicional. Sostuvo el arte en el siglo XX junto a su alumno **Shin Han-seung**. Ambos murieron en 1987. | D | Wikipedia "Taekkyon" | S |
| 1983 | El Estado coreano declara el taekkyeon Patrimonio Cultural Intangible Importante n.º 76. La decisión de UNESCO da otra fecha (1976). **Hay que confirmar la fecha con la Administración de Patrimonio de Corea antes de publicarla.** | D (designación) / por confirmar (año) | UNESCO 6.COM 13.44; Wikipedia | S |
| 2011 | UNESCO inscribe el taekkyeon en la **Lista Representativa del Patrimonio Cultural Inmaterial**. Junto con el ssireum (2018), es de las primeras artes marciales en la lista. | D | ich.unesco.org/en/RL/00452 | S |
| — | **Mito frecuente:** "el Taekwondo viene del taekkyeon". Capener (*Korea Journal*) y Gillis (*A Killing Art*, 2008) muestran que ese vínculo se construyó después, sobre todo en los años 60 y 70. El taekkyeon es patrimonio coreano propio, no el "abuelo" técnico del Taekwondo. | M | Capener, *Korea Journal*; reseña de Cardiff | S |

### 2.3 El nacimiento del Taekwondo moderno: los *kwan*

| Año | Hecho | Cert. | Fuente | Verif. |
|---|---|---|---|---|
| 1944 | **Chung Do Kwan** (청도관), fundado por **Lee Won-kuk**, que estudió karate en Japón. Los formularios Pyong-ahn de algunas escuelas vienen del karate Shotokan. | D | Wikipedia "Chung Do Kwan"; "Won-kuk Lee" | S |
| 1944–1953 | Otras escuelas fundadoras: **Moo Duk Kwan** (Hwang Kee), **Song Moo Kwan** (Ro Byung-jick), **Jido Kwan** y la escuela de Yoon Byung-in (abajo). | D | Wikipedia "Kwan (martial arts)" | S |
| 1946–1947 | **YMCA Kwon Bop Bu**, fundada por **Yoon Byung-in**, que había estudiado *chuan fa* (kung fu) en Manchuria y karate en Japón. **Es el linaje del club.** | D (fecha discutida: 1946 o 1947) | Wikipedia "Chang Moo Kwan"; "Yoon Byung-in" | S |
| c. 1953 | Yoon desaparece durante la Guerra de Corea, y su alumno **Lee Nam-suk** rebautiza la escuela como **Chang Moo Kwan** (창무관). | D | Wikipedia "Chang Moo Kwan"; "Nam Suk Lee" | S |
| 1944–1955 | **La base técnica de los kwan es el karate japonés**, adaptado por coreanos que lo aprendieron durante la ocupación japonesa (1910–1945). Es la posición académica mejor sustentada: Moenig, Cho y Kwak, *Korea Journal* 54(2), 2014. La versión oficial de WT sostiene un origen coreano antiguo, y algunos autores coreanos la defienden. | D (con disenso) | accesson.kr/kj (Korea Journal 54-2); asiandynamics.ku.dk | S |

### 2.4 Un nombre, una institución, un deporte mundial

| Año | Hecho | Cert. | Fuente | Verif. |
|---|---|---|---|---|
| 1955 | Se adopta el nombre **태권도 (Taekwondo)**, según la mayoría de fuentes el 11 de abril. Se atribuye a Choi Hong-hi, aunque Son Duk-sung reclamó haberlo propuesto. | D (nombre) / Dis (autoría) | Britannica; Wikipedia "Son Duk-sung" | S |
| 1959 | Se funda la Asociación Coreana de Taekwondo (KTA). En los años 60 se usó también *Tae Soo Do*. Faltan fuente primaria y fechas exactas. | D / por confirmar | U. del Rosario (repositorio); Wikipedia | NV |
| 1966 | **Choi Hong-hi** funda la **ITF**. La ITF y la línea Kukkiwon/WT siguen caminos distintos desde los años 70. | D | itf-tkd.org | S |
| 1971 | Las formas **Taegeuk** reemplazan a las **Palgwae** en la línea Kukkiwon. Las ocho Taegeuk se basan en los ocho trigramas: Il Jang = 건, *geon*, el cielo. | D | Wikipedia "Taegeuk Il Jang" | S |
| 1972 | El **30 de noviembre** se inaugura el **Kukkiwon** (국기원), "Taekwondo Central Dojang", en Yeoksam-dong, Seúl. | D | Archivo Nacional de Corea (theme.archives.go.kr); Google Arts & Culture / Kukkiwon | S |
| 1973 | El **28 de mayo** se funda la **World Taekwondo Federation (WTF)** en el Kukkiwon, y ese mismo año se hace el primer Campeonato Mundial. | D | Wikipedia "World Taekwondo"; Olympedia | S |
| 1988 | Deporte de exhibición en los Juegos Olímpicos de Seúl. | D | Wikipedia; olympics.com | S |
| 1994 | El COI lo aprueba como deporte olímpico. | D | Wikipedia "Taekwondo" | S |
| 2000 | Deporte olímpico con medallas en Sídney 2000. | D | olympics.com | S |
| 2017 | La WTF cambia su nombre a **World Taekwondo (WT)**. | D | worldtaekwondo.org | S |
| 2018 | La Asamblea Nacional reforma la ley de promoción del Taekwondo y lo declara **arte marcial nacional de Corea**. | D | Korea Times 2018-04-02; Korea Herald | S |

### 2.5 Hapkido

| Año | Hecho | Cert. | Fuente | Verif. |
|---|---|---|---|---|
| 1904–1986 | **Choi Yong-sul** (최용술) se presenta como fundador. Vivió en Japón desde niño. | D | Wikipedia "Choi Yong-sool" | S |
| — | **Choi dijo haber sido alumno de Takeda Sōkaku** (Daitō-ryū aiki-jūjutsu). Los registros de Takeda que se conservan **no lo confirman**. Algunos investigadores creen que aprendió de otro instructor o asistió a seminarios. **Se cuenta como afirmación discutida**, nunca como hecho. | Dis | Wikipedia; aikidojournal.com | S |
| 1948 | En **Daegu**, Choi empieza a enseñar en la cervecería de la familia de **Seo Bok-seob**, su primer alumno. | D | Wikipedia "Seo Bok-seob" | S |
| 1956–1965 | **Ji Han-jae** abre escuelas (An Moo Kwan y Sung Moo Kwan) y en 1965 funda la Asociación Coreana de Hapkido. Quién acuñó el nombre "hapkido" está en discusión: Ji, Seo o el acuerdo de 1959. | D / Dis | Wikipedia "Ji Han-jae"; "Hapkido" | S |
| — | Linaje del club en Hapkido: CKWF y Global Hapkido Association (`club.ts`). `TODO(club)`: ¿qué rama, y quieren contarla? | — | club.ts | V |

### 2.6 Corea y Colombia: el lazo cultural

**Regla de narrativa.** Es un **vínculo cultural**, no una ruta. No se dibuja como "el Taekwondo viajó de Corea a Colombia por este camino", porque no hay documento que una estos hechos en una sola línea.

| Año | Hecho | Cert. | Fuente | Verif. |
|---|---|---|---|---|
| 1951–1954 | El **Batallón Colombia** combate en la Guerra de Corea. Colombia fue el **único país latinoamericano que envió tropas de tierra**. Las cifras de bajas varían según la fuente (unos 140 muertos), así que en la web se usan solo con fuente oficial. | D | Ministerio de Asuntos de Patriotas y Veteranos de Corea (mpva.go.kr); unc.mil; Cancillería | S |
| 1962 | El **10 de marzo**, Colombia y la República de Corea establecen relaciones diplomáticas. | D | cancilleria.gov.co (República de Corea) | S |
| 1964 | El Taekwondo llega a Colombia. Una fuente menciona al maestro coreano **Sahn Young Han**, con clases en Bogotá y Medellín. **Es una sola fuente divulgativa: no se publica sin confirmación.** | D (llegada en los 60) / NV (nombre y año) | revistas.poligran.edu.co (Polideportes) | NV |
| 1978 | Se crea la Federación Colombiana de Taekwondo. Fuente única. | por confirmar | Polideportes | NV |
| 2017 | El Club IN NAE DO obtiene personería jurídica (Res. 585 del 28-nov-2017). | D | `club.ts` | V |

`TODO(club)`: ¿los maestros saben quién trajo el Taekwondo a Bogotá, o de qué maestro coreano viene el linaje del club en Colombia? Ese es el eslabón que vuelve personal la historia. Se registra en video o audio, con permiso.

---

## 3. Figuras históricas: quién puede aparecer y cómo

| Figura | Por qué importa | Cómo se cuenta | ¿Imagen? |
|---|---|---|---|
| Rey **Jeongjo** (r. 1776–1800) | Encargó el *Muyedobotongji* | Como mecenas de un manual militar | Su retrato oficial no se conservó. **No se ilustra su rostro**: se usa el libro |
| **Yi Deok-mu**, **Pak Je-ga**, **Baek Dong-su** | Compiladores del manual | Por nombre, con fechas | No hay retratos fiables. Se usan los grabados del libro |
| **Kim Hong-do** | Pintó el ssireum | Como el ojo que documentó su época | Su pintura (dominio público, ver ASSETS) |
| **Song Deok-gi** | Guardián del taekkyeon | Figura de **perseverancia** real y no polémica: sostuvo un arte casi extinto | Las fotos del siglo XX tienen derechos: solo con licencia |
| **Lee Won-kuk**, **Hwang Kee**, **Yoon Byung-in**, **Lee Nam-suk** | Fundadores de kwans | Yoon y Lee Nam-suk, por el linaje Chang Moo Kwan del club | Fotos con derechos: solo con licencia o sin imagen |
| **Choi Hong-hi** | Fundador de la ITF y figura del nombre "Taekwondo" | Con neutralidad, como hecho histórico | Sin imagen |
| **Choi Yong-sul** | Fundador del Hapkido | Con la discusión sobre su formación | Fotos con derechos |

**Regla.** No se dibujan "retratos" inventados de personas reales. Eso incluye pedirle a un ilustrador que imagine el rostro de Jeongjo o de Baek Dong-su: sería ficción presentada como historia.

---

## 4. Cultura material: lo que da forma al lenguaje visual

| Elemento | Qué es | Uso posible | Fuente | Verif. |
|---|---|---|---|---|
| **Hanji** 한지 | Papel tradicional de fibra de morera (*dak*). La UNESCO tenía en evaluación su inscripción en la Lista Representativa: el órgano evaluador la recomendó y la decisión se esperaba en la sesión 21 del Comité (Xiamen, 30-nov a 5-dic-2026). **Antes de mencionarlo, confirmar en ich.unesco.org si quedó inscrito.** | Textura de fondo, metáfora de "lo que guarda" | Korea Herald; Korea Times; korea.net | S |
| **Meok** 먹 | Barra de tinta de hollín que se frota con agua sobre la piedra (*byeoru*) | Negro cálido, tinta que se diluye | Conocimiento general; falta fuente específica | NV |
| **Seoye** 서예 | Caligrafía coreana | Trazo de pincel; el `TintaSol` actual ya usa *Nanum Brush Script* (OFL) | DESIGN_SYSTEM §15 | V |
| **Taegeuk** 태극 | Símbolo del equilibrio (rojo y azul) de la bandera y del logo del club | Ya es la paleta del sitio | DESIGN_SYSTEM §2 | V |
| **Palgwae** 팔괘 / trigramas | Base simbólica de las formas Taegeuk | Numerar los capítulos de la historia con trigramas, con su significado | Wikipedia "Taegeuk (taekwondo)" | S |
| **Obangsaek** 오방색 | Cinco colores tradicionales (azul, rojo, amarillo, blanco, negro) | **No se adopta como paleta**: chocaría con la del logo. Sirve como referencia cultural | — | NV |
| **Dojang** 도장 · **Dobok** 도복 | El lugar y el uniforme | Ya están en el glosario | `src/data/glosario.ts` | V |

---

## 5. Lo que NO se cuenta (lista de mitos)

1. "El Taekwondo tiene 2.000 años." Los kwan nacen en los años 40, y el nombre en 1955.
2. "Los Hwarang practicaban Taekwondo."
3. "Los murales de Goguryeo muestran Taekwondo."
4. "El Taekwondo viene del taekkyeon" como afirmación técnica.
5. "Choi Yong-sul fue alumno principal de Takeda Sōkaku" como hecho.
6. "El Taekwondo llegó a Colombia con los veteranos de la Guerra de Corea." No hay documento que lo diga.
7. Cualquier cifra de practicantes ("80 millones", "200 millones") sin fuente primaria.
8. Que el karate fue "influencia menor". Es la base documentada, y decirlo no le quita nada al Taekwondo: muestra cómo Corea lo hizo propio.

**El tono.** La historia honesta es **mejor historia**: un pueblo que, al salir de la ocupación, toma lo que aprendió, lo transforma y lo convierte en el deporte olímpico que hoy se practica en Engativá. Esa es la perseverancia del nombre.

---

## 6. Preguntas para los maestros (entrevista de 30 min, grabada con permiso)

1. ¿El club se identifica como Kukkiwon? ¿Qué papel tienen Chang Moo Kwan y GTTF en lo que se enseña?
2. ¿Quién fue su maestro y quién fue el maestro de su maestro? Es la cadena hasta Corea.
3. ¿Cómo llegó el Taekwondo a su historia personal en Bogotá?
4. ¿Qué valores enseñan en *Estructura Vital*? ¿Con qué palabras?
5. En Hapkido, ¿qué rama siguen y cómo cuentan el origen a sus alumnos?
6. ¿Tienen fotos, certificados o documentos antiguos que el club pueda mostrar? Serían el archivo propio, más valioso que cualquier archivo coreano.
7. ¿Qué parte de esta historia les parece imprescindible y cuál les incomoda?

---

## 7. Fuentes de esta investigación

Consultadas el 2026-12-03. Registradas también en `SOURCES.md` §9.

| Fuente | Qué aporta | Verif. |
|---|---|---|
| https://ich.unesco.org/en/RL/taekkyeon-a-traditional-korean-martial-art-00452 | Taekkyeon en la Lista Representativa (2011) | S |
| https://ich.unesco.org/en/decisions/6.COM/13.44 | Decisión de inscripción del taekkyeon | S |
| https://www.worldhistory.org/article/966 | Tumbas de Goguryeo | S |
| https://www.guri.go.kr/gbv/contents.do?key=1632 | Murales de Gakjeochong (ssireum) y Muyongchong | S |
| https://encykorea.aks.ac.kr/Article/E0014857 | *Daekwaedo* (1846): ssireum y taekkyeon, atribución | S |
| https://en.wikipedia.org/wiki/Danwon_pungsokdo_cheop | Álbum de Kim Hong-do, Tesoro Nacional 527 | S |
| https://www.metmuseum.org/essays/work-and-leisure-eighteenth-century-genre-painting-in-korea | Pintura de género del s. XVIII | S |
| https://Www.Wikipedia.org/wiki/Gwonbeop | Gwonbeop y su origen chino | S |
| https://en.wikipedia.com/wiki/Baek_Dong-soo | Baek Dong-su | S |
| https://www.koreajoongangdaily.com/lifestyle/ancient-martial-arts-protected-kingdom-with-grace/10008281 | Muyedobotongji | S |
| https://www.asiae.co.kr/en/article/2023042507104456411 | Muyedobotongji en la Memoria del Mundo (Corea del Norte) | NV |
| https://www.redalyc.org/pdf/6639/663972805013.pdf | *Acta Periodica Duellatorum*: autenticidad del Muyedobotongji | S |
| https://accesson.kr/kj/assets/pdf/8355/journal-54-2-150.pdf | Moenig, Cho y Kwak (2014), *Korea Journal* 54(2): raíces en el karate | S |
| https://accesson.kr/kj/assets/pdf/8394/journal-56-1-61.pdf | *Korea Journal* 56(1): tradición inventada | S |
| https://asiandynamics.ku.dk/english/calendar/archive/taekwondo/ | "The Invention of Taekwondo Tradition" | S |
| https://orca.cardiff.ac.uk/119237/1/Bennington%20bookreview.pdf | Reseña académica: taekkyeon, Gillis y la época de Park Chung-hee | S |
| https://www.muse.jhu.edu/article/804577 | Moenig y Kim: Hwarang como invención de la tradición | S |
| https://en.wikipedia.org/wiki/Chung_Do_Kwan | Chung Do Kwan, 1944 | S |
| https://en.wikipedia.org/wiki/Chang_Moo_Kwan | Chang Moo Kwan: Yoon Byung-in y Lee Nam-suk | S |
| https://en.wikipedia.org/wiki/Son_Duk-sung | Disputa por el nombre "Taekwondo" | S |
| https://www.britannica.com/sports/tae-kwon-do | Nombre de 1955 | S |
| https://theme.archives.go.kr/next/chronology/searchArchive.do?page=389 | Kukkiwon: 30-nov-1972 | S |
| https://artsandculture.google.com/story/zwVhIBmx61E0Jg | Kukkiwon: historia (Google Arts & Culture) | S |
| https://en.wikipedia.org/wiki/World_Taekwondo | WTF 1973; WT 2017 | S |
| https://www.koreatimes.co.kr/sports/20180402/taekwondo-is-koreas-national-martial-art-now-by-law | Ley de 2018 | S |
| https://en.wikipedia.org/wiki/Taegeuk_Il_Jang | Taegeuk y trigramas; Palgwae hasta 1971 | S |
| https://itf-tkd.org/wp-content/uploads/2025/05/itf-brandbook-2025-26may-2025.pdf | Principios de la ITF | S |
| https://en.wikipedia.org/wiki/Choi_Yong-sool | Hapkido: Choi Yong-sul y la discusión sobre Takeda | S |
| https://en.wikipedia.org/wiki/Seo_Bok-seob | Daegu, 1948 | S |
| https://en.wikipedia.org/wiki/Ji_Han-jae | Asociación Coreana de Hapkido, 1965 | S |
| https://www.mpva.go.kr/english/contents.do?key=1380 | Colombia en la Guerra de Corea (gobierno coreano) | S |
| https://www.unc.mil/Organization/Contributors/Columbia | Comando de la ONU: aporte de Colombia | S |
| https://cancilleria.gov.co/politica-exterior/asuntos-bilaterales/asia/republica-de-corea | Relaciones diplomáticas desde el 10-mar-1962 | S |
| https://revistas.poligran.edu.co/index.php/libros/article/download/2464/2342/6037 | Llegada del TKD a Colombia (1964) y Federación (1978) | NV |
| https://www.koreaherald.com/article/10927317 | Hanji: recomendación de UNESCO, 2026 | S |
| https://www.korea.net/NewsFocus/Culture/view?articleId=302320 | Hanji | S |
