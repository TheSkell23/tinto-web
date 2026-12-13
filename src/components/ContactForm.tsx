'use client';

import { useState, type CSSProperties, type FormEvent } from 'react';
import { wants } from '@/content/contacto';
import { contactSchema } from '@/lib/schemas';
import { textSize, fieldSize, u } from '@/lib/u';

const input: CSSProperties = {
  font: 'inherit',
  fontWeight: 500,
  fontSize: fieldSize(1.05),
  padding: u(1.05, 1.4),
  borderRadius: u(1.2),
  border: '1px solid rgba(240,222,200,1)',
  background: 'rgba(255,255,255,.92)',
  boxShadow: `inset 0 ${u(0.2)} ${u(0.5)} rgba(140,95,50,.08)`,
  color: '#2a1d12',
  outline: 'none',
  width: '100%',
  boxSizing: 'border-box',
};
const label: CSSProperties = {
  display: 'flex',
  flexDirection: 'column',
  gap: u(0.6),
  fontSize: textSize(0.95),
  fontWeight: 600,
  color: '#2a1d12',
};

type Status = 'idle' | 'sending' | 'done' | 'error';

/** Formulario de Contacto: validación Zod en cliente y servidor (POST /api/contacto), honeypot anti-spam. */
export function ContactForm() {
  const [sel, setSel] = useState<string[]>(['Responder mensajes']);
  const [status, setStatus] = useState<Status>('idle');
  const [error, setError] = useState('');

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const payload = {
      name: String(fd.get('name') ?? ''),
      email: String(fd.get('email') ?? ''),
      phone: String(fd.get('phone') ?? ''),
      message: String(fd.get('message') ?? ''),
      want: sel,
      website: String(fd.get('website') ?? ''),
    };
    const parsed = contactSchema.safeParse(payload);
    if (!parsed.success) {
      setError(parsed.error.issues[0]?.message ?? 'Revisa los datos');
      setStatus('error');
      return;
    }
    setStatus('sending');
    setError('');
    try {
      const res = await fetch('/api/contacto', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(parsed.data),
      });
      const data = (await res.json().catch(() => ({}))) as { ok?: boolean; error?: string };
      if (!res.ok || !data.ok) throw new Error(data.error || 'No pudimos enviar tu mensaje.');
      setStatus('done');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'No pudimos enviar tu mensaje.');
      setStatus('error');
    }
  }

  return (
    <div
      id="form"
      className="cream soft contact-form"
      style={{
        borderRadius: u(2.6),
        padding: `var(--mobile-form-padding, ${u(2.6)})`,
        gap: u(1.3),
      }}
    >
      <div className="cf-head">
        <div>
          <h2
            style={{ margin: 0, fontSize: textSize(1.7), fontWeight: 800, letterSpacing: '-.02em' }}
          >
            Escríbenos
          </h2>
          <p className="cf-sub">Cuéntanos de tu negocio y te decimos qué conviene automatizar.</p>
        </div>
        <span className="cf-badge">
          <i aria-hidden="true" />
          Respondemos en menos de 24 h
        </span>
      </div>

      {status === 'done' ? (
        <div
          role="status"
          data-testid="contact-success"
          className="anim-pop"
          style={{
            display: 'flex',
            flexDirection: 'column',
            gap: u(1),
            alignItems: 'flex-start',
            padding: u(2, 0),
          }}
        >
          <span
            style={{
              width: u(4.4),
              height: u(4.4),
              borderRadius: '50%',
              background: 'var(--grad-primary)',
              color: '#fff',
              display: 'grid',
              placeItems: 'center',
              fontSize: textSize(2),
            }}
          >
            ✓
          </span>
          <div style={{ fontSize: textSize(1.7), fontWeight: 800, letterSpacing: '-.02em' }}>
            ¡Gracias! Recibimos tu mensaje.
          </div>
          <div style={{ fontSize: textSize(1.1), lineHeight: 1.5, color: '#7a6a58' }}>
            Te escribimos por WhatsApp en menos de 24 horas.
          </div>
        </div>
      ) : (
        <form
          onSubmit={onSubmit}
          noValidate
          style={{ display: 'flex', flexDirection: 'column', gap: u(1.3) }}
        >
          <label style={label}>
            Nombre completo
            <input
              className="field"
              name="name"
              type="text"
              autoComplete="name"
              inputMode="text"
              enterKeyHint="next"
              placeholder="Tu nombre completo"
              style={input}
            />
          </label>
          <div className="cf-row">
            <label style={label}>
              Correo electrónico
              <input
                className="field"
                name="email"
                type="email"
                inputMode="email"
                enterKeyHint="next"
                autoComplete="email"
                placeholder="tu@correo.com"
                style={input}
              />
            </label>
            <label style={label}>
              <span>
                Teléfono o WhatsApp <span className="cf-opt">(opcional)</span>
              </span>
              <input
                className="field"
                name="phone"
                type="tel"
                inputMode="tel"
                enterKeyHint="next"
                autoComplete="tel"
                placeholder="+57 300 123 4567"
                style={input}
              />
            </label>
          </div>
          <div
            role="group"
            aria-label="¿Qué buscas?"
            style={{ display: 'flex', flexDirection: 'column', gap: u(0.6) }}
          >
            <div style={{ fontSize: textSize(0.95), fontWeight: 600 }}>
              ¿Qué buscas? <span className="cf-opt">Elige una o varias</span>
            </div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: u(0.6) }}>
              {wants.map((w) => {
                const on = sel.includes(w);
                return (
                  <button
                    key={w}
                    type="button"
                    aria-pressed={on}
                    onClick={() => setSel((s) => (on ? s.filter((x) => x !== w) : [...s, w]))}
                    className="cf-chip"
                    style={{
                      cursor: 'pointer',
                      padding: u(0.55, 1.2),
                      borderRadius: 99,
                      fontSize: textSize(0.9),
                      fontWeight: 600,
                      ...(on
                        ? {
                            background: 'var(--btn-dark)',
                            color: '#fff',
                            border: 0,
                            boxShadow: '0 6px 14px rgba(30,18,8,.3)',
                          }
                        : {
                            background:
                              'linear-gradient(180deg,rgba(255,255,255,.95),rgba(246,232,214,.85))',
                            border: '1px solid rgba(138,90,31,.22)',
                            color: '#2a1d12',
                          }),
                    }}
                  >
                    {on && (
                      <svg
                        viewBox="0 0 16 16"
                        width="12"
                        height="12"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2.4"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        aria-hidden="true"
                      >
                        <path d="M3 8.5l3.2 3L13 4.5" />
                      </svg>
                    )}
                    {w}
                  </button>
                );
              })}
            </div>
          </div>
          <label style={label}>
            <span>
              Mensaje <span className="cf-opt">(opcional)</span>
            </span>
            <textarea
              className="field"
              name="message"
              rows={4}
              enterKeyHint="enter"
              placeholder="Cuéntanos cómo es tu día de trabajo…"
              style={{ ...input, resize: 'vertical', minHeight: u(8) }}
            />
          </label>
          {/* honeypot: invisible para personas; los bots lo rellenan */}
          <div
            aria-hidden="true"
            style={{ position: 'absolute', left: -9999, width: 1, height: 1, overflow: 'hidden' }}
          >
            <label>
              No llenar este campo
              <input name="website" type="text" tabIndex={-1} autoComplete="off" />
            </label>
          </div>
          {status === 'error' && (
            <div
              role="alert"
              style={{
                fontSize: textSize(1),
                color: '#a2442f',
                background: '#fbe3dc',
                padding: u(0.8, 1.2),
                borderRadius: u(1),
              }}
            >
              {error}
            </div>
          )}
          <div className="cf-foot">
            <button
              type="submit"
              aria-busy={status === 'sending'}
              className="btn btn-lift btn-strong"
              disabled={status === 'sending'}
              style={{
                alignSelf: 'flex-start',
                gap: u(1),
                background: 'var(--btn-dark)',
                color: '#fff',
                padding: u(1, 2.4),
                fontSize: textSize(1.1),
                fontWeight: 700,
              }}
            >
              {status === 'sending' ? 'Enviando…' : 'Enviar mensaje'}{' '}
              <span style={{ fontSize: textSize(1.3) }} aria-hidden="true">
                →
              </span>
            </button>
            <p className="cf-note">
              Sin compromiso. Tus datos solo se usan para responderte (
              <a href="/privacidad" target="_blank" rel="noopener" style={{ textDecoration: 'underline' }}>
                Aviso de privacidad
              </a>
              ).
            </p>
          </div>
        </form>
      )}
    </div>
  );
}
