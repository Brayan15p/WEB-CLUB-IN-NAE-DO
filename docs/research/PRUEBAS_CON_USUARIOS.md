# Pruebas con usuarios: kit listo para aplicar

> Objetivo: validar con personas reales lo que la investigación dejó como hipótesis (PSYCHOLOGY §10, H1–H6) y cumplir los criterios de UX del marco de evaluación (MASTER §28: tree test ≥ 80 %, tareas clave < 60 s).
> Costo: cero. Se hace por videollamada o en persona, con el link de la preview de Vercel. No requiere herramientas pagas.
> Privacidad: no se graba la cara ni la voz sin permiso. Si participa un menor, el acudiente está presente y autoriza (Ley 1581/2012). En el repositorio solo se guardan resultados agregados, nunca nombres.

## 1. A quién invitar

| Grupo | Cuántos | Cómo conseguirlos |
|---|---|---|
| Madres y padres que **no** conocen el club | 5–8 | Conocidos de las familias del club, junta de acción comunal del barrio |
| Jóvenes de 15 a 25 años que **no** entrenan aquí | 5–8 | Amigos de los alumnos jóvenes |
| Alumnos o familias actuales | 3–5 | Grupo de WhatsApp del club (sirve para comparar) |

Con 5 personas por grupo se encuentra la mayoría de los problemas de uso (Nielsen y Landauer, 1993). Lo ideal para H1 y H6 es n ≥ 15 por grupo, pero 5 ya da señales.

## 2. Prueba de 5 segundos (H1, primera impresión)

1. Abre la portada en el celular de la persona. Que la mire **5 segundos** y luego bloquea la pantalla.
2. Pregunta, sin ayudar:
   - "¿Qué es este lugar?"
   - "¿Para quién crees que es?"
   - "Del 1 al 7, ¿qué tan serio o confiable te pareció?"
   - "¿Qué recuerdas?"
3. Anota las respuestas tal cual.

**Éxito:** ≥ 80 % dice "club / escuela de Taekwondo o artes marciales" y la confiabilidad promedio es ≥ 5,5 de 7.

## 3. Tree test: ¿encuentran las cosas? (H2)

Se hace **sin diseño**: solo con el menú escrito en un papel o en una nota, para medir la estructura y no la estética. Para cada tarea, la persona dice dónde haría clic.

**Árbol (estructura real del sitio al 2026-12-03):**
```
Menú principal
├── Entrenar ▾
│   ├── 01 Taekwondo (Niños · Jóvenes y adultos · Competencia)
│   ├── 02 Hapkido
│   ├── 03 Defensa personal
│   ├── 04 Estructura Vital
│   └── ¿Primera vez? → Así funciona la clase de prueba · Horarios y precios
├── El club ▾
│   ├── Filosofía e historia
│   ├── Maestros
│   ├── Cómo llegar
│   └── Preguntas frecuentes   (DO JANG entra cuando haya piezas publicadas)
├── Cómo llegar
└── [Botón] Clase de prueba (WhatsApp)
En el celular: el mismo árbol en una sola hoja, más Horarios y precios y la clase de prueba
Pie de página: Horarios y precios · Cómo llegar · Preguntas frecuentes · Tratamiento de datos
```
**Riesgo conocido a medir:** "Horarios y precios" está dentro de *Entrenar → ¿Primera vez?* y en el pie, pero no tiene entrada propia en el primer nivel, porque la página sigue vacía hasta que el club entregue los datos. La tarea 2 mide si la gente lo encuentra. Si el acierto queda por debajo de 80 %, la página sube al primer nivel cuando tenga datos.

