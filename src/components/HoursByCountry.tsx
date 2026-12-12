'use client';

import { useEffect, useState } from 'react';
import { HOUR_COUNTRIES, SATURDAY, cityName, rangeIn, sameAsColombia, visitorTz } from '@/lib/hours';

/**
 * Horario de lunes a viernes en 7 países (calculado con la fecha de hoy, así respeta el horario de verano)
 * y, si el visitante está en otra zona, también en su hora local.
 */
export function HoursByCountry() {
  // La hora local del visitante solo se conoce en el navegador: se agrega después de montar.
  const [local, setLocal] = useState<{ tz: string; city: string } | null>(null);
  useEffect(() => {
    const tz = visitorTz();
    if (!tz || HOUR_COUNTRIES.some((c) => c.tz === tz) || sameAsColombia(tz)) return;
    // eslint-disable-next-line react-hooks/set-state-in-effect -- la zona del visitante solo existe en el navegador
    setLocal({ tz, city: cityName(tz) });
  }, []);

  return (
    <div className="hbc">
      <p className="hbc-head">Lunes a viernes</p>
      <dl className="v2-rows hbc-rows">
        {HOUR_COUNTRIES.map((c) => (
          <div key={c.tz}>
            <dt>{c.name}</dt>
            <dd suppressHydrationWarning>{rangeIn(c.tz)}</dd>
          </div>
        ))}
        {local && (
          <div className="hbc-local">
            <dt>Tu hora ({local.city})</dt>
            <dd>{rangeIn(local.tz)}</dd>
          </div>
        )}
      </dl>
      <p className="hbc-note">
        Sábado de {SATURDAY.from}:00 a {SATURDAY.to}:00 (hora de Colombia) · Domingo cerrado.
      </p>
    </div>
  );
}
