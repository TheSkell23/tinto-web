export const site = {
  name: 'oliva',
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
