/**
 * Suma los resultados de la prueba de árbol (/prueba-de-uso/) que la gente envió por WhatsApp.
 *
 * Uso: exporta el chat o copia los mensajes a un archivo de texto, fuera del repo, y corre
 *   node scripts/resultados-arbol.ts ruta/al/chat.txt
 * Imprime una tabla en Markdown para docs/research/RESULTADOS_PRUEBAS.md.
 *
 * Solo lee los bloques que empiezan con "Prueba de árbol IN NAE DO": ignora nombres, números y lo demás del chat,
 * y no los imprime. Aun así, el chat exportado tiene datos personales: no lo guardes en el repo.
 */
import { readFileSync } from 'node:fs';
import { decodificar, resumir, VERSION } from '../src/lib/arbol.ts';

const archivo = process.argv[2];
if (!archivo) {
  console.error('Uso: node scripts/resultados-arbol.ts ruta/al/chat.txt');
  process.exit(1);
}

const personas = decodificar(readFileSync(archivo, 'utf8'));
if (personas.length === 0) {
  console.error('No encontré resultados. Cada uno empieza con "Prueba de árbol IN NAE DO".');
  process.exit(1);
}

const porGrupo = Object.entries(
  personas.reduce<Record<string, number>>((acc, p) => ({ ...acc, [p.grupo]: (acc[p.grupo] ?? 0) + 1 }), {}),
)
  .map(([g, n]) => `${g}: ${n}`)
  .join(' · ');

/** Meta del protocolo (PRUEBAS_CON_USUARIOS §3): 80 % o más acierta en el primer clic. Aquí también se exige el destino. */
const META = 80;

console.log(`### Prueba de árbol ${VERSION}: ${personas.length} personas (${porGrupo})\n`);
console.log('| Tarea | Personas | Destino correcto | Primer clic correcto | Sin vueltas | Mediana | ¿Cumple? |');
console.log('|---|---:|---:|---:|---:|---:|---|');
for (const r of resumir(personas)) {
  const cumple = r.personas === 0 ? 'sin datos' : r.primerClic >= META && r.destino >= META ? 'sí' : '**no**';
  console.log(`| ${r.n}. ${r.texto} | ${r.personas} | ${r.destino} % | ${r.primerClic} % | ${r.directo} % | ${r.medianaSegundos} s | ${cumple} |`);
}
if (personas.length < 5) console.log(`\n> Ojo: con menos de 5 personas los porcentajes no dicen mucho.`);
