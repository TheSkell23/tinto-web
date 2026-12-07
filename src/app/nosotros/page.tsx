import { JsonLd } from '@/components/JsonLd';
import { pageStructuredData } from '@/lib/structured-data';
import { pageMetadata } from '@/lib/metadata';
import Image from 'next/image';
import Link from 'next/link';
import { CountUp } from '@/components/CountUp';
import { HomeMotion } from '@/components/HomeMotion';
import { Icon } from '@/components/Icons';
import { PageHero } from '@/components/PageHero';
import { TeamVisual } from '@/components/TeamVisual';
import { ScrollToGo } from '@/components/ScrollToGo';
import {
  nosClosing,
  nosHero,
  nosMilestones,
  nosReviews,
  nosStory,
  nosTeams,
  nosValues,
} from '@/content/nosotros';
import { NosotrosMotion } from './NosotrosMotion';
import '@/components/HomeSections.css';
import './nosotros.css';

export const metadata = pageMetadata('/nosotros');

/* ---------- Tablero de valores: valores, fotos y cifras en columnas tipo Pinterest ---------- */
type Tone = 'orange' | 'cream' | 'mesh';
type Pin =
  | { kind: 'value'; i: number; tone: Tone; h: 'm' | 'l'; tilt?: 'l' | 'r' }
  | { kind: 'photo'; src: string; alt: string; ratio: string; tag: string; tilt?: 'l' | 'r' }
  | { kind: 'stat'; i: number; count?: boolean };

const valueCols: Pin[][] = [
  [
    { kind: 'value', i: 0, tone: 'orange', h: 'l' },
    { kind: 'stat', i: 0, count: true },
  ],
  [
    { kind: 'photo', src: '/images/foto-soporte.png', alt: 'Persona del equipo atendiendo a un cliente', ratio: '1/1.12', tag: 'Cercanía', tilt: 'l' },
    { kind: 'value', i: 1, tone: 'cream', h: 'm' },
  ],
  [
    { kind: 'value', i: 2, tone: 'mesh', h: 'l' },
    { kind: 'photo', src: '/images/hero-inicio.jpg', alt: 'Persona trabajando con la IA desde su escritorio', ratio: '1/1', tag: 'Claridad' },
  ],
  [
    { kind: 'stat', i: 1, count: true },
    { kind: 'value', i: 3, tone: 'cream', h: 'l', tilt: 'r' },
    { kind: 'stat', i: 2 },
  ],
];

function ValuePin({ pin }: { pin: Pin }) {
  if (pin.kind === 'photo') {
    return (
      <figure className={`hs-pin hs-photo${pin.tilt ? ` tilt-${pin.tilt}` : ''}`} data-g="pin" style={{ aspectRatio: pin.ratio }}>
        <Image src={pin.src} alt={pin.alt} fill sizes="(max-width: 899px) 50vw, 25vw" />
        <figcaption>{pin.tag}</figcaption>
      </figure>
    );
  }
  if (pin.kind === 'stat') {
    const [n, l] = nosHero.stats[pin.i];
    return (
      <div className={`hs-pin hs-stat${pin.count ? '' : ' nos-stat-pre'}`} data-g="pin">
        <span className="hs-stat-n">{pin.count ? <CountUp value={n} /> : n}</span>
        <span className="hs-stat-l">{l}</span>
      </div>
    );
  }
  const [t, d] = nosValues.items[pin.i];
  return (
    <article className={`hs-pin hs-service nos-val t-${pin.tone} h-${pin.h}${pin.tilt ? ` tilt-${pin.tilt}` : ''}`} data-g="pin">
      <span className="nos-val-big" aria-hidden="true">
        {pin.i + 1}
      </span>
      <span className="hs-service-n">VALOR 0{pin.i + 1}</span>
      <h3 className="hs-service-t">{t}</h3>
      <p className="hs-service-d">{d}</p>
    </article>
  );
}

/* ---------- Equipo: tres equipos mezclados con fotos ---------- */
const teamTones = ['orange', 'cream', 'cream'] as const;
const teamTilt = ['', '', ' tilt-r'] as const;
const teamCols: Array<Array<{ kind: 'team'; i: number } | { kind: 'photo'; src: string; alt: string; ratio: string; tag: string; tilt?: boolean }>> = [
  [
    { kind: 'team', i: 0 },
    { kind: 'photo', src: '/images/foto-equipo.png', alt: 'Equipo de OLIVA IA riendo en una mesa de trabajo', ratio: '4/4.6', tag: 'Producto e IA', tilt: true },
  ],
  [
    { kind: 'photo', src: '/images/hero-inicio.jpg', alt: 'Integrante del equipo de implementación conectando la IA desde su escritorio', ratio: '4/3.4', tag: 'Implementación' },
    { kind: 'team', i: 1 },
  ],
  [
    { kind: 'team', i: 2 },
    { kind: 'photo', src: '/images/foto-oficina.png', alt: 'Oficina revisando resultados de la IA', ratio: '3/3.4', tag: 'Acompañamiento' },
  ],
];

