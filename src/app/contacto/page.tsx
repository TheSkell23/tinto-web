import { SectionHero } from '@/components/SectionHero';
import { JsonLd } from '@/components/JsonLd';
import { pageStructuredData } from '@/lib/structured-data';
import { pageMetadata } from '@/lib/metadata';
import Link from 'next/link';
import type { ReactNode } from 'react';
import { ContactForm } from '@/components/ContactForm';
import { HoursByCountry } from '@/components/HoursByCountry';
import { Icon } from '@/components/Icons';
import { ScrollToGo } from '@/components/ScrollToGo';
import { Accent, Reveal, SectionTitle, V2Arrow } from '@/components/ui';
import { contactoChannels, contactoCta, contactoHero, contactoWays } from '@/content/contacto';

export const metadata = pageMetadata('/contacto');

const tilts = ['tilt-l', '', 'tilt-r'];

/** Botón de cada canal: WhatsApp en otra pestaña, correo con mailto y páginas internas con Link. */
function ContactLink({ href, className, children }: { href: string; className: string; children: ReactNode }) {
  if (href.startsWith('http'))
    return (
      <a href={href} className={className} target="_blank" rel="noopener noreferrer">
        {children}
      </a>
    );
  if (href.startsWith('mailto:'))
    return (
      <a href={href} className={className}>
        {children}
      </a>
    );
  return (
    <Link href={href} className={className}>
      {children}
    </Link>
  );
}

