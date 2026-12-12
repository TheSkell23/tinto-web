'use client';

import Link from 'next/link';
import { useState, type CSSProperties } from 'react';
import { categories, moduleCards, type Category, type ModuleVisual } from '@/content/producto';
import { textSize, u } from '@/lib/u';
import './ProductCatalog.css';

type Vars = CSSProperties & Record<`--${string}`, string | number>;

/** Alto (cqh) y opacidad de las tarjetitas de cada columna del tablero. */
const boardCells = [
  [
    [12, 0.92],
    [9, 0.8],
    [12, 0.68],
  ],
  [
    [12, 0.92],
    [9, 0.8],
  ],
  [
    [12, 0.92],
    [9, 0.8],
  ],
] as const;

/** Dibujo de cada servicio. Medidas en ProductCatalog.css (relativas a la caja). */
function Visual({ v }: { v: ModuleVisual }) {
  if (v.kind === 'chips')
    return (
      <div aria-hidden="true" className="pc-visual pc-chips">
        {v.items.map(([label, color]) => (
          <div key={label} className="pc-chip">
            <i style={{ '--dot': color } as Vars} />
            {label}
          </div>
        ))}
      </div>
    );
  if (v.kind === 'ring')
    return (
      <div aria-hidden="true" className="pc-visual">
        <div className="pc-ring" style={{ '--pct': `${v.pct}%` } as Vars}>
          <div>
            <b>{v.value}</b>
            <small>{v.label}</small>
          </div>
        </div>
      </div>
    );
  if (v.kind === 'board')
    return (
      <div aria-hidden="true" className="pc-visual pc-board">
        {v.cols.map((label, c) => (
          <div key={label}>
            <span>{label.toUpperCase()}</span>
            {boardCells[c].map(([h, a], i) => (
              <i key={i} style={{ '--h': `${h}cqh`, '--a': a } as Vars} />
            ))}
          </div>
        ))}
      </div>
    );
  return (
    <div aria-hidden="true" className="pc-visual pc-bars">
      {v.heights.map((h, i) => (
        <i key={i} style={{ '--h': `${h}%` } as Vars} />
      ))}
    </div>
  );
}

/** Catálogo de servicios con filtro (estado `cat`): Todos / Atender / Agendar / Seguir / Medir. */
export function ProductCatalog() {
  const [cat, setCat] = useState<Category>('Todos');
  return (
    <>
      <div
        role="group"
        aria-label="Filtrar servicios"
        style={{
          display: 'flex',
          justifyContent: 'center',
          gap: u(0.8),
          margin: `${u(-0.6)} 0 ${u(2.4)}`,
          flexWrap: 'wrap',
        }}
      >
        {categories.map((t) => {
          const on = cat === t;
          return (
            <button
              key={t}
              type="button"
              aria-pressed={on}
              onClick={() => setCat(t)}
              style={{
                cursor: 'pointer',
                padding: u(0.8, 1.8),
                borderRadius: 99,
                fontSize: textSize(1.05),
                fontWeight: 700,
                border: `1px solid ${on ? 'var(--btn-dark)' : 'rgba(138,90,31,.2)'}`,
                background: on ? 'var(--btn-dark)' : 'rgba(255,255,255,.8)',
                color: on ? '#fff' : '#2a1d12',
                boxShadow: on ? '0 6px 14px rgba(30,18,8,.3)' : 'none',
                transition: 'all .25s ease',
              }}
            >
              {t}
            </button>
          );
        })}
      </div>
      <div
        className="rg tablet-cards"
        data-testid="catalog"
        style={{ '--c': 'repeat(4,minmax(0,1fr))', '--m': 1, gap: u(1.6) } as CSSProperties}
      >
        {moduleCards.map((c) => {
          const show = cat === 'Todos' ? c.top === true : cat === c.cat;
          return (
            <article
              key={c.name + cat}
              className="cream lift anim-pop"
              hidden={!show}
              style={{ display: show ? 'flex' : 'none', padding: u(1.2), gap: u(1) }}
            >
              <div
                className="pc-media"
                style={{ background: c.gradient }}
              >
                <div className="pc-in">
                  <span className="pc-tag">{c.tag}</span>
                  <Visual v={c.visual} />
                  <span className="pc-cat">{c.cat}</span>
                </div>
              </div>
              <div
                style={{
                  padding: `0 ${u(0.8)} ${u(0.6)}`,
                  display: 'flex',
                  flexDirection: 'column',
                  gap: u(0.8),
                  flex: 1,
                }}
              >
                <h3
                  style={{
                    margin: 0,
                    fontSize: textSize(1.55),
                    fontWeight: 800,
                    letterSpacing: '-.02em',
                  }}
                >
                  {c.name}
                </h3>
                <div style={{ fontSize: textSize(1), lineHeight: 1.5, color: '#7a6a58' }}>
                  {c.desc}
                </div>
                <div
                  style={{
                    display: 'flex',
                    flexWrap: 'wrap',
                    gap: u(0.5),
                    flex: 1,
                    alignContent: 'flex-start',
                  }}
                >
                  {c.chips.map((x) => (
                    <span
                      key={x}
                      style={{
                        fontSize: textSize(0.8),
                        fontWeight: 600,
                        padding: u(0.35, 0.8),
                        borderRadius: 99,
                        border: '1px solid rgba(138,90,31,.2)',
                        color: '#7a6a58',
                      }}
                    >
                      {x}
                    </span>
                  ))}
                </div>
                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    borderTop: '1px solid rgba(42,29,18,.08)',
                    paddingTop: u(1),
                    gap: u(1),
                  }}
                >
                  <span style={{ fontSize: textSize(1), fontWeight: 700, color: '#7a6a58' }}>
                    {c.price}
                  </span>
                  <Link
                    href="/agendar"
                    style={{
                      fontSize: textSize(1),
                      fontWeight: 700,
                      color: '#fff',
                      padding: u(0.6, 1.3),
                      borderRadius: 99,
                      background: 'var(--btn-dark)',
                      boxShadow: '0 4px 10px rgba(30,18,8,.3)',
                    }}
                  >
                    Diagnóstico gratis
                  </Link>
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </>
  );
}
