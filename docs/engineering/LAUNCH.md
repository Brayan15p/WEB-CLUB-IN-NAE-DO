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

Mientras no estén activas, el sitio no mide nada: ni visitas ni Core Web Vitals de campo. La política (v1.1) ya dice que la medición, si existe, es sin cookies y agregada.

## 5. Después del lanzamiento
| Cuándo | Qué |
|---|---|
| Día 1 | Probar cada URL antigua (tabla §1) y confirmar que devuelve 308 al destino |
| Semana 1 | Search Console: errores de cobertura y 404 |
| Día 7 y día 30 | Revisión con la QUALITY_CHECKLIST H y datos reales de Core Web Vitals |
| Mensual | Prueba en asistentes de IA con el [protocolo de 20 preguntas](../seo/PROTOCOLO_VISIBILIDAD_IA.md) y reseñas nuevas en GBP |

## 6. Formulario de clase de prueba (correo)
El formulario de `/clase-de-prueba/#formulario` envía cada solicitud por correo al club con la función `api/clase-de-prueba.ts`. No guarda nada en una base de datos. **Mientras falte esta configuración, la página no muestra el formulario: ofrece llamar o escribir al correo del club** (`src/lib/formulario.ts`). Si alguien llega a enviar algo igual, la función responde 503 y ofrece WhatsApp, así que nadie se queda sin respuesta.

1. Crear una cuenta en [Resend](https://resend.com) con el correo del club.
2. **Domains** → **Add domain** → `innaedo.com`. Copiar los registros DNS (SPF, DKIM) en el proveedor del dominio y esperar a que Resend los marque como verificados.
3. **API Keys** → crear una clave con permiso *Sending access* solo para ese dominio.
4. Vercel → **Settings** → **Environment Variables**, en *Production* y *Preview*:
   | Variable | Valor | ¿Secreta? |
   |---|---|---|
   | `RESEND_API_KEY` | la clave del paso 3 | **Sí.** Se escribe solo en Vercel, nunca en el repositorio ni en un chat. |
   | `CONSULTAS_DESDE` | `Web IN NAE DO <web@innaedo.com>` | No |
   | `CONSULTAS_PARA` | el correo que lee el club (si se omite, se usa el correo público de `src/data/club.ts`) | No |
5. **Volver a desplegar producción** (sin esto el formulario no aparece: en Vercel se muestra solo si las dos primeras variables existen al construir; mientras falten, la página ofrece llamar o escribir al correo) y hacer una solicitud de prueba con datos ficticios. Debe llegar un correo con la línea "Autorización de tratamiento de datos: sí, otorgada el…".
6. **Conservar esos correos**: son la prueba de la autorización (Decreto 1377 de 2013, art. 8). Definir con el abogado cuánto tiempo se guardan y quién los lee.
7. Pendiente legal: el abogado revisa el contrato de transmisión con el proveedor de correo (Decreto 1377, art. 25), porque sus servidores pueden estar fuera de Colombia.

**Cómo verificar sin configurar nada:** `curl -s -o /dev/null -w "%{http_code}" -X POST -H "content-type: application/json" -d '{}' https://<preview>/api/clase-de-prueba` debe responder `400`, no `404`. Un `404` significa que Vercel no publicó la función.
