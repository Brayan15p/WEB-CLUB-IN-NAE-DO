# Living Ink: sistema de movimiento de tinta

**Fecha:** 2026-12-03 · **Estado:** PROPUESTA (fase 1). **Base:** `DESIGN_SYSTEM.md` §8 (tokens de movimiento) y §15 a §17 (componentes de tinta que ya existen).

La tinta que se mueve es la firma de "The Art of Perseverance". Este documento la convierte en un sistema: **pocas piezas, con reglas, medibles y accesibles.**

---

## 1. Principios

1. **Cada movimiento de tinta tiene un significado:**
   - un trazo es *camino recorrido*;
   - un sello es *compromiso*;
   - una mancha que se abre es *algo que se revela*.

   Si no significa nada, no se anima.
2. **Una vez, no en bucle.** La tinta se pinta una vez y se queda. No hay animaciones infinitas, que distraen e incumplen WCAG 2.2.2 si duran más de 5 s.
3. **Lo que hace el usuario manda.** Los trazos largos avanzan **con el scroll** del usuario (línea de tiempo de scroll), no con un reloj. Nunca se secuestra el scroll.
4. **El estado final siempre es legible.** Sin soporte, sin JS o con movimiento reducido, se ve la tinta ya pintada.
5. **Solo propiedades baratas.** Se animan `transform`, `opacity`, `stroke-dashoffset`, `clip-path` y `mask-position`. Nunca filtros SVG animados (`feTurbulence`, `feDisplacementMap`), `width`/`height` ni sombras.

---

## 2. Las cinco primitivas

| Primitiva | Qué es | Significado | Técnica | Ya existe en |
|---|---|---|---|---|
| **Trazo** 획 | Una línea de pincel que se dibuja | Camino, progreso | `<path>` SVG con `stroke-dasharray`/`stroke-dashoffset`. Para el ancho variable del pincel, la forma rellena se revela con una **máscara** que sigue el trazo | `TintaSol` (pintado de arriba abajo), barra de progreso del header |
| **Sello** 도장 | Un sello rojo que se estampa | Compromiso, fecha clave, firma | `scale(1.08)` → `1` y `opacity` 0 → 1 con `--ease-strike`; sin rebote | `PageHeader` |
| **Revelado** | La imagen aparece desde una pincelada | Pasar del archivo al presente | `mask-image` con una pincelada escaneada (PNG/AVIF en escala de grises, ≤ 12 KB) y `mask-position` animado | Nuevo; el corte diagonal de la portada es pariente |
| **Mancha** 번짐 | La tinta se expande en el papel | Algo nace: un capítulo, una idea | `clip-path: circle()` de 0 a 75 % sobre una mancha **estática** (SVG o imagen). La expansión la hace el clip, no un filtro | Nuevo |
| **Respiración** | Un objeto que entra y se asienta | Calma antes del golpe | `translate` de 12 px y `opacity`, con `--ease-settle` | `.reveal` y el título por líneas |

**Fuera del sistema:** partículas, cursores de pincel personalizados, tinta que "sigue al mouse", humo, salpicaduras en bucle y animaciones de personas, que sin video real del club no se hacen (§17).

---

## 3. Duraciones y curvas

El brief proponía tiempos más largos. Se ajustan a la regla del sistema: **las entradas no pasan de 600 ms**. La única excepción son los trazos ligados al scroll, porque su duración la decide el usuario.

| Token nuevo | Valor | Uso | Relación con DESIGN_SYSTEM §8 |
|---|---|---|---|
| `--ink-stamp` | 220 ms | Sello | Entre `--dur-fast` y `--dur-base` |
| `--ink-reveal` | 480 ms | Revelado y mancha | Menor que `--dur-slow` |
| `--ink-stroke-short` | 600 ms | Trazo corto disparado al entrar a la vista (subrayado, firma) | Igual a `--dur-slow` |
| `--ink-stroke-scroll` | ligado al scroll | Línea del camino (dirección C), `TintaSol` | `animation-timeline: view()` o `scroll()` |
| `--ease-brush` | `cubic-bezier(.12,.75,.25,1)` | El pincel arranca con fuerza y frena al final, como un trazo real | Más pronunciado que `--ease-strike` |
| `--ease-stamp` | `cubic-bezier(.3,1.3,.5,1)` (sobreimpulso mínimo, ~2 %) | Sello | Único caso con sobreimpulso; sin rebote visible |

