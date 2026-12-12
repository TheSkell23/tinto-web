import { JsonLd } from '@/components/JsonLd';
import { pageStructuredData } from '@/lib/structured-data';
import { pageMetadata } from '@/lib/metadata';
import Image from 'next/image';
import Link from 'next/link';
import type { CSSProperties } from 'react';
import { Icon } from '@/components/Icons';
import { AssignBoard } from '@/components/AssignBoard';
import { HomeMotion } from '@/components/HomeMotion';
import { PageHero } from '@/components/PageHero';
import { ScrollToGo } from '@/components/ScrollToGo';
import {
  solBenefit,
  solClosing,
  solFor,
  solHero,
  solSteps,
  solTable,
  solTypes,
} from '@/content/soluciones';
import { SolucionesMotion } from './SolucionesMotion';
import '@/components/HomeSections.css';
import './soluciones.css';

export const metadata = pageMetadata('/soluciones');

/* Tablero de tipos de negocio: tres columnas tipo Pinterest (en móvil, rejilla de 2 con `--o` como orden). */
type Pin =
  | { kind: 'type'; i: number; tone: 'orange' | 'mesh' | 'glass'; o: number }
  | { kind: 'benefit'; o: number }
  | { kind: 'stat'; i: number; o: number }
  | { kind: 'photo'; src: string; alt: string; ratio: string; tag: string; o: number };

const columns: Pin[][] = [
  [
    { kind: 'type', i: 0, tone: 'orange', o: 1 },
    { kind: 'stat', i: 0, o: 2 },
    {
      kind: 'photo',
      src: '/images/foto-mensajes.jpg',
      alt: 'Manos contestando el chat de un cliente en el celular',
      ratio: '1/1',
      tag: 'Cada mensaje cuenta',
      o: 5,
    },
  ],
  [
    { kind: 'benefit', o: 6 },
    { kind: 'type', i: 1, tone: 'mesh', o: 4 },
    { kind: 'stat', i: 1, o: 3 },
  ],
  [
    {
      kind: 'photo',
      src: '/images/foto-soporte.jpg',
      alt: 'Persona atendiendo a clientes desde su computadora',
      ratio: '4/4.2',
      tag: 'Tu equipo + IA',
      o: 9,
    },
    { kind: 'type', i: 2, tone: 'glass', o: 7 },
    { kind: 'stat', i: 2, o: 8 },
  ],
];

const stats = solFor.card.stats;

function TypePin({ i, tone }: { i: number; tone: 'orange' | 'mesh' | 'glass' }) {
  const t = solTypes.items[i];
  return (
    <article className={`sol-type t-${tone}`}>
      <div className="sol-type-photo">
        <Image
          src={t.image}
          alt={t.alt}
          fill
          sizes="(max-width: 899px) 100vw, 32vw"
          style={{ objectFit: 'cover', objectPosition: '50% 35%' }}
        />
        <span className="sol-chip">
          <i />
          {t.chip}
        </span>
        <div className="sol-glass">
          <div>
            <span>{t.glass[0]}</span>
            <b>{t.glass[1]}</b>
            <small>{t.glass[2]}</small>
          </div>
          <strong>{t.glass[3]}</strong>
        </div>
      </div>
      <div className="sol-type-body">
        <span className="sol-tag">{t.range}</span>
        <h3>{t.title}</h3>
        <p>{t.text}</p>
        <ul>
          {t.checks.map((c) => (
            <li key={c}>
              <span aria-hidden="true">
                <Icon name="check" size={12} stroke={3} />
              </span>
              {c}
            </li>
          ))}
        </ul>
        <Link href="/agendar" className="sol-type-go">
          Pedir diagnóstico <Icon name="arrow" size={16} stroke={2.2} />
        </Link>
      </div>
    </article>
  );
}

