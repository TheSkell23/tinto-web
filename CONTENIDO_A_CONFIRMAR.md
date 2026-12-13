# Contenido de ejemplo a confirmar (OLIVA IA)

Rama `olivos`: sitio de OLIVA IA, construido sobre una plantilla anterior (Tinto).
Todo lo de esta lista es **de ejemplo** y hay que confirmarlo o cambiarlo antes de publicar.

## Datos de la empresa

| Dato | Dónde |
| --- | --- |
| Correos `hola@olivaia.com`, `citas@olivaia.com` (el dominio es provisional) | `src/content/site.ts`, `contacto.ts`, `dudas.ts` |
| Teléfono y WhatsApp `+57 350 730 2224` (confirmado). País: la web dice México y el número es de Colombia | `src/content/site.ts`, `contacto.ts` |
| "Atendemos en línea en toda América" (sin oficina física; confirmado) | `src/content/site.ts`, `contacto.ts`, `nosotros.ts` |
| Horario Lun–Vie 9:00–18:00, sábado 10:00–15:00, domingo cerrado | `src/content/contacto.ts`, `site.ts` |
| Dirección de la web de OLIVA WEB: mientras esté vacía, la sección "Familia OLIVA" de la portada no muestra el enlace "Ver OLIVA WEB" | `src/content/site.ts` (`olivaWebUrl`) |
| OLIVA MARKETING (estudio hermano) y lo que ofrece: anuncios en Meta y Google, redes sociales y contenido, campañas por WhatsApp, reportes de resultados. Su dirección web está vacía, así que no se muestra "Ver OLIVA MARKETING" | `src/content/home.ts` (`homeBridge.marketing`), `src/content/site.ts` (`olivaMarketingUrl`) |
| Redes sociales del pie: Instagram, LinkedIn y YouTube apuntan a `#` | `src/components/Footer.tsx`, `src/lib/structured-data.ts` (`sameAs`) |

## Precios y planes

| Dato | Dónde |
| --- | --- |
| Planes Arranque `$800` / Crecimiento `$1,200` / A la medida `$1,800` al mes; anual = mensual × 12 (`$9,600` / `$14,400` / `$21,600`), sin descuento; en dólares (USD) y sin IVA (confirmado) | `src/content/producto.ts` (planes y comparativa), `src/content/soluciones.ts`, `src/content/dudas.ts`, `src/lib/ai.ts` |
| Qué incluye cada plan y filas de la comparativa | `src/content/producto.ts` |
| Selector "Mensual / Anual": funciona y muestra el anual como mensual × 12, sin descuento | `src/app/producto/page.tsx` |
| Catálogo de servicios: 16 servicios (4 por categoría), con su plan ("Todos los planes", "Desde Crecimiento", "Plan A la medida") y sus cifras de ejemplo (92% asistencia, 96% ocupación…). Confirmar que todos se ofrecen | `src/content/producto.ts` (`moduleCards`) |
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
| Nombres de personas y clientes en las maquetas (Laura, Pedro, Ana M., Luis G., Carla R., Daniel Ríos…) | `producto.ts`, `soluciones.ts`, `contacto.ts`, `page.tsx` |

## Imágenes

| Dato | Dónde |
| --- | --- |
| Fotos de banco de Pexels (licencia libre, uso comercial sin atribución; no son del equipo real): soporte 8204396, equipo 7889209, oficina 5324874, corredora 7163395, escritorio 1181307, cafetería 4340139, punto de partida 313690, mensajes 5053765, clínica 6809658, tienda 7857528, inmobiliaria 8730014, reportes 5466250, agenda 14299948, café 10375878 — `pexels.com/photo/<id>`. La franja de colinas de la portada sigue con la imagen anterior (`colinas-escritorio.jpg`, generada con IA) | `public/images/*.jpg` |
| Las imágenes anteriores (generadas con IA) quedaron guardadas fuera del sitio | `assets/imagenes-anteriores/` |
| Logo provisional: palabra "oliva" en Plus Jakarta Sans y flor de cuatro pétalos | `public/images/oliva-logo.png`, `oliva-mark.png` |

## Otros

| Dato | Dónde |
| --- | --- |
| Respuestas del chat del asistente (precios, plazos, integraciones) | `src/lib/ai.ts` |
| Aviso de privacidad y Términos: datos ya llenos (OLIVA S.A.S., Villa del Rosario, Colombia, jueces de Cúcuta); falta el NIT y la revisión del abogado | `src/content/legal.ts` (páginas `/privacidad` y `/terminos`) |
| Número de WhatsApp vacío: los botones de WhatsApp llevan al formulario hasta que se ponga | `src/content/site.ts` (`whatsapp`) |
