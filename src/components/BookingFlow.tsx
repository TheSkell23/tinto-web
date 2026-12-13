'use client';

import Link from 'next/link';
import { useEffect, useMemo, useState, useSyncExternalStore, type CSSProperties, type ReactNode } from 'react';
import { bookingChannels, bookingWants, months, timeSlots, weekdays } from '@/content/agendar';
import { bookingSchema, formatDay } from '@/lib/schemas';
import { textSize, fieldSize, u } from '@/lib/u';
import { cityName, colombiaHour, sameAsColombia, timeIn, visitorTz } from '@/lib/hours';

const SEL = 'rgba(255,255,255,.98)';
/* opción elegida: borde marrón (el color de los botones) con un halo suave */
const BD_ON = 'var(--btn-dark)';
const RING_ON = '0 0 0 3px rgba(79,61,39,.12)';
const OFF = 'rgba(255,255,255,.55)';
const BD_OFF = 'rgba(138,90,31,.15)';
const EMAIL = /.+@.+/;

const stepNum: CSSProperties = {
  flex: 'none',
  width: u(2.8),
  height: u(2.8),
  borderRadius: '50%',
  background: 'var(--btn-dark)',
  color: '#fff',
  display: 'grid',
  placeItems: 'center',
  fontSize: textSize(1.1),
  fontWeight: 800,
  transition: 'background .25s ease',
};
const CHECK = (size: number) => (
  <svg
    viewBox="0 0 16 16"
    width={size}
    height={size}
    fill="none"
    stroke="currentColor"
    strokeWidth="2.4"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <path d="M3 8.5l3.2 3L13 4.5" />
  </svg>
);
const INCLUDES = [
  'Revisamos cómo atiendes hoy a tus clientes',
  'Te decimos qué automatizar primero',
  'Plan y costo claros, sin letra pequeña',
];
const stepTitle: CSSProperties = {
  margin: 0,
  fontSize: textSize(1.7),
  fontWeight: 800,
  letterSpacing: '-.02em',
};
const inputSt: CSSProperties = {
  width: '100%',
  boxSizing: 'border-box',
  marginTop: u(0.5),
  padding: u(1.1, 1.3),
  borderRadius: u(1.2),
  border: '1px solid rgba(138,90,31,.22)',
  background: 'rgba(255,255,255,.9)',
  font: 'inherit',
  fontSize: fieldSize(1.1),
  color: '#2a1d12',
  outline: 'none',
};
const fieldLabel: CSSProperties = {
  display: 'flex',
  flexDirection: 'column',
  fontSize: textSize(1),
  fontWeight: 700,
  color: '#7a6a58',
};
const sumRow: CSSProperties = {
  display: 'flex',
  justifyContent: 'space-between',
  gap: u(1),
  padding: u(0.9, 0),
  borderTop: '1px solid rgba(42,29,18,.08)',
  fontSize: textSize(1.1),
};

function Step({
  n,
  title,
  hint,
  complete,
  children,
}: {
  n: number;
  title: string;
  hint: string;
  complete: boolean;
  children: ReactNode;
}) {
  return (
    <section
      aria-labelledby={`booking-step-${n}`}
      className="cream booking-step"
      style={{
        padding: `var(--mobile-form-padding, ${u(2.4)})`,
        gap: u(1.4),
        background: 'linear-gradient(160deg,rgba(255,253,249,.92),rgba(255,246,235,.7))',
      }}
    >
      <div style={{ display: 'flex', alignItems: 'center', gap: u(1.1) }}>
        <span style={{ ...stepNum, background: complete ? '#2f9e5f' : stepNum.background }}>
          {complete ? CHECK(14) : n}
        </span>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
          <h2 id={`booking-step-${n}`} style={stepTitle}>
            {title}
          </h2>
          <span className="bk-hint">{hint}</span>
        </div>
      </div>
      {children}
    </section>
  );
}

const subscribeNever = () => () => {};
const todayKey = () => {
  const n = new Date();
  const p = (x: number) => String(x).padStart(2, '0');
  return n.getFullYear() + '-' + p(n.getMonth() + 1) + '-' + p(n.getDate());
};