function BoardPin({ pin }: { pin: Pin }) {
  const order = { '--o': pin.o } as CSSProperties;
  if (pin.kind === 'type')
    return (
      <div className="hs-pin sol-pin-type" data-g="pin" style={order}>
        <TypePin i={pin.i} tone={pin.tone} />
      </div>
    );
  if (pin.kind === 'photo')
    return (
      <figure className="hs-pin hs-photo" data-g="pin" style={{ ...order, aspectRatio: pin.ratio }}>
        <Image src={pin.src} alt={pin.alt} fill sizes="(max-width: 899px) 50vw, 32vw" />
        <figcaption>{pin.tag}</figcaption>
      </figure>
    );
  if (pin.kind === 'stat') {
    const [v, l] = stats[pin.i];
    return (
      <div className="hs-pin hs-stat" data-g="pin" style={order}>
        <span className="hs-stat-n">{v}</span>
        <span className="hs-stat-l">{l}</span>
      </div>
    );
  }
  return (
    <div className="hs-pin sol-benefit" data-g="pin" style={order}>
      <span className="hs-eyebrow">{solBenefit.ghost}</span>
      <h3>{solBenefit.title}</h3>
      <ul>
        {solBenefit.items.map((b) => (
          <li key={b.title}>
            <span className="sol-benefit-chips">
              {b.chips.map(([c, tone]) => (
                <i key={c} className={tone}>
                  {c}
                </i>
              ))}
            </span>
            <b>{b.title}</b>
            <span>{b.text}</span>
            <span className="sol-bars" aria-hidden="true">
              {b.bars.map((w) => (
                <i key={w} style={{ width: `${w}%` }} />
              ))}
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function SolucionesPage() {
  const f = solFor.card;
  return (
    <>
      <JsonLd data={pageStructuredData('/soluciones')} />
      <ScrollToGo />
      <div className="pg">
        <PageHero
          ghost={solHero.ghost}
          title={solHero.title}
          accent={solHero.accent}
          text={solHero.text}
          primary={{ label: 'Ver soluciones', href: '#tipos' }}
          secondary={{ label: 'Diagnóstico gratis →', href: '/agendar' }}
        >
          <AssignBoard
            title={solHero.board.title}
            period={solHero.board.period}
            columns={solHero.board.columns}
            card={solHero.board.card}
          />
        </PageHero>
      </div>

      <div className="hs sol" data-home-sections>
        <HomeMotion />
        <SolucionesMotion />

        {/* ---------- 1. Para quién es (banda de malla del hero) ---------- */}
        <section className="hs-for sol-for" aria-labelledby="sol-for-t" data-g="for">
          <span className="hs-mark" aria-hidden="true">
            oliva
          </span>
          <div className="sol-for-media">
            <div className="hs-for-photo" data-g="for-photo">
              <Image
                src="/images/foto-negocio.jpg"
                alt={solFor.alt}
                fill
                sizes="(max-width: 899px) 100vw, 45vw"
                style={{ objectFit: 'cover', objectPosition: '50% 78%' }}
              />
              <span className="sol-live">
                <i />
                {solFor.live}
              </span>
            </div>
            <div className="sol-float sol-citas tilt-r" data-s="float">
              <span>{solFor.citas.label}</span>
              <b>
                {solFor.citas.value} <em>{solFor.citas.delta}</em>
              </b>
            </div>
            <div className="sol-float sol-today tilt-l" data-s="float">
              <div className="sol-today-head">
                <span>{solFor.today.label}</span>
                <b>{solFor.today.value}</b>
              </div>
              {solFor.today.rows.map(([ini, name, sub, st, hot]) => (
                <div key={name as string} className="sol-today-row">
                  <span className="sol-ini">{ini}</span>
                  <span className="sol-today-who">
                    <b>{name}</b>
                    <small>{sub}</small>
                  </span>
                  <span className={hot ? 'sol-st hot' : 'sol-st'}>{st}</span>
                </div>
              ))}
              <span className="sol-today-bar">
                <i style={{ width: `${solFor.today.progress}%` }} data-s="grow" />
              </span>
              <span className="sol-today-foot">
                <span>{solFor.today.goal}</span>
                <b>{solFor.today.progress}%</b>
              </span>
            </div>
          </div>

          <div className="hs-for-copy">
            <span className="hs-eyebrow">{solFor.ghost}</span>
            <h2 id="sol-for-t" className="hs-h2" data-g="split">
              {solFor.title} <em>{solFor.accent}</em>
            </h2>

            <div className="sol-fit">
              <div className="sol-fit-top">
                <span>{f.label}</span>
                <span className="sol-fit-badge">{f.badge}</span>
              </div>
              <div className="sol-fit-big">
                <b>{f.big}</b>
                <p>{f.text}</p>
              </div>
              <div className="sol-scale" aria-hidden="true">
                <span className="sol-scale-track">
                  <i data-s="grow" />
                  <em />
                </span>
                <span className="sol-scale-l">
                  <span>{f.scale[0]}</span>
                  <b>{f.scale[1]}</b>
                  <span>{f.scale[2]}</span>
                </span>
              </div>
            </div>

            <ul className="hs-checks sol-checks">
              {f.checks.map(([t, tg]) => (
                <li key={t} data-g="check">
                  <span aria-hidden="true">
                    <Icon name="check" size={14} stroke={3} />
                  </span>
                  <div className="sol-check-t">{t}</div>
                  <small>{tg}</small>
                </li>
              ))}
            </ul>
            <div className="hs-actions">
              <Link href="/agendar" className="hs-btn">
                Agenda tu diagnóstico gratis <Icon name="arrow" size={18} stroke={2.2} />
              </Link>
              <Link href="/contacto" className="hs-link">
                Hablar con nosotros →
              </Link>
            </div>
          </div>
        </section>

        {/* ---------- 2. Tipos de negocio + quién se beneficia (tablero) ---------- */}
        <section id="tipos" className="hs-board-wrap" aria-labelledby="sol-types-t">
          <header className="hs-board-head">
            <div>
              <span className="hs-eyebrow">{solTypes.ghost}</span>
              <h2 id="sol-types-t" className="hs-h2 sol-h2-xl" data-g="split">
                {solTypes.title}
              </h2>
            </div>
            <p className="hs-lead">{solTypes.sub}</p>
          </header>
          <div className="hs-board sol-board" data-g="board">
            {columns.map((col, c) => (
              <div className="hs-col" data-g="col" key={c}>
                {col.map((pin, i) => (
                  <BoardPin key={i} pin={pin} />
                ))}
              </div>
            ))}
          </div>
        </section>

        {/* ---------- 3. Paso a paso (banda de malla del hero) ---------- */}
        <section className="sol-steps" aria-labelledby="sol-steps-t" data-s="steps">
          <span className="hs-mark" aria-hidden="true">
            oliva
          </span>
          <header className="hs-board-head sol-steps-head">
            <div>
              <span className="hs-eyebrow">{solSteps.ghost}</span>
              <h2 id="sol-steps-t" className="hs-h2" data-g="split">
                {solSteps.title}
              </h2>
            </div>
            <p className="hs-lead">{solSteps.sub}</p>
          </header>
          <div className="sol-steps-track">
            <span className="sol-steps-line" aria-hidden="true">
              <i data-s="line" />
            </span>
            <ol className="sol-steps-list">
              {solSteps.items.map(([t, d], i) => (
                <li key={t} data-s="step">
                  <span className="sol-step-n" aria-hidden="true">
                    0{i + 1}
                  </span>
                  <span className="sol-step-dot" aria-hidden="true" />
                  <h3>{t}</h3>
                  <p>{d}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* ---------- 4. Comparación por tipo de negocio ---------- */}
        <section className="sol-cmp" aria-labelledby="sol-cmp-t">
          <header className="hs-board-head">
            <div>
              <span className="hs-eyebrow">{solTable.ghost}</span>
              <h2 id="sol-cmp-t" className="hs-h2" data-g="split">
                {solTable.title}
              </h2>
            </div>
            <p className="hs-lead">{solTable.sub}</p>
          </header>
          <div className="sol-cmp-grid">
            {solTable.cols.map((col, c) => (
              <div key={col} className={`sol-cmp-col c${c}`} data-s="cmp">
                <h3>{col}</h3>
                <dl>
                  {solTable.rows.map((row, r) => {
                    const last = r === solTable.rows.length - 1;
                    const v = row[c + 1];
                    return (
                      <div key={row[0]} className={last ? 'sol-price' : undefined}>
                        <dt>{row[0]}</dt>
                        <dd>
                          {last && c === solTable.cols.length - 1 ? (
                            <Link href="/agendar">{v} →</Link>
                          ) : (
                            v
                          )}
                        </dd>
                      </div>
                    );
                  })}
                </dl>
              </div>
            ))}
          </div>
        </section>

        {/* ---------- 5. Cierre ---------- */}
        <section className="hs-close" aria-labelledby="sol-close-t">
          <div className="hs-marquee" aria-hidden="true">
            <span data-g="marquee-a">
              {solClosing.title} {solClosing.title} {solClosing.title}
            </span>
            <span data-g="marquee-b">
              {solClosing.accent} {solClosing.accent} {solClosing.accent}
            </span>
          </div>
          <div className="hs-cta" data-g="cta">
            <span className="hs-eyebrow">Diagnóstico gratis</span>
            <h2 id="sol-close-t" className="hs-display">
              {solClosing.title} <em>{solClosing.accent}</em>
            </h2>
            <p>{solClosing.text}</p>
            <Link href="/agendar" className="hs-btn big">
              Agenda tu diagnóstico gratis <Icon name="arrow" size={20} stroke={2.2} />
            </Link>
          </div>
        </section>
      </div>
    </>
  );
}
