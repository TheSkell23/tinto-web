import { HomeHero } from '@/components/HomeHero';
import { CountUp } from '@/components/CountUp';
import { HomeMotion } from '@/components/HomeMotion';
import { Icon } from '@/components/Icons';
import { pageMetadata } from '@/lib/metadata';
import Image from 'next/image';
import Link from 'next/link';
import { Fragment } from 'react';
import { site } from '@/content/site';
import { hayResenas, resenas } from '@/content/resenas';
import {
  homeBanner,
  homeBridge,
  homeFor,
  homeModules,
  homeQuick,
  homeReviews,
  homeStats,
  homeSteps,
  homeWork,
} from '@/content/home';
import '@/components/HomeSections.css';

export const metadata = pageMetadata('/');

const steps = [
  {
    n: '01',
    t: 'Diagnóstico gratis',
    d: 'Llamada de 30 min: te decimos qué automatizar primero.',
    mock: (
      <>
        <b>Tu diagnóstico</b>
        <span className="hs-field">Llamada de 30 min</span>
        <span className="hs-field muted">Gratis y sin compromiso</span>
        <span className="hs-fake-btn">Agendar</span>
      </>
    ),
  },
  {
    n: '02',
    t: 'Implementación',
    d: 'Conectamos la IA a tu WhatsApp, correo y calendario.',
    mock: (
      <>
        <b>Pregunta de la IA</b>
        <span className="hs-chips">
          <i className="on">Hoy</i>
          <i>Mañana</i>
          <i>Esta semana</i>
        </span>
        <span className="hs-line">
          ¿Qué día te queda mejor? <em>Activa</em>
        </span>
        <span className="hs-line">
          Lead calificado <em>84 / 100</em>
        </span>
      </>
    ),
  },
  {
    n: '03',
    t: 'Acompañamiento',
    d: 'Medimos resultados y la ajustamos cada mes.',
    mock: (
      <>
        <b>Tu panel</b>
        <span className="hs-line">
          Respondió a Laura <em>✓</em>
        </span>
        <span className="hs-line">
          Agendó cita con Pedro <em>✓</em>
        </span>
        <span className="hs-line">
          Horas ahorradas <em>18 h</em>
        </span>
        <span className="hs-meter">
          <i data-g="meter" />
        </span>
      </>
    ),
  },
];

/* Tablero de servicios: servicios, fotos y cifras mezclados en columnas tipo Pinterest. */
type Pin =
  | { kind: 'service'; i: number; tone: 'cream' | 'ink' | 'orange' | 'olive'; h: 's' | 'm' | 'l' }
  | { kind: 'photo'; src: string; alt: string; ratio: string; tag: string }
  | { kind: 'stat'; i: number };

const board: Pin[] = [
  { kind: 'service', i: 0, tone: 'orange', h: 'l' },
  {
    kind: 'photo',
    src: '/images/foto-soporte.jpg',
    alt: 'Persona atendiendo clientes',
    ratio: '3/4',
    tag: 'Atención',
  },
  { kind: 'stat', i: 0 },
  {
    kind: 'photo',
    src: '/images/foto-mensajes.jpg',
    alt: 'Manos contestando el chat de un cliente en el celular',
    ratio: '4/3',
    tag: 'Conversaciones',
  },
  { kind: 'service', i: 1, tone: 'cream', h: 'm' },
  { kind: 'stat', i: 1 },
  { kind: 'service', i: 2, tone: 'olive', h: 'm' },
  {
    kind: 'photo',
    src: '/images/foto-tienda-vertical.jpg',
    alt: 'Dueña de una tienda en línea revisando un pedido entre cajas',
    ratio: '3/4.4',
    tag: 'Equipo',
  },
  { kind: 'stat', i: 2 },
  {
    kind: 'photo',
    src: '/images/foto-reportes.jpg',
    alt: 'Portátil con las gráficas de ventas de un negocio',
    ratio: '1/1',
    tag: 'Resultados',
  },
  { kind: 'service', i: 3, tone: 'ink', h: 'l' },
  { kind: 'stat', i: 3 },
];

