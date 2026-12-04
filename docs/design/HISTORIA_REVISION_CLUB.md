# /historia/: revisión del club y cómo se publica

> Fase 3 de "The Art of Perseverance". La página existe como prototipo en la vista previa de Vercel. Para que salga a la web pública hacen falta dos cosas: la aprobación del club y la firma de un maestro. Además, no puede quedar nada marcado "Pendiente para publicar".
> Código: `src/data/historia.ts` (las respuestas) y `src/lib/historia.ts` (la puerta).

## 1. Cómo revisarla

1. Abre la vista previa de la rama en `/historia/`, en el celular y en un computador.
2. Lee de corrido, sin saltar. El índice fijo de arriba dice en qué capítulo vas.
3. Las **marcas rojas** son lo que falta:
   - "**Pendiente para publicar**" bloquea la publicación.
   - "**Pendiente**", a secas, no bloquea. En la web pública ese recuadro simplemente no aparece, o se ve su alternativa.
4. Responde en el formulario "Decisiones del club" (el enlace lo comparte el equipo; ver `docs/engineering/DECISIONES_CLUB.md`). Ahí están las mismas preguntas de §2. Una persona del equipo técnico las pasa al código (§3).

Lo que no está en rojo ya tiene fuente: cada número volado lleva a la lista del final. Si algo te parece incorrecto aunque no esté en rojo, dilo. Para eso es la revisión.

## 2. Lo que decide el club

| # | Pregunta | Dónde se ve | Si la respuesta es sí | Si es no | ¿Bloquea? | Campo |
|---|---|---|---|---|---|---|
| 1 | ¿Aprobamos la frase "La perseverancia es un camino."? | Portada de la página | Se queda | Se propone otra frase (BRAND_STRATEGY §3) y se vuelve a revisar | Sí | `decisiones.fraseAprobada` |
| 2 | Un maestro confirma el significado de los seis trigramas | Capítulo I | Se queda | Se corrige con las palabras del maestro | Sí | `decisiones.trigramasConfirmados` |
| 3 | ¿Contamos el linaje YMCA Kwon Bop Bu → Chang Moo Kwan como el del club? | Capítulo III, recuadro | `'si'` | `'no'`: el recuadro se quita | Sí, mientras diga `'pendiente'` | `decisiones.linajeChangMooKwan` |
| 4 | ¿Confirmamos que en 1964 llegaron los primeros maestros coreanos? Hoy solo hay una fuente | Capítulo VI, cronología | Se agrega una segunda fuente y se quita `porConfirmar` | Se borra ese hito | Sí | `lazo` (año 1964) |
| 5 | La fuente de Polideportes no está verificada | Lista de fuentes | Alguien la lee y la marca `V` | Se quita, con lo que se apoya en ella (el punto 4) | Sí | `fuentes` (`polideportes`) |
| 6 | Licencia de *Ssireum* (Kim Hong-do, Museo Nacional de Corea) | Capítulo II | Se sube la imagen con su crédito (EDITORIAL_VISUAL_ASSETS §2) | Se queda la ficha tipográfica | No | `archivo` (`ssireum`) |
| 7 | Nuestro eslabón: la cadena de maestros de IN NAE DO hasta Corea, y los valores con las palabras del club | Capítulo VI | Sale de la entrevista con los maestros (HERITAGE §6) | Sin entrevista, el cuadro no aparece | No | Contenido nuevo en el capítulo VI |
| 8 | ¿Qué maestro firma la revisión? | Final, "Revisado por" | Se escribe su nombre tal como quiere que aparezca | No se publica | Sí | `decisiones.revisadoPor` |
| 9 | ¿El club aprueba publicar la página? ¿En qué fecha? | No se ve | Se escribe la fecha (AAAA-MM-DD) del acta o del mensaje | No se publica | Sí | `decisiones.aprobadaPorClub` |

**Preguntas de dirección.** No están en el código, pero conviene responderlas en la misma reunión:
- ¿La dirección visual C, *Gil* 길 (camino), representa al club? ¿Algo se siente ajeno?
- ¿Queremos un pintor de tinta para las láminas (EDITORIAL_VISUAL_ASSETS §3), o seguimos solo con archivo, código y fotografía?
- El índice fijo de arriba: ¿ayuda o estorba?

## 3. Cómo se pasan las respuestas al código

Se trabaja en una rama `feat/historia-revision`, nunca directo en `dev`, `qa` ni `main`.

1. Escribir cada respuesta en `src/data/historia.ts`:
   - `decisiones` para las preguntas 1, 2, 3, 8 y 9;
   - `lazo` para la 4;
   - `fuentes` para la 5;
   - `archivo` para la 6.
2. Cada valor viene de una respuesta del club que alguien puede mostrar, como un mensaje o un acta. Nada se adivina (CLAUDE.md, regla 1).
3. Con `PROTOTIPOS=1 npm run dev`, mirar que la marca roja correspondiente desapareció.

**Qué pasa al escribir la aprobación y la firma:**
- Si queda algo que bloquea, `npm run build` falla y lista exactamente lo que falta. Ejemplo:
  ```
  /historia/ no se puede publicar todavía:
  - Aprobar la frase “La perseverancia es un camino.” (BRAND_STRATEGY §3).
  - Confirmar el hito de 1964 (una sola fuente) o quitarlo.
  ```
- Si no queda nada que bloquee, la página se publica sola en el siguiente despliegue:
  - pierde el `noindex` y el aviso de prototipo;
  - entra al sitemap, al menú "El club" y a `llms.txt`;
  - muestra "Revisado por" con el nombre del maestro;
  - su JSON-LD lleva `reviewedBy`.
  - aparecen los enlaces desde El club, Taekwondo, Hapkido y el pie de página.

  Solo hay que hacer un paso más a mano: agregar `http://localhost/historia/` a `lighthouserc.json`, para que también se mida su SEO. Si se olvida, una prueba lo recuerda.

**Después:** la PR pasa de `dev` a `qa` y el club la mira una última vez en la vista previa de `qa`. Luego va a `main` con su entrada en `CHANGELOG.md` (GIT_WORKFLOW).

## 4. Lo que no se hace

- Marcar `verificado: true` en una imagen sin haber guardado la licencia, con fecha, **fuera del repositorio**.
- Quitar una marca roja escribiendo un texto "parecido". Si no hay respaldo, el cuadro se quita.
- Desactivar la puerta o las pruebas para publicar antes. `tests/historia-publicacion.spec.ts` vigila que la puerta funcione.
- Publicar nombres, fotos ni historias de alumnos menores en esta página (CLAUDE.md, regla 2).
