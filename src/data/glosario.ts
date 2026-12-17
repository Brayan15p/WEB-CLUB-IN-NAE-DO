/**
 * Glosario del dojang (checklist de Fase 0 #35; SEO_GEO_AEO_STRATEGY §8: activos citables).
 *
 * Son términos de uso general en el Taekwondo y el Hapkido, no datos institucionales del club.
 * Las definiciones siguen el uso común y la terminología de Kukkiwon. Romanización: sistema revisado
 * del coreano; entre paréntesis, la forma que más se ve escrita en Colombia.
 *
 * TODO(club): que un maestro revise el glosario completo (cómo se dice y se usa cada término en
 * IN NAE DO) y luego cambiar REVISADO_POR_MAESTRO a true. Mientras tanto, la página se publica con una
 * nota visible que lo aclara.
 */
export const REVISADO_POR_MAESTRO = false;

export type Termino = {
  /** Identificador estable para el ancla (#id) y el schema. */
  id: string;
  ko: string;
  rom: string;
  /** Forma escrita más común, si difiere de la romanización revisada. */
  variante?: string;
  es: string;
  definicion: string;
  /** Página del sitio donde el término se ve en contexto. */
  enlace?: { href: string; texto: string };
};

export type Grupo = { id: string; titulo: string; terminos: Termino[] };