export default function ContactoPage() {
  const m = contactoCta.mock;
  return (
    <>
      <JsonLd data={pageStructuredData('/contacto')} />
      <ScrollToGo />
      <div className="pg v2 v2-contacto">
        {/* ---------- Hero: texto + datos a la izquierda, formulario en vidrio a la derecha ---------- */}
        <SectionHero full>
          <div className="sh-split ct-split">
            <div className="ct-left">
              <Reveal className="sh-copy">
                <span className="v2-eyebrow">Contacto</span>
                <h1 className="sh-title">
                  {contactoHero.title} <Accent>{contactoHero.accent}</Accent>
                </h1>
                <p className="sh-lead">{contactoHero.text}</p>
              </Reveal>
              <Reveal className="ct-info">
                {contactoHero.info.map((i) => (
                  <div key={i.label} className="ct-info-item">
                    <span className="v2-ico" aria-hidden="true">
                      <Icon name={i.icon} size={18} stroke={1.9} />
                    </span>
                    <div>
                      <small>{i.label}</small>
                      <b>{i.value}</b>
                    </div>
                  </div>
                ))}
              </Reveal>
            </div>
            <Reveal className="ct-formwrap">
              <span className="sh-plate" aria-hidden="true" />
              <ContactForm />
            </Reveal>
          </div>
        </SectionHero>

        {/* ---------- Tres formas de conversar ---------- */}
        <section className="v2-sec ct-ways">
          <SectionTitle
            ghost={contactoWays.ghost}
            title={
              <>
                {contactoWays.title} <Accent>{contactoWays.accent}</Accent>
              </>
            }
            sub={contactoWays.text}
          />
          <div className="v2-grid3">
            {contactoWays.items.map((w, i) => (
              <Reveal key={w.title} delay={i * 80} className="v2-fill">
                <article className={`v2-card ${i === 1 ? 'v2-card-o' : ''} ${tilts[i]}`}>
                  <div className="v2-card-top">
                    <span className="v2-ico v2-ico-lg" aria-hidden="true">
                      <Icon name={w.icon} size={22} stroke={1.8} />
                    </span>
                    <span className="v2-tag">{w.tag}</span>
                  </div>
                  <h3>{w.title}</h3>
                  <p>{w.text}</p>
                  <ContactLink href={w.href} className="v2-link">
                    {w.cta.replace(/\s*→\s*$/, '')}
                  </ContactLink>
                </article>
              </Reveal>
            ))}
          </div>
        </section>

        {/* ---------- Canales y horarios sobre la malla ---------- */}
        <section className="v2-band ct-chan">
          <span className="v2-mark" aria-hidden="true">
            oliva
          </span>
          <SectionTitle
            ghost="Canales y horarios"
            title={
              <>
                Siempre a un <Accent>mensaje</Accent> de distancia
              </>
            }
          />
          <div className="v2-grid3">
            {contactoChannels.map((c, i) => (
              <Reveal key={c.title} fill delay={i * 80}>
                <article className="v2-card v2-glass">
                  <div className="v2-card-top">
                    <span className="v2-ico v2-ico-lg" aria-hidden="true">
                      <Icon name={c.icon} size={22} stroke={1.8} />
                    </span>
                    <span className="v2-tag">{c.tag}</span>
                  </div>
                  <h3>{c.title}</h3>
                  {'hours' in c && c.hours ? (
                    <HoursByCountry />
                  ) : (
                    <dl className="v2-rows">
                      {c.rows.map(([a, b]) => (
                        <div key={a}>
                          <dt>{a}</dt>
                          <dd>{b}</dd>
                        </div>
                      ))}
                    </dl>
                  )}
                  <ContactLink href={c.href} className="v2-link">
                    {c.cta.replace(/\s*→\s*$/, '')}
                  </ContactLink>
                </article>
              </Reveal>
            ))}
          </div>
        </section>

        {/* ---------- Cierre: copy + panel de vidrio inclinado ---------- */}
        <Reveal className="v2-sec ct-cta">
          <div className="ct-cta-copy">
            <span className="v2-eyebrow">Empieza esta semana</span>
            <h2 className="v2-h2">
              {contactoCta.title} <Accent>{contactoCta.accent}</Accent>
            </h2>
            <p className="v2-lead">{contactoCta.text}</p>
            <ul className="v2-checks">
              {contactoCta.checks.map((c) => (
                <li key={c}>
                  <span aria-hidden="true">
                    <Icon name="check" size={12} stroke={3} />
                  </span>
                  {c}
                </li>
              ))}
            </ul>
            <div className="sh-actions">
              <Link href="/producto" className="v2-btn">
                Ver servicios
                <V2Arrow />
              </Link>
              <Link href="/dudas" className="v2-btn v2-btn-w">
                Hablar con el equipo
              </Link>
            </div>
            <div className="ct-stats">
              {contactoCta.stats.map(([v, l]) => (
                <div key={v}>
                  <b>{v}</b>
                  <span>{l}</span>
                </div>
              ))}
            </div>
          </div>
          <div className="ct-mock-wrap">
            <span className="sh-plate" aria-hidden="true" />
            <div className="ct-mock v2-glass">
              <div className="ct-mock-head">
                <i aria-hidden="true" />
                <i aria-hidden="true" />
                <i aria-hidden="true" />
                <b>Clientes</b>
                <span>{m.header}</span>
              </div>
              <div className="ct-mock-card">
                <div className="ct-mock-card-top">
                  <small>{m.card.label}</small>
                  <span className="v2-tag">{m.card.badge}</span>
                </div>
                <b>{m.card.title}</b>
                <dl className="v2-rows">
                  {m.card.rows.map(([a, b]) => (
                    <div key={a}>
                      <dt>{a}</dt>
                      <dd>{b}</dd>
                    </div>
                  ))}
                </dl>
              </div>
              <div className="ct-mock-counters">
                {m.counters.map(([l, v, hot]) => (
                  <div key={l as string} className={hot ? 'hot' : undefined}>
                    <small>{l}</small>
                    <b>{v}</b>
                  </div>
                ))}
              </div>
              <div className="ct-mock-alerts">
                {m.alerts.map(([l, v]) => (
                  <div key={l}>
                    <small>{l}</small>
                    <b>{v}</b>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </>
  );
}
