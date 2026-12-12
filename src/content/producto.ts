/** Dibujo de cada tarjeta del catálogo (ProductCatalog.tsx). */
export type ModuleVisual =
  | { kind: 'chips'; items: Array<[label: string, color: string]> }
  | { kind: 'ring'; value: string; label: string; pct: number }
  | { kind: 'board'; cols: [string, string, string] }
  | { kind: 'bars'; heights: number[] };

export type ModuleCard = {
  name: string;
  cat: 'Atender' | 'Agendar' | 'Seguir' | 'Medir';
  desc: string;
  price: string;
  tag: string;
  gradient: string;
  chips: string[];
  visual: ModuleVisual;
  /** El mejor de su categoría: es el que se ve con el filtro "Todos". */
  top?: boolean;
};

export const categories = ['Todos', 'Atender', 'Agendar', 'Seguir', 'Medir'] as const;
export type Category = (typeof categories)[number];

const G = {
  a: 'linear-gradient(135deg,#ffe8d2,#ffbf99)',
  b: 'linear-gradient(135deg,#fff4e6,#ffd2b0)',
  c: 'linear-gradient(135deg,#ffeedd,#ffc9a8)',
  d: 'linear-gradient(135deg,#ffe4cc,#ffb98a)',
};
const GREEN = '#2fbf71';
const ORANGE = '#e8782a';
const RUST = '#c2561a';