export const glosario: Grupo[] = [
  {
    id: 'el-camino',
    titulo: 'El nombre y el camino',
    terminos: [
      {
        id: 'in-nae',
        ko: '인내',
        rom: 'in-nae',
        es: 'Perseverancia',
        definicion: 'Paciencia y perseverancia: sostener el esfuerzo cuando cuesta. Es la primera parte del nombre del club.',
        enlace: { href: '/el-club/', texto: 'Qué significa IN NAE DO' },
      },
      {
        id: 'do',
        ko: '도',
        rom: 'do',
        es: 'Camino',
        definicion:
          'Camino. En las artes marciales coreanas nombra la práctica como forma de vida, no solo como técnica. Cierra las palabras taekwondo, hapkido e in nae do.',
      },
      {
        id: 'in-nae-do',
        ko: '인내도',
        rom: 'in-nae-do',
        es: 'Camino de la perseverancia',
        definicion: 'El nombre del club: 인내 (perseverancia) y 도 (camino).',
        enlace: { href: '/el-club/', texto: 'Filosofía e historia' },
      },
      {
        id: 'ye-ui',
        ko: '예의',
        rom: 'ye-ui',
        es: 'Cortesía',
        definicion: 'Cortesía y respeto en el trato. En el dojang se expresa con el saludo, la puntualidad y el cuidado del compañero.',
      },
    ],
  },
  {
    id: 'las-artes',
    titulo: 'Las artes',
    terminos: [
      {
        id: 'taekwondo',
        ko: '태권도',
        rom: 'taekwondo',
        es: 'Taekwondo',
        definicion:
          'Arte marcial coreano: 태 (tae, el pie), 권 (kwon, el puño) y 도 (do, el camino). Se conoce por sus patadas y es deporte olímpico desde Sídney 2000.',
        enlace: { href: '/taekwondo/', texto: 'Taekwondo en IN NAE DO' },
      },
      {
        id: 'hapkido',
        ko: '합기도',
        rom: 'hapkido',
        es: 'Hapkido',
        definicion:
          'Arte marcial coreano de defensa personal: 합 (hap, unión), 기 (ki, energía) y 도 (do, camino). Usa luxaciones, proyecciones y caídas, y aprovecha la fuerza del oponente en lugar de oponerse a ella.',
        enlace: { href: '/hapkido/', texto: 'Hapkido en IN NAE DO' },
      },
      {
        id: 'hosinsul',
        ko: '호신술',
        rom: 'hosinsul',
        es: 'Defensa personal',
        definicion: 'Técnicas para protegerse ante una agresión real: soltarse de un agarre, evitar un golpe y salir del peligro.',
        enlace: { href: '/defensa-personal/', texto: 'Defensa personal' },
      },
      {
        id: 'kukkiwon',
        ko: '국기원',
        rom: 'Kukkiwon',
        es: 'Sede mundial del Taekwondo',
        definicion: 'Institución en Seúl que define la técnica del Taekwondo y emite los certificados de cinturón negro (Dan y Poom) reconocidos en todo el mundo.',
        enlace: { href: '/maestros/', texto: 'Grados de nuestros maestros' },
      },
    ],
  },
  {
    id: 'el-lugar',
    titulo: 'El lugar y las personas',
    terminos: [
      {
        id: 'dojang',
        ko: '도장',
        rom: 'dojang',
        es: 'Lugar de entrenamiento',
        definicion: 'Literalmente, «el lugar del camino». Es la sala donde se entrena y se aprende; se entra y se sale con un saludo.',
        enlace: { href: '/sede/', texto: 'Cómo llegar a nuestro dojang' },
      },
      {
        id: 'sabeomnim',
        ko: '사범님',
        rom: 'sabeomnim',
        variante: 'sabom nim',
        es: 'Maestro, maestra',
        definicion: 'Quien enseña en el dojang. 사범 (sabeom) es el maestro instructor y 님 (nim) añade el trato de respeto.',
        enlace: { href: '/maestros/', texto: 'Nuestros maestros' },
      },
      {
        id: 'dobok',
        ko: '도복',
        rom: 'dobok',
        es: 'Uniforme',
        definicion: 'El uniforme de entrenamiento. Se lleva limpio y completo, con el cinturón del grado de cada quien.',
      },
      {
        id: 'tti',
        ko: '띠',
        rom: 'tti',
        es: 'Cinturón',
        definicion: 'El cinturón. Su color indica el grado y el camino recorrido.',
      },
    ],
  },
  {
    id: 'los-grados',
    titulo: 'Los grados',
    terminos: [
      {
        id: 'geup',
        ko: '급',
        rom: 'geup',
        variante: 'gup',
        es: 'Grado de color',
        definicion: 'Los grados antes del cinturón negro. Se cuentan hacia atrás: el número baja a medida que se avanza.',
      },
      {
        id: 'dan',
        ko: '단',
        rom: 'dan',
        es: 'Grado de cinturón negro',
        definicion: 'Los grados de cinturón negro, desde el 1.º Dan. En Taekwondo, Kukkiwon los otorga a partir de los 15 años.',
        enlace: { href: '/maestros/', texto: 'Grados de nuestros maestros' },
      },
      {
        id: 'poom',
        ko: '품',
        rom: 'poom',
        es: 'Cinturón negro infantil',
        definicion: 'El grado de cinturón negro para menores de 15 años en Taekwondo. Al cumplir esa edad se puede convertir en Dan.',
      },
      {
        id: 'simsa',
        ko: '심사',
        rom: 'simsa',
        es: 'Examen de grado',
        definicion: 'El examen para subir de grado: ante los maestros se demuestra la técnica, las formas y la actitud.',
      },
      {
        id: 'jeungseo',
        ko: '증서',
        rom: 'jeungseo',
        es: 'Certificado',
        definicion: 'El documento que registra cada grado obtenido.',
      },
    ],
  },
  {
    id: 'la-practica',
    titulo: 'La práctica',
    terminos: [
      {
        id: 'poomsae',
        ko: '품새',
        rom: 'poomsae',
        es: 'Formas',
        definicion: 'Secuencias fijas de técnicas contra oponentes imaginarios. Se practican para la precisión, el equilibrio y la memoria del cuerpo.',
        enlace: { href: '/taekwondo/', texto: 'Taekwondo' },
      },
      {
        id: 'taegeuk',
        ko: '태극',
        rom: 'taegeuk',
        es: 'Equilibrio de opuestos',
        definicion:
          'El símbolo rojo y azul del centro de la bandera de Corea: el equilibrio de fuerzas opuestas. También da nombre a las ocho formas básicas del Taekwondo.',
      },
      {
        id: 'gyeorugi',
        ko: '겨루기',
        rom: 'gyeorugi',
        variante: 'kyorugi',
        es: 'Combate',
        definicion: 'El combate entre dos personas, con reglas y protecciones.',
        enlace: { href: '/taekwondo/', texto: 'Taekwondo' },
      },
      {
        id: 'nakbeop',
        ko: '낙법',
        rom: 'nakbeop',
        es: 'Caídas',
        definicion: 'Técnicas para caer sin hacerse daño. Son la base para practicar proyecciones con seguridad.',
        enlace: { href: '/hapkido/', texto: 'Hapkido' },
      },
      {
        id: 'kihap',
        ko: '기합',
        rom: 'kihap',
        es: 'Grito de energía',
        definicion: 'El grito corto que acompaña una técnica: une la respiración, la fuerza y la concentración.',
      },
    ],
  },
  {
    id: 'las-voces',
    titulo: 'Las voces de la clase',
    terminos: [
      {
        id: 'gyeongnye',
        ko: '경례',
        rom: 'gyeongnye',
        variante: 'kyungye',
        es: 'Saludo',
        definicion: 'La reverencia al entrar y salir del dojang, y ante el maestro y el compañero.',
      },
      {
        id: 'charyeot',
        ko: '차렷',
        rom: 'charyeot',
        variante: 'charyot',
        es: '¡Atención!',
        definicion: 'La voz para ponerse firmes: pies juntos, brazos a los lados, mirada al frente.',
      },
      {
        id: 'junbi',
        ko: '준비',
        rom: 'junbi',
        es: '¡Listos!',
        definicion: 'La voz para tomar la posición de preparación antes de empezar.',
      },
      {
        id: 'sijak',
        ko: '시작',
        rom: 'sijak',
        es: '¡Empiecen!',
        definicion: 'La voz para comenzar el ejercicio, la forma o el combate.',
      },
    ],
  },
];
