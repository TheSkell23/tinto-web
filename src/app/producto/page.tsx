import Image from 'next/image';
import Link from 'next/link';
import type { CSSProperties, ReactNode } from 'react';
import { CrmMockup } from '@/components/CrmMockup';
import { HomeMotion } from '@/components/HomeMotion';
import { Icon } from '@/components/Icons';
import { JsonLd } from '@/components/JsonLd';
import { MobileScroll } from '@/components/MobileScroll';
import { PageHero } from '@/components/PageHero';
import { ProductCatalog } from '@/components/ProductCatalog';
import { ScrollToGo } from '@/components/ScrollToGo';
import {
  compare,
  connections,
  crmBoard,
  dashboard,
  features,
  formatPrice,
  MONTHS_PER_YEAR,
  plans,
  principles,
  problems,
  productoClosing,
  productoHero,
  whyOliva,
} from '@/content/producto';
import { pageMetadata } from '@/lib/metadata';
import { pageStructuredData } from '@/lib/structured-data';
import { ProductoMotion } from './ProductoMotion';
import '@/components/HomeSections.css';
import './producto.css';

export const metadata = pageMetadata('/producto');

/* ---------- Funciones: mini visuales de cada panel ---------- */
const featureVisuals: ReactNode[] = [
  <div key="v0" className="pp-viz">
    <div className="pp-viz-head">
      <b>Mensajes atendidos</b>
      <span className="pp-pill">+38%</span>
    </div>
    {(
      [
        ['Lun', 80],
        ['Mié', 62],
        ['Vie', 44],
      ] as const
    ).map(([d, w]) => (
      <div key={d} className="pp-hbar">
        <span>{d}</span>
        <i>
          <em data-pg="bar-x" style={{ width: `${w}%` }} />
        </i>
      </div>
    ))}
  </div>,
  <div key="v1" className="pp-viz">
    <div className="pp-viz-head">
      <b>Automatización lista</b>
    </div>
    <div className="pp-tags">
      {['Lead calificado', 'Cita agendada', 'Cotización enviada', 'Venta cerrada'].map((t) => (
        <span key={t} className="pp-pill" data-pg="pop">
          {t}
        </span>
      ))}
    </div>
    <div className="pp-toggle">
      <span>Recordatorio de cita</span>
      <i aria-hidden="true" />
    </div>
  </div>,
  <div key="v2" className="pp-viz">
    <div className="pp-viz-head">
      <b>Citas</b>
      <span className="pp-muted">por semana</span>
    </div>
    <div className="pp-vbars">
      {(
        [
          ['S1', 40],
          ['S2', 52],
          ['S3', 66],
          ['S4', 84],
        ] as const
      ).map(([s, h]) => (
        <div key={s}>
          <i
            data-pg="bar-y"
            className={s === 'S4' ? 'on' : undefined}
            style={{ height: `${h}%` }}
          />
          <span>{s}</span>
        </div>
      ))}
    </div>
    <div className="pp-float tilt-r">
      <b>+12 citas</b>
      <span>vs. inicio</span>
    </div>
  </div>,
];
const featureTones = ['cream', 'orange', 'mesh'] as const;

/* ---------- Tablero: ideas + conexiones + fotos, tipo Pinterest ---------- */
type Pin =
  | { kind: 'idea'; i: number; tone: 'cream' | 'ink' | 'orange'; h: 's' | 'm' | 'l' }
  | { kind: 'conn'; i: number }
  | { kind: 'connHead' }
  | { kind: 'photo'; src: string; alt: string; ratio: string; tag: string };

/* Cuatro columnas fijas: cada una lleva una pieza "elástica" (foto o tarjeta tinta) que absorbe
   la diferencia de alto, así todas terminan a la misma altura sin huecos. */
