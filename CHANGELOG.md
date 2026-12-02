# Changelog

Formato basado en [Keep a Changelog](https://keepachangelog.com/es-ES/1.1.0/). Versionado [SemVer](https://semver.org/lang/es/).

## [Sin publicar]

### Añadido
- Fase 0: investigación, estrategia, marca, sistema de diseño y guía maestra (`docs/`).
- Sitio en Astro con 18 páginas:
  - Inicio, Taekwondo, Hapkido, Defensa personal, Estructura Vital.
  - El club, Maestros (índice y 4 fichas).
  - Clase de prueba, Sede, Preguntas frecuentes, Horarios y precios.
  - Tratamiento de datos, Privacidad, 404.
- Estética *liquid glass* metálica con la paleta del logo y fotos reales del club, con autorización de los acudientes.
- Calidad automatizada: Playwright, axe (WCAG 2.2 AA) y Lighthouse CI en GitHub Actions.
- Flujo de ramas `dev` → `qa` → `main` y despliegue en Vercel.