export default function NosotrosPage() {
  return (
    <>
      <JsonLd data={pageStructuredData('/nosotros')} />
      <ScrollToGo />
      <div className="pg">
        <PageHero
          ghost={nosHero.ghost}
          title={nosHero.title}
          accent={nosHero.accent}
          text={nosHero.text}
          primary={{ label: 'Conócenos', href: '#valores' }}
          secondary={{ label: 'Hablemos →', href: '/contacto' }}
          stats={nosHero.stats}
        >
          <TeamVisual alt={nosHero.alt} chips={nosHero.chips} since={nosHero.stats[2]} />
        </PageHero>
      </div>

      <div className="hs nos" data-home-sections>
        <HomeMotion />
        <NosotrosMotion />

        {/* ---------- 1. Valores: tablero ---------- */}
        <section id="valores" className="hs-board-wrap nos-values" aria-labelledby="nos-val-t">
          <span className="hs-mark" aria-hidden="true">
            oliva
          </span>
          <header className="hs-board-head">
            <div>
              <span className="hs-eyebrow">{nosValues.ghost}</span>
              <h2 id="nos-val-t" className="hs-h2" data-g="split">
                {nosValues.title}
              </h2>
            </div>
            <p className="hs-lead">{nosValues.sub}</p>
          </header>
          <div className="hs-board" data-g="board">
            {valueCols.map((col, c) => (
              <div className="hs-col" data-g="col" key={c}>
                {col.map((pin, i) => (
                  <ValuePin key={i} pin={pin} />
                ))}
              </div>
            ))}
          </div>
        </section>

        {/* ---------- 2. Quiénes somos: banda de malla ---------- */}
        <section className="hs-for nos-story" aria-labelledby="nos-story-t" data-g="for">
          <div className="hs-for-photo" data-g="for-photo">
            <Image
              src="/images/foto-corredora.png"
              alt="Integrante de OLIVA IA trabajando con la IA"
              fill
              sizes="(max-width: 899px) 100vw, 45vw"
              style={{ objectFit: 'cover', objectPosition: '50% 40%' }}
            />
            <span className="hs-sticker">
              {nosHero.stats[2][1]} <b>{nosHero.stats[2][0]}</b>
            </span>
          </div>
          <div className="hs-for-copy">
            <span className="hs-eyebrow">{nosStory.ghost}</span>
            <h2 id="nos-story-t" className="hs-h2 nos-story-h" data-g="split">
              {nosStory.title} <em>{nosStory.accent}</em>
            </h2>
            <p className="hs-lead nos-story-lead">
              {nosStory.text1}
              <strong>{nosStory.strong}</strong>
              {nosStory.text2}
            </p>
            <div className="hs-actions">
              <Link href="/producto#planes" className="hs-btn">
                Ver planes <Icon name="arrow" size={18} stroke={2.2} />
              </Link>
              <Link href="/contacto" className="hs-link">
                Hablar con nosotros →
              </Link>
            </div>
          </div>
        </section>

        {/* ---------- 3. Hitos: línea de tiempo + paisaje ---------- */}
        <section className="nos-time" aria-labelledby="nos-time-t" data-n="time">
          <header className="hs-board-head nos-time-head">
            <div>
              <span className="hs-eyebrow">{nosMilestones.ghost}</span>
              <h2 id="nos-time-t" className="hs-h2" data-g="split">
                {nosMilestones.title}
              </h2>
            </div>
            <p className="hs-lead">{nosMilestones.sub}</p>
          </header>
          <div className="nos-tl-wrap">
          <span className="nos-tl-line" aria-hidden="true">
            <i data-n="tl-line" />
          </span>
          <ol className="nos-tl">
            {nosMilestones.items.map(([y, t, d], i) => (
              <li key={y} className={`nos-tl-item${i === nosMilestones.items.length - 1 ? ' now' : ''}`} data-n="tl-item">
                <span className="nos-tl-dot" aria-hidden="true" />
                <span className="nos-tl-year">{y}</span>
                <h3>{t}</h3>
                <p>{d}</p>
              </li>
            ))}
          </ol>
          </div>
          <div className="nos-land" aria-hidden="true">
            <div className="nos-land-img" data-n="land">
              <Image
                src="/images/jinetes-desierto.jpg"
                alt=""
                fill
                sizes="(max-width: 899px) 180vw, 110vw"
                style={{ objectFit: 'cover', objectPosition: '50% 100%' }}
              />
            </div>
          </div>
        </section>

        {/* ---------- 4. Equipo: banda de malla con tablero ---------- */}
        <section className="nos-team" aria-labelledby="nos-team-t">
          <span className="hs-mark" aria-hidden="true">
            oliva
          </span>
          <header className="hs-board-head">
            <div>
              <span className="hs-eyebrow">{nosTeams.ghost}</span>
              <h2 id="nos-team-t" className="hs-h2" data-g="split">
                {nosTeams.title}
              </h2>
            </div>
            <p className="hs-lead">{nosTeams.sub}</p>
          </header>
          <div className="nos-team-board">
            {teamCols.map((col, c) => (
              <div className="nos-team-col" key={c}>
                {col.map((p, i) => {
                  if (p.kind === 'photo')
                    return (
                      <figure key={i} className={`hs-pin hs-photo${p.tilt ? ' tilt-l' : ''}`} data-g="pin" style={{ aspectRatio: p.ratio }}>
                        <Image src={p.src} alt={p.alt} fill sizes="(max-width: 899px) 50vw, 30vw" />
                        <figcaption>{p.tag}</figcaption>
                      </figure>
                    );
                  const t = nosTeams.items[p.i];
                  return (
                    <article key={i} className={`hs-pin hs-service nos-tm t-${teamTones[p.i]}${teamTilt[p.i]}`} data-g="pin">
                      <span className="nos-val-big" aria-hidden="true">
                        0{p.i + 1}
                      </span>
                      <span className="hs-service-ico">
                        <Icon name={t.icon} size={22} stroke={1.8} />
                      </span>
                      <span className="hs-service-n">{t.role.toUpperCase()}</span>
                      <h3 className="hs-service-t">{t.title}</h3>
                      <p className="hs-service-d">{t.text}</p>
                    </article>
                  );
                })}
              </div>
            ))}
          </div>
        </section>

        {/* ---------- 5. Una buena conversación ---------- */}
        <section className="nos-coffee" aria-labelledby="nos-coffee-t" data-n="coffee">
          <h2 id="nos-coffee-t" className="hs-display" data-g="split">
            {nosStory.coffeeTitle} <em>{nosStory.coffeeAccent}</em>
          </h2>
          <div className="nos-coffee-img" data-n="coffee-img">
            <Image
              src="/images/cafecito-conversacion.jpg"
              alt={nosStory.coffeeAlt}
              fill
              sizes="(max-width: 899px) 100vw, 80vw"
              style={{ objectFit: 'contain' }}
            />
          </div>
        </section>

        {/* ---------- 6. Reseñas: muro ---------- */}
        <section className="hs-wall-wrap nos-reviews" aria-labelledby="nos-rev-t">
          <span className="hs-mark" aria-hidden="true">
            oliva
          </span>
          <header className="hs-board-head">
            <div>
              <span className="hs-eyebrow">{nosReviews.ghost}</span>
              <h2 id="nos-rev-t" className="hs-h2" data-g="split">
                {nosReviews.title}
              </h2>
            </div>
            <Link href="/agendar" className="hs-link">
              Diagnóstico gratis →
            </Link>
          </header>
          <div className="hs-wall">
            {nosReviews.items.map(([q, n, r], i) => (
              <blockquote key={n} className={`hs-pin hs-quote q${i}`} data-g="pin">
                <span className="hs-stars" aria-label="5 de 5 estrellas">
                  ★★★★★
                </span>
                <p>{q}</p>
                <footer>
                  <span className="hs-avatar">{n.charAt(0)}</span>
                  <span>
                    <b>{n}</b>
                    {r}
                  </span>
                </footer>
              </blockquote>
            ))}
          </div>
        </section>

        {/* ---------- 7. Cierre ---------- */}
        <section className="hs-close" aria-labelledby="nos-close-t">
          <div className="hs-marquee" aria-hidden="true">
            <span data-g="marquee-a">
              {nosClosing.title} {nosClosing.title} {nosClosing.title}
            </span>
            <span data-g="marquee-b">
              {nosClosing.accent} {nosClosing.accent} {nosClosing.accent}
            </span>
          </div>
          <div className="hs-cta" data-g="cta">
            <span className="hs-eyebrow">Hablemos</span>
            <h2 id="nos-close-t" className="hs-display">
              {nosClosing.title} <em>{nosClosing.accent}</em>
            </h2>
            <p>{nosClosing.text}</p>
            <Link href="/agendar" className="hs-btn big">
              Agenda tu diagnóstico gratis <Icon name="arrow" size={20} stroke={2.2} />
            </Link>
          </div>
        </section>
      </div>
    </>
  );
}
