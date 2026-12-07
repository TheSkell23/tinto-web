'use client';

import { useState } from 'react';
import { textSize, u } from '@/lib/u';

/** Acordeón de una sola apertura; abre la primera pregunta por defecto. */
export function Faq({ items }: { items: ReadonlyArray<readonly [string, string]> }) {
  const [open, setOpen] = useState(0);
  return (
    <div
      className="cream faq-list"
      style={{ padding: u(1, 2.4), maxWidth: u(64), margin: '0 auto', gap: 0 }}
    >
      {items.map(([q, a], i) => {
        const on = open === i;
        return (
          <div
            key={q}
            className="faq-row"
            data-open={on || undefined}
            style={{
              borderTop: i ? '1px solid rgba(42,29,18,.08)' : 'none',
              padding: `${u(1.3)} 0`,
            }}
          >
            <h3 style={{ margin: 0, font: 'inherit' }}>
              <button
                type="button"
                aria-expanded={on}
                aria-controls={`faq-a-${i}`}
                id={`faq-q-${i}`}
                onClick={() => setOpen(on ? -1 : i)}
                style={{
                  cursor: 'pointer',
                  width: '100%',
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  gap: u(1.5),
                  padding: 0,
                  border: 0,
                  background: 'none',
                  textAlign: 'left',
                  fontSize: textSize(1.3),
                  fontWeight: 800,
                  letterSpacing: '-.02em',
                }}
              >
                <span>{q}</span>
                <span
                  aria-hidden="true"
                  className="faq-toggle"
                  style={{ transform: `rotate(${on ? 45 : 0}deg)` }}
                >
                  <svg
                    viewBox="0 0 24 24"
                    width="14"
                    height="14"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.4"
                    strokeLinecap="round"
                  >
                    <path d="M12 5v14M5 12h14" />
                  </svg>
                </span>
              </button>
            </h3>
            <div
              id={`faq-a-${i}`}
              role="region"
              aria-labelledby={`faq-q-${i}`}
              inert={!on}
              style={{
                display: 'grid',
                gridTemplateRows: on ? '1fr' : '0fr',
                transition: 'grid-template-rows .4s cubic-bezier(.2,.8,.2,1)',
              }}
            >
              <div style={{ overflow: 'hidden', minHeight: 0 }}>
                <div
                  style={{
                    paddingTop: u(0.8),
                    fontSize: textSize(1.1),
                    lineHeight: 1.6,
                    color: '#7a6a58',
                    maxWidth: u(52),
                    opacity: on ? 1 : 0,
                    transform: on ? 'none' : 'translateY(-6px)',
                    transition: 'opacity .35s ease, transform .4s cubic-bezier(.2,.8,.2,1)',
                  }}
                >
                  {a}
                </div>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
