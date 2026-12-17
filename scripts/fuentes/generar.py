"""
Fuentes del sitio recortadas a lo que se usa (fase 9, rendimiento).

Por qué: las tres familias llegaban como variables completas (Big Shoulders 36 KB, Schibsted 47 KB, Newsreader 58 KB)
y se descargan antes de que pinte la foto principal. En el simulador de Lighthouse eso deja el LCP de /taekwondo/ y
/clase-de-prueba/ por encima de 2,0 s. Lo que se usa se midió con Playwright en todas las páginas (2026-12-04):
- Big Shoulders Display: pesos 400, 800 y 900 → se deja el eje 400–900.
- Schibsted Grotesk: pesos 400 a 700 → eje 400–700. Su cursiva (solo en <em> de términos como *dan*) sigue sintetizada:
  una cursiva real sumaría una descarga a /taekwondo/.
- Newsreader: solo peso 400, redonda y cursiva → dos archivos fijos. Hasta ahora la cursiva era falsa (inclinada por
  el navegador); ahora es la real.
Caracteres: latín básico, Latin-1 (español), vocales con macrón y breve de la romanización (Aikidō, McCune-Reischauer),
comillas, rayas, flechas y ≤ ≥ ≈. El coreano usa la fuente del sistema (--font-korean).

Origen: los paquetes @fontsource-variable (SIL OFL 1.1, sin nombres reservados). Licencias junto a los archivos.

Uso, en un entorno aparte con fonttools 4.60.1 y brotli 1.1.0:
    python -I scripts/fuentes/generar.py
Si cambia un peso o aparece un carácter nuevo, se ajusta aquí y se vuelve a correr.
"""
from pathlib import Path

from fontTools import subset
from fontTools.ttLib import TTFont
from fontTools.varLib.instancer import instantiateVariableFont

RAIZ = Path(__file__).resolve().parents[2]
FONTSOURCE = RAIZ / "node_modules/@fontsource-variable"
DESTINO = RAIZ / "src/assets/fonts"

UNICODES = sorted(
    set(range(0x20, 0x7F))
    | set(range(0xA0, 0x100))
    # Macrón y breve: ā ē ī ō ū y ŏ ŭ (mayúsculas y minúsculas).
    | {0x100, 0x101, 0x112, 0x113, 0x12A, 0x12B, 0x14C, 0x14D, 0x16A, 0x16B, 0x14E, 0x14F, 0x16C, 0x16D}
    | {0x152, 0x153, 0x2013, 0x2014, 0x2018, 0x2019, 0x201A, 0x201C, 0x201D, 0x201E, 0x2022, 0x2026}
    | {0x2039, 0x203A, 0x20AC, 0x2122, 0x2190, 0x2191, 0x2192, 0x2193, 0x2212, 0x2248, 0x2264, 0x2265}
)

# (paquete, archivo de origen, salida, eje de peso: rango o valor fijo)
FUENTES = [
    ("big-shoulders-display", "big-shoulders-display-latin-wght-normal", "big-shoulders-display", (400, 900)),
    ("schibsted-grotesk", "schibsted-grotesk-latin-wght-normal", "schibsted-grotesk", (400, 700)),
    ("newsreader", "newsreader-latin-wght-normal", "newsreader-400-normal", 400),
    ("newsreader", "newsreader-latin-wght-italic", "newsreader-400-italic", 400),
]


def opciones() -> subset.Options:
    o = subset.Options()
    o.flavor = "woff2"
    o.layout_features = ["*"]
    o.name_IDs = ["*"]
    o.notdef_outline = True
    return o


for paquete, origen, salida, peso in FUENTES:
    # Sin recalcular la fecha interna: la misma entrada da los mismos bytes, y volver a correr no ensucia el repo.
    fuente = TTFont(FONTSOURCE / paquete / "files" / f"{origen}.woff2", recalcTimestamp=False)
    recorte = subset.Subsetter(opciones())
    recorte.populate(unicodes=UNICODES)
    recorte.subset(fuente)  # primero los caracteres: el instanciador falla con glifos que el recorte ya quitó
    fuente = instantiateVariableFont(fuente, {"wght": peso})
    archivo = DESTINO / f"{salida}.woff2"
    subset.save_font(fuente, archivo, opciones())
    antes = (FONTSOURCE / paquete / "files" / f"{origen}.woff2").stat().st_size / 1024
    print(f"{archivo.relative_to(RAIZ)}: {antes:.1f} → {archivo.stat().st_size / 1024:.1f} KB")

# Lo que cubre cada archivo, para la prueba que vigila que el sitio no se salga del recorte (tests/fuentes.spec.ts).
import json

pesos = {"Big Shoulders Display": [400, 900], "Schibsted Grotesk": [400, 700], "Newsreader": [400, 400]}
(DESTINO / "cobertura.json").write_text(
    json.dumps({"caracteres": "".join(chr(u) for u in UNICODES), "pesos": pesos}, ensure_ascii=False, indent=2) + "\n",
    encoding="utf-8",
)

for paquete in sorted({f[0] for f in FUENTES}):
    (DESTINO / f"{paquete}-OFL.txt").write_bytes((FONTSOURCE / paquete / "LICENSE").read_bytes())
