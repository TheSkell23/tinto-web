/**
 * BORRADOR de las páginas legales. Debe revisarlo un abogado antes de publicar.
 * Datos del responsable llenados por el dueño el 12 de diciembre de 2026 (formulario de datos legales).
 * Ley aplicable: Colombia (protección de datos: Ley 1581 de 2012). Falta el NIT cuando exista.
 */
export type LegalSection = { title: string; paragraphs: string[]; list?: string[] };
export type LegalPage = {
  ghost: string;
  title: string;
  accent: string;
  intro: string;
  updated: string;
  sections: LegalSection[];
};

const RESPONSABLE = 'OLIVA S.A.S.';
const DOMICILIO = 'Villa del Rosario, Norte de Santander (área metropolitana de Cúcuta), Colombia';
/** Correo para solicitudes sobre datos personales (hasta tener el correo del dominio). */
const CORREO_DATOS = 'fuentes.diego.1969@gmail.com';

export const privacidad: LegalPage = {
  ghost: 'Aviso de privacidad',
  title: 'Aviso de',
  accent: 'privacidad',
  intro:
    'Te explicamos qué datos personales recabamos cuando nos escribes o agendas tu diagnóstico, para qué los usamos y cómo puedes ejercer tus derechos.',
  updated: '12 de diciembre de 2026',
  sections: [
    {
      title: 'Quién es responsable de tus datos',
      paragraphs: [
        `${RESPONSABLE}, que opera la marca OLIVA IA, con domicilio en ${DOMICILIO}, es responsable del uso y la protección de tus datos personales. Para cualquier tema relacionado con este aviso escríbenos a ${CORREO_DATOS}.`,
      ],
    },
    {
      title: 'Qué datos recabamos',
      paragraphs: ['Solo los que tú nos das en los formularios del sitio:'],
      list: [
        'Nombre.',
        'Correo electrónico.',
        'Teléfono (opcional).',
        'Lo que quieres automatizar y el mensaje que nos escribes.',
        'El día y la hora que eliges para tu diagnóstico.',
      ],
    },
    {
      title: 'Para qué usamos tus datos',
      paragraphs: [
        'Finalidades necesarias para atenderte: responder tus mensajes, agendar y confirmar tu diagnóstico, y darte seguimiento sobre el servicio que nos pediste.',
        'Finalidad adicional: enviarte información sobre nuestros servicios. Si no quieres recibirla, escríbenos a la dirección de arriba y dejaremos de usar tus datos para esto, sin afectar la atención que pediste.',
      ],
    },
    {
      title: 'Con quién compartimos tus datos',
      paragraphs: [
        'No vendemos ni rentamos tus datos. Solo los compartimos con proveedores que nos ayudan a operar el sitio, como el servicio de envío de correos y el de alojamiento web, que los tratan únicamente para darnos ese servicio. No hacemos otras transferencias que requieran tu consentimiento.',
      ],
    },
    {
      title: 'Tus derechos sobre tus datos',
      paragraphs: [
        `Puedes conocer, actualizar y corregir tus datos, pedir que los borremos, oponerte a su uso y revocar tu consentimiento. Envía tu solicitud a ${CORREO_DATOS} con tu nombre, un medio para responderte y qué quieres hacer. Te contestamos dentro de los plazos que marca la Ley 1581 de 2012 de Colombia: hasta 10 días hábiles para consultas y 15 días hábiles para reclamos.`,
      ],
    },
    {
      title: 'Cookies y almacenamiento en tu navegador',
      paragraphs: [
        'El sitio guarda en tu navegador una copia de algunas páginas para que funcione aunque pierdas la conexión. No usamos cookies de publicidad. Para contar visitas podemos usar Plausible, que no usa cookies ni guarda datos que te identifiquen.',
      ],
    },
    {
      title: 'Cambios a este aviso',
      paragraphs: [
        'Si cambiamos este aviso, publicaremos la nueva versión en esta misma página con su fecha de actualización.',
      ],
    },
  ],
};

export const terminos: LegalPage = {
  ghost: 'Términos del servicio',
  title: 'Términos del',
  accent: 'servicio',
  intro: 'Estas son las reglas para usar este sitio y contratar los servicios de OLIVA IA.',
  updated: '12 de diciembre de 2026',
  sections: [
    {
      title: 'Quiénes somos',
      paragraphs: [
        `Este sitio es operado por ${RESPONSABLE}, con domicilio en ${DOMICILIO}, bajo la marca OLIVA IA. Contacto: ${CORREO_DATOS}.`,
      ],
    },
    {
      title: 'Uso del sitio',
      paragraphs: [
        'Puedes navegar el sitio, escribirnos y agendar tu diagnóstico. Te pedimos no usarlo para enviar información falsa, mensajes masivos o contenido ilegal.',
      ],
    },
    {
      title: 'Diagnóstico gratis',
      paragraphs: [
        'El diagnóstico de 30 minutos no tiene costo ni te obliga a contratar. Su objetivo es revisar cómo trabajas hoy y proponerte qué automatizar primero.',
      ],
    },
    {
      title: 'Planes y precios',
      paragraphs: [
        'Los precios del sitio son mensuales; el pago anual equivale al mensual por 12. Los precios están en dólares estadounidenses (USD) y no incluyen IVA; en la reunión de diagnóstico te damos el equivalente en tu moneda y el detalle de impuestos. El alcance, los plazos y las condiciones de pago de cada proyecto se confirman por escrito antes de empezar.',
      ],
    },
    {
      title: 'Asistente del sitio',
      paragraphs: [
        'El asistente de la página de Dudas da respuestas automáticas y generales. Para casos específicos, el equipo te atiende por correo, WhatsApp o en tu diagnóstico.',
      ],
    },
    {
      title: 'Propiedad intelectual',
      paragraphs: [
        'Los textos, el diseño y la marca OLIVA IA pertenecen a su titular. Las fotografías provienen de bancos de imágenes con licencia de uso comercial.',
      ],
    },
    {
      title: 'Responsabilidad',
      paragraphs: [
        'Cuidamos que la información del sitio sea correcta, pero puede cambiar. Las cifras de ejemplo (tiempos de respuesta, horas ahorradas) son ilustrativas y no garantizan un resultado específico en tu negocio.',
      ],
    },
    {
      title: 'Ley aplicable',
      paragraphs: [
        'Estos términos se rigen por las leyes de la República de Colombia y cualquier controversia se resolverá ante los jueces competentes de Cúcuta, Norte de Santander.',
      ],
    },
  ],
};
