# Decisiones del club: de la respuesta a la web

> Fase 5. Lo que falta para publicar `/historia/` y para lanzar la web depende de respuestas del club. Antes esas preguntas estaban repartidas en unos 37 marcadores `TODO(club)` y en MASTER §31. Ahora están en un solo formulario.

## 1. El formulario

- **Qué es:** una página privada en claude.ai, "Decisiones del club". El enlace lo tiene el equipo y se comparte con los maestros desde el menú Compartir.
- **Qué guarda:** cada respuesta, con quién la dio y cuándo.
- **Qué contiene:** 31 preguntas agrupadas por tema. Cada una dice dónde se ve en la web y si bloquea algo:
  - **Bloquea la historia:** HISTORIA_REVISION_CLUB §2;
  - **Bloquea el lanzamiento:** QUALITY_CHECKLIST y EVALUACION_LANZAMIENTO;
  - **Mejora:** suma, pero no bloquea.
- **Privacidad:** el formulario pide no escribir datos de alumnos, de menores ni de salud. Las respuestas no se copian al repositorio; solo los datos institucionales que resultan de ellas.

## 2. Cómo se pasa una respuesta al código

1. Se leen las respuestas nuevas del formulario.
2. Cada dato va a su archivo de `src/data/`, con `fuente` así: `Formulario de decisiones del club, AAAA-MM-DD`.
3. **¿Queda `verificado: true`?**

| Tipo de respuesta | Ejemplos | `verificado` |
|---|---|---|
| Decisión o preferencia del club | Frase, "tú" o "usted", linaje que se cuenta, aprobar publicar, permitir buscadores de IA | `true`: la decisión es suya y el formulario es el respaldo |
| Dato que tiene un documento | Razón social, grados, afiliaciones, títulos, fuente de 1964 | `false` hasta ver el documento. El formulario dice dónde está; no lo reemplaza (CLAUDE.md, regla 1) |
| Texto con las palabras del club | Historia del club, reseñas de maestros, significado del emblema | Lo revisa y firma un maestro antes de publicarlo |

4. Se borra el `TODO(club)` correspondiente y se corre `npm run build && npm test`.
5. Va en una rama `feat/*` con su PR, como cualquier cambio.

## 3. Qué no se hace

- Escribir en la web una respuesta "parecida" a lo que dijo el club. Si no es clara, se pregunta de nuevo.
- Copiar nombres de alumnos o datos de contacto personales que alguien escriba por error. Se le avisa al equipo para borrarlos del formulario.
