export type ModuleCard = {
  name: string;
  cat: 'Atender' | 'Agendar' | 'Seguir' | 'Medir';
  desc: string;
  price: string;
  tag: string;
  gradient: string;
  chips: string[];
  visual: 'channels' | 'score' | 'kanban' | 'bars';
};

export const categories = ['Todos', 'Atender', 'Agendar', 'Seguir', 'Medir'] as const;
export type Category = (typeof categories)[number];

export const moduleCards: ModuleCard[] = [
  {
    name: 'Atención 24/7',
    cat: 'Atender',
    desc: 'Contesta WhatsApp, Instagram y correo en segundos, a cualquier hora.',
    price: 'Todos los planes',
    tag: 'Más usado',
    gradient: 'linear-gradient(135deg,#ffe8d2,#ffbf99)',
    chips: ['WhatsApp', 'Instagram', 'Correo'],
    visual: 'channels',
  },
  {
    name: 'Agenda automática',
    cat: 'Agendar',
    desc: 'Agenda, confirma y recuerda citas sin que levantes el teléfono.',
    price: 'Desde Crecimiento',
    tag: 'Inteligente',
    gradient: 'linear-gradient(135deg,#fff4e6,#ffd2b0)',
    chips: ['Google Calendar', 'Confirmaciones', 'Recordatorios'],
    visual: 'score',
  },
  {
    name: 'Seguimiento',
    cat: 'Seguir',
    desc: 'Le escribe de nuevo a cada cliente y lo guarda en tu CRM.',
    price: 'Desde Crecimiento',
    tag: 'Visual',
    gradient: 'linear-gradient(135deg,#ffeedd,#ffc9a8)',
    chips: ['HubSpot', 'Etapas', 'Recordatorios'],
    visual: 'kanban',
  },
  {
    name: 'Cobros y reportes',
    cat: 'Medir',
    desc: 'Cobra, manda facturas y llena tus reportes semana a semana.',
    price: 'Plan A la medida',
    tag: 'Semanal',
    gradient: 'linear-gradient(135deg,#ffe4cc,#ffb98a)',
    chips: ['Stripe', 'Facturas', 'Reportes'],
    visual: 'bars',
  },
];

export const crmBoard = {
  title: 'Clientes',
  period: 'Esta semana',
  columns: [
    {
      label: 'NUEVO',
      count: 24,
      hot: false,
      items: [
        ['L', 'Laura Gómez', 'Limpieza dental', 72],
        ['P', 'Pedro Salas', 'Cotización', 58],
        ['A', 'Ana Torres', 'Pedido', 64],
        ['J', 'Jorge Peña', 'Recorrido', 61],
      ],
    },
    {
      label: 'AGENDADO',
      count: 12,
      hot: true,
      items: [
        ['M', 'Marta Rojas', 'Limpieza dental', 91],
        ['S', 'Sofía Cano', 'Consulta', 84],
        ['D', 'Daniel Ruiz', 'Cita', 88],
      ],
    },
    {
      label: 'CLIENTE',
      count: 8,
      hot: true,
      items: [
        ['P', 'Paula Ríos', 'Pedido', 95],
        ['T', 'Tienda Lúa', 'Cotización', 93],
        ['C', 'Casa Verde', 'Recorrido', 90],
      ],
    },
  ],
  card: {
    label: 'FICHA DE CLIENTE',
    badge: 'Calificado',
    title: 'Marta Rojas · Limpieza dental',
    rows: [
      ['Pregunta clave', '¿Qué día te queda mejor?'],
      ['Cita agendada', 'Jueves 10:00'],
    ],
  },
} as const;

export const productoHero = {
  ghost: 'Nuestros servicios',
  title: 'Asistentes de IA que',
  accent: 'atienden, agendan',
  titleEnd: 'y dan seguimiento a tus clientes.',
  text: 'Tu negocio contesta en segundos, a cualquier hora. OLIVA IA conecta asistentes a tu WhatsApp, correo y calendario para que tú te enfoques en vender.',
  stats: [
    ['24/7', 'de atención'],
    ['30 min', 'de diagnóstico gratis'],
    ['1–2 semanas', 'de implementación'],
  ] as const,
};

export const problems = {
  ghost: 'El punto de partida',
  title: 'Menos tiempo contestando,',
  accent: 'más cosecha medible.',
  items: [
    ['Mensajes sin respuesta', 'Te escriben de noche o en fin de semana y nadie contesta a tiempo.'],
    ['Citas agendadas a mano', 'Horas al teléfono confirmando, moviendo y recordando citas.'],
    [
      'Seguimiento que se pierde',
      'El cliente preguntó y pidió precio, pero nadie le volvió a escribir.',
    ],
  ],
};

export const principles = {
  ghost: 'Pensado para tu negocio',
  title: 'Cuatro ideas guían cada servicio',
  sub: 'Así decidimos qué automatizar y qué dejar en tus manos.',
  items: [
    ['Respuesta inmediata', 'Tus clientes reciben respuesta en segundos, a cualquier hora.'],
    ['Todo en un lugar', 'Mensajes, citas, clientes y ventas sin saltar entre apps.'],
    ['Se adapta a tu proceso', 'La IA sigue tus reglas, tus precios y tu forma de atender.'],
    ['Sin tecnicismos', 'Nosotros la instalamos y la probamos; tú solo la usas.'],
  ],
};

