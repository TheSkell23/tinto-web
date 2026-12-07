import { getImageProps } from 'next/image';
import Link from 'next/link';
import { homeHero } from '@/content/home';
import { HomeHeroMotion } from './HomeHeroMotion';
import './HomeHero.css';

const CHECKS = (
  <svg viewBox="0 0 16 11" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
    <path d="M1 6l3 3 6-7" />
    <path d="M6.5 8.5l.5.5 6-7" />
  </svg>
);

/** Tarjetas de la cinta de herramientas (se repiten dos veces para el bucle infinito). */
function ToolRow({ hidden }: { hidden?: boolean }) {
  return (
    <div aria-hidden={hidden || undefined}>
      {homeHero.tools.items.map((t) => (
        <div className="oh-acard" key={t.name}>
          <span className="oh-ico">
            {/* eslint-disable-next-line @next/next/no-img-element -- iconos SVG pequeños, no necesitan optimización */}
            <img src={`/oliva/logos-color/${t.logo}.svg`} alt="" width={22} height={22} loading="lazy" decoding="async" />
          </span>
          <div>
            <b>{t.name}</b>
            <small>{t.action}</small>
          </div>
          <span className="oh-ok" aria-hidden="true">
            <svg viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="3.4" strokeLinecap="round" strokeLinejoin="round">
              <path d="M5 12.5l4.5 4.5L19 7.5" />
            </svg>
          </span>
        </div>
      ))}
    </div>
  );
}

/**
 * Hero de la portada (portado de la web estática de OLIVA IA): fondo pintado, titular en Plus Jakarta Sans con
 * "florece" subrayado, chat de WhatsApp que se escribe solo, tarjetas de cita y horas ahorradas,
 * botones y cinta de herramientas. Las animaciones viven en `HomeHeroMotion` (cliente).
 */
