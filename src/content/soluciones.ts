export const solHero = {
  ghost: 'Para cada negocio',
  title: 'Una solución para',
  accent: 'cada tipo de negocio.',
  text: 'Clínicas, tiendas en línea, inmobiliarias y despachos atienden distinto. Configuramos la IA según cómo trabajas tú: tus horarios, tus precios y tus reglas.',
  board: {
    title: 'Tu equipo + IA',
    period: 'Reparto de conversaciones',
    columns: [
      {
        label: 'ANA M.',
        count: 9,
        items: [
          ['M', 'Marta Rojas', 'Cita', 72, false],
          ['P', 'Paula Ríos', 'Cotización', 84, true],
          ['L', 'Laura Vega', 'Pedido', 64, false],
          ['J', 'Jorge Peña', 'Consulta', 61, false],
        ],
      },
      {
        label: 'LUIS G.',
        count: 6,
        items: [
          ['P', 'Pedro Díaz', 'Limpieza dental', 91, true],
          ['J', 'Jorge Peña', 'Consulta', 61, false],
          ['S', 'Sofía Mora', 'Recorrido', 88, true],
        ],
      },
      {
        label: 'CARLA R.',
        count: 11,
        items: [
          ['D', 'Daniel León', 'Cotización', 95, true],
          ['A', 'Ana Cano', 'Cita', 93, true],
          ['I', 'Iván Ruiz', 'Pedido', 90, true],
        ],
      },
    ],
    card: {
      label: 'TRASPASO DE LA IA',
      badge: 'Nueva',
      title: 'Sofía Mora → Luis G.',
      rows: [
        ['Motivo', 'Pidió un recorrido'],
        ['Canal', 'WhatsApp'],
      ],
    },
  },
} as const;

export const solFor = {
  ghost: 'Para quién es',
  title: 'Negocios que ya venden y quieren',
  accent: 'crecer con orden',
  alt: 'Dueña de un café atendiendo el teléfono junto a su portátil',
  live: 'IA en vivo · atención 24/7',
  today: {
    label: 'TAREAS DE LA IA HOY',
    value: '+24',
    rows: [
      ['L', 'Laura Vega', 'Horarios · WhatsApp', 'Nueva', true],
      ['P', 'Pedro Díaz', 'Cita jueves 10:00', 'En curso', false],
    ],
    progress: 72,
    goal: 'Meta semanal',
  },
  citas: { label: 'CITAS AGENDADAS', value: '38', delta: '↑ 18%' },
  card: {
    label: '¿ES PARA TU NEGOCIO?',
    badge: 'Punto de partida',
    big: '20+',
    text: 'mensajes al día es el punto desde el que la IA tiene más sentido para un negocio.',
    scale: ['Hoy', '20+ al día', 'Crecimiento'],
    checks: [
      ['Ya venden y reciben mensajes todos los días.', '20+ mensajes'],
      ['Quieren atender rápido sin contratar más gente.', 'Respuesta < 1 min'],
      ['Buscan dejar de hacer a mano lo repetitivo.', 'Tareas solas'],
    ],
    stats: [
      ['24/7', 'atención a tus clientes'],
      ['< 1 min', 'tiempo de respuesta'],
      ['18 h', 'ahorradas por semana'],
    ],
  },
};

