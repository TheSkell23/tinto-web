import { whatsappHref } from './site';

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
      '¿Qué incluye el diagnóstico gratis?',
      'Una videollamada de 30 minutos en la que revisamos cómo atiendes hoy, qué te quita más tiempo y qué conviene automatizar primero. Sales con un plan claro, sin compromiso.',
    ],
    [
      '¿Cómo empezamos?',
      'Con un diagnóstico gratis de 30 minutos para entender tu negocio y cómo trabajas hoy. De ahí sale un plan claro de qué automatizar primero.',
    ],
    [
      '¿Cuánto cuesta?',
      'El diagnóstico es gratis. Después hay tres planes en dólares: Arranque ($800 USD al mes), Crecimiento ($1,200 USD al mes) y A la medida ($1,800 USD al mes). Te damos el equivalente en tu moneda. También puedes pagar el año completo: el mensual por 12. Los precios no incluyen IVA; lo revisamos en la reunión de diagnóstico.',
    ],
    [
      '¿En cuánto tiempo queda lista?',
      'Tu primera automatización queda funcionando en 1 a 2 semanas. Antes de lanzarla la probamos con casos reales, y luego la medimos y ajustamos cada mes.',
    ],
    [
      '¿Qué pasa si la IA no sabe qué responder?',
      'Le pasa la conversación a una persona de tu equipo con todo el contexto, para que el cliente no tenga que repetir nada.',
    ],
    [
      '¿Necesito saber de tecnología?',
      'No. Nosotros conectamos y probamos la IA; tú solo revisas los resultados. Te explicamos todo en español y sin tecnicismos.',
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
  alt: 'Persona con audífonos sonriendo mientras atiende desde su escritorio',
  title: '¿Prefieres hablar con una persona?',
  text: 'Elige el canal que te quede mejor. Te respondemos en menos de 24 horas.',
  channels: [
    {
      icon: 'whatsapp',
      name: 'WhatsApp',
      sub: 'Chat con el equipo',
      time: '~15 min',
      href: whatsappHref(),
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
      sub: 'Lun – Vie · 9:00 – 18:00 (Colombia)',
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
