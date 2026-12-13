/**
 * RESEÑAS REALES DE CLIENTES
 *
 * Mientras haya menos de 3, la web muestra los tres compromisos de la portada y oculta la sección
 * de reseñas de Nosotros. Con 3 o más aparecen solas:
 *   - Portada: las 3 primeras, con estrellas, en lugar de los compromisos.
 *   - Nosotros: la sección "Lo que dicen los negocios que ya la usan" con todas.
 *
 * Solo agrega reseñas reales y con permiso por escrito del cliente (nombre y negocio visibles).
 *
 * Ejemplo (copia el bloque dentro de los corchetes y cambia los datos):
 *   {
 *     quote: 'La IA contesta y agenda por WhatsApp; ya no perdemos pacientes de noche.',
 *     name: 'Laura Gómez',
 *     role: 'Dentista',
 *     business: 'Clínica Dental Sonrisa',
 *     country: 'Colombia',
 *   },
 */
export type Resena = {
  /** Lo que dijo el cliente, sin comillas (se agregan solas). */
  quote: string;
  /** Nombre de la persona (o nombre e inicial del apellido). */
  name: string;
  /** Su cargo u oficio. */
  role: string;
  /** Nombre del negocio. */
  business: string;
  /** País (opcional). */
  country?: string;
};

export const resenas: Resena[] = [];

/** A partir de cuántas reseñas se muestran en la web. */
export const MIN_RESENAS = 3;
export const hayResenas = resenas.length >= MIN_RESENAS;