| # | Tarea (léela tal cual) | Respuesta correcta |
|---|---|---|
| 1 | "Tu hijo de 8 años quiere empezar. ¿Dónde miras si hay un grupo para él?" | Taekwondo → Niños |
| 2 | "¿Dónde averiguas cuánto cuesta?" | Entrenar → Horarios y precios (o el pie, o Preguntas frecuentes) |
| 3 | "Quieres probar una clase antes de pagar. ¿Dónde vas?" | Clase de prueba |
| 4 | "Te interesa aprender a defenderte en la calle. ¿Dónde miras?" | Defensa personal (o Hapkido) |
| 5 | "Quieres saber quién enseña y qué grado tiene." | El club → Maestros |
| 6 | "¿Dónde ves si el club está avalado por alguna entidad?" | El club → Filosofía e historia |
| 7 | "No sabes cómo llegar al dojang, el lugar donde se entrena." | Cómo llegar (menú del celular o pie) |

**Éxito:** ≥ 80 % de acierto en el **primer** clic de cada tarea. Si una tarea queda por debajo de 80 %, se cambia el nombre del menú y se repite con otras personas.

### 3b. La misma prueba, a distancia y sin moderador

Para no depender de reunir gente: la persona la hace sola, en su celular, en unos 3 minutos.

- **Dónde:** `/prueba-de-uso/` en la vista previa de Vercel. No existe en la web pública ni en el sitemap, y lleva `noindex` (`src/lib/prototipos.ts`).
- **Cómo se envía el enlace:** desde Vercel, *Share* en la vista previa del PR, que da un enlace que abre sin cuenta. Se manda por WhatsApp con un mensaje corto: "¿Nos ayudas 3 minutos a probar el menú de la nueva web? No pide tu nombre."
- **Qué ve la persona:** el árbol de arriba como lista, sin diseño y sin el menú real a la vista. Elige quién es (mamá o papá, joven de 15 a 25, del club u otro). Las 7 tareas salen en orden al azar. Puede responder "No sé".
- **Qué se mide por tarea:** la hoja elegida, la primera rama que abrió, si abrió otra rama antes de responder ("con vueltas") y los segundos.
- **Cómo llega el resultado:** al final, un botón abre WhatsApp con el texto listo para el club, o lo copia. Es texto plano y la persona lo ve antes de enviarlo. No hay servidor, ni cookies, ni nombre: el número de quien escribe lo ve el club en su WhatsApp, como cualquier mensaje, pero no entra al resultado.
- **Cómo se suma:** se copian los mensajes a un archivo de texto **fuera del repo** y se corre `node scripts/resultados-arbol.ts ruta/al/chat.txt`. El script lee solo los bloques del resultado e imprime la tabla para `RESULTADOS_PRUEBAS.md`. Marca "cumple" si el primer clic **y** el destino llegan a 80 %.
- **Cuántas personas:** al menos 5 por grupo que interese (padres y jóvenes). Con menos, el script lo advierte.
- **Si cambia el menú:** el árbol sale de `src/data/navegacion.ts`, la misma fuente del encabezado. Si las tareas o el árbol cambian, se sube `VERSION` en `src/lib/arbol.ts` para no mezclar resultados.
- **Límite honesto:** mide si la estructura se entiende, no si la página convence. La prueba moderada (§4 y §5) sigue haciendo falta.

## 4. Tareas reales en el celular (< 60 s)

Con la web real, en el celular de la persona. Cronometra cada tarea.

| Tarea | Meta |
|---|---|
| "Pide una clase de prueba para ti o tu hijo." (hasta que se abra WhatsApp con el mensaje) | < 60 s |
| "Encuentra la dirección y abre el mapa." | < 45 s |
| "Encuentra qué grado tiene el maestro de Hapkido." | < 60 s |

Anota también **dónde dudó** la persona. Esa duda vale más que el tiempo.

## 5. Percepción de marca en jóvenes (H6)

Después de navegar 2 minutos, que califiquen de 1 a 7 (adaptado de la escala de *brand coolness* de Warren et al., 2019):

| Pregunta | 1 | 7 |
|---|---|---|
| ¿Cómo se ve? | Aburrido | Llamativo |
| ¿Para quién parece? | Para niños | Para alguien como yo |
| ¿Cómo lo sientes? | Genérico | Auténtico |
| ¿Se lo mostrarías a un amigo? | No | Sí |

**Éxito:** promedio ≥ 5 en "Para alguien como yo" y en "Auténtico".

