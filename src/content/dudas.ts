export const dudasHero = {
  ghost: 'Pregunta lo que quieras',
  title: 'Resolvemos',
  accent: 'tus dudas.',
  text: 'Pregúntale al asistente de OLIVA IA qué automatizamos, cuánto cuesta o cómo empezar. Si prefieres hablar con una persona, también estamos.',
};

export const chatWelcome =
  '¡Hola! Soy el asistente de OLIVA IA. Puedo contarte qué hacemos, cuánto cuesta o cómo empezar. ¿Qué quieres saber?';

export const quickQuestions = [
  '¿Cuánto cuesta?',
  '¿Cómo agendo el diagnóstico?',
  '¿Se integra con WhatsApp?',
  '¿Mis datos están seguros?',
];

export const ideaQuestions = [
  '¿Qué puede hacer la IA por mi negocio?',
  '¿Se conecta con mi CRM o mi tienda?',
  '¿En cuánto tiempo queda lista?',
  '¿El diagnóstico es gratis?',
];

/** Tarjeta bajo el título de las preguntas frecuentes. */
export const faqHelp = {
  title: '¿No encuentras tu pregunta?',
  text: 'Pregúntale al asistente o escríbenos. Te respondemos en menos de 24 horas.',
};

export const faqSection = {
  ghost: 'Lo básico',
  title: 'Preguntas frecuentes',
  sub: 'Lo que más nos preguntan antes de empezar.',
  items: [
    [
      '¿Qué hace OLIVA IA exactamente?',
      'Ponemos asistentes de IA a contestar WhatsApp, Instagram y correo, agendar citas, dar seguimiento a tus clientes y llenar tus reportes, conectados a lo que ya usas.',
    ],
    [
      '¿Reemplaza a mi equipo?',
      'No. La IA se encarga de lo repetitivo y tu equipo se queda con las conversaciones que importan, con más contexto y menos trabajo a mano.',
    ],
    [
      '¿Para qué tipo de negocio es?',
      'Para negocios que ya venden y reciben mensajes todos los días: clínicas, tiendas en línea, inmobiliarias y despachos.',
    ],
    [
      '¿Cómo empezamos?',
      'Con un diagnóstico gratis de 30 minutos para entender tu negocio y cómo trabajas hoy. De ahí sale un plan claro de qué automatizar primero.',
    ],
    [
      '¿Cuánto cuesta?',
      'El diagnóstico es gratis. Después hay tres planes mensuales: Arranque ($4,900), Crecimiento ($9,900) y A la medida (a cotizar). Sin tarjeta y sin letra chica.',
    ],
    [
      '¿En cuánto tiempo queda lista?',
      'Tu primera automatización queda funcionando en 1 a 2 semanas. Antes de lanzarla la probamos con casos reales, y luego la medimos y ajustamos cada mes.',
    ],
    [
      '¿Con qué herramientas se conecta?',
      'Con lo que ya usas: WhatsApp, Instagram, Gmail, Google Calendar, Google Sheets, HubSpot, Shopify, Stripe, Notion, n8n y Make. No cambias de herramientas.',
    ],
    [
      '¿Mis datos están seguros?',
      'Tus datos son tuyos: la IA solo accede a lo que necesita, con permisos que tú controlas, y puedes pedirnos que los borremos o exportarlos cuando quieras.',
    ],
  ] as Array<[string, string]>,
};

export const humanCard = {
  alt: 'Persona del equipo de OLIVA IA con audífonos sonriendo',
  title: '¿Prefieres hablar con una persona?',
  text: 'Elige el canal que te quede mejor. Te respondemos en menos de 24 horas.',
  channels: [
    {
      icon: 'whatsapp',
      name: 'WhatsApp',
      sub: 'Chat con el equipo',
      time: '~15 min',
      href: '/contacto',
    },
    {
      icon: 'mail',
      name: 'Correo',
      sub: 'hola@olivaia.com',
      time: '< 24 h',
      href: 'mailto:hola@olivaia.com',
    },
    {
      icon: 'phone',
      name: 'Llamada',
      sub: 'Lun – Vie · 9:00 – 18:00',
      time: 'Agendar',
      href: '/agendar',
    },
  ],
};

export const dudasClosing = {
  title: '¿Todavía con dudas?',
  accent: 'Conversemos.',
  text: 'Agenda tu diagnóstico gratis de 30 minutos y sales con un plan claro.',
};