export function HomeHero() {
  const common = { alt: '', sizes: '106vw' };
  const {
    props: { srcSet: desktop },
  } = getImageProps({ ...common, src: '/oliva/hero-fondo.webp', width: 1672, height: 941, quality: 75 });
  const {
    props: { srcSet: mobile, ...img },
  } = getImageProps({ ...common, src: '/oliva/hero-fondo-movil.webp', width: 900, height: 1125, quality: 75 });
  const first = homeHero.chat[0];

  return (
    <HomeHeroMotion className="oh" labelledBy="oh-title">
      <noscript>
        <style>{'.oh [data-intro]{visibility:visible!important}'}</style>
      </noscript>

      <div className="oh-bg" aria-hidden="true">
        <div className="oh-bg-move">
          <picture>
            <source media="(max-aspect-ratio: 4/5)" srcSet={mobile} sizes={common.sizes} />
            <source srcSet={desktop} sizes={common.sizes} />
            <img {...img} alt="" loading="eager" fetchPriority="high" decoding="async" />
          </picture>
        </div>
      </div>

      {/* Tarjetas decorativas: ejemplo de la IA trabajando */}
      <div className="oh-floaters" aria-hidden="true" data-intro>
        <div className="oh-wa" data-oh="wa">
          <div className="oh-wa-head">
            <svg className="oh-back" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M15 5l-7 7 7 7" />
            </svg>
            <span className="oh-wa-av">
              <svg viewBox="0 0 32 32">
                <g transform="translate(16 16)" fill="#ffd23f">
                  <ellipse rx="5" ry="9" transform="translate(0 -7)" />
                  <ellipse rx="5" ry="9" transform="rotate(90) translate(0 -7)" />
                  <ellipse rx="5" ry="9" transform="rotate(180) translate(0 -7)" />
                  <ellipse rx="5" ry="9" transform="rotate(270) translate(0 -7)" />
                  <circle r="4.5" fill="#d9542b" />
                </g>
              </svg>
            </span>
            <div className="oh-wa-who">
              <b>
                Tu negocio{' '}
                <svg viewBox="0 0 24 24">
                  <path fill="#25d366" d="M12 1.5l2.6 2 3.3-.3 1 3.1 2.8 1.8-1 3.1 1 3.1-2.8 1.8-1 3.1-3.3-.3-2.6 2-2.6-2-3.3.3-1-3.1-2.8-1.8 1-3.1-1-3.1 2.8-1.8 1-3.1 3.3.3z" />
                  <path d="M8 12.2l2.7 2.7L16.2 9.4" fill="none" stroke="#fff" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </b>
              <small data-oh="wa-status">Asistente de IA · en línea</small>
            </div>
            <span className="oh-wa-icons">
              <svg viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2" strokeLinejoin="round">
                <rect x="2.5" y="6" width="13" height="12" rx="2.5" />
                <path d="M15.5 10.5l6-3.5v10l-6-3.5z" />
              </svg>
              <svg viewBox="0 0 24 24" fill="#fff">
                <path d="M6.6 10.8a15.2 15.2 0 006.6 6.6l2.2-2.2c.3-.3.7-.4 1-.2 1.1.4 2.3.6 3.6.6.6 0 1 .4 1 1V20c0 .6-.4 1-1 1A17 17 0 013 4c0-.6.4-1 1-1h3.5c.6 0 1 .4 1 1 0 1.3.2 2.5.6 3.6.1.3 0 .7-.2 1z" />
              </svg>
            </span>
          </div>
          <div className="oh-wa-body" data-oh="wa-body">
            <div className="oh-wa-msg out" data-ssr>
              {first.q}
              <span className="oh-wa-meta read">10:42 {CHECKS}</span>
            </div>
            <div className="oh-wa-msg in" data-ssr>
              {first.a}
              <span className="oh-wa-meta">10:42</span>
            </div>
          </div>
          <div className="oh-wa-foot">
            <span className="oh-wa-input">
              <svg viewBox="0 0 24 24" fill="none" stroke="#8696a0" strokeWidth="1.8">
                <circle cx="12" cy="12" r="9" />
                <path d="M8.5 14.5a4.5 4.5 0 007 0" strokeLinecap="round" />
                <circle cx="9" cy="10" r=".6" fill="#8696a0" />
                <circle cx="15" cy="10" r=".6" fill="#8696a0" />
              </svg>
              Mensaje
            </span>
            <span className="oh-wa-mic">
              <svg viewBox="0 0 24 24" fill="#fff">
                <path d="M12 15a3.5 3.5 0 003.5-3.5v-5a3.5 3.5 0 10-7 0v5A3.5 3.5 0 0012 15zm6-3.5a6 6 0 01-12 0H4.5a7.5 7.5 0 006.75 7.46V21h1.5v-2.04a7.5 7.5 0 006.75-7.46z" />
              </svg>
            </span>
          </div>
        </div>

        <div className="oh-toast" data-oh="toast">
          <span className="oh-toast-ic">{homeHero.toasts[0][0]}</span>
          <div>
            <b>{homeHero.toasts[0][1]}</b>
            <small>{homeHero.toasts[0][2]}</small>
          </div>
        </div>

        <div className="oh-fcard oh-f-cita" data-oh="cita">
          <div className="oh-cita">
            <div className="oh-cal">
              <span>JUE</span>
              <b>12</b>
            </div>
            <div>
              <b className="oh-t">Cita agendada · 10:00</b>
              <small>Añadida a Google Calendar</small>
            </div>
            <span className="oh-check" data-oh="check">
              <svg viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M5 12.5l4.5 4.5L19 7.5" />
              </svg>
            </span>
          </div>
        </div>

        <div className="oh-fcard oh-f-horas" data-oh="horas-card">
          <small>Horas que te ahorra la IA esta semana</small>
          <div className="oh-horas-num">
            <span data-oh="horas">18</span> <em>h</em>
          </div>
          <div className="oh-bars">
            {[35, 50, 42, 68, 60, 85, 100].map((h) => (
              <i key={h} style={{ height: `${h}%` }} />
            ))}
          </div>
        </div>
      </div>

      <div className="oh-content" data-intro>
        <span className="oh-eyebrow">
          <span className="oh-live" aria-hidden="true" />
          <span data-oh="eyebrow">{homeHero.eyebrow}</span>
        </span>
        <h1 id="oh-title" className="oh-title" data-oh="title">
          {homeHero.title.line1}
          <br />
          {homeHero.title.line2}{' '}
          <span className="oh-bloom">
            <em>{homeHero.title.accent}</em>
            <svg className="oh-squiggle" viewBox="0 0 300 24" preserveAspectRatio="none" aria-hidden="true">
              <path data-oh="squiggle" d="M4 16 C 40 4, 70 22, 110 12 S 180 4, 220 14 S 280 18, 296 8" />
            </svg>
          </span>
          .
        </h1>
      </div>

      <div className="oh-bottom" data-intro>
        <div className="oh-actions">
          <Link className="oh-btn oh-btn-primary" href="/agendar" data-oh="btn">
            <span>{homeHero.cta}</span>
            <span className="oh-arrow" aria-hidden="true">
              →
            </span>
          </Link>
          <Link className="oh-btn oh-btn-ghost" href="/soluciones" data-oh="btn">
            <span>{homeHero.secondary}</span>
          </Link>
        </div>
        <span className="oh-note" data-oh="note">
          {homeHero.note}
        </span>
        <Link className="oh-ann" href="/agendar">
          <span aria-hidden="true">🌱</span> {homeHero.announce.text} <b>{homeHero.announce.link}</b>
        </Link>
      </div>

      <div className="oh-logos" data-oh="logos" data-intro>
        <div className="oh-logos-label">
          {homeHero.tools.label}
          <span className="oh-lg">{homeHero.tools.labelMore}</span>
        </div>
        <div className="oh-lane" data-oh="lane">
          <div className="oh-track" data-oh="track">
            <ToolRow />
            <ToolRow hidden />
          </div>
        </div>
      </div>
    </HomeHeroMotion>
  );
}