/** Cuatro servicios por categoría: cada filtro llena una fila completa; "Todos" muestra el `top` de cada una. */
export const moduleCards: ModuleCard[] = [
  // ---------- Atender ----------
  {
    name: 'Atención 24/7',
    top: true,
    cat: 'Atender',
    desc: 'Contesta WhatsApp, Instagram y correo en segundos, a cualquier hora.',
    price: 'Todos los planes',
    tag: 'Más usado',
    gradient: G.a,
    chips: ['WhatsApp', 'Instagram', 'Correo'],
    visual: {
      kind: 'chips',
      items: [
        ['WhatsApp · 12', GREEN],
        ['Correo · 7', ORANGE],
        ['Instagram · 5', RUST],
      ],
    },
  },
  {
    name: 'Respuestas con tu tono',
    cat: 'Atender',
    desc: 'Aprende tus precios, horarios y forma de hablar para responder como tu equipo.',
    price: 'Todos los planes',
    tag: 'Personalizado',
    gradient: G.b,
    chips: ['Catálogo', 'Preguntas frecuentes', 'Tu tono'],
    visual: {
      kind: 'chips',
      items: [
        ['Precio enviado', GREEN],
        ['Horario enviado', ORANGE],
        ['Ubicación enviada', RUST],
      ],
    },
  },
  {
    name: 'Captura de prospectos',
    cat: 'Atender',
    desc: 'Pide nombre, teléfono y qué busca cada cliente nuevo, sin formularios.',
    price: 'Todos los planes',
    tag: 'Ventas',
    gradient: G.c,
    chips: ['Datos de contacto', 'Interés', 'CRM'],
    visual: {
      kind: 'chips',
      items: [
        ['Nombre ✓', GREEN],
        ['Teléfono ✓', GREEN],
        ['Interés: alto', ORANGE],
      ],
    },
  },
  {
    name: 'Paso a tu equipo',
    cat: 'Atender',
    desc: 'Cuando la conversación lo pide, avisa a una persona con todo el contexto.',
    price: 'Todos los planes',
    tag: 'Seguro',
    gradient: G.d,
    chips: ['Alertas', 'Historial', 'Equipo'],
    visual: {
      kind: 'chips',
      items: [
        ['Cliente pide asesor', ORANGE],
        ['Aviso a Ana', RUST],
        ['Ana tomó el chat', GREEN],
      ],
    },
  },

  // ---------- Agendar ----------
  {
    name: 'Agenda automática',
    top: true,
    cat: 'Agendar',
    desc: 'Agenda, confirma y recuerda citas sin que levantes el teléfono.',
    price: 'Desde Crecimiento',
    tag: 'Inteligente',
    gradient: G.b,
    chips: ['Google Calendar', 'Confirmaciones', 'Recordatorios'],
    visual: { kind: 'ring', value: '84', label: 'PUNTAJE', pct: 84 },
  },
  {
    name: 'Recordatorios de cita',
    cat: 'Agendar',
    desc: 'Avisa un día antes y una hora antes para que nadie olvide su cita.',
    price: 'Desde Crecimiento',
    tag: 'Menos faltas',
    gradient: G.a,
    chips: ['WhatsApp', 'Correo', 'Confirmación'],
    visual: { kind: 'ring', value: '92%', label: 'ASISTENCIA', pct: 92 },
  },
  {
    name: 'Reagendar y cancelar',
    cat: 'Agendar',
    desc: 'El cliente mueve o cancela su cita en el chat y tu agenda se actualiza sola.',
    price: 'Desde Crecimiento',
    tag: 'Flexible',
    gradient: G.d,
    chips: ['Cambios de hora', 'Cancelaciones', 'Calendario'],
    visual: { kind: 'ring', value: '1 min', label: 'PARA MOVERLA', pct: 70 },
  },
  {
    name: 'Lista de espera',
    cat: 'Agendar',
    desc: 'Si se libera un espacio, se lo ofrece al siguiente cliente de la lista.',
    price: 'Plan A la medida',
    tag: 'Agenda llena',
    gradient: G.c,
    chips: ['Espacios libres', 'Avisos', 'Prioridad'],
    visual: { kind: 'ring', value: '96%', label: 'OCUPACIÓN', pct: 96 },
  },

  // ---------- Seguir ----------
  {
    name: 'Seguimiento',
    top: true,
    cat: 'Seguir',
    desc: 'Le escribe de nuevo a cada cliente y lo guarda en tu CRM.',
    price: 'Desde Crecimiento',
    tag: 'Visual',
    gradient: G.c,
    chips: ['HubSpot', 'Etapas', 'Recordatorios'],
    visual: { kind: 'board', cols: ['Nuevo', 'Agendado', 'Cliente'] },
  },
  {
    name: 'Recuperar cotizaciones',
    cat: 'Seguir',
    desc: 'Escribe a quien pidió precio y no contestó, en el momento justo.',
    price: 'Desde Crecimiento',
    tag: 'Más ventas',
    gradient: G.a,
    chips: ['Cotizaciones', 'Mensajes', 'Recordatorios'],
    visual: { kind: 'board', cols: ['Cotizado', 'En pausa', 'Cerrado'] },
  },
  {
    name: 'Reseñas en Google',
    cat: 'Seguir',
    desc: 'Después de cada visita pide una reseña a los clientes contentos.',
    price: 'Desde Crecimiento',
    tag: 'Reputación',
    gradient: G.b,
    chips: ['Google', 'Encuestas', 'Opiniones'],
    visual: { kind: 'board', cols: ['Enviada', 'Respondida', 'Publicada'] },
  },
  {
    name: 'Clientes que vuelven',
    cat: 'Seguir',
    desc: 'Le recuerda a cada cliente cuándo le toca volver: revisión, recompra o renovación.',
    price: 'Desde Crecimiento',
    tag: 'Fidelidad',
    gradient: G.d,
    chips: ['Recompra', 'Revisiones', 'Renovaciones'],
    visual: { kind: 'board', cols: ['Este mes', 'Próximo', 'Volvió'] },
  },

  // ---------- Medir ----------
  {
    name: 'Cobros y reportes',
    top: true,
    cat: 'Medir',
    desc: 'Cobra, manda facturas y llena tus reportes semana a semana.',
    price: 'Plan A la medida',
    tag: 'Semanal',
    gradient: G.d,
    chips: ['Stripe', 'Facturas', 'Reportes'],
    visual: { kind: 'bars', heights: [45, 62, 54, 80, 100] },
  },
  {
    name: 'Links de pago',
    cat: 'Medir',
    desc: 'Manda un link de pago en el chat y te avisa cuando el cliente pagó.',
    price: 'Plan A la medida',
    tag: 'Rápido',
    gradient: G.b,
    chips: ['Tarjeta', 'Transferencia', 'Confirmación'],
    visual: { kind: 'bars', heights: [30, 52, 70, 64, 92] },
  },
  {
    name: 'Facturación',
    cat: 'Medir',
    desc: 'Pide los datos fiscales y envía la factura sin capturar nada a mano.',
    price: 'Plan A la medida',
    tag: 'Sin errores',
    gradient: G.a,
    chips: ['Datos fiscales', 'Facturas', 'Correo'],
    visual: { kind: 'bars', heights: [60, 48, 72, 66, 88] },
  },
  {
    name: 'Panel de resultados',
    cat: 'Medir',
    desc: 'Mensajes atendidos, citas y ventas de la semana en un solo lugar.',
    price: 'Desde Crecimiento',
    tag: 'En vivo',
    gradient: G.c,
    chips: ['Mensajes', 'Citas', 'Ventas'],
    visual: { kind: 'bars', heights: [38, 56, 50, 74, 96] },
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
  sub: 'No cambias de herramientas: conectamos la IA a las que ya usas con n8n o Make.',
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

/** Precio en dólares con separador de miles: 9600 → "$9,600" (la moneda se indica junto al precio). */
export const formatPrice = (n: number) => `$${n.toLocaleString('en-US')}`;

/** El plan anual es el mensual × 12 (sin descuento). */
export const MONTHS_PER_YEAR = 12;

export const plans = {
  ghost: 'Precios',
  title: 'Planes claros y simples',
  sub: 'Elige según cuántos mensajes recibes y qué quieres automatizar. Todos empiezan con un diagnóstico gratis.',
  note: 'Precios en dólares (USD), sin IVA. Te damos el equivalente en tu moneda y revisamos el IVA en la reunión de diagnóstico.',
  items: [
    {
      name: 'Arranque',
      desc: 'Para negocios que empiezan a automatizar',
      monthly: 800,
      featured: false,
      includes: ['1 asistente de IA', '1 canal: WhatsApp o Instagram', 'Atención 24/7', 'Soporte por correo'],
    },
    {
      name: 'Crecimiento',
      desc: 'Para negocios con mensajes y citas todos los días',
      monthly: 1200,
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
      desc: 'Para negocios con varias sucursales o procesos propios',
      monthly: 1800,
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
  sub: 'Qué incluye cada plan. Precios en dólares (USD), sin IVA; el anual es el mensual por 12.',
  head: ['Arranque', 'Crecimiento', 'A la medida'],
  monthly: [800, 1200, 1800],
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