export const solTypes = {
  ghost: 'Tu negocio',
  title: '¿Cómo trabajas?',
  sub: 'Tres tipos de negocio, tres formas de configurar la IA.',
  items: [
    {
      image: '/images/foto-clinica.jpg',
      alt: 'Recepción de una clínica dental atendiendo a un paciente',
      chip: 'Agenda siempre al día',
      chipColor: '#2fbf71',
      glass: ['HOY', '8 citas agendadas por la IA', 'Laura, Pedro y Ana', '+12'],
      range: 'Citas y pacientes',
      title: 'Clínica o consultorio',
      text: 'Deja la agenda en papel: la IA contesta, agenda, confirma y recuerda cada cita.',
      checks: ['Agenda automática', 'Recordatorios de cita', 'WhatsApp integrado'],
    },
    {
      image: '/images/foto-tienda.jpg',
      alt: 'Dueñas de una tienda en línea empacando pedidos',
      chip: 'Atención 24/7',
      chipColor: '#e8782a',
      glass: ['PEDIDO EN CAMINO', 'Avisó a Marta Rojas', 'Por WhatsApp, sin intervenir', '+1'],
      range: 'Pedidos y ventas',
      title: 'Tienda en línea',
      text: 'Responde dudas, confirma pedidos y avisa envíos sin perder ninguna venta.',
      checks: ['Respuestas 24/7', 'Avisos de pedido', 'Shopify y Stripe'],
    },
    {
      image: '/images/foto-inmobiliaria.jpg',
      alt: 'Asesora inmobiliaria mostrando opciones en una tableta a una pareja',
      chip: '3 herramientas conectadas',
      chipColor: '#2fbf71',
      glass: ['REPORTE SEMANAL', '42 clientes con seguimiento', 'HubSpot y Google Sheets', '+38%'],
      range: 'Inmobiliaria o despacho',
      title: 'Negocio de servicios',
      text: 'Da seguimiento a cada interesado, envía cotizaciones y llena tus reportes sin hacerlo a mano.',
      checks: ['Seguimiento automático', 'Cotizaciones y cobros', 'CRM e integraciones'],
    },
  ],
};

export const solSteps = {
  ghost: 'Paso a paso',
  title: 'Del diagnóstico a tu primera automatización',
  sub: 'Cuatro pasos, sin tecnicismos ni meses de espera.',
  items: [
    ['Diagnóstico gratis', '30 minutos para ver qué automatizar primero.'],
    ['Diseñamos y conectamos', 'Conectamos la IA a tu WhatsApp, correo y calendario.'],
    ['Probamos con casos reales', 'La probamos con tus mensajes antes de lanzarla.'],
    ['Medimos y ajustamos', 'Revisamos resultados y la ajustamos cada mes.'],
  ],
};

export const solTable = {
  ghost: 'Qué incluye',
  title: 'Cada negocio, en una tabla',
  sub: 'Qué incluye la IA según tu tipo de negocio.',
  cols: ['Clínica o consultorio', 'Tienda en línea', 'Negocio de servicios'],
  rows: [
    ['Ideal para', 'Citas y pacientes', 'Pedidos y ventas', 'Clientes y cotizaciones'],
    ['Implementación', '1 a 2 semanas', '1 a 2 semanas', 'A medida'],
    ['Integraciones', 'WhatsApp + Calendar', 'Shopify + Stripe', 'HubSpot + Sheets'],
    ['Reportes', 'Citas y asistencia', 'Ventas y pedidos', 'Seguimiento y cobros'],
    ['Desde', 'Desde $800 USD / mes', 'Desde $1,200 USD / mes', 'Desde $1,800 USD / mes'],
  ],
};

export const solBenefit = {
  ghost: 'Para quién es',
  title: '¿Quién se beneficia más?',
  items: [
    {
      chips: [
        ['Cita', 'a'],
        ['Recordatorio', 'b'],
      ],
      bars: [90, 70, 55],
      title: 'Clínicas y consultorios',
      text: 'Consultorios que pierden citas por no contestar a tiempo.',
    },
    {
      chips: [['24/7', 'a']],
      bars: [80, 95, 60],
      title: 'Tiendas en línea',
      text: 'Tiendas que contestan lo mismo todo el día y quieren vender más sin contratar.',
    },
    {
      chips: [['Seguimiento', 'b']],
      bars: [65, 85, 50],
      title: 'Negocios de servicios',
      text: 'Inmobiliarias y despachos que reciben decenas de mensajes al día y no quieren perder ninguno.',
    },
  ] as Array<{ chips: Array<[string, 'a' | 'b']>; bars: number[]; title: string; text: string }>,
};

export const solClosing = {
  title: 'Cuéntanos cómo trabajas.',
  accent: 'Nosotros lo automatizamos.',
  text: 'Agenda tu diagnóstico gratis de 30 minutos y sal con un plan claro, sin compromiso.',
};
