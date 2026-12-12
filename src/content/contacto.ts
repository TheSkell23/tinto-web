import { site, whatsappHref } from './site';

export const contactoHero = {
  ghost: 'Agenda tu diagnóstico',
  title: 'Conversemos con nuestro',
  accent: 'equipo',
  text: 'Cuéntanos cómo trabajas y qué te quita más tiempo. Te escribimos por WhatsApp en menos de 24 horas.',
  info: [
    { icon: 'mail', label: 'Escríbenos', value: 'hola@olivaia.com' },
    { icon: 'pin', label: 'Atendemos', value: 'En línea en toda América' },
    { icon: 'phone', label: 'WhatsApp y llamadas', value: site.phone },
    { icon: 'clock', label: 'Horarios', value: site.hours },
  ],
};

export const wants = [
  'Responder mensajes',
  'Agendar citas',
  'Seguimiento de clientes',
  'Cobros y reportes',
] as const;

export const contactoWays = {
  ghost: 'Tres formas',
  title: 'Elige cómo quieres',
  accent: 'conversar.',
  text: 'Tres formas de hablar con nosotros. Todas terminan en un plan claro para tu negocio.',
  items: [
    {
      icon: 'video',
      tag: '30 min',
      title: 'Videollamada',
      text: 'Diagnóstico gratis: revisamos tus procesos y te decimos qué automatizar.',
      cta: 'Reservar →',
      href: '/agendar',
    },
    {
      icon: 'phone',
      tag: 'Lun – Vie',
      title: 'Llamada',
      text: 'Te llamamos, resolvemos tus dudas y vemos por dónde empezar.',
      cta: 'Agendar →',
      href: '/agendar',
    },
    {
      icon: 'chat2',
      tag: '24 h',
      title: 'WhatsApp',
      text: 'Escríbenos y te respondemos en menos de 24 horas.',
      cta: 'Escribir →',
      href: whatsappHref(),
    },
  ],
  alt: 'Jinete a contraluz al atardecer',
};

export const contactoChannels = [
  {
    icon: 'phone',
    tag: 'Rápido',
    title: 'Llama o escribe por WhatsApp',
    rows: [
      ['WhatsApp', site.phone],
      ['Llamadas', site.phone],
    ],
    cta: 'Escribir ahora →',
    href: whatsappHref(),
  },
  {
    icon: 'clock',
    tag: '7 países',
    title: 'Horarios',
    /** Se muestra el horario en 7 países (componente HoursByCountry) en lugar de filas fijas. */
    hours: true,
    rows: [],
    cta: 'Agendar llamada →',
    href: '/agendar',
  },
  {
    icon: 'mail',
    tag: '24 h',
    title: 'Escríbenos',
    rows: [
      ['General', 'hola@olivaia.com'],
      ['Citas', 'citas@olivaia.com'],
    ],
    cta: 'Enviar correo →',
    href: `mailto:${site.email}`,
  },
];

export const contactoCta = {
  title: 'Pon a la IA a trabajar',
  accent: 'en tu negocio',
  text: 'Conectamos la IA a lo que ya usas y tu primera automatización queda en 1–2 semanas.',
  checks: ['Diagnóstico gratis de 30 min', 'Sin tarjeta y sin letra chica', 'Soporte en español'],
  stats: [
    ['24/7', 'Atención a tus clientes'],
    ['< 1 min', 'Tiempo de respuesta'],
    ['30 min', 'Diagnóstico gratis'],
  ],
  mock: {
    header: 'IA en vivo · 24/7',
    card: {
      label: 'FICHA DE CLIENTE',
      badge: 'Cita agendada',
      title: 'Laura Gómez · Limpieza dental',
      rows: [
        ['Pregunta clave', '¿Qué día te queda mejor?'],
        ['Cita', 'Jueves · 10:00'],
      ],
    },
    counters: [
      ['Mensajes', '24', false],
      ['Respondidos', '24', false],
      ['Citas', '8', true],
    ],
    alerts: [
      ['RECORDATORIO', 'Cita mañana 10:00'],
      ['PRÓXIMO PASO', 'Confirmar por WhatsApp'],
    ],
  },
};