function PinCard({ pin }: { pin: Pin }) {
  if (pin.kind === 'photo') {
    return (
      <figure className="hs-pin hs-photo" data-g="pin" style={{ aspectRatio: pin.ratio }}>
        <Image src={pin.src} alt={pin.alt} fill sizes="(max-width: 899px) 50vw, 25vw" />
        <figcaption>{pin.tag}</figcaption>
      </figure>
    );
  }
  if (pin.kind === 'stat') {
    const s = homeStats[pin.i];
    return (
      <div className="hs-pin hs-stat" data-g="pin">
        <span className="hs-stat-n">
          <CountUp value={s.value} />
        </span>
        <span className="hs-stat-l">{s.label}</span>
      </div>
    );
  }
  const m = homeModules.items[pin.i];
  return (
    <Link
      href="/producto?go=Elige%20tu%20servicio"
      className={`hs-pin hs-service t-${pin.tone} h-${pin.h}`}
      data-g="pin"
    >
      <span className="hs-service-ico">
        <Icon name={m.icon} size={22} stroke={1.8} />
      </span>
      <span className="hs-service-n">0{pin.i + 1}</span>
      <span className="hs-service-t">{m.title}</span>
      <span className="hs-service-d">{m.text}</span>
      <span className="hs-service-go">
        Ver servicio <Icon name="arrow" size={16} stroke={2.2} />
      </span>
    </Link>
  );
}

/* Muro de voces: reseñas y preguntas mezcladas. */
const wall = [
  { kind: 'review' as const, i: 0 },
  { kind: 'q' as const, i: 0 },
  { kind: 'photo' as const },
  { kind: 'review' as const, i: 1 },
  { kind: 'q' as const, i: 1 },
  { kind: 'review' as const, i: 2 },
  { kind: 'q' as const, i: 2 },
];

