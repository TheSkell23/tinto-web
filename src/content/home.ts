export const homeHero = {
  tagline: 'Que la IA trabaje. Tu negocio florece.',
  eyebrow: 'Implementación y automatización con IA',
  title: { line1: 'Que la IA trabaje.', line2: 'Tu negocio', accent: 'florece' },
  body: 'Asistentes de IA que contestan WhatsApp, agendan citas y dan seguimiento a tus clientes 24/7, en las herramientas que ya usas.',
  cta: 'Agenda tu diagnóstico gratis',
  secondary: 'Cómo trabajamos',
  note: '30 minutos · sin compromiso · te decimos qué automatizar primero',
  announce: { text: 'Cupos de implementación abiertos ·', link: 'Reserva tu diagnóstico' },
  tools: {
    label: 'Lo que la IA hace por ti',
    labelMore: ', en las herramientas que ya usas',
    items: [
      { name: 'WhatsApp', logo: 'whatsapp', action: 'responde mensajes 24/7' },
      { name: 'Instagram', logo: 'instagram', action: 'contesta DMs y comentarios' },
      { name: 'Gmail', logo: 'gmail', action: 'contesta correos en segundos' },
      { name: 'Google Calendar', logo: 'googlecalendar', action: 'agenda citas sola' },
      { name: 'Google Sheets', logo: 'googlesheets', action: 'llena tus reportes' },
      { name: 'HubSpot', logo: 'hubspot', action: 'guarda y sigue cada lead' },
      { name: 'Stripe', logo: 'stripe', action: 'cobra y manda facturas' },
      { name: 'Notion', logo: 'notion', action: 'ordena notas y tareas' },
      { name: 'n8n', logo: 'n8n', action: 'conecta todos tus flujos' },
      { name: 'Make', logo: 'make', action: 'automatiza procesos largos' },
    ],
  },
  /** Conversación de ejemplo del chat de WhatsApp (q = cliente, a = asistente). */
  chat: [
    { q: 'Hola, ¿siguen abiertos? 🙂', a: '¡Hola! Te atiendo 24/7. ¿En qué te puedo ayudar?' },
    { q: '¿Tienen lugar el jueves?', a: 'Sí 🙌 Te agendé el jueves a las 10:00. Te llegará un recordatorio.', cita: true },
    { q: 'Ya hice el pago', a: '¡Recibido! Tu factura ya está en tu correo 🧾' },
    { q: '¿Me reenvían la cotización?', a: 'Claro, te la acabo de enviar por correo ✉️' },
    { q: 'Quiero info del plan', a: 'Te mando los detalles. Guardé tus datos para darte seguimiento ✅' },
  ],
  toasts: [
    ['📩', 'Nuevo lead de Instagram', 'Guardado en HubSpot'],
    ['💳', 'Pago recibido', 'Factura enviada sola'],
    ['🔔', 'Recordatorio enviado', 'Cita de mañana, 9:30'],
    ['✉️', 'Correo respondido', 'Cotización enviada al cliente'],
  ] as [string, string, string][],
  card: {
    label: 'FICHA DE CLIENTE',
    badge: 'Lista para cita',
    title: '¿Qué sabe tu equipo antes de atender al cliente?',
    rows: [
      ['Interés', 'Limpieza dental'],
      ['Pregunta clave', '¿Qué día te queda mejor?'],
    ],
    steps: ['Atendido', 'Agendado', 'Confirmado'],
  },

};

export const homeSteps = {
  ghost: '3 pasos simples',
  title: 'Empieza en tres pasos',
  sub: 'Diagnóstico gratis, implementación en 1 a 2 semanas y ajustes cada mes. Sin tecnicismos.',
};

export const homeBanner = {
  alt: 'Colinas verdes',
  ghost: 'Tu negocio',
  title: 'Tú atiendes lo importante.',
  accent: 'La IA hace el resto.',
  sub: 'Asistentes que trabajan 24/7 para que solo te preocupes por crecer.',
};

export const homeModules = {
  ghost: 'Lo que hacemos',
  title: 'Una IA, cuatro servicios',
  sub: 'Del primer mensaje a la venta cobrada, sin saltar entre apps.',
  items: [
    { icon: 'chat', title: 'Atención 24/7', text: 'Contesta WhatsApp, Instagram y correo en segundos, de día y de noche.' },
    {
      icon: 'shield',
      title: 'Agenda automática',
      text: 'Agenda, confirma y recuerda citas en tu calendario, sin llamadas.',
    },
    { icon: 'columns', title: 'Seguimiento', text: 'Le vuelve a escribir a cada cliente y lo guarda en tu CRM.' },
    { icon: 'bars', title: 'Cobros y reportes', text: 'Manda links de pago y facturas, y llena tus reportes de la semana.' },
  ],
};

