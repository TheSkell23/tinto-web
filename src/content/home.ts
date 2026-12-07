export const homeHero = {
  tagline: 'Que la IA trabaje. Tu negocio florece.',
  eyebrow: 'Implementación y automatización con IA',
  title: { line1: 'Que la IA trabaje.', line2: 'Tu negocio', accent: 'florece' },
  body: ' Asistentes de IA que contestan, agendan y dan seguimiento a tus clientes, 24/7.',
  cta: 'Agenda tu diagnóstico gratis',
  secondary: 'Cómo trabajamos',
  note: '30 minutos · sin compromiso · te decimos qué automatizar primero',
  announce: { text: 'Estamos abriendo nuestros primeros cupos ·', link: 'Reserva el tuyo' },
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
  trust: {
    label: 'Negocios que ya dejan trabajar a la IA',
    logos: [
      'Clínica Dental Sonrisa',
      'Distribuidora Andina',
      'Casa Verde Inmobiliaria',
      'Tienda Lúa',
      'Despacho Ríos',
    ],
  },
};

export const homeSteps = {
  ghost: '3 pasos simples',
  title: 'Empieza en tres pasos',
  sub: 'Diagnóstico, implementación y acompañamiento. Sin tecnicismos.',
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
  sub: 'Desde el primer mensaje hasta la venta cobrada.',
  items: [
    { icon: 'chat', title: 'Atención 24/7', text: 'Contesta WhatsApp, Instagram y correo al instante.' },
    {
      icon: 'shield',
      title: 'Agenda automática',
      text: 'Agenda, confirma y recuerda tus citas.',
    },
    { icon: 'columns', title: 'Seguimiento', text: 'Da seguimiento a cada cliente y lo guarda en tu CRM.' },
    { icon: 'bars', title: 'Cobros y reportes', text: 'Cobra, manda facturas y llena tus reportes.' },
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
  text: 'Ideal para clínicas, tiendas en línea, inmobiliarias y despachos que ya venden todos los días.',
  alt: 'Equipo de un negocio revisando su panel en un portátil',
  checks: [
    'Contestan lo mismo todos los días por WhatsApp.',
    'Agendan a mano y se les pasan los seguimientos.',
    'Quieren crecer sin cambiar sus herramientas.',
  ],
};

export const homeReviews = {
  ghost: 'Lo que dicen',
  title: 'Negocios que ya delegan en la IA',
  items: [
    {
      quote: '“La IA contesta y agenda por WhatsApp; ya no perdemos pacientes de noche.”',
      initial: 'S',
      role: 'Dentista',
      org: 'Clínica Dental Sonrisa',
    },
    {
      quote: '“Los clientes preguntan por su pedido y la IA les responde al momento.”',
      initial: 'L',
      role: 'Dueña de tienda en línea',
      org: 'Tienda Lúa',
    },
    {
      quote: '“Cada interesado recibe seguimiento y llega listo para el recorrido.”',
      initial: 'J',
      role: 'Director de inmobiliaria',
      org: 'Casa Verde Inmobiliaria',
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
      a: 'Con un diagnóstico gratis de 30 minutos. Sales con un plan claro aunque no trabajes con nosotros.',
    },
  ],
};

export const homeWork = {
  eyebrow: 'CÓMO TRABAJAMOS',
  title: 'Sembramos la IA en tu negocio.',
  accent: 'Tú cosechas tiempo.',
  items: [
    { title: 'Diagnosticamos', text: 'Vemos qué te quita más tiempo y qué automatizar primero.' },
    { title: 'Implementamos', text: 'Conectamos la IA a tus canales y la probamos con casos reales.' },
    { title: 'Acompañamos', text: 'Medimos resultados y la ajustamos cada mes.' },
  ],
  closing: {
    title: '¿Listo para que tu negocio florezca?',
    text: 'Agenda tu diagnóstico gratis y sal con un plan claro. Sin compromiso.',
  },
};