**Escalonado.** Entre elementos de un grupo hay como máximo 60 ms, y un grupo dura en total menos de 900 ms.

---

## 4. Cómo se dispara

| Disparador | Para qué | Implementación |
|---|---|---|
| Scroll (línea de tiempo) | Trazos largos, la línea del camino, progreso | CSS `animation-timeline: view()` / `scroll()` con **propiedades largas** (`animation-name`, `animation-timeline`, `animation-range`). Ojo: el minificador rompe el shorthand (lección de §15) |
| Entrada a la vista | Sellos, revelados, trazos cortos | El mismo `view()` con un `animation-range` corto (`entry 10% entry 60%`): no necesita JS |
| Interacción | Mapa (elegir un lugar), capítulos | Botones nativos y `:target`/`<details>`, más un script pequeño (≤ 3 KB) solo para el mapa |
| Navegación | Paso entre páginas | View Transitions nativas (ya en el stack) |

**Sin soporte de líneas de tiempo de scroll** (Safari antiguo o Firefox sin el flag), los elementos se muestran ya pintados. No hay *polyfill*: una mejora progresiva no justifica 20 KB de JS.

---

## 5. Accesibilidad

| Regla | Detalle |
|---|---|
| `prefers-reduced-motion: reduce` | Sin trazos, revelados ni manchas: estado final directo. Solo se permiten fundidos de 150 ms o menos (DESIGN_SYSTEM §8) |
| SVG decorativos | `aria-hidden="true"` y `focusable="false"`. Si un trazo forma una palabra (caligrafía), lleva `role="img"` y `aria-label` con la palabra y su traducción, o la palabra en texto real al lado |
| Nada parpadea | Ningún destello más de 3 veces por segundo (WCAG 2.3.1) |
| Sin dependencia del movimiento | La información nunca está *solo* en la animación |
| Contraste durante el movimiento | El texto no se anima *desde* un contraste ilegible: si "se enciende", arranca en un gris que ya cumple AA (como el manifiesto, §17) |
| Foco | El anillo azul nunca queda debajo de una máscara o mancha (`z-index` y `isolation`) |

---

## 6. Presupuesto de rendimiento

| Recurso | Límite por página | Cómo se mide |
|---|---|---|
| SVG de tinta inline | ≤ 15 KB gzip | `npm run build` y revisión del HTML |
| Máscaras de pincel (imagen) | ≤ 3 imágenes, ≤ 12 KB cada una, AVIF/PNG en escala de grises | Lighthouse CI |
| JS de tinta | 0 KB (CSS); mapa ≤ 3 KB gzip | presupuesto de `lighthouserc.json` |
| Capas compuestas animadas a la vez | ≤ 3 | DevTools > Layers en un Android de gama media |
| LCP | La imagen o el titular del LCP **nunca** se anima ni se enmascara | prueba existente (`tests/interaccion.spec.ts`) |
| CLS | La tinta no ocupa espacio en el flujo: `position: absolute` o `inset` dentro de un contenedor con tamaño reservado | Lighthouse CI (CLS ≤ 0,05) |

---

## 7. Pruebas automáticas que se añadirían

1. **Con movimiento reducido**, ningún elemento `[data-tinta]` tiene animaciones activas. Se extiende la prueba actual de `tests/interaccion.spec.ts`.
2. **Las líneas de tiempo existen**, para atrapar el error del minificador: la prueba busca que `animation-timeline` no sea `auto` en los trazos.
3. **Ningún SVG de tinta es focuseable**, y los que forman palabras tienen nombre accesible (axe).
4. **El estado final es visible sin JS:** la página se carga con JavaScript desactivado y se toma una captura de la regresión visual.
5. **Peso de la tinta:** el SVG inline de `/historia/` pesa ≤ 15 KB gzip.

---

## 8. Mapa con los componentes actuales

| Componente | Primitiva | Cambio propuesto |
|---|---|---|
| `TintaSol` | Trazo (scroll) | Sin cambios; es el modelo |
| `PageHeader` (sello) | Sello | Adoptar `--ink-stamp` y `--ease-stamp` |
| `Saludo` (corte de entrada) | Corte (firma propia) | Sin cambios; no es tinta, es la línea de corte |
| `Katana` | 3D CSS | **Fuera de la página de historia**: es japonesa por forma, aunque esté en el logo. Se queda donde está |
| `BeltPath` (cinturón) | Trazo | Puede adoptar `--ease-brush` |
| Barra de progreso del header | Trazo (scroll) | Sin cambios |
