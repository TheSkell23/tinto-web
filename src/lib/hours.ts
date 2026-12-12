/**
 * Horario de atención: se define en hora de Colombia y se convierte a la zona de cada país con Intl,
 * así los países con horario de verano (Estados Unidos, Chile) siempre muestran la hora correcta.
 */
export const BASE_TZ = 'America/Bogota'; // Colombia: GMT-5 todo el año, sin horario de verano
export const OPEN = { from: 9, to: 18 }; // lunes a viernes, hora de Colombia
export const SATURDAY = { from: 10, to: 15 }; // sábado, hora de Colombia

/** 7 países elegidos por tamaño de mercado y para cubrir las zonas horarias de América (de GMT-6 a GMT-3). */
export const HOUR_COUNTRIES: ReadonlyArray<{ name: string; tz: string }> = [
  { name: 'Colombia', tz: 'America/Bogota' },
  { name: 'México', tz: 'America/Mexico_City' },
  { name: 'Estados Unidos (Miami)', tz: 'America/New_York' },
  { name: 'Perú', tz: 'America/Lima' },
  { name: 'República Dominicana', tz: 'America/Santo_Domingo' },
  { name: 'Chile', tz: 'America/Santiago' },
  { name: 'Argentina', tz: 'America/Argentina/Buenos_Aires' },
];

/** Una hora de hoy en Colombia (p. ej. 9 → 9:00 COT) como instante real. Colombia es siempre UTC-5. */
export function colombiaHour(hour: number, minute = 0, now = new Date()): Date {
  const [y, m, d] = new Intl.DateTimeFormat('en-CA', { timeZone: BASE_TZ })
    .format(now)
    .split('-')
    .map(Number);
  return new Date(Date.UTC(y, m - 1, d, hour + 5, minute));
}

/** "9:00" en la zona indicada. */
export function timeIn(date: Date, tz: string): string {
  return new Intl.DateTimeFormat('es', {
    hour: 'numeric',
    minute: '2-digit',
    hourCycle: 'h23',
    timeZone: tz,
  }).format(date);
}

/** Horario de lunes a viernes en la zona indicada: "8:00 – 17:00". */
export function rangeIn(tz: string, range = OPEN, now = new Date()): string {
  return `${timeIn(colombiaHour(range.from, 0, now), tz)} – ${timeIn(colombiaHour(range.to, 0, now), tz)}`;
}

/** Nombre en español de la ciudad de una zona horaria ("America/Mexico_City" → "Ciudad de México"). */
const CITY_ES: Record<string, string> = {
  Mexico_City: 'Ciudad de México',
  New_York: 'Nueva York',
  Los_Angeles: 'Los Ángeles',
  Sao_Paulo: 'São Paulo',
  Panama: 'Panamá',
  Asuncion: 'Asunción',
  Merida: 'Mérida',
  Cancun: 'Cancún',
  Bogota: 'Bogotá',
  Havana: 'La Habana',
  Puerto_Rico: 'Puerto Rico',
  Tegucigalpa: 'Tegucigalpa',
  Costa_Rica: 'Costa Rica',
  El_Salvador: 'El Salvador',
};
export function cityName(tz: string): string {
  const key = tz.split('/').pop() ?? tz;
  return CITY_ES[key] ?? key.replace(/_/g, ' ');
}

/** Zona horaria del visitante, o null si no se puede saber. */
export function visitorTz(): string | null {
  try {
    return Intl.DateTimeFormat().resolvedOptions().timeZone || null;
  } catch {
    return null;
  }
}

/** ¿La zona del visitante tiene hoy la misma hora que Colombia? */
export function sameAsColombia(tz: string, now = new Date()): boolean {
  return timeIn(colombiaHour(OPEN.from, 0, now), tz) === timeIn(colombiaHour(OPEN.from, 0, now), BASE_TZ);
}