export const connections = {
  ghost: 'Conexiones',
  title: 'Se conecta con lo que ya usas',
  sub: 'No cambias de herramientas: lo unimos todo con n8n o Make.',
  items: [
    {
      icon: 'chat',
      title: 'WhatsApp e Instagram',
      text: 'La IA contesta y guarda cada conversación del cliente.',
    },
    {
      icon: 'calendar',
      title: 'Gmail y Google Calendar',
      text: 'Agenda, confirma y recuerda citas en tu calendario.',
    },
    {
      icon: 'table',
      title: 'HubSpot, Sheets y Notion',
      text: 'Guarda clientes, tareas y ventas donde ya los tienes.',
    },
    {
      icon: 'shield',
      title: 'Shopify y Stripe',
      text: 'Pedidos y cobros conectados, con tus datos protegidos.',
    },
  ],
};

export const features = {
  ghost: 'Funciones',
  title: 'Todo para atender sin perder clientes',
  sub: 'Cada servicio está pensado para que ningún mensaje se quede sin respuesta.',
  rows: [
    {
      tag: 'Resultados medibles',
      title: 'Mide cuánto trabajo hace la IA semana a semana',
      text: 'Indicadores simples: mensajes contestados, citas agendadas y horas ahorradas.',
      checks: [
        'Reporte semanal de tareas',
        'Recomendaciones de qué automatizar',
        'Resultados visibles en 30 días',
      ],
    },
    {
      tag: 'Todo en su lugar',
      title: 'Funcionando en una o dos semanas',
      text: 'Conectamos la IA y la probamos con casos reales, sin manuales ni tecnicismos.',
      checks: [
        'Diagnóstico gratis de 30 minutos',
        'Pruebas con casos reales',
        'Ajustes incluidos cada mes',
      ],
    },
    {
      tag: 'Crece con tu negocio',
      title: 'Más citas, más ventas',
      text: 'Cuando nadie se queda sin respuesta, vendes más. Mira el cambio en citas agendadas.',
      checks: [
        'Más citas agendadas por semana',
        'Menos clientes perdidos',
        'Un equipo con más tiempo libre',
      ],
    },
  ],
};

export const whyOliva = {
  ghost: 'Por qué OLIVA IA',
  title: 'IA que trabaja de verdad, sin pagar de',
  accent: 'más.',
  text: 'Contratar más personal es caro y lento. OLIVA IA conecta asistentes a lo que ya usas y los ajusta cada mes.',
  cta: 'Ver planes',
  boxTitle: 'Un asistente que atiende, agenda y cobra',
  checks: [
    'Atención 24/7',
    'Conectado a tus herramientas',
    'Recordatorios y seguimiento',
    'Acompañamiento cada mes',
  ],
};

export const dashboard = {
  ghost: 'Tu panel',
  title: 'Todo lo que hizo la IA en un solo lugar',
  sub: 'Un panel simple para ver tareas hechas, horas ahorradas y citas agendadas.',
};

export const plans = {
  ghost: 'Precios',
  title: 'Planes claros y simples',
  sub: 'Elige el que mejor se adapta a tu negocio.',
  items: [
    {
      name: 'Arranque',
      desc: 'Para negocios que empiezan a automatizar',
      price: '$4,900',
      featured: false,
      includes: ['1 asistente de IA', 'WhatsApp o Instagram', 'Soporte por correo'],
    },
    {
      name: 'Crecimiento',
      desc: 'Para negocios con mensajes todos los días',
      price: '$9,900',
      featured: true,
      includes: [
        'Atención 24/7 en tus canales',
        'Agenda automática',
        'Seguimiento a clientes',
        'Reporte semanal',
      ],
    },
    {
      name: 'A la medida',
      desc: 'Para negocios con varias sucursales',
      price: 'A cotizar',
      featured: false,
      includes: [
        'Varios asistentes de IA',
        'Cobros y reportes',
        'Integraciones a la medida',
        'Soporte prioritario',
      ],
    },
  ],
};

export const compare = {
  ghost: 'Comparar planes',
  title: 'Descubre el mejor plan para tu negocio',
  sub: 'La eficiencia empieza por tener todo en orden.',
  head: ['Arranque', 'Crecimiento', 'A la medida'],
  prices: ['$4,900', '$9,900', 'A cotizar'],
  rows: [
    ['Atención 24/7', true, true, true],
    ['Respuestas en segundos', true, true, true],
    ['Agenda automática', false, true, true],
    ['Seguimiento a clientes', false, true, true],
    ['Reportes', false, true, true],
    ['Cobros y facturas', false, false, true],
  ] as Array<[string, boolean, boolean, boolean]>,
};

export const productoClosing = {
  title: '¿Listo para que la IA trabaje por ti?',
  accent: 'Agenda tu diagnóstico gratis.',
  text: 'En 30 minutos revisamos tus procesos y sales con un plan claro, sin compromiso.',
};
