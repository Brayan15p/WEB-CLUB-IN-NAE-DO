# Lanzamiento: innaedo.com → nueva web

> Paso 12 del BUILD_PLAN. Se ejecuta cuando el contenido llega a `main` (flujo `dev` → `qa` → `main`) y el club aprobó la versión de QA.

## 0. Antes de empezar (bloqueantes)
- [ ] Revisión del abogado de `/tratamiento-de-datos/` y `/privacidad/`, con la fecha de vigencia y el responsable en `src/data/legal.ts`.
- [ ] Horarios, edades y precios publicados. Al completarse, `/horarios-y-precios/` deja de tener `noindex`.
- [ ] Confirmar que el número tiene WhatsApp y que la localidad es Engativá.
- [ ] QUALITY_CHECKLIST, secciones A–H, en el preview de `qa`.
- [ ] Copia de seguridad del WordPress actual: exportar contenido y medios desde el hosting.

## 1. Redirecciones 301 (ya configuradas en `vercel.json`)

| URL anterior (WordPress) | Nueva | Razón |
|---|---|---|
| `/inicio/` | `/` | Portada |
| `/equipo-humano/` | `/maestros/` | Mismo contenido, ampliado |
| `/membresias-o-afiliaciones/` | `/el-club/` | Afiliaciones y registros |
| `/sedes-y-afiliaciones/` | `/sede/` | Dirección y cómo llegar |
| `/contactanos/` | `/clase-de-prueba/` | Contacto orientado a la acción |
| `/kukkiwon/` | `/hapkido/` | En la web vieja esa URL mostraba Hapkido |
| `/chang-moo-kwan/` | `/taekwondo/` | Linaje de Taekwondo |
| `/galeria/` | `/el-club/` | Fotos del club |
| `/feed/` | `/` | Feed de WordPress sin entradas |
| `/estructura-vital/`, `/defensa-personal/` | (misma URL) | Existen en el sitio nuevo |

Una prueba automática (`tests/redirecciones.spec.ts`) verifica que cada destino exista.

## 2. Dominio
1. Vercel → **in-nae-do** → **Settings → Domains** → **Add** `innaedo.com` y `www.innaedo.com`. `www` redirige a la raíz.
2. En el proveedor del dominio, crear los registros que indique Vercel: normalmente `A` hacia la IP de Vercel para la raíz y `CNAME` hacia `cname.vercel-dns.com` para `www`.
3. Esperar el certificado HTTPS automático.
4. **Deployment Protection:** el dominio propio queda público. La opción actual, "todo excepto dominios propios", ya lo permite.

## 3. Google y Bing (el mismo día)
1. **Google Search Console:** verificar `innaedo.com` como propiedad de dominio (registro DNS TXT) y enviar `https://innaedo.com/sitemap-index.xml`.
2. **Bing Webmaster Tools:** importar desde Search Console y enviar el sitemap. Activar **AI Performance** para ver las citas en Copilot.
3. **Google Business Profile:**
   - Nombre exacto, el mismo en todas partes (decidir: "IN NAE DO" o "Club IN NAE DO").
   - Categoría: escuela de taekwondo o de artes marciales.
   - Dirección, teléfono, horarios y web con UTM: `https://innaedo.com/?utm_source=google&utm_medium=organic&utm_campaign=gbp`.
   - Fotos reales, siguiendo las mismas reglas de menores que la web.
4. **Bing Places:** importar desde Google Business Profile. **Apple Business Connect:** crear la ficha.
5. Unificar el nombre en Bing Maps: hoy figura como "Club Innaedo de Taekwondo".

## 4. Medición (sin cookies)
El código ya está listo. Solo se carga cuando existen estas variables, así que sin ellas no se agrega nada.
1. Vercel → **Analytics** → **Enable** (Web Analytics, sin cookies). El panel muestra un script con una ruta única, del tipo `/<ruta-única>/script.js`.
2. Vercel → **Settings** → **Environment Variables** → `PUBLIC_ANALITICA_SRC` = esa ruta (por ejemplo `/abc123/script.js`), en *Production* y *Preview*.
3. Vercel → **Speed Insights** → **Enable**: Core Web Vitals de usuarios reales. Su ruta va en `PUBLIC_VELOCIDAD_SRC`.
4. Volver a desplegar: las variables `PUBLIC_*` se leen en el build.
5. Revisar `/privacidad/` solo si cambia el uso de datos. Web Analytics de Vercel no usa cookies.

## 5. Después del lanzamiento
| Cuándo | Qué |
|---|---|
| Día 1 | Probar cada URL antigua (tabla §1) y confirmar que devuelve 308 al destino |
| Semana 1 | Search Console: errores de cobertura y 404 |
| Día 7 y día 30 | Revisión con la QUALITY_CHECKLIST H y datos reales de Core Web Vitals |
| Mensual | Prueba en asistentes de IA (SEO_GEO_AEO_STRATEGY §8) y reseñas nuevas en GBP |