const boardCols: Pin[][] = [
  [
    { kind: 'idea', i: 0, tone: 'orange', h: 'l' },
    { kind: 'conn', i: 0 },
    {
      kind: 'photo',
      src: '/images/foto-agenda.jpg',
      alt: 'Persona organizando sus citas en la agenda con el celular a la mano',
      ratio: '3/4',
      tag: 'Sin tecnicismos',
    },
  ],
  [
    {
      kind: 'photo',
      src: '/images/foto-clinica.jpg',
      alt: 'Recepción de una clínica dental atendiendo a un paciente',
      ratio: '3/4',
      tag: 'Tu equipo',
    },
    { kind: 'idea', i: 1, tone: 'cream', h: 'm' },
    { kind: 'conn', i: 1 },
  ],
  [{ kind: 'connHead' }, { kind: 'conn', i: 2 }, { kind: 'idea', i: 2, tone: 'ink', h: 'm' }],
  [
    { kind: 'idea', i: 3, tone: 'cream', h: 'l' },
    {
      kind: 'photo',
      src: '/images/foto-mensajes.jpg',
      alt: 'Manos contestando el chat de un cliente en el celular',
      ratio: '4/3',
      tag: 'Tu forma de atender',
    },
    { kind: 'conn', i: 3 },
  ],
];

function BoardPin({ pin }: { pin: Pin }) {
  if (pin.kind === 'photo')
    return (
      <figure className="hs-pin hs-photo" data-g="pin" style={{ aspectRatio: pin.ratio }}>
        <Image src={pin.src} alt={pin.alt} fill sizes="(max-width: 899px) 50vw, 25vw" />
        <figcaption>{pin.tag}</figcaption>
      </figure>
    );
  if (pin.kind === 'connHead')
    return (
      <div className="hs-pin pp-connhead" data-g="pin">
        <span className="pp-connhead-k">{connections.ghost}</span>
        <h3>{connections.title}</h3>
        <p>{connections.sub}</p>
      </div>
    );
  if (pin.kind === 'conn') {
    const c = connections.items[pin.i];
    return (
      <div className="hs-pin pp-conn" data-g="pin">
        <span className="pp-conn-ico">
          <Icon name={c.icon} size={20} stroke={1.8} />
        </span>
        <h4>{c.title}</h4>
        <p>{c.text}</p>
      </div>
    );
  }
  const [t, d] = principles.items[pin.i];
  return (
    <div className={`hs-pin hs-service t-${pin.tone} h-${pin.h}`} data-g="pin">
      <span className="hs-service-n">IDEA 0{pin.i + 1}</span>
      <h3 className="hs-service-t">{t}</h3>
      <span className="hs-service-d">{d}</span>
    </div>
  );
}

/* ---------- Panel: mosaico de fichas ---------- */
const spark = (
  <svg viewBox="0 0 60 30" aria-hidden="true" className="pp-spark">
    <path
      d="M0 22 C10 22 12 6 22 12 S34 26 44 14 S54 6 60 8"
      fill="none"
      pathLength={1}
      data-pg="draw"
      stroke="currentColor"
      strokeWidth="2.4"
      strokeLinecap="round"
    />
  </svg>
);

function DashStat({
  icon,
  label,
  value,
  tone = 'cream',
  extra,
}: {
  icon: string;
  label: string;
  value: string;
  tone?: 'cream' | 'orange' | 'peach' | 'soft';
  extra?: ReactNode;
}) {
  return (
    <div className={`hs-pin pp-tile pp-stat t-${tone}`} data-g="pin">
      <span className="pp-tile-ico">
        <Icon name={icon} size={18} stroke={1.8} />
      </span>
      <span className="pp-stat-l">{label}</span>
      <span className="pp-stat-v">{value}</span>
      {extra}
    </div>
  );
}

