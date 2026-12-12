export const site = {
  name: 'oliva',
  email: 'hola@olivaia.com',
  emailCitas: 'citas@olivaia.com',
  address: 'Atendemos en línea en toda América',
  hours: 'Lun – Vie · 9:00 – 18:00 (hora de Colombia)',
  phone: '+57 350 730 2224',
  copyright: '© 2026 OLIVA IA. Todos los derechos reservados',
  /** Web de OLIVA WEB. Vacío = no se muestra el enlace "Ver OLIVA WEB" (aún no hay dominio publicado). */
  olivaWebUrl: '',
  /** Web de OLIVA MARKETING. Vacío = no se muestra el enlace "Ver OLIVA MARKETING". */
  olivaMarketingUrl: '',
  /** WhatsApp del equipo: solo dígitos, con código de país. Vacío = los botones llevan al formulario. */
  whatsapp: '573507302224',
} as const;

/** Enlace para escribir por WhatsApp con un mensaje inicial; sin número configurado lleva al formulario. */
export function whatsappHref(text = 'Hola, quiero información sobre OLIVA IA.'): string {
  return site.whatsapp
    ? `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(text)}`
    : '/contacto#form';
}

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
  conocenos: {
    title: 'Conócenos',
    href: '/nosotros',
    links: [
      { label: 'Nosotros', href: '/nosotros' },
      { label: 'Contacto', href: '/contacto' },
      { label: 'Diagnóstico gratis', href: '/agendar' },
    ],
  },
} as const;