export const homeStats = [
  { value: '24/7', label: 'atención a tus clientes' },
  { value: '< 1 min', label: 'tiempo de respuesta' },
  { value: '18 h', label: 'ahorradas por semana' },
  { value: '11', label: 'herramientas que conectamos' },
];

export const homeFor = {
  ghost: 'Para quién es',
  title: 'Negocios que reciben mensajes y quieren',
  accent: 'crecer sin saturarse',
  text: 'Ideal para clínicas, consultorios, tiendas en línea, inmobiliarias y despachos que ya venden y reciben mensajes todos los días.',
  alt: 'Dueña de un café atendiendo el teléfono junto a su portátil',
  checks: [
    'Contestan lo mismo todos los días por WhatsApp.',
    'Agendan a mano y se les pasan los seguimientos.',
    'Quieren crecer sin contratar más gente ni cambiar sus herramientas.',
  ],
};

/** Negocio nuevo: en lugar de reseñas, tres compromisos concretos (se pueden cambiar por reseñas reales más adelante). */
export const homeReviews = {
  ghost: 'Nuestro compromiso',
  title: 'Lo que te prometemos desde el primer día',
  items: [
    {
      quote: 'Diagnóstico gratis y sin compromiso: sales con un plan claro aunque no trabajes con nosotros.',
      initial: '1',
      role: 'Diagnóstico',
      org: '30 minutos, gratis',
    },
    {
      quote: 'Tu primera automatización funcionando en 1 a 2 semanas, probada con tus mensajes reales.',
      initial: '2',
      role: 'Implementación',
      org: 'Sin tecnicismos',
    },
    {
      quote: 'Cada mes revisamos resultados contigo y ajustamos la IA a tu forma de atender.',
      initial: '3',
      role: 'Acompañamiento',
      org: 'Revisión mensual',
    },
  ],
};

export const homeQuick = {
  ghost: 'Lo básico',
  title: 'Preguntas rápidas',
  link: 'Preguntarle al asistente →',
  items: [
    {
      q: '¿Reemplaza a mi equipo?',
      a: 'No. Tu equipo sigue al frente; la IA se encarga de lo repetitivo para que atiendan lo importante.',
    },
    {
      q: '¿Tengo que cambiar mis herramientas?',
      a: 'No. Conectamos la IA a lo que ya usas: WhatsApp, Gmail, Google Calendar, HubSpot, Shopify y más.',
    },
    {
      q: '¿Cómo empezamos?',
      a: 'Con un diagnóstico gratis de 30 minutos por videollamada. Sales con un plan claro de qué automatizar primero, aunque no trabajes con nosotros.',
    },
  ],
};

export const homeWork = {
  eyebrow: 'CÓMO TRABAJAMOS',
  title: 'Sembramos la IA en tu negocio.',
  accent: 'Tú cosechas tiempo.',
  items: [
    { title: 'Diagnosticamos', text: 'En 30 minutos vemos qué te quita más tiempo y qué conviene automatizar primero.' },
    { title: 'Implementamos', text: 'Conectamos la IA a tus canales y la probamos con tus mensajes reales en 1 a 2 semanas.' },
    { title: 'Acompañamos', text: 'Revisamos resultados cada mes y la ajustamos a tu forma de atender.' },
  ],
  closing: {
    title: '¿Listo para que tu negocio florezca?',
    text: 'Agenda tu diagnóstico gratis y sal con un plan claro. Sin compromiso.',
  },
};

/** Familia OLIVA: estudios hermanos de marketing y de diseño web, junto a OLIVA IA.
    Las tarjetas siguen el camino del cliente: el marketing lo atrae, la web lo convence y la IA lo atiende. */
export const homeBridge = {
  eyebrow: 'Familia OLIVA',
  title: 'El marketing atrae, la web convence.',
  accent: 'La IA atiende.',
  text: '¿Necesitas más clientes, una web que venda o las dos? Nuestros estudios hermanos, OLIVA MARKETING y OLIVA WEB, los atraen y los convencen, y tu IA atiende cada mensaje que llegue.',
  marketing: {
    name: 'OLIVA MARKETING',
    tag: 'Marketing digital',
    points: ['Anuncios en Meta y Google', 'Redes sociales y contenido', 'Campañas por WhatsApp', 'Reportes de resultados'],
  },
  web: {
    name: 'OLIVA WEB',
    tag: 'Diseño y desarrollo web',
    points: ['Landing page', 'Web de empresa', 'Tienda online', 'Rediseño y mantenimiento'],
  },
  ia: {
    name: 'OLIVA IA',
    tag: 'Automatización con IA',
    points: ['Responde WhatsApp 24/7', 'Agenda citas sola', 'Da seguimiento a cada cliente'],
  },
  cta: 'Quiero combinar servicios',
  note: 'Un solo diagnóstico gratis para los tres.',
};
