# Contenido de ejemplo a confirmar (OLIVA IA)

Rama `olivos`: el sitio de Tinto se usa tal cual como base; solo cambiaron textos, nombre y logo.
Todo lo de esta lista es **de ejemplo** y hay que confirmarlo o cambiarlo antes de publicar.

## Datos de la empresa

| Dato | Dónde |
| --- | --- |
| Correos `hola@olivaia.com`, `citas@olivaia.com` (el dominio es provisional) | `src/content/site.ts`, `contacto.ts`, `dudas.ts` |
| Teléfonos `+52 55 0000 0000`, `+52 55 1111 2233` | `src/content/site.ts`, `contacto.ts` |
| "Atendemos en línea en todo México" (sin oficina física) | `src/content/site.ts`, `contacto.ts`, `nosotros.ts` |
| Horario Lun–Vie 9:00–18:00, sábado 10:00–15:00, domingo cerrado | `src/content/contacto.ts`, `site.ts` |
| Botón "Ingresar" → `https://app.olivaia.com/` (¿hay portal de clientes? si no, hay que quitarlo o cambiarlo) | `src/content/site.ts` (`loginUrl`) |
| Nombre de la persona de contacto "Valentina" | `src/content/site.ts` (`advisor`), se ve en /dudas |
| Redes sociales del pie: Instagram, LinkedIn y YouTube apuntan a `#` | `src/components/Footer.tsx`, `src/lib/structured-data.ts` (`sameAs`) |

## Precios y planes

| Dato | Dónde |
| --- | --- |
| Planes Arranque `$4,900` / Crecimiento `$9,900` / A la medida `A cotizar` (al mes, sin moneda escrita) | `src/content/producto.ts` (planes y comparativa), `src/lib/ai.ts` |
| Qué incluye cada plan y filas de la comparativa | `src/content/producto.ts` |
| Selector "Mensual / Anual · Ahorra 20%" (¿hay pago anual?) | `src/app/producto/page.tsx` |
| Precios "Desde" por tipo de negocio en la tabla de Soluciones | `src/content/soluciones.ts` |
| Plazo "primera automatización en 1–2 semanas" | `producto.ts`, `soluciones.ts`, `contacto.ts`, `src/lib/ai.ts` |

## Cifras ilustrativas

| Dato | Dónde |
| --- | --- |
| 24/7, < 1 min, 18 h ahorradas por semana, 11 herramientas, 30 min | `home.ts`, `producto.ts`, `nosotros.ts`, `contacto.ts`, `soluciones.ts` |
| "20+ mensajes al día" como punto de partida | `src/content/soluciones.ts` |
| "★ 4.9 · 120 reseñas" en la maqueta de Contacto | `src/content/contacto.ts` |
| Números de las maquetas (puntajes 84/100, +24 tareas, 38 citas ↑18 %, +38 %, panel de Producto) | `src/app/page.tsx`, `HomeHero.tsx`, `producto/page.tsx`, `soluciones.ts`, `contacto.ts` |

## Clientes, reseñas e historia

| Dato | Dónde |
| --- | --- |
| Carrusel de negocios "que ya dejan trabajar a la IA" (Clínica Dental Sonrisa, Distribuidora Andina, Casa Verde Inmobiliaria, Tienda Lúa, Despacho Ríos): se presentan como clientes reales | `src/content/home.ts` |
| Reseñas de inicio (dentista, tienda en línea, inmobiliaria) | `src/content/home.ts` |
| Reseñas de Nosotros (Paula R., Daniel R., Laura P., Andrés V., Camila T., Mateo G.) | `src/content/nosotros.ts` |
| Hitos 2024 · 2025 · 2026 · Hoy y "desde 2024" | `src/content/nosotros.ts` |
| Nombres de personas y clientes en las maquetas (Laura, Pedro, Ana M., Luis G., Carla R., Daniel Ríos…) | `producto.ts`, `soluciones.ts`, `contacto.ts`, `page.tsx` |

## Imágenes

| Dato | Dónde |
| --- | --- |
| `foto-equipo.png` muestra una taza con la palabra **"Tinto"** (se ve en Nosotros y en Soluciones) | `public/images/foto-equipo.png` |
| Las fotos siguen siendo las de Tinto, generadas con IA; reemplazar por material propio con derechos | `public/images/*.png`, `*.jpg` |
| Logo provisional: palabra "oliva" en Plus Jakarta Sans y flor de cuatro pétalos | `public/images/oliva-logo.png`, `oliva-mark.png`, `oliva-blanco.png` |
| El logo animado del header (hoja de sprites de Tinto) quedó **apagado**; se usa el logo fijo y la flor al compactar | `src/components/HeaderLogo.tsx` (`ANIMATE_LOGO`) |

## Otros

| Dato | Dónde |
| --- | --- |
| Respuestas del chat del asistente (precios, plazos, integraciones) | `src/lib/ai.ts` |
| Enlaces de Términos y Privacidad (`href="#"`) | `src/components/Footer.tsx` |