export default function HomePage() {
  return (
    <>
      <HomeHero />

      <div className="hs" data-home-sections>
        <HomeMotion />

        {/* ---------- 1. Tres pasos: panel fijo con recorrido horizontal ---------- */}
        <div className="hs-steps-pin" data-g="steps-pin">
          <section className="hs-steps" aria-labelledby="hs-steps-t" data-g="steps">
            <div className="hs-steps-head">
              <span className="hs-eyebrow">{homeSteps.ghost}</span>
              <h2 id="hs-steps-t" className="hs-h2" data-g="split">
                {homeSteps.title}
              </h2>
              <p className="hs-lead">{homeSteps.sub}</p>
              <span className="hs-progress" aria-hidden="true">
                <i data-g="steps-bar" />
              </span>
            </div>
            <div className="hs-steps-clip">
              <ol className="hs-steps-track" data-g="steps-track">
                {steps.map((s) => (
                  <li key={s.n} className="hs-step" data-g="step">
                    <span className="hs-step-n" aria-hidden="true">
                      {s.n}
                    </span>
                    <div className="hs-step-copy">
                      <h3>{s.t}</h3>
                      <p>{s.d}</p>
                    </div>
                    <div className="hs-mock" aria-hidden="true">
                      {s.mock}
                    </div>
                  </li>
                ))}
              </ol>
            </div>
          </section>
        </div>

        {/* ---------- 2. Paisaje con parallax ---------- */}
        <section className="hs-banner" aria-labelledby="hs-banner-t" data-g="banner">
          <div className="hs-banner-media" data-g="banner-img">
            <Image
              src="/images/colinas-escritorio.jpg"
              alt={homeBanner.alt}
              fill
              sizes="100vw"
              style={{ objectFit: 'cover', objectPosition: '50% 70%' }}
            />
          </div>
          <div className="hs-banner-copy">
            <h2 id="hs-banner-t" className="hs-display" data-g="words">
              {homeBanner.title} <em>{homeBanner.accent}</em>
            </h2>
            <p>{homeBanner.sub}</p>
          </div>
        </section>

        {/* ---------- 3. Tablero de servicios ---------- */}
        <section className="hs-board-wrap" aria-labelledby="hs-board-t">
          <span className="hs-mark" aria-hidden="true">
            oliva
          </span>
          <header className="hs-board-head">
            <div>
              <span className="hs-eyebrow">{homeModules.ghost}</span>
              <h2 id="hs-board-t" className="hs-h2" data-g="split">
                {homeModules.title}
              </h2>
            </div>
            <p className="hs-lead">{homeModules.sub}</p>
          </header>
          <div className="hs-board" data-g="board">
            {[0, 1, 2, 3].map((col) => (
              <div className="hs-col" data-g="col" key={col}>
                {board
                  .filter((_, i) => i % 4 === col)
                  .map((pin, i) => (
                    <PinCard key={i} pin={pin} />
                  ))}
              </div>
            ))}
          </div>
        </section>

        {/* ---------- 4. Para quién es ---------- */}
        <section className="hs-for" aria-labelledby="hs-for-t" data-g="for">
          <div className="hs-for-photo" data-g="for-photo">
            <Image
              src="/images/foto-negocio.jpg"
              alt={homeFor.alt}
              fill
              sizes="(max-width: 899px) 100vw, 45vw"
              style={{ objectFit: 'cover', objectPosition: '50% 60%' }}
            />
            <span className="hs-sticker">
              <b>84</b>/100 lead listo
            </span>
          </div>
          <div className="hs-for-copy">
            <span className="hs-eyebrow">{homeFor.ghost}</span>
            <h2 id="hs-for-t" className="hs-h2" data-g="split">
              {homeFor.title} <em>{homeFor.accent}</em>
            </h2>
            <p className="hs-lead">{homeFor.text}</p>
            <ul className="hs-checks">
              {homeFor.checks.map((c) => (
                <li key={c} data-g="check">
                  <span aria-hidden="true">
                    <Icon name="check" size={14} stroke={3} />
                  </span>
                  {c}
                </li>
              ))}
            </ul>
            <div className="hs-actions">
              <Link href="/soluciones" className="hs-btn">
                Ver soluciones <Icon name="arrow" size={18} stroke={2.2} />
              </Link>
              <Link href="/agendar" className="hs-link">
                Diagnóstico gratis →
              </Link>
            </div>
          </div>
        </section>

        {/* ---------- 5. Muro: compromisos + preguntas ---------- */}
        <section className="hs-wall-wrap" aria-labelledby="hs-wall-t">
          <span className="hs-mark" aria-hidden="true">
            oliva
          </span>
          <header className="hs-board-head">
            <div>
              <span className="hs-eyebrow">
                {hayResenas ? 'Lo que dicen' : homeReviews.ghost} · {homeQuick.ghost}
              </span>
              <h2 id="hs-wall-t" className="hs-h2" data-g="split">
                {hayResenas ? 'Negocios que ya delegan en la IA' : homeReviews.title}
              </h2>
            </div>
            <Link href="/dudas" className="hs-link">
              {homeQuick.link}
            </Link>
          </header>
          <div className="hs-wall" data-g="wall">
            {wall.map((w, idx) => {
              if (w.kind === 'photo')
                return (
                  <figure
                    key={idx}
                    className="hs-pin hs-photo"
                    data-g="pin"
                    style={{ aspectRatio: '3/4' }}
                  >
                    <Image
                      src="/images/foto-equipo.jpg"
                      alt="Equipo de un negocio riendo en una mesa de trabajo"
                      fill
                      sizes="(max-width: 899px) 50vw, 33vw"
                    />
                    <figcaption>Negocios como el tuyo</figcaption>
                  </figure>
                );
              if (w.kind === 'review') {
                // Con 3+ reseñas reales (src/content/resenas.ts) se muestran ellas; si no, los compromisos.
                if (hayResenas) {
                  const r = resenas[w.i];
                  return (
                    <blockquote key={idx} className={`hs-pin hs-quote q${w.i}`} data-g="pin">
                      <span className="hs-stars" aria-label="5 de 5 estrellas">
                        ★★★★★
                      </span>
                      <p>“{r.quote}”</p>
                      <footer>
                        <span className="hs-avatar">{r.name.charAt(0)}</span>
                        <span>
                          <b>
                            {r.name} · {r.role}
                          </b>
                          {r.business}
                          {r.country ? ` · ${r.country}` : ''}
                        </span>
                      </footer>
                    </blockquote>
                  );
                }
                const r = homeReviews.items[w.i];
                return (
                  <div key={idx} className={`hs-pin hs-quote q${w.i}`} data-g="pin">
                    <p>{r.quote}</p>
                    <footer>
                      <span className="hs-avatar">{r.initial}</span>
                      <span>
                        <b>{r.role}</b>
                        {r.org}
                      </span>
                    </footer>
                  </div>
                );
              }
              const q = homeQuick.items[w.i];
              return (
                <div key={idx} className="hs-pin hs-q" data-g="pin">
                  <span className="hs-q-mark" aria-hidden="true">
                    ?
                  </span>
                  <h3>{q.q}</h3>
                  <p>{q.a}</p>
                </div>
              );
            })}
          </div>
        </section>

        {/* ---------- Familia OLIVA: marketing + web + IA ---------- */}
        <section className="hs-bridge" aria-labelledby="hs-bridge-t">
          <div className="hs-bridge-copy">
            <span className="hs-eyebrow">{homeBridge.eyebrow}</span>
            <h2 id="hs-bridge-t" className="hs-h2" data-g="split">
              {homeBridge.title} <em>{homeBridge.accent}</em>
            </h2>
            <p className="hs-lead">{homeBridge.text}</p>
            <div className="hs-actions">
              <Link href="/agendar" className="hs-btn">
                {homeBridge.cta} <Icon name="arrow" size={18} stroke={2.2} />
              </Link>
              {site.olivaMarketingUrl ? (
                <a href={site.olivaMarketingUrl} className="hs-link" target="_blank" rel="noopener">
                  Ver OLIVA MARKETING ↗
                </a>
              ) : null}
              {site.olivaWebUrl ? (
                <a href={site.olivaWebUrl} className="hs-link" target="_blank" rel="noopener">
                  Ver OLIVA WEB ↗
                </a>
              ) : null}
            </div>
            <small className="hs-bridge-note">{homeBridge.note}</small>
          </div>
          <div className="hs-bridge-pair">
            {(
              [
                [homeBridge.marketing, 'is-mkt'],
                [homeBridge.web, 'is-web'],
                [homeBridge.ia, 'is-ia'],
              ] as const
            ).map(([b, kind], i) => (
              <Fragment key={b.name}>
                {i > 0 && (
                  <span className="hs-bridge-plus" aria-hidden="true">
                    +
                  </span>
                )}
                <article className={`hs-bridge-card ${kind}`}>
                  <span className="hs-bridge-tag">{b.tag}</span>
                  <h3>{b.name}</h3>
                  <ul>
                    {b.points.map((p) => (
                      <li key={p}>
                        <Icon name="check" size={13} stroke={3} />
                        {p}
                      </li>
                    ))}
                  </ul>
                </article>
              </Fragment>
            ))}
          </div>
        </section>

        {/* ---------- 6. Cierre ---------- */}
        <section className="hs-close" aria-labelledby="hs-close-t">
          <div className="hs-marquee" aria-hidden="true">
            <span data-g="marquee-a">
              {homeWork.title} {homeWork.title} {homeWork.title}
            </span>
            <span data-g="marquee-b">
              {homeWork.accent} {homeWork.accent} {homeWork.accent}
            </span>
          </div>
          <div className="hs-cta" data-g="cta">
            <span className="hs-eyebrow">{homeWork.eyebrow}</span>
            <h2 id="hs-close-t" className="hs-display">
              {homeWork.closing.title}
            </h2>
            <p>{homeWork.closing.text}</p>
            <Link href="/agendar" className="hs-btn big">
              Agenda tu diagnóstico gratis <Icon name="arrow" size={20} stroke={2.2} />
            </Link>
          </div>
        </section>
      </div>
    </>
  );
}
