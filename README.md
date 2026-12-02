# IN NAE DO: Camino de la perseverancia

Web del **Club IN NAE DO**, club de Taekwondo y Hapkido en Bogotá.

- Estrategia y fuente de verdad: [`docs/IN_NAE_DO_MASTER_WEB_GUIDE.md`](docs/IN_NAE_DO_MASTER_WEB_GUIDE.md)
- Plan de construcción: [`docs/engineering/BUILD_PLAN.md`](docs/engineering/BUILD_PLAN.md)
- Reglas para colaboradores y agentes: [`CLAUDE.md`](CLAUDE.md)
- Flujo de ramas y despliegues: [`docs/engineering/GIT_WORKFLOW.md`](docs/engineering/GIT_WORKFLOW.md)

## Ambientes

| Rama | Ambiente |
|---|---|
| `main` | Producción |
| `qa` | Validación (QA) |
| `dev` | Integración (rama por defecto) |

## Desarrollo

Requiere Node 22 o superior.

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # comprobación de tipos y build estático en dist/
npm test         # pruebas de calidad (Playwright + axe) sobre el build
```
