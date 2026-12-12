/** Redacción basada en src/content/*.ts; sin cifras ni datos pendientes de confirmar. */
export const seoPages = {
  '/': {
    title: 'Implementación y automatización con IA para tu negocio',
    description:
      'OLIVA IA pone asistentes de IA a contestar WhatsApp, agendar citas y dar seguimiento a tus clientes, conectados a las herramientas que ya usas. Diagnóstico gratis.',
    label: 'Inicio',
    priority: 1,
  },
  '/producto': {
    title: 'Atención 24/7, agenda automática y seguimiento con IA',
    description:
      'Conoce los servicios de OLIVA IA: atención 24/7 por WhatsApp e Instagram, agenda automática, seguimiento de clientes, cobros y reportes con inteligencia artificial.',
    label: 'Servicios',
    priority: 0.9,
  },
  '/soluciones': {
    title: 'IA para clínicas, tiendas en línea y negocios de servicios',
    description:
      'Explora cómo OLIVA IA se adapta a clínicas y consultorios, tiendas en línea y negocios de servicios. Automatiza mensajes, citas y seguimiento sin cambiar tus herramientas.',
    label: 'Soluciones',
    priority: 0.8,
  },
  '/nosotros': {
    title: 'Nuestro equipo, valores e historia',
    description:
      'Conoce al equipo detrás de OLIVA IA y los valores que guían cada implementación. Ponemos la IA a trabajar para que tu negocio tenga más tiempo para crecer.',
    label: 'Nosotros',
    priority: 0.6,
  },
  '/dudas': {
    title: 'Preguntas frecuentes sobre la automatización con IA',
    description:
      'Resuelve tus dudas sobre cómo funciona OLIVA IA, qué tareas automatiza y cómo empezar. Lee las preguntas frecuentes o conversa con el equipo sobre tu negocio.',
    label: 'Dudas',
    priority: 0.7,
  },
  '/contacto': {
    title: 'Conversemos sobre la IA para tu negocio',
    description:
      'Cuéntanos qué tarea te quita más tiempo hoy. Conoce las formas de conversar con OLIVA IA y da el primer paso para que la IA trabaje por ti.',
    label: 'Contacto',
    priority: 0.7,
  },
  '/agendar': {
    title: 'Agenda tu diagnóstico gratis',
    description:
      'Agenda tu diagnóstico gratis de 30 minutos: elige día y hora y déjanos tus datos. Te decimos qué conviene automatizar primero en tu negocio, sin compromiso.',
    label: 'Agendar',
    priority: 0.3,
  },
  '/privacidad': {
    title: 'Aviso de privacidad',
    description:
      'Qué datos personales recaba OLIVA IA en sus formularios, para qué los usa y cómo conocer, corregir o borrar tus datos cuando quieras.',
    label: 'Aviso de privacidad',
    priority: 0.2,
  },
  '/terminos': {
    title: 'Términos del servicio',
    description:
      'Condiciones para usar el sitio de OLIVA IA, agendar el diagnóstico gratis y contratar sus planes de automatización con IA.',
    label: 'Términos',
    priority: 0.2,
  },
} as const;
export type SeoPath = keyof typeof seoPages;
export const seoPaths = Object.keys(seoPages) as SeoPath[];
// Actualizar solo al cambiar contenido público; no usar la fecha de cada visita/build.
export const seoLastModified = '2026-12-11';
