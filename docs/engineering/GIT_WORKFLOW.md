# Flujo de trabajo Git y despliegues: IN NAE DO

> El principio: **nada llega a producción sin pasar por integración, validación y pruebas automáticas.**

## 1. Ramas permanentes

| Rama | Ambiente | Para qué sirve | Quién la actualiza | Despliegue (Vercel) |
|---|---|---|---|---|
| `main` | **Producción** | Lo que ve el público en innaedo.com | Solo PR desde `qa` (o `hotfix/*`) | Producción |
| `qa` | **Validación (QA / staging)** | El club revisa y aprueba antes de publicar | Solo PR desde `dev` | Preview estable de la rama `qa` |
| `dev` | **Integración (desarrollo)** | Junta el trabajo terminado. Es la rama por defecto | PR desde ramas de trabajo | Preview estable de la rama `dev` |

Ninguna de estas tres ramas recibe commits directos. Todo entra por PR.

## 2. Ramas de trabajo (temporales)

Se crean desde `dev` y vuelven a `dev` por PR. Se borran al fusionarse.

| Prefijo | Uso | Ejemplo |
|---|---|---|
| `feat/` | Funcionalidad o página nueva | `feat/pagina-eventos` |
| `fix/` | Corrección | `fix/contraste-hero-movil` |
| `content/` | Solo contenido o datos del club | `content/horarios-2027` |
| `docs/` | Documentación | `docs/guia-editorial` |
| `chore/` | Mantenimiento, dependencias, CI | `chore/actualizar-astro` |
| `hotfix/` | Urgencia en producción. **Sale de `main`** | `hotfix/whatsapp-roto` |

## 3. Ciclo normal

```mermaid
gitGraph
  commit id: "main"
  branch dev
  branch qa
  checkout dev
  branch feat/eventos
  commit id: "página eventos"
  checkout dev
  merge feat/eventos id: "PR → dev"
  checkout qa
  merge dev id: "PR dev → qa (release)"
  checkout main
  merge qa id: "PR qa → main + tag v1.1.0"
```

1. **Trabajo:** `git switch dev && git pull && git switch -c feat/lo-que-sea`.
2. **PR a `dev`:** la CI (`Calidad`) debe pasar. Vercel deja un preview del PR para revisarlo.
3. **Release a QA:** un PR de `dev` a `qa` titulado `release: vX.Y.Z`. El club revisa el preview de `qa` con la lista de la §6.
4. **Producción:** un PR de `qa` a `main`. Al fusionarlo se crea el tag `vX.Y.Z` y se actualiza el `CHANGELOG.md`.

## 4. Hotfix (urgencia en producción)

1. `git switch main && git switch -c hotfix/descripcion`.
2. PR a `main` con la CI en verde. Tras fusionarlo, tag de parche (`vX.Y.Z+1`).
3. **Back-merge obligatorio:** PR de `main` a `qa` y de `qa` a `dev`, para que la corrección no se pierda.

## 5. Convenciones

- **Commits:** [Conventional Commits](https://www.conventionalcommits.org/es/v1.0.0/) en español. Formato `tipo: descripción en minúscula`, con los tipos `feat`, `fix`, `content`, `docs`, `chore`, `refactor`, `test`, `perf` y `style`.
- **Versiones:** [SemVer](https://semver.org/lang/es/).
  - MAYOR: rediseño o cambio de URLs.
  - MENOR: páginas o funciones nuevas.
  - PARCHE: correcciones y contenido.
  - El lanzamiento público será `v1.0.0`.
- **Fusión:**
  - *Squash* de ramas de trabajo a `dev`: un commit limpio por cambio.
  - *Merge commit* de `dev` a `qa` y de `qa` a `main`: conserva la historia del release.
- **PR:** usa la plantilla (`.github/pull_request_template.md`). Un PR, un propósito.
- **Datos del club:** cualquier cambio en `src/data/` necesita respaldo (CLAUDE.md, regla 1).

## 6. Checklist de validación en QA (antes de pasar a `main`)

- [ ] CI `Calidad` en verde en `qa`.
- [ ] Revisión en celular real (Android de gama media) y en escritorio.
- [ ] Textos y datos revisados por el club (horarios, precios, nombres).
- [ ] Fotos con menores con autorización vigente.
- [ ] Enlaces de WhatsApp y teléfono probados.
- [ ] `QUALITY_CHECKLIST.md`, secciones A–G.

## 7. Protecciones

**Automático (ya activo):** el workflow `Flujo de ramas` falla si un PR a `main` no viene de `qa` o de `hotfix/*`, o si un PR a `qa` no viene de `dev`, `hotfix/*` o `main` (este último para el back-merge).

**Manual (configurar en GitHub; el agente no tiene permiso para escribir la configuración del repositorio):**

En **Settings → Rules → Rulesets** (o **Branches → Branch protection rules**), para `main`, `qa` y `dev`:
- Exigir pull request antes de fusionar.
- Exigir el check `calidad` en verde (y `flujo-ramas` en `main` y `qa`).
- Bloquear force push y borrado.
- En `main`: exigir que la rama esté al día, y opcionalmente una aprobación.

En **Settings → General → Default branch:** `dev`.

> Nota: en repositorios privados de cuentas personales, las reglas de protección pueden requerir GitHub Pro. Si no están disponibles, se respeta el flujo por disciplina y la CI sigue corriendo en cada PR.

## 8. Vercel

- Proyecto: `in-nae-do` (equipo *brayan15p's projects*).
- **Rama de producción: `main`.** Se configura en Vercel → Project → Settings → Git → Production Branch.
- Cada push a `dev` o `qa` y cada PR genera un preview con URL propia. Las ramas tienen URL estable: `in-nae-do-git-dev-…vercel.app` y `in-nae-do-git-qa-…vercel.app`.
- Los previews están protegidos con Vercel Authentication: solo los ve quien tiene acceso al equipo en Vercel.
- El dominio `innaedo.com` se conectará a producción en el lanzamiento (BUILD_PLAN, paso 12).
