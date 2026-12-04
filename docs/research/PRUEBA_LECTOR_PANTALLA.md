# Prueba con lector de pantalla (TalkBack y VoiceOver)

> Fase 6. Es lo que le falta a la dimensión de accesibilidad en EVALUACION_LANZAMIENTO (+1,25 puntos).
> La parte automática ya está hecha: axe en todas las páginas y `tests/lector.spec.ts`, que revisa títulos, regiones y nombres de enlaces en cada página. Falta lo que solo comprueba una persona: si la web se entiende y se puede usar **escuchándola**.
> Costo: cero. Se hace con el celular de quien prueba y el link de la vista previa.

## 1. Quién prueba

- **Lo ideal:** una o dos personas que usen lector de pantalla a diario. En Colombia se puede pedir apoyo al INCI (Instituto Nacional para Ciegos) o a una asociación local.
- **Si no se consigue:** alguien del equipo sigue este guion con los ojos cerrados o la pantalla apagada (en TalkBack, "cortina de pantalla"). Sirve para encontrar fallas, pero no reemplaza a un usuario real. Anótalo así en los resultados.
- Si participa un menor de edad, va con su acudiente y con su autorización (Ley 1581/2012). No se graba la cara ni la voz sin permiso.

## 2. Preparar el celular

| | Android: TalkBack | iPhone: VoiceOver |
|---|---|---|
| Activar | Ajustes → Accesibilidad → TalkBack | Ajustes → Accesibilidad → VoiceOver, o tres clics al botón lateral si está configurado |
| Navegador | Chrome | Safari |
| Pasar de elemento | Deslizar a la derecha o a la izquierda | Deslizar a la derecha o a la izquierda |
| Activar | Doble toque | Doble toque |
| Saltar por títulos | Deslizar arriba o abajo con el control de lectura en "Encabezados" | Rotor (girar dos dedos) → Encabezados, luego deslizar arriba o abajo |
| Lista de enlaces | Control de lectura → Vínculos | Rotor → Enlaces |

## 3. Tareas

Lee cada tarea en voz alta. No ayudes; si a los 2 minutos no lo logra, anótalo y pasa a la siguiente.

1. **¿Qué es esto?** Abre la portada y escucha los primeros 30 segundos. Pregunta: "¿Qué es este lugar y qué enseña?" Éxito: dice "club de Taekwondo y Hapkido en Bogotá" o algo equivalente.
2. **Saltar al contenido.** Desde el principio, llegar al contenido principal sin pasar por todo el menú. Éxito: usa el enlace "Saltar al contenido" o la navegación por títulos.
3. **Encontrar un grupo.** "Averigua si hay clases de Taekwondo para niños y cómo se pide información." Éxito: llega al grupo "Niños" en `/taekwondo/` y al botón de WhatsApp de ese grupo, no al de otro.
4. **Pedir la clase de prueba.** En `/clase-de-prueba/`, enviar el formulario **vacío** a propósito y luego llenarlo con datos inventados. Éxito:
   - oye que hay errores y cuáles son;
   - corrige cada campo;
   - oye la confirmación final.
5. **El menú.** Abrir el menú y llegar a la ficha de un maestro. Éxito: el menú anuncia que está abierto y se puede cerrar.
6. **Palabras en coreano.** En `/glosario/` o en la portada, escuchar una palabra coreana y su traducción. Éxito: la palabra se lee con voz coreana, o al menos no se deletrea letra por letra, y la traducción se oye justo después.
7. **Opcional, si ya existe en la vista previa: la historia.** En `/historia/`, usar el índice de capítulos para ir al capítulo IV. Éxito: el índice dice en qué capítulo está y el enlace lleva al capítulo.

## 4. Qué se anota

Una fila por persona y por tarea, **sin nombres**:
- lector y celular;
- tarea;
- logrado (sí, no o con ayuda);
- tiempo;
- frase textual de lo que confundió.

El resumen va a `docs/research/RESULTADOS_PRUEBAS.md`, en una sección "Lector de pantalla".

## 5. Qué hacemos con lo que salga

| Si pasa esto… | Hacemos esto |
|---|---|
| Un enlace o botón se oye sin sentido fuera de contexto | Darle un nombre completo con texto oculto (como "Pide información de este grupo: niños") y agregar el caso a `tests/lector.spec.ts` |
| No se enteran de un error del formulario | Revisar el resumen de errores y `aria-live` en `FormularioClase.astro` |
| El coreano se deletrea | Revisar que la palabra tenga `lang="ko"` y que la traducción no quede dentro del mismo elemento |
| Se pierden en la portada | Revisar el orden de los títulos y acortar lo que se lee antes del primer `h2` |
| Todo sale bien | Anotar la evidencia en EVALUACION_LANZAMIENTO (accesibilidad 5/5) |
