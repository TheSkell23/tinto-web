# Pendientes para publicar OLIVA IA

Lo técnico ya está listo: la web compila, las 17 pruebas funcionales pasan y tiene Aviso de privacidad, Términos, WhatsApp y analítica preparados.
Esto es lo que **solo tú** puedes decidir o conseguir. Marca cada punto al terminarlo y pásame los datos: yo los pongo en la web.

---

## 1. Datos del negocio (para el Aviso de privacidad y los Términos)

- [x] **Razón social:** OLIVA S.A.S. (confirmar el nombre exacto al constituirla).
- [x] **Domicilio:** Villa del Rosario, Norte de Santander (área metropolitana de Cúcuta), Colombia.
- [ ] **NIT:** todavía no existe; agregarlo en `src/content/legal.ts` cuando lo tengan.
- [x] **Correo para solicitudes de datos:** el Gmail del dueño, hasta tener el correo del dominio.
- [x] **Moneda:** dólares (USD), con el equivalente en la moneda de cada cliente.
- [x] **IVA:** los precios no lo incluyen; se revisa en la reunión de diagnóstico (ya está en la web).
- [x] **Ley y tribunales:** Colombia, jueces de Cúcuta.
- [ ] **Que un abogado revise** el borrador de `/privacidad` y `/terminos` (ya citan la Ley 1581 de 2012 de Colombia; atiende a toda América).

> Datos llenados el 12 de diciembre de 2026 con el formulario de datos legales.

## 2. Contacto real

- [x] **WhatsApp y teléfono:** +57 350 730 2224 (los botones de WhatsApp ya abren el chat).
- [x] **País:** atiende a toda América (la web ya lo dice).
- [x] **Horario:** Lun–Vie 9:00–18:00 hora de Colombia; en Contacto se muestra en 7 países (Colombia, México, EE. UU., Perú, Rep. Dominicana, Chile, Argentina) y en la hora local del visitante.
- [ ] **Dominio definitivo** (hoy se usa `olivaia.com` como provisional) y los correos `hola@` y `citas@`.
- [x] **Horario y redes sociales:** se quedan como están.
- [x] **Persona de contacto:** se quitó "Valentina"; ahora dice "Equipo OLIVA · en línea".

## 3. Clientes y reseñas

- [x] El negocio es nuevo: se quitaron las reseñas de la portada y de Nosotros, "★ 4.9 · 120 reseñas" y "Clientes reales". En la portada, las reseñas se cambiaron por tres compromisos (diagnóstico, implementación, acompañamiento).
- [x] **Historia en Nosotros:** empresa nueva; se quitó la sección de hitos y "desde 2024".
- [ ] **Reseñas reales:** cuando tengas clientes, agrega sus reseñas (con permiso por escrito) en `src/content/resenas.ts` siguiendo el ejemplo del archivo, o pásamelas y yo las pongo. Con 3 o más aparecen solas en la portada (con estrellas) y en Nosotros; con menos se siguen viendo los compromisos.

## 4. Lo que ofrecen

- [x] Servicios de **OLIVA MARKETING** (puse: anuncios en Meta y Google, redes y contenido, campañas por WhatsApp, reportes).
- [ ] Direcciones web de **OLIVA WEB** y **OLIVA MARKETING** (si existen, aparece el enlace "Ver …").
- [x] Los **16 servicios del catálogo** de `/producto` y en qué plan va cada uno.
- [x] Cifras de ejemplo: "18 h ahorradas por semana", "< 1 min", "20+ mensajes al día", plazo "1–2 semanas".

## 5. Cuentas y servicios que hay que crear

- [ ] **Resend** (envío de correos de los formularios): crear cuenta, verificar el dominio y conseguir la **API key**. Sin esto, los formularios no te llegan.
- [ ] **Hosting:** recomiendo **Vercel** (es de los creadores de Next.js; el plan gratis alcanza para empezar).
- [ ] **Analítica (opcional):** cuenta en **Plausible** si quieres contar visitas sin cookies.

## 6. Publicación (lo hacemos juntos)

Cuando tengas lo anterior, en Vercel se configuran estas variables:

| Variable | Qué poner |
| --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Tu dominio, p. ej. `https://olivaia.com` (sin esto Google no indexa la web) |
| `RESEND_API_KEY` | La clave de Resend |
| `CONTACT_TO_EMAIL` | El correo donde quieres recibir los mensajes |
| `CONTACT_FROM_EMAIL` | Remitente, p. ej. `OLIVA IA <no-reply@tudominio.com>` |
| `NEXT_PUBLIC_PLAUSIBLE_DOMAIN` | Opcional: tu dominio en Plausible |

Y en git: guardar los cambios de la rama `olivos`, pasarlos a `master` y conectar el repositorio con Vercel. (El repositorio todavía se llama `tinto-web`; se puede renombrar.)

---

Detalle de cada dato de ejemplo y en qué archivo está: `CONTENIDO_A_CONFIRMAR.md`.

---

## Hecho (pruebas y celular)

- [x] Pruebas al día: `npm run test:e2e`, `test:seo`, `test:mobile` y `test:motion` pasan (necesitan la web corriendo; ver `tests/_env.mjs` para la dirección y el navegador).
- [x] Celular (simulado, procesador 4× más lento): las 7 páginas se recorren con el dedo hasta el final, sin atascos ni errores.

