export const site = {
  name: 'oliva',
  loginUrl: 'https://app.olivaia.com/',
  email: 'hola@olivaia.com',
  emailCitas: 'citas@olivaia.com',
  address: 'Atendemos en línea en todo México',
  hours: 'Lun – Vie · 9:00 – 18:00',
  hoursShort: 'Lun – Vie 9:00 – 18:00',
  phone: '+52 55 0000 0000',
  phone2: '+52 55 1111 2233',
  advisor: 'Valentina',
  copyright: '© 2026 OLIVA IA. Todos los derechos reservados',
} as const;

export type NavLink = { label: string; sub: string; page: string; find: string };
export type NavGroup = { label: string; page: string; links: NavLink[] };

/** Menú del header: cada enlace navega a `page?go=<find>` y hace scroll a esa sección. */
export const navGroups: NavGroup[] = [
  {
    label: 'Servicios',
    page: '/producto',
    links: [
      {
        label: 'Servicios',
        sub: 'Atender, agendar y dar seguimiento',
        page: '/producto',
        find: 'Elige tu servicio',
      },
      {
        label: 'Planes y precios',
        sub: 'Claros y simples',
        page: '/producto',
        find: 'Planes claros',
      },
      { label: 'Tu panel', sub: 'Todo lo que hizo la IA', page: '/producto', find: 'Todo lo que hizo la IA' },
    ],
  },
  {
    label: 'Soluciones',
    page: '/soluciones',
    links: [
      {
        label: 'Tipos de negocio',
        sub: 'Clínicas, tiendas y servicios',
        page: '/soluciones',
        find: '¿Cómo trabajas',
      },
      {
        label: '¿Quién se beneficia?',
        sub: 'Negocios y equipos',
        page: '/soluciones',
        find: '¿Quién se beneficia',
      },
      {
        label: 'Cómo lo hacemos',
        sub: 'Del diagnóstico a tu IA trabajando',
        page: '/soluciones',
        find: 'Del diagnóstico',
      },
    ],
  },
  {
    label: 'Nosotros',
    page: '/nosotros',
    links: [
      {
        label: 'Quiénes somos',
        sub: 'Que la IA trabaje por ti',
        page: '/nosotros',
        find: 'Donde el trabajo duro',
      },
      { label: 'Valores', sub: 'Lo que nos guía', page: '/nosotros', find: 'Cuatro valores' },
      {
        label: 'Reseñas',
        sub: 'Negocios que confían en OLIVA IA',
        page: '/nosotros',
        find: 'Lo que dicen',
      },
    ],
  },
  {
    label: 'Dudas',
    page: '/dudas',
    links: [
      { label: 'Pregúntale al asistente', sub: 'Respuestas al instante', page: '/dudas', find: '' },
      {
        label: 'Preguntas frecuentes',
        sub: 'Lo básico antes de empezar',
        page: '/dudas',
        find: 'Preguntas frecuentes',
      },
      {
        label: 'Hablar con una persona',
        sub: 'Te escribimos en 24 h',
        page: '/contacto',
        find: '',
      },
    ],
  },
  {
    label: 'Contacto',
    page: '/contacto',
    links: [
      { label: 'Conversemos', sub: 'Escríbenos tu idea', page: '/contacto', find: 'Conversemos' },
      {
        label: 'Canales',
        sub: 'WhatsApp, email y horarios',
        page: '/contacto',
        find: 'Elige cómo',
      },
      { label: 'Agendar', sub: 'Tu diagnóstico gratis', page: '/agendar', find: '' },
    ],
  },
];

/** Barra compacta del header (aparece al hacer scroll). */
export const headerBar = [
  { icon: 'target', title: 'Servicio', sub: '¿Qué necesitas?', chevron: false },
  { icon: 'grid', title: 'Negocio', sub: 'Clínica, tienda o servicios', chevron: false },
  { icon: 'mail', title: 'Canal', sub: 'WhatsApp o correo', chevron: true },
  { icon: 'dollar', title: 'Plan', sub: 'Cualquiera', chevron: true },
] as const;

export const footerCols = {
  producto: {
    title: 'Servicios',
    href: '/producto',
    links: [
      { label: 'Atención 24/7', href: '/producto?go=Elige%20tu%20servicio' },
      { label: 'Agenda automática', href: '/producto?go=Elige%20tu%20servicio' },
      { label: 'Seguimiento', href: '/producto?go=Elige%20tu%20servicio' },
      { label: 'Cobros y reportes', href: '/producto?go=Elige%20tu%20servicio' },
    ],
  },
  explorar: {
    title: 'Explorar',
    href: '/soluciones',
    links: [
      { label: 'Todo lo que hace la IA', href: '/producto?go=Todo%20para%20atender' },
      { label: 'Boletín', href: '/contacto?go=Conversemos' },
      { label: 'Canales', href: '/contacto?go=Elige%20c%C3%B3mo' },
    ],
  },
  conocenos: { title: 'Conócenos', href: '/nosotros' },
} as const;