export default function ProductoPage() {
  return (
    <>
      <JsonLd data={pageStructuredData('/producto')} />
      <ScrollToGo />
      <div className="pg">
        <PageHero
          ghost={productoHero.ghost}
          title={productoHero.title}
          accent={productoHero.accent}
          titleEnd={productoHero.titleEnd}
          text={productoHero.text}
          primary={{ label: 'Ver servicios', href: '#catalogo' }}
          secondary={{ label: 'Hablar con nosotros →', href: '/contacto' }}
          stats={productoHero.stats}
        >
          <CrmMockup
            title={crmBoard.title}
            period={crmBoard.period}
            columns={crmBoard.columns}
            card={crmBoard.card}
          />
        </PageHero>
      </div>

      <div className="hs pp" data-home-sections>
        <HomeMotion />
        <ProductoMotion />

        {/* ---------- 1. El punto de partida: bloque tinta con dolores numerados ---------- */}
        <section className="pp-pain" aria-labelledby="pp-pain-t">
          <span className="hs-mark" aria-hidden="true">
            oliva
          </span>
          <header className="hs-board-head pp-pain-head">
            <div>
              <span className="hs-eyebrow">{problems.ghost}</span>
              <h2 id="pp-pain-t" className="hs-h2" data-g="split">
                {problems.title} <em>{problems.accent}</em>
              </h2>
            </div>
          </header>
          <div className="pp-pain-grid">
            <figure className="pp-pain-photo" data-pg="reveal">
              <Image
                src="/images/foto-agobio.jpg"
                alt="Persona agobiada frente a su portátil, con el celular y sus pendientes sobre la mesa"
                fill
                sizes="(max-width: 899px) 100vw, 40vw"
                style={{ objectFit: 'cover', objectPosition: '50% 50%' }}
              />
            </figure>
            <ol className="pp-pain-list">
              {problems.items.map(([t, d], i) => (
                <li key={t} data-pg="pain">
                  <span className="pp-pain-n" aria-hidden="true">
                    0{i + 1}
                  </span>
                  <div>
                    <h3>{t}</h3>
                    <p>{d}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* ---------- 2. Catálogo de servicios sobre bloque oliva ---------- */}
        <section id="catalogo" className="pp-catalog" aria-labelledby="pp-catalog-t">
          <span className="hs-mark" aria-hidden="true">
            oliva
          </span>
          <header className="hs-board-head pp-catalog-head">
            <div>
              <span className="hs-eyebrow">Servicios</span>
              <h2 id="pp-catalog-t" className="hs-h2" data-g="split">
                Elige tu servicio
              </h2>
            </div>
            <p className="hs-lead">Cada servicio funciona solo y mejor en conjunto.</p>
          </header>
          <div className="pp-catalog-body">
            <ProductCatalog />
          </div>
        </section>

        {/* ---------- 3. Tablero: cuatro ideas + conexiones + fotos ---------- */}
        <section className="hs-board-wrap pp-board" aria-labelledby="pp-board-t">
          <header className="hs-board-head">
            <div>
              <span className="hs-eyebrow">{principles.ghost}</span>
              <h2 id="pp-board-t" className="hs-h2" data-g="split">
                {principles.title}
              </h2>
            </div>
            <p className="hs-lead">{principles.sub}</p>
          </header>
          <div className="hs-board" data-g="board">
            {boardCols.map((col, c) => (
              <div className="hs-col" data-g="col" key={c}>
                {col.map((pin, i) => (
                  <BoardPin key={i} pin={pin} />
                ))}
              </div>
            ))}
          </div>
        </section>

        {/* ---------- 4. Funciones: paneles que se apilan al hacer scroll ---------- */}
        <section className="pp-feat" aria-labelledby="pp-feat-t">
          <header className="pp-feat-head">
            <span className="hs-eyebrow">{features.ghost}</span>
            <h2 id="pp-feat-t" className="hs-h2" data-g="split">
              {features.title}
            </h2>
            <p className="hs-lead">{features.sub}</p>
          </header>
          <div className="pp-stack">
            {features.rows.map((f, i) => (
              <article
                key={f.title}
                className={`pp-panel t-${featureTones[i]}`}
                data-pg="panel"
                style={{ '--i': i } as CSSProperties}
              >
                <div className="pp-panel-copy">
                  <span className="pp-panel-tag">
                    <b>0{i + 1}</b> {f.tag}
                  </span>
                  <h3>{f.title}</h3>
                  <p>{f.text}</p>
                  <ul>
                    {f.checks.map((c) => (
                      <li key={c}>
                        <span aria-hidden="true">
                          <Icon name="check" size={12} stroke={3} />
                        </span>
                        {c}
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="pp-panel-viz" aria-hidden="true">
                  {featureVisuals[i]}
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* ---------- 5. Por qué OLIVA IA: banda de malla con tarjeta de vidrio ---------- */}
        <section className="pp-why" aria-labelledby="pp-why-t">
          <span className="hs-mark" aria-hidden="true">
            oliva
          </span>
          <span className="pp-why-blob a" aria-hidden="true" />
          <span className="pp-why-blob b" aria-hidden="true" />
          <div className="pp-why-copy">
            <span className="hs-eyebrow">{whyOliva.ghost}</span>
            <h2 id="pp-why-t" className="hs-h2" data-g="split">
              {whyOliva.title} <em>{whyOliva.accent}</em>
            </h2>
            <p className="hs-lead">{whyOliva.text}</p>
            <a href="#planes" className="hs-btn">
              {whyOliva.cta} <Icon name="arrow" size={18} stroke={2.2} />
            </a>
          </div>
          <div className="pp-why-box" data-g="pin">
            <b>{whyOliva.boxTitle}</b>
            <ul>
              {whyOliva.checks.map((c) => (
                <li key={c}>
                  <span aria-hidden="true">
                    <Icon name="check" size={13} stroke={3} />
                  </span>
                  {c}
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* ---------- 6. Tu panel: mosaico de fichas ---------- */}
        <section className="pp-dash" aria-labelledby="pp-dash-t">
          <span className="hs-mark" aria-hidden="true">
            oliva
          </span>
          <header className="hs-board-head">
            <div>
              <span className="hs-eyebrow">{dashboard.ghost}</span>
              <h2 id="pp-dash-t" className="hs-h2" data-g="split">
                {dashboard.title}
              </h2>
            </div>
            <p className="hs-lead">{dashboard.sub}</p>
          </header>

          <div className="pp-dash-bar" data-pg="rise">
            <span className="pp-dash-logo" aria-hidden="true">
              <i />
              <i />
              <i />
              <i />
            </span>
            <div className="pp-dash-hi">
              <b>Hola, Daniel!</b>
              <span>Revisa lo que hizo la IA por tu negocio esta semana</span>
            </div>
            <div className="pp-dash-tools" aria-hidden="true">
              <span className="pp-dash-search">
                Buscar...
                <i>
                  <Icon name="search" size={14} stroke={1.8} />
                </i>
              </span>
              <span className="pp-dash-bell">
                <Icon name="bell" size={16} stroke={1.8} />
              </span>
            </div>
          </div>

          <div className="pp-mosaic">
            <div className="pp-mcol">
              <DashStat
                icon="clock"
                label="Citas"
                value="32"
                extra={
                  <span className="pp-minibars" aria-hidden="true">
                    {[40, 70, 55, 85, 60, 95].map((h, i) => (
                      <i
                        key={i}
                        className={i === 5 ? 'on' : undefined}
                        style={{ height: `${h}%` }}
                      />
                    ))}
                  </span>
                }
              />

              <div className="hs-pin pp-tile pp-chart" data-g="pin">
                <div className="pp-tile-head">
                  <b>
                    Respuestas <span className="pp-ok">● En meta</span>
                  </b>
                  <span className="pp-muted">Semanal ⌄</span>
                </div>
                <div className="pp-kpis">
                  {[
                    ['Citas', '43', '+2.4%', 'up'],
                    ['Sin respuesta', '2%', '−4.7%', 'down'],
                  ].map(([l, v, d, c]) => (
                    <div key={l}>
                      {l}
                      <b>
                        {v} <span className={c}>{d}</span>
                      </b>
                    </div>
                  ))}
                </div>
                <svg viewBox="0 0 240 70" preserveAspectRatio="none" aria-hidden="true">
                  <defs>
                    <linearGradient id="pp-dg1" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0" stopColor="#e8782a" stopOpacity=".28" />
                      <stop offset="1" stopColor="#e8782a" stopOpacity="0" />
                    </linearGradient>
                  </defs>
                  <path
                    d="M0 52 C18 50 24 40 38 44 S58 18 72 36 S96 62 112 40 S134 8 150 30 S182 56 200 38 S228 28 240 34 L240 70 L0 70 Z"
                    fill="url(#pp-dg1)"
                  />
                  <path
                    d="M0 52 C18 50 24 40 38 44 S58 18 72 36 S96 62 112 40 S134 8 150 30 S182 56 200 38 S228 28 240 34"
                    fill="none"
                    pathLength={1}
                    data-pg="draw"
                    stroke="#e8782a"
                    strokeWidth="2"
                  />
                </svg>
                <span className="pp-days" aria-hidden="true">
                  {['L', 'M', 'M', 'J', 'V', 'S', 'D'].map((d, i) => (
                    <i key={i}>{d}</i>
                  ))}
                </span>
              </div>
            </div>
            <div className="pp-mcol">
              <DashStat icon="pause" label="Mensajes hoy" value="18" tone="soft" extra={spark} />

              <div className="hs-pin pp-tile pp-gauge" data-g="pin">
                <b>Meta semanal</b>
                <span className="pp-muted">Citas</span>
                <span className="pp-gauge-v">32 / 40</span>
                <span className="pp-gauge-arc" aria-hidden="true">
                  <i />
                  <em>80%</em>
                </span>
              </div>

              <DashStat
                icon="hand"
                label="Horas ahorradas"
                value="18 h"
                tone="orange"
                extra={spark}
              />
            </div>
            <div className="pp-mcol">
              <div className="hs-pin pp-tile pp-feed" data-g="pin">
                <b>Lo que hizo la IA</b>
                {[
                  ['Agendó cita con Pedro', 'Hoy, 10:30', 'Hecho'],
                  ['Envió una cotización', 'Hoy, 13:00', 'Hecho'],
                  ['Cobró la factura #0231', 'Hoy, 16:15', 'Hecho'],
                ].map(([t, w, p]) => (
                  <div key={t} className="pp-feed-row">
                    <i aria-hidden="true" />
                    <span>
                      <b>{t}</b>
                      {w}
                    </span>
                    <em>{p}</em>
                  </div>
                ))}
              </div>

              <div className="hs-pin pp-tile pp-assist" data-g="pin">
                <b>Tu asistente ideal</b>
                <p>Respuestas, horarios y reglas guardados para que la IA atienda como tú.</p>
                <span className="pp-layers" aria-hidden="true">
                  <i />
                  <i />
                  <i />
                </span>
                <span className="pp-fake-btn">Ajustar +</span>
              </div>
            </div>
            <div className="pp-mcol">
              <DashStat icon="heart" label="Tareas hechas" value="92" tone="peach" extra={spark} />

              <div className="hs-pin pp-tile pp-profile" data-g="pin">
                <span className="pp-avatar">D</span>
                <b>Daniel Ríos</b>
                <span className="pp-muted">daniel@correo.com</span>
                <span className="pp-profile-nums">
                  {(
                    [
                      ['Ventas', 18],
                      ['Racha', 12],
                      ['Metas', 5],
                    ] as const
                  ).map(([l, v]) => (
                    <span key={l}>
                      {l}
                      <b>{v}</b>
                    </span>
                  ))}
                </span>
              </div>

              <div className="hs-pin pp-tile pp-nudge" data-g="pin">
                <span className="pp-nudge-ico" aria-hidden="true">
                  <Icon name="hand" size={20} stroke={1.8} />
                </span>
                <b>¡No pierdas el hilo!</b>
                <p>La IA dejó 3 clientes listos para tu llamada.</p>
                <span className="pp-fake-btn">Ver tareas</span>
              </div>
            </div>
          </div>
        </section>

        {/* ---------- 7. Precios + comparación ---------- */}
        <section id="planes" className="pp-plans" aria-labelledby="pp-plans-t">
          <span className="hs-mark" aria-hidden="true">
            oliva
          </span>
          <header className="pp-plans-head">
            <div>
              <span className="hs-eyebrow">{plans.ghost}</span>
              <h2 id="pp-plans-t" className="hs-h2" data-g="split">
                {plans.title}
              </h2>
              <p className="hs-lead">{plans.sub}</p>
            </div>
            {/* Sin JS: los radios cambian qué precio se ve (CSS :has en producto.css) */}
            <fieldset className="pp-period">
              <legend className="pp-sr">Forma de pago</legend>
              <label>
                <input type="radio" name="pp-period" value="mensual" defaultChecked />
                <span>Mensual</span>
              </label>
              <label>
                <input type="radio" name="pp-period" value="anual" id="pp-anual" />
                <span>Anual</span>
              </label>
            </fieldset>
          </header>

          <div className="pp-plan-grid">
            {plans.items.map((p, i) => (
              <article
                key={p.name}
                className={`pp-plan ${p.featured ? 't-orange' : i === 2 ? 't-mesh' : 't-cream'}`}
                data-pg="plan"
              >
                <div className="pp-plan-top">
                  <h3>{p.name}</h3>
                  {p.featured && <span className="pp-pill">Popular</span>}
                </div>
                <p className="pp-plan-desc">{p.desc}</p>
                <div className="pp-plan-price">
                  <p className="pp-per-m">
                    <b>{formatPrice(p.monthly)}</b>
                    <span> USD / mes</span>
                  </p>
                  <p className="pp-per-y">
                    <b>{formatPrice(p.monthly * MONTHS_PER_YEAR)}</b>
                    <span> USD / año</span>
                  </p>
                </div>
                <Link href="/agendar" className={p.featured ? 'pp-plan-btn light' : 'pp-plan-btn'}>
                  Elegir plan <Icon name="arrow" size={16} stroke={2.2} />
                </Link>
                <span className="pp-plan-inc">Incluye</span>
                <ul>
                  {p.includes.map((x) => (
                    <li key={x}>
                      <span aria-hidden="true">
                        <Icon name="check" size={11} stroke={3} />
                      </span>
                      {x}
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <p className="pp-plans-note">{plans.note}</p>

          <div className="pp-cmp-wrap">
            <div className="pp-cmp-head">
              <span className="hs-eyebrow">{compare.ghost}</span>
              <h2 className="pp-h3">{compare.title}</h2>
              <p className="hs-lead">{compare.sub}</p>
            </div>
            <MobileScroll label="Comparación de planes. Desliza horizontalmente para ver todas las columnas.">
              <div className="pp-cmp" role="table" aria-label="Comparación de planes">
                <div className="pp-cmp-row pp-cmp-th" role="row">
                  <div role="columnheader">
                    <b>Características</b>
                    <span>Elige el plan ideal para tu ritmo.</span>
                  </div>
                  {compare.head.map((h, i) => (
                    <div key={h} role="columnheader" className={i === 1 ? 'hot' : undefined}>
                      <b>{h}</b>
                      <span className="pp-cmp-price pp-per-m">
                        {formatPrice(compare.monthly[i])} USD / mes
                      </span>
                      <span className="pp-cmp-price pp-per-y">
                        {formatPrice(compare.monthly[i] * MONTHS_PER_YEAR)} USD / año
                      </span>
                    </div>
                  ))}
                </div>
                {compare.rows.map(([label, a, b, c]) => (
                  <div key={label} className="pp-cmp-row" role="row">
                    <div role="rowheader">{label}</div>
                    {[a, b, c].map((on, j) => (
                      <div key={j} role="cell" className={j === 1 ? 'hot' : undefined}>
                        {on ? (
                          <span className="pp-yes" aria-label="Incluido">
                            <Icon name="check" size={12} stroke={3} />
                          </span>
                        ) : (
                          <span className="pp-no" aria-label="No incluido">
                            –
                          </span>
                        )}
                      </div>
                    ))}
                  </div>
                ))}
              </div>
            </MobileScroll>
          </div>
        </section>

        {/* ---------- 8. Cierre ---------- */}
        <section className="hs-close" aria-labelledby="pp-close-t">
          <div className="hs-marquee" aria-hidden="true">
            <span data-g="marquee-a">
              Atiende · Agenda · Da seguimiento · Atiende · Agenda · Da seguimiento ·
            </span>
            <span data-g="marquee-b">
              Cobra · Mide · Crece · Cobra · Mide · Crece · Cobra · Mide · Crece ·
            </span>
          </div>
          <div className="hs-cta" data-g="cta">
            <span className="hs-eyebrow">Diagnóstico gratis</span>
            <h2 id="pp-close-t" className="hs-display">
              {productoClosing.title} <em>{productoClosing.accent}</em>
            </h2>
            <p>{productoClosing.text}</p>
            <Link href="/agendar" className="hs-btn big">
              Agenda tu diagnóstico gratis <Icon name="arrow" size={20} stroke={2.2} />
            </Link>
          </div>
        </section>
      </div>
    </>
  );
}
