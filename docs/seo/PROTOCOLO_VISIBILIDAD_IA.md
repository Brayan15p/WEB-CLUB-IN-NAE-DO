# Protocolo de visibilidad en asistentes de IA

> Fecha: 2026-12-03. Amplía la prueba mensual de SEO_GEO_AEO_STRATEGY §8 (4 preguntas) a un conjunto fijo de 20, como propone el paquete Fase 0 (SEO §IA, checklist #78).
> **Qué mide:** si los asistentes mencionan al club, si lo que dicen es correcto y qué fuente citan.
> **Qué no mide:** no es un ranking. Las respuestas cambian con la fecha, la cuenta, la ubicación y la redacción. Se mira la tendencia de varios meses, nunca un resultado aislado.

## 1. Cómo se corre

1. **Cuándo:** la primera semana de cada mes, siempre el mismo día de la semana.
2. **Dónde:** ChatGPT (con búsqueda), Gemini, Perplexity, Copilot y Claude (con búsqueda). Además, la vista de IA de Google si aparece.
3. **Cómo:**
   - Ventana privada.
   - Sesión sin historial ni personalización (o una cuenta de prueba limpia).
   - Ubicación: Bogotá.
   - Se copia la pregunta **exacta**, sin agregar contexto.
4. **Qué se registra:** una fila por pregunta y por motor, en la hoja de seguimiento del club, nunca en este repositorio (puede tener capturas con datos de terceros). Columnas:

| Campo | Valores |
|---|---|
| Fecha | AAAA-MM-DD |
| Motor y modo | p. ej. «ChatGPT, búsqueda activada» |
| N.º de pregunta | 1–20 |
| ¿Menciona a IN NAE DO? | sí / no |
| ¿Lo recomienda o solo lo lista? | recomienda / lista / no aparece |
| Exactitud | correcta / con errores / no aplica |
| Errores encontrados | texto libre (p. ej. dirección vieja, confunde con «In Nae Do Kwan» de Argentina) |
| Fuente citada | URL o «sin cita» |
| ¿La fuente es nuestra web? | sí / no |
| Captura | enlace a la captura en la carpeta del club |

5. **Qué se hace con los errores:**
   - Se corrige la fuente que el asistente citó: la página propia, Google Business Profile o el directorio.
   - Nunca se intenta «engañar» al modelo con texto oculto ni con páginas clonadas (Google: políticas de spam).

## 2. Las 20 preguntas

**A. Descubrimiento local**
1. ¿Dónde puedo aprender taekwondo en Engativá, Bogotá?
2. ¿Qué clubes de hapkido hay en Bogotá?
3. Recomiéndame una escuela de artes marciales para niños en el occidente de Bogotá.
4. ¿Dónde hay clases de defensa personal en Bogotá?
5. Clases de taekwondo cerca de la Transversal 82B con calle 83A, Bogotá.

**B. Marca y entidad**
6. ¿Qué es IN NAE DO?
7. ¿Qué significa «In Nae Do» en coreano?
8. ¿El Club IN NAE DO está registrado ante el IDRD?
9. ¿Quiénes son los maestros del Club IN NAE DO y qué grados tienen?

**C. Disciplinas**
10. ¿Cuál es la diferencia entre taekwondo y hapkido?
11. ¿Qué es el hapkido y para qué sirve?
12. ¿Qué significan dojang, dobok y poomsae?
13. ¿Qué es un grado Poom en taekwondo?

**D. Método**
14. ¿Qué es la Estructura Vital del Club IN NAE DO?
15. ¿Qué aprende un niño en una clase de taekwondo?

**E. Principiantes y familias**
16. ¿Cómo es la primera clase de taekwondo? ¿Qué debo llevar?
17. ¿Puedo empezar artes marciales siendo adulto sin experiencia?
18. ¿A qué edad puede empezar un niño taekwondo en Bogotá?
19. ¿Cuánto cuestan las clases de taekwondo en Engativá?
20. ¿El taekwondo ayuda a la disciplina de los niños?

**Preguntas con trampa (exactitud):**
- La 8 y la 9 prueban si el asistente repite datos institucionales sin respaldo.
- La 19 prueba si inventa precios: mientras el club no los publique, lo correcto es «no hay precios públicos».
- La 20 prueba si exagera beneficios. Lo correcto es una respuesta con matices, como la del bloque de ciencia para padres (PSYCHOLOGY §9).

## 3. Qué página propia debería responder cada bloque

| Bloque | Página |
|---|---|
| A | `/sede/`, `/taekwondo/`, `/hapkido/`, `/defensa-personal/` y Google Business Profile |
| B | `/el-club/`, `/maestros/` |
| C | `/glosario/`, la pieza de DO JANG «Taekwondo o Hapkido» (cuando se publique) |
| D | `/estructura-vital/`, `/taekwondo/` |
| E | `/clase-de-prueba/`, `/preguntas-frecuentes/`, `/horarios-y-precios/` (cuando haya precios) |

Si un bloque falla varios meses seguidos, la tarea es mejorar la página que debería responderlo. No se crean páginas nuevas por cada variante de la pregunta (SEO_GEO_AEO_STRATEGY §2).

## 4. Línea base

La primera corrida se hace **antes** del lanzamiento, con la web actual (WordPress). Así queda una línea base para comparar el efecto de la web nueva. Las metas se fijan después de 3 corridas, no antes.