## 5b. Saludo de entrada: ¿memorable o molesto? (H4)

La portada abre con el "saludo" (DESIGN_SYSTEM §17). Para verlo de nuevo, abre la portada en una ventana privada.

1. A la mitad de las personas muéstrale la portada **con** saludo. A la otra mitad, **sin** saludo: activa "reducir movimiento" en el celular, o abre la portada en la misma pestaña por segunda vez.
2. Pregunta inmediatamente: "¿Hubo algo que te molestara al entrar?"
3. A las 48 horas, por WhatsApp: "¿Qué recuerdas de la web del club?"

**Éxito:** el grupo con saludo recuerda más detalles de la marca (la línea roja, el logo, "perseverancia") y nadie dice que lo hizo esperar. Si dos o más personas dicen que molesta, se acorta a 0,6 s (la duración que pedía la guía) o se quita.

## 5c. La página de historia (/historia/)

Se prueba con el link de la vista previa, en el celular de la persona, antes de que el club la publique. Mínimo 5 personas que **no** entrenan en el club, al menos 2 de ellas jóvenes de 15 a 25 años. No se explica nada antes: solo "es la historia del Taekwondo y el Hapkido que va a tener la web del club". Las marcas rojas de "Pendiente" son para el club; avísale a la persona que no las tenga en cuenta.

1. **Lectura libre (máximo 5 minutos).** "Léela como lo harías en tu casa. Puedes parar cuando quieras." Anota hasta qué capítulo llegó (el índice fijo de arriba lo dice) y si tocó el índice o el mapa.
2. **Lo documentado y lo discutido.** "¿Hay algo en la página que los historiadores no tengan claro?" Éxito si menciona algún recuadro "En discusión": que la base técnica viene del karate, los Hwarang o el origen del Hapkido.
3. **Encontrar una fuente.** "¿De dónde sale lo que dice sobre 1955?" Éxito si llega a la fuente en < 30 s, tocando el número volado.
4. **Confianza (1 a 7).** "¿Cuánto le crees a esta página?" y "¿Te dan más ganas de conocer el club?"
5. **La línea roja.** "¿Notaste algo que se movía mientras leías? ¿Te ayudó o te distrajo?"
6. **Cierre.** "Si quisieras probar una clase, ¿qué harías ahora?" Éxito si toca "Reserva tu clase de prueba" sin buscar.

**Éxito de la página:**
- 3 de 5 llegan al capítulo VI;
- 4 de 5 encuentran una fuente;
- confianza promedio ≥ 5;
- nadie dice que la línea lo distrajo.

Esto alimenta la hipótesis de IMMERSIVE §5: quien lee la historia agenda más que el promedio.

## 6. Cómo registrar resultados

Una hoja de cálculo con una fila por persona y por tarea, con estas columnas: grupo, tarea, acierto (sí/no), tiempo y comentario textual. **Sin nombres.** El resumen agregado (porcentajes y citas anónimas) se guarda en `docs/research/RESULTADOS_PRUEBAS.md` y alimenta el siguiente ciclo de diseño.

## 7. Qué hacemos con los resultados

| Si pasa esto… | Hacemos esto |
|---|---|
| Tarea del tree test < 80 % | Renombrar o mover la opción del menú y volver a probar |
| Prueba de 5 s: no entienden qué es | Ajustar el titular o la foto de la portada |
| Saludo (H4): a 2 o más personas les molesta | Acortarlo a 0,6 s o quitarlo |
| Jóvenes: "Para niños" | Más presencia de jóvenes y competencia en la portada |
| Tarea > 60 s | Revisar el camino y acortar pasos |
| Historia: menos de 3 de 5 llegan al capítulo VI | Acortar los capítulos II a V o mover el lazo con Bogotá más arriba |
| Historia: a 2 o más personas la línea roja las distrae | Dejarla quieta, ya dibujada, como con movimiento reducido |
| Historia: no distinguen lo documentado de lo discutido | Hacer más visibles los recuadros "En discusión" |
