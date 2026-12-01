/**
 * PUNTO DE CONEXIÓN DEL AGENTE DE IA (único lugar a reemplazar).
 * Hoy responde con reglas por palabra clave tomadas del diseño. Para usar una IA real,
 * reemplaza el cuerpo de answer() por la llamada a tu agente (debe devolver texto).
 * No se llama a ningún servicio externo.
 */
export const FALLBACK_ERROR =
  'No pude responder en este momento, pero alguien del equipo puede ayudarte por WhatsApp o correo en menos de 24 horas.';

const RULES: Array<[RegExp, string]> = [
  [
    /precio|plan|cuesta|costo|cu[aá]nto cobran|tarifa/,
    'El diagnóstico es gratis. Después hay tres planes mensuales: Arranque ($4,900), Crecimiento ($9,900) y A la medida (a cotizar). Sin tarjeta y sin letra chica.',
  ],
  [
    /gratis|prueba|compromiso/,
    'El diagnóstico de 30 minutos es gratis y sin compromiso. Sales de la llamada con un plan claro aunque no trabajes con nosotros.',
  ],
  [
    /diagn|agend|cita|reuni|llamada|videollamada/,
    'Agenda tu diagnóstico gratis de 30 minutos por videollamada: revisamos tus procesos y sales con un plan claro. Entra a "Agenda tu diagnóstico gratis" y elige día y hora.',
  ],
  [
    /whatsapp|instagram|integra|conect|correo|gmail|calendar|sheets|hubspot|shopify|stripe|notion|n8n|make|crm|tienda/,
    'Conectamos la IA a lo que ya usas: WhatsApp, Instagram, Gmail, Google Calendar, Google Sheets, HubSpot, Shopify, Stripe, Notion, n8n y Make. No cambias de herramientas.',
  ],
  [
    /segur|dato|privacidad|cifr|confiden/,
    'Tus datos son tuyos: la IA solo accede a lo que necesita, con permisos que tú controlas, y puedes pedirnos que los borremos o exportarlos cuando quieras.',
  ],
  [
    /cu[aá]nto tiempo|cu[aá]ndo|lista|tarda|semana|implementa/,
    'Tu primera automatización queda funcionando en 1 a 2 semanas. Antes de lanzarla la probamos con casos reales, y luego la medimos y ajustamos cada mes.',
  ],
  [
    /qu[eé] hace|qu[eé] puede|hacer|automatiz|negocio|servicio|cobr|factur|reporte/,
    'Ponemos asistentes de IA a contestar WhatsApp, Instagram y correo 24/7, agendar y recordar citas, dar seguimiento a tus clientes, cobrar y llenar tus reportes.',
  ],
  [/hola|buenas|hey/, '¡Hola! ¿Qué te gustaría saber de OLIVA IA?'],
];

const NO_MATCH =
  'Buena pregunta. Todavía no tengo una respuesta exacta, pero alguien del equipo puede ayudarte por WhatsApp o correo en menos de 24 horas desde la página de Contacto.';

export async function answer(q: string): Promise<string> {
  const t = q.toLowerCase();
  for (const [re, text] of RULES) if (re.test(t)) return text;
  return NO_MATCH;
}
