# OLIVA IA — sitio web

Sitio de marketing de OLIVA IA (implementación y automatización con IA).
Next.js 16 (App Router) · React 19 · TypeScript strict · Tailwind CSS v4 · GSAP · Plus Jakarta Sans.

## Comandos

```bash
npm install
npm run dev         # servidor de desarrollo (http://localhost:3000)
npm run build       # compilación de producción
npm start           # sirve la compilación
npm run lint
npm run typecheck
npm run icons       # regenera favicon e iconos desde public/images/oliva-mark.png
```

Rutas: `/`, `/producto`, `/soluciones`, `/nosotros`, `/dudas`, `/contacto`, `/agendar` (+ `/offline` y 404).

## Variables (`.env.example` → `.env.local`)

- `RESEND_API_KEY`, `CONTACT_TO_EMAIL`, `CONTACT_FROM_EMAIL`: envío de los formularios. Sin clave, en desarrollo responden éxito y escriben en consola; en producción devuelven un error amable.
- `NEXT_PUBLIC_SITE_URL`: dominio público. Si falta, el build usa localhost y deja el sitio en `noindex`. Configúrala antes de publicar.

## Estructura

```
src/
  app/            páginas, estilos globales (globals.css, mobile.css, motion.css) y API (api/contacto, api/agendar)
    producto/ soluciones/ nosotros/   cada página con su CSS y su componente de animación
  components/     piezas del sitio
    OlivaNav            barra superior + dock de iconos
    HomeHero*           hero de la portada (fondo pintado, chat de WhatsApp, tarjetas)
    HomeSections.css    secciones de la portada
    SectionHero/PageHero  hero de las páginas interiores (mismo fondo pintado)
    V2Pages.css         estilos compartidos de páginas interiores, botones, Dudas, Contacto y Agendar
    DudasChat, Faq, ContactForm, BookingFlow, ProductCatalog, Footer, ui (Reveal, SectionTitle, Accent…)
  content/        todos los textos y datos, tipados (un archivo por página + site.ts)
  lib/            utilidades: ai.ts (respuestas del chat), schemas.ts (validación Zod), mail.ts, SEO
public/
  oliva/          fondo pintado del hero y logos de herramientas
  images/         fotos y logo
  sw.js, offline.html   página sin conexión
scripts/          build-seo-icons.mjs
tests/            pruebas Playwright (ver abajo)
```

## Decisiones de diseño vigentes

- **Hero:** todas las páginas usan el fondo pintado `public/oliva/hero-fondo(.webp|-movil.webp)`.
- **Tipografía:** Plus Jakarta Sans en todo el sitio, incluidos los títulos.
- **Botones:** marrón oscuro `--btn-dark` (#4f3d27) y crema con borde, definidos en `globals.css` y `V2Pages.css`. El naranja queda para acentos (iconos, palabras destacadas).

## Editar contenido

Cambia los archivos de `src/content/`. Lo que aún es de ejemplo (teléfono, WhatsApp, datos de la empresa) está en `CONTENIDO_A_CONFIRMAR.md`.

El chat de `/dudas` responde con reglas por palabra clave en `src/lib/ai.ts`; es el único punto a reemplazar para conectar una IA real.

## Sin conexión y 404

- Cualquier ruta inexistente usa `src/app/not-found.tsx` (HTTP 404, noindex).
- En producción, `public/sw.js` guarda solo la vista sin conexión. Si la red no responde en 12 s, también se muestra esa página.

## Pruebas

Necesitan Chromium para Playwright (`npx playwright install chromium`) y el sitio corriendo.
`tests/func.mjs` y `tests/motion.mjs` aceptan `TEST_BASE_URL` (por defecto `http://localhost:3000`). Los resultados de las auditorías móviles se escriben en `reports/` (ignorada por git).
