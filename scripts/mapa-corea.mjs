// Genera src/data/mapa-corea.ts: la costa y las fronteras de la península de Corea en trazos SVG.
//
// Datos: Natural Earth 1:10 m (dominio público, https://www.naturalearthdata.com/about/terms-of-use/).
// Se ejecuta una sola vez, a mano, cuando cambie el diseño del mapa. No es parte del build ni añade dependencias:
//
//   curl -LO https://raw.githubusercontent.com/nvkelso/natural-earth-vector/master/geojson/ne_10m_coastline.geojson
//   curl -LO https://raw.githubusercontent.com/nvkelso/natural-earth-vector/master/geojson/ne_10m_admin_0_boundary_lines_land.geojson
//   node scripts/mapa-corea.mjs ne_10m_coastline.geojson ne_10m_admin_0_boundary_lines_land.geojson
//
// Proyección equirrectangular con corrección de latitud media (suficiente para una región de 10°).
import { readFileSync, writeFileSync } from 'node:fs';

const [costaGeo, fronterasGeo] = process.argv.slice(2);
if (!costaGeo || !fronterasGeo) throw new Error('Uso: node scripts/mapa-corea.mjs <coastline.geojson> <boundary_lines_land.geojson>');

// Encuadre: península, Jeju, Ulleungdo y la orilla norte del Yalu (Ji'an, tumbas de Goguryeo).
const LON_MIN = 124.0;
const LON_MAX = 131.0;
const LAT_MIN = 33.0;
const LAT_MAX = 43.1;
const ESCALA = 48; // px por grado de latitud
const COS = Math.cos((38 * Math.PI) / 180);
const TOLERANCIA = 0.6; // px, Douglas-Peucker
const ISLA_MINIMA = 5; // px: islas más pequeñas no se dibujan

const ancho = Math.round((LON_MAX - LON_MIN) * COS * ESCALA);
const alto = Math.round((LAT_MAX - LAT_MIN) * ESCALA);
const proyectar = ([lon, lat]) => [(lon - LON_MIN) * COS * ESCALA, (LAT_MAX - lat) * ESCALA];

// Costas de los vecinos que caen en el encuadre: no se dibujan para no mostrar fragmentos sin nombre.
function esCoreana([lon, lat]) {
  if (lon < LON_MIN || lon > LON_MAX || lat < LAT_MIN || lat > LAT_MAX) return false;
  if (lon > 129.15 && lon < 129.55 && lat > 34.0 && lat < 34.75) return false; // Tsushima (Japón)
  if (lon > 129.5 && lat < 34.5) return false; // Kyushu (Japón)
  if (lon > 128.3 && lat < 33.75) return false; // islas Goto e Iki (Japón)
  if (lon < 124.4 && lat > 39.75) return false; // costa china al oeste del Yalu
  if (lon > 130.65 && lat > 42.25) return false; // costa rusa
  return true;
}

function douglasPeucker(puntos, tol) {
  if (puntos.length < 3) return puntos;
  const [a, b] = [puntos[0], puntos[puntos.length - 1]];
  const dx = b[0] - a[0];
  const dy = b[1] - a[1];
  const largo = Math.hypot(dx, dy);
  let max = 0;
  let idx = 0;
  for (let i = 1; i < puntos.length - 1; i++) {
    const p = puntos[i];
    // En un anillo cerrado (isla) el primer y el último punto coinciden: se mide la distancia a ese punto.
    const d = largo === 0 ? Math.hypot(p[0] - a[0], p[1] - a[1]) : Math.abs(dy * p[0] - dx * p[1] + b[0] * a[1] - b[1] * a[0]) / largo;
    if (d > max) [max, idx] = [d, i];
  }
  if (max <= tol) return [a, b];
  return [...douglasPeucker(puntos.slice(0, idx + 1), tol).slice(0, -1), ...douglasPeucker(puntos.slice(idx), tol)];
}

const lineas = (geo) =>
  geo.features.flatMap((f) => {
    const g = f.geometry;
    const partes = g.type === 'LineString' ? [g.coordinates] : g.type === 'MultiLineString' ? g.coordinates : [];
    return partes.map((coords) => ({ props: f.properties, coords }));
  });

function aTrazo(tramos, { soloGrandes = false } = {}) {
  return tramos
    .map((t) => douglasPeucker(t.map(proyectar), TOLERANCIA))
    .filter((t) => {
      if (!soloGrandes) return true;
      const xs = t.map((p) => p[0]);
      const ys = t.map((p) => p[1]);
      return Math.hypot(Math.max(...xs) - Math.min(...xs), Math.max(...ys) - Math.min(...ys)) >= ISLA_MINIMA;
    })
    .map((t) => 'M' + t.map(([x, y]) => `${x.toFixed(1)} ${y.toFixed(1)}`).join('L'))
    .join('');
}

// Costa: se parte cada línea donde sale de Corea.
const tramosCosta = [];
for (const { coords } of lineas(JSON.parse(readFileSync(costaGeo, 'utf8')))) {
  let actual = [];
  for (const p of coords) {
    if (esCoreana(p)) actual.push(p);
    else {
      if (actual.length > 1) tramosCosta.push(actual);
      actual = [];
    }
  }
  if (actual.length > 1) tramosCosta.push(actual);
}

const fronteras = lineas(JSON.parse(readFileSync(fronterasGeo, 'utf8')));
const demarcacion = fronteras.filter((l) => l.props.NAME === 'Military Demarcation Line 1953').map((l) => l.coords);
const norte = fronteras
  .filter((l) => l.props.ADM0_A3_L === 'PRK' && ['CHN', 'RUS'].includes(l.props.ADM0_A3_R))
  .map((l) => l.coords);

const salida = `// Generado por scripts/mapa-corea.mjs. No editar a mano.
// Datos: Natural Earth 1:10 m, dominio público ("Made with Natural Earth"): https://www.naturalearthdata.com/

export const MAPA = { ancho: ${ancho}, alto: ${alto} } as const;

/** Costa de la península, Jeju y las islas mayores. */
export const COSTA = '${aTrazo(tramosCosta, { soloGrandes: true })}';

/** Fronteras del norte con China (Yalu) y Rusia (Tumen). */
export const FRONTERA_NORTE = '${aTrazo(norte)}';

/** Línea de demarcación militar de 1953 entre las dos Coreas. */
export const DEMARCACION = '${aTrazo(demarcacion)}';

/** Proyecta [longitud, latitud] a coordenadas del SVG (la misma proyección que generó los trazos). */
export function proyectar(lon: number, lat: number): [number, number] {
  const x = (lon - ${LON_MIN}) * ${COS.toFixed(6)} * ${ESCALA};
  const y = (${LAT_MAX} - lat) * ${ESCALA};
  return [Math.round(x * 10) / 10, Math.round(y * 10) / 10];
}
`;
writeFileSync('src/data/mapa-corea.ts', salida);
console.log(`src/data/mapa-corea.ts: ${ancho}×${alto}, ${(salida.length / 1024).toFixed(1)} KB`);
