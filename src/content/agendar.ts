export const agendarHero = {
  ghost: 'Reserva tu diagnóstico',
  title: 'Agenda tu diagnóstico',
  accent: 'gratis',
  text: 'Elige día, hora y déjanos tus datos. Te confirmamos por WhatsApp en menos de 24 horas.',
};

export const bookingChannels = [
  {
    name: 'Diagnóstico por videollamada',
    meta: '30 min',
    desc: 'Revisamos tus procesos y te decimos qué automatizar primero.',
  },
] as const;

export const weekdays = ['dom', 'lun', 'mar', 'mié', 'jue', 'vie', 'sáb'] as const;
export const months = [
  'ene',
  'feb',
  'mar',
  'abr',
  'may',
  'jun',
  'jul',
  'ago',
  'sep',
  'oct',
  'nov',
  'dic',
] as const;
export const timeSlots = ['9:00', '10:00', '11:00', '14:00', '15:00', '16:00'] as const;
export const bookingWants = [
  'Responder mensajes',
  'Agendar citas',
  'Seguimiento de clientes',
  'Cobros y reportes',
] as const;