/** Flujo de reserva: canal → día/hora → datos, con resumen y pantalla de confirmación. */
/** Las horas de cita son de Colombia; si el visitante está en otra zona, le dice a qué hora le queda. */
function SlotTimezoneNote({ slot }: { slot: string | null }) {
  const [tz, setTz] = useState<string | null>(null);
  useEffect(() => {
    const v = visitorTz();
    // eslint-disable-next-line react-hooks/set-state-in-effect -- la zona del visitante solo existe en el navegador
    if (v && !sameAsColombia(v)) setTz(v);
  }, []);
  const city = tz ? cityName(tz) : '';
  let local = '';
  if (tz && slot) {
    const [h, m] = slot.split(':').map(Number);
    local = timeIn(colombiaHour(h, m), tz);
  }
  return (
    <p style={{ margin: `${u(0.9)} 0 0`, fontSize: textSize(0.9), color: '#7a6a58' }}>
      Horas de Colombia (GMT-5).
      {tz && slot ? ` En tu hora (${city}), la cita de las ${slot} es a las ${local}.` : ''}
      {tz && !slot ? ` Al elegir una hora te decimos a qué hora es en ${city}.` : ''}
    </p>
  );
}

export function BookingFlow() {
  const [ch, setCh] = useState(0);
  const [day, setDay] = useState(0);
  const [slot, setSlot] = useState(-1);
  const [name, setName] = useState('');
  const [mail, setMail] = useState('');
  const [phone, setPhone] = useState('');
  const [what, setWhat] = useState<string[]>([]);
  const [done, setDone] = useState(false);
  const [sending, setSending] = useState(false);
  const [error, setError] = useState('');
  const [hp, setHp] = useState('');

  // Los 7 días siguientes (sin domingos). La fecha de hoy solo existe en el cliente (el HTML estático no la conoce).
  const today = useSyncExternalStore(subscribeNever, todayKey, () => '');
  const dates = useMemo(() => {
    if (!today) return [];
    const d0 = new Date(today + 'T00:00:00');
    const list: Date[] = [];
    for (let k = 1; list.length < 7; k++) {
      const d = new Date(d0);
      d.setDate(d0.getDate() + k);
      if (d.getDay() !== 0) list.push(d);
    }
    return list;
  }, [today]);

  const channel = bookingChannels[ch];
  const dd = dates[day];
  const ok = slot >= 0 && name.trim().length > 0 && EMAIL.test(mail);
  const sumDay = dd ? `${weekdays[dd.getDay()]} ${dd.getDate()} de ${months[dd.getMonth()]}` : '—';
  const sumTime = slot >= 0 ? timeSlots[slot] : 'Elige un horario';

  async function submit() {
    if (!ok || !dd || sending) return;
    const parsed = bookingSchema.safeParse({
      channel: ch,
      day: formatDay(dd),
      slot: timeSlots[slot],
      name,
      email: mail,
      phone,
      what,
      website: hp,
    });
    if (!parsed.success) {
      setError(parsed.error.issues[0]?.message ?? 'Revisa los datos');
      return;
    }
    setSending(true);
    setError('');
    try {
      const res = await fetch('/api/agendar', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(parsed.data),
      });
      const data = (await res.json().catch(() => ({}))) as { ok?: boolean; error?: string };
      if (!res.ok || !data.ok) throw new Error(data.error || 'No pudimos reservar tu cita.');
      setDone(true);
      window.scrollTo({
        top: 0,
        behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth',
      });
    } catch (e) {
      setError(e instanceof Error ? e.message : 'No pudimos reservar tu cita.');
    } finally {
      setSending(false);
    }
  }

  if (done) {
    return (
      <div
        className="cream anim-pop"
        data-testid="booking-done"
        style={{
          padding: u(4),
          gap: u(1.4),
          maxWidth: u(52),
          margin: `0 auto ${u(6)}`,
          alignItems: 'center',
          textAlign: 'center',
        }}
      >
        <span
          className="check-pop"
          style={{
            width: u(6),
            height: u(6),
            borderRadius: '50%',
            background: 'var(--grad-primary)',
            color: '#fff',
            display: 'grid',
            placeItems: 'center',
            fontSize: textSize(2.6),
            boxShadow: 'inset 0 1px 0 rgba(255,255,255,.6),0 10px 24px rgba(255,120,60,.35)',
          }}
          aria-hidden="true"
        >
          ✓
        </span>
        <h2
          style={{
            margin: 0,
            fontSize: textSize(3),
            lineHeight: 1.08,
            fontWeight: 800,
            letterSpacing: '-.035em',
          }}
        >
          ¡Listo, {name.trim().split(' ')[0]}! Tu diagnóstico está agendado.
        </h2>
        <p
          style={{
            margin: 0,
            fontSize: textSize(1.2),
            lineHeight: 1.55,
            color: '#7a6a58',
            maxWidth: u(38),
          }}
        >
          {channel.name} · {sumDay} · {sumTime}. Te enviaremos la confirmación a {mail}.
        </p>
        <div
          style={{
            display: 'flex',
            gap: u(1.2),
            marginTop: u(1),
            flexWrap: 'wrap',
            justifyContent: 'center',
          }}
        >
          <Link
            href="/"
            className="btn btn-primary"
            style={{ padding: u(1.2, 2.4), fontSize: textSize(1.2) }}
          >
            Volver al inicio
          </Link>
          <button
            type="button"
            className="link-ink"
            style={{
              background: 'none',
              border: 0,
              cursor: 'pointer',
              fontSize: textSize(1.2),
              padding: u(1.2, 1.6),
            }}
            onClick={() => {
              setDone(false);
              setSlot(-1);
            }}
          >
            Agendar otra →
          </button>
        </div>
      </div>
    );
  }

  return (
    <div
      className="rg"
      style={
        {
          '--c': 'minmax(0,1.6fr) minmax(0,1fr)',
          gap: u(2),
          alignItems: 'start',
        } as CSSProperties
      }
    >
      <div style={{ display: 'flex', flexDirection: 'column', gap: u(1.6) }}>
        <Step n={1} title="¿Cómo quieres conversar?" hint="Todas las opciones son gratis" complete>
          <div
            className="rg"
            role="group"
            aria-label="Canal"
            style={
              {
                '--c': `repeat(${bookingChannels.length},minmax(0,1fr))`,
                '--m': 1,
                gap: u(1.2),
              } as CSSProperties
            }
          >
            {bookingChannels.map((c, i) => (
              <button
                key={c.name}
                type="button"
                aria-pressed={ch === i}
                onClick={() => setCh(i)}
                className="bk-opt"
                style={{
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'flex-start',
                  gap: u(0.6),
                  padding: u(1.6),
                  borderRadius: u(1.6),
                  textAlign: 'left',
                  cursor: 'pointer',
                  border: `2px solid ${ch === i ? BD_ON : BD_OFF}`,
                  background: ch === i ? SEL : OFF,
                  boxShadow: ch === i ? RING_ON : 'none',
                }}
              >
                <span className="tag" style={{ alignSelf: 'flex-start' }}>
                  {c.meta}
                </span>
                <span
                  style={{ fontSize: textSize(1.35), fontWeight: 800, letterSpacing: '-.02em' }}
                >
                  {c.name}
                </span>
                <span style={{ fontSize: textSize(1), lineHeight: 1.45, color: '#7a6a58' }}>
                  {c.desc}
                </span>
              </button>
            ))}
          </div>
        </Step>

        <Step n={2} title="Elige día y hora" hint="De lunes a sábado" complete={slot >= 0}>
          <div
            className="rg bk-days"
            role="group"
            aria-label="Día"
            style={{ '--c': 'repeat(7,1fr)', '--m': 4, gap: u(0.8) } as CSSProperties}
          >
            {(dates.length ? dates : Array.from({ length: 7 }, () => null)).map((d, i) => (
              <button
                key={i}
                type="button"
                aria-pressed={day === i}
                disabled={!d}
                onClick={() => {
                  setDay(i);
                  setSlot(-1);
                }}
                className="bk-opt"
                style={{
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  gap: u(0.2),
                  padding: u(1, 0.4),
                  borderRadius: u(1.4),
                  cursor: 'pointer',
                  border: `2px solid ${day === i ? BD_ON : BD_OFF}`,
                  background: day === i ? SEL : OFF,
                  boxShadow: day === i ? RING_ON : 'none',
                }}
              >
                <span
                  style={{
                    fontSize: textSize(0.85),
                    fontWeight: 700,
                    letterSpacing: '.08em',
                    textTransform: 'uppercase',
                    color: '#7a6a58',
                  }}
                >
                  {d ? weekdays[d.getDay()] : '···'}
                </span>
                <span style={{ fontSize: textSize(1.7), fontWeight: 800 }}>
                  {d ? d.getDate() : '–'}
                </span>
                <span style={{ fontSize: textSize(0.85), color: '#7a6a58' }}>
                  {d ? months[d.getMonth()] : ''}
                </span>
              </button>
            ))}
          </div>
          <div
            className="rg bk-slots"
            role="group"
            aria-label="Hora"
            style={{ '--c': 'repeat(6,1fr)', '--m': 3, gap: u(0.8) } as CSSProperties}
          >
            {timeSlots.map((t, i) => {
              const off = (day + i) % 4 === 3;
              const on = slot === i;
              return (
                <button
                  key={t}
                  type="button"
                  aria-pressed={on}
                  aria-disabled={off}
                  disabled={off}
                  onClick={() => !off && setSlot(i)}
                  className="bk-opt"
                  style={{
                    textAlign: 'center',
                    padding: u(0.9, 0),
                    borderRadius: 99,
                    cursor: off ? 'not-allowed' : 'pointer',
                    border: `2px solid ${on ? 'var(--btn-dark)' : BD_OFF}`,
                    background: on ? 'var(--btn-dark)' : OFF,
                    color: on ? '#fff' : off ? 'rgba(122,106,88,.5)' : '#2a1d12',
                    fontSize: textSize(1.1),
                    fontWeight: 700,
                    textDecoration: off ? 'line-through' : 'none',
                  }}
                >
                  {t}
                </button>
              );
            })}
          </div>
          <SlotTimezoneNote slot={slot >= 0 ? timeSlots[slot] : null} />
        </Step>

        <Step
          n={3}
          title="Tus datos"
          hint="Solo para enviarte la confirmación"
          complete={name.trim().length > 0 && EMAIL.test(mail)}
        >
          <div className="rg" style={{ '--c': '1fr 1fr', gap: u(1.2) } as CSSProperties}>
            <label style={fieldLabel}>
              Nombre completo
              <input
                className="field"
                type="text"
                name="name"
                autoComplete="name"
                inputMode="text"
                enterKeyHint="next"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Tu nombre completo"
                style={inputSt}
              />
            </label>
            <label style={fieldLabel}>
              Correo electrónico
              <input
                className="field"
                type="email"
                inputMode="email"
                enterKeyHint="next"
                name="email"
                autoComplete="email"
                value={mail}
                onChange={(e) => setMail(e.target.value)}
                placeholder="tu@correo.com"
                style={inputSt}
              />
            </label>
            <label style={fieldLabel}>
              <span>
                Teléfono o WhatsApp <span className="cf-opt">(opcional)</span>
              </span>
              <input
                className="field"
                type="tel"
                inputMode="tel"
                enterKeyHint="next"
                name="phone"
                autoComplete="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="+57 300 123 4567"
                style={inputSt}
              />
            </label>
            <div role="group" aria-label="¿Qué buscas?" style={fieldLabel}>
              <span>
                ¿Qué buscas? <span className="cf-opt">(opcional)</span>
              </span>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: u(0.6), marginTop: u(0.5) }}>
                {bookingWants.map((w) => {
                  const on = what.includes(w);
                  return (
                    <button
                      key={w}
                      type="button"
                      aria-pressed={on}
                      onClick={() => setWhat((s) => (on ? s.filter((x) => x !== w) : [...s, w]))}
                      className="bk-opt"
                      style={{
                        cursor: 'pointer',
                        padding: u(0.7, 1.2),
                        borderRadius: 99,
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: 6,
                        border: `2px solid ${on ? BD_ON : BD_OFF}`,
                        background: on ? 'var(--btn-dark)' : OFF,
                        fontSize: textSize(1),
                        fontWeight: 700,
                        color: on ? '#fff' : '#2a1d12',
                      }}
                    >
                      {on && CHECK(12)}
                      {w}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
          <div
            aria-hidden="true"
            style={{ position: 'absolute', left: -9999, width: 1, height: 1, overflow: 'hidden' }}
          >
            <label>
              No llenar este campo
              <input
                type="text"
                name="website"
                tabIndex={-1}
                autoComplete="off"
                value={hp}
                onChange={(e) => setHp(e.target.value)}
              />
            </label>
          </div>
        </Step>
      </div>

      <aside
        className="cream bk-sum"
        aria-label="Resumen de tu cita"
        style={{
          padding: u(2.4),
          gap: u(1.4),
          background: 'linear-gradient(160deg,rgba(255,253,249,.92),rgba(255,246,235,.7))',
          position: 'sticky',
          top: 110,
        }}
      >
        <div
          style={{
            fontSize: textSize(0.9),
            fontWeight: 700,
            letterSpacing: '.14em',
            textTransform: 'uppercase',
            color: '#8a5a1f',
          }}
        >
          Tu cita
        </div>
        <div style={{ fontSize: textSize(1.8), fontWeight: 800, letterSpacing: '-.02em' }}>
          {channel.name}
        </div>
        <div style={{ display: 'flex', flexDirection: 'column' }}>
          <div style={sumRow}>
            <span style={{ color: '#7a6a58' }}>Duración</span>
            <span style={{ fontWeight: 700 }}>{channel.meta.split(' · ')[0]}</span>
          </div>
          <div style={sumRow}>
            <span style={{ color: '#7a6a58' }}>Día</span>
            <span style={{ fontWeight: 700, textAlign: 'right' }} data-testid="sum-day">
              {sumDay}
            </span>
          </div>
          <div style={sumRow}>
            <span style={{ color: '#7a6a58' }}>Hora</span>
            <span style={{ fontWeight: 700, textAlign: 'right' }} data-testid="sum-time">
              {sumTime}
            </span>
          </div>
          <div style={sumRow}>
            <span style={{ color: '#7a6a58' }}>Costo</span>
            <span style={{ fontWeight: 700 }}>Gratis</span>
          </div>
        </div>
        <button
          type="button"
          data-testid="confirm"
          aria-busy={sending}
          className="btn btn-primary"
          disabled={!ok || sending}
          onClick={submit}
          style={{ padding: u(1.2, 2.4), fontSize: textSize(1.2), width: '100%' }}
        >
          {sending ? 'Confirmando…' : 'Confirmar cita'}
        </button>
        {error && (
          <div
            role="alert"
            style={{
              fontSize: textSize(0.95),
              color: '#a2442f',
              background: '#fbe3dc',
              padding: u(0.8, 1.2),
              borderRadius: u(1),
              textAlign: 'center',
            }}
          >
            {error}
          </div>
        )}
        <div
          style={{
            fontSize: textSize(0.95),
            lineHeight: 1.5,
            color: '#7a6a58',
            textAlign: 'center',
          }}
        >
          {ok
            ? 'Sin costo y sin compromiso de compra.'
            : slot < 0
              ? 'Elige un horario para continuar.'
              : 'Escribe tu nombre y correo para confirmar.'}{' '}
          Al confirmar aceptas el{' '}
          <Link href="/privacidad" target="_blank" rel="noopener" style={{ textDecoration: 'underline' }}>
            Aviso de privacidad
          </Link>
          .
        </div>
        <div className="bk-inc">
          <b>Qué incluye</b>
          <ul>
            {INCLUDES.map((t) => (
              <li key={t}>
                <span aria-hidden="true">{CHECK(11)}</span>
                {t}
              </li>
            ))}
          </ul>
        </div>
      </aside>
    </div>
  );
}
