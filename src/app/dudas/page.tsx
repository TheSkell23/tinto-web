import { SectionHero } from '@/components/SectionHero';
import { JsonLd } from '@/components/JsonLd';
import { pageStructuredData } from '@/lib/structured-data';
import { pageMetadata } from '@/lib/metadata';
import Image from 'next/image';
import Link from 'next/link';
import { DudasChat } from '@/components/DudasChat';
import { Faq } from '@/components/Faq';
import { ScrollToGo } from '@/components/ScrollToGo';
import { Accent, ClosingCard, Reveal, SectionTitle, V2Arrow } from '@/components/ui';
import { Icon } from '@/components/Icons';
import { dudasClosing, dudasHero, faqHelp, faqSection, humanCard } from '@/content/dudas';
import { site } from '@/content/site';

export const metadata = pageMetadata('/dudas');

export default function DudasPage() {
  return (
    <>
      <JsonLd data={pageStructuredData('/dudas')} />
      <ScrollToGo />
      <div className="pg v2 v2-dudas">
        <SectionHero>
          <Reveal className="sh-center">
            <span className="v2-eyebrow">{dudasHero.ghost}</span>
            <h1 className="sh-title">
              {dudasHero.title} <Accent>{dudasHero.accent}</Accent>
            </h1>
            <p className="sh-lead">{dudasHero.text}</p>
          </Reveal>
        </SectionHero>

        <section className="v2-sec dudas-main" aria-label="Asistente y contacto">
          <DudasChat>
            <div className="cream v2-human">
              <div className="v2-human-photo">
                <Image
                  src="/images/foto-soporte.png"
                  alt={humanCard.alt}
                  width={896}
                  height={1200}
                  sizes="(max-width: 899px) 100vw, 30vw"
                />
                <div className="v2-human-badge">
                  <span aria-hidden="true" />
                  <b>{site.advisor}</b>
                  <small>Equipo OLIVA · en línea</small>
                </div>
              </div>
              <div className="v2-human-body">
                <h2>{humanCard.title}</h2>
                <p>{humanCard.text}</p>
                <ul className="v2-human-list">
                  {humanCard.channels.map((c) => (
                    <li key={c.name}>
                      <Link href={c.href}>
                        <span className={`v2-human-ico is-${c.icon}`} aria-hidden="true">
                          {c.icon === 'whatsapp' ? (
                            // eslint-disable-next-line @next/next/no-img-element -- logo SVG pequeño
                            <img
                              src="/oliva/logos-color/whatsapp.svg"
                              alt=""
                              width={20}
                              height={20}
                            />
                          ) : (
                            <Icon name={c.icon} size={18} stroke={1.9} />
                          )}
                        </span>
                        <div>
                          <b>{c.name}</b>
                          <small>{c.sub}</small>
                        </div>
                        <em>{c.time}</em>
                      </Link>
                    </li>
                  ))}
                </ul>
                <div className="v2-human-actions">
                  <Link href="/contacto" className="v2-btn">
                    Contactar
                    <V2Arrow />
                  </Link>
                  <Link href="/agendar" className="v2-link">
                    Diagnóstico gratis
                  </Link>
                </div>
              </div>
            </div>
          </DudasChat>
        </section>

        <section className="v2-sec v2-faq">
          <div className="faq-side">
            <SectionTitle
              ghost={faqSection.ghost}
              title={faqSection.title}
              sub={faqSection.sub}
              align="left"
            />
            <Reveal className="cream faq-help">
              <b>{faqHelp.title}</b>
              <p>{faqHelp.text}</p>
              <div className="faq-help-actions">
                <a href="#asistente" className="v2-btn">
                  Pregúntale al asistente
                </a>
                <Link href="/contacto" className="v2-link">
                  Escríbenos
                </Link>
              </div>
            </Reveal>
          </div>
          <Reveal>
            <Faq items={faqSection.items} />
          </Reveal>
        </section>

        <ClosingCard
          eyebrow="¿Seguimos?"
          title={dudasClosing.title}
          accent={dudasClosing.accent}
          text={dudasClosing.text}
        />
      </div>
    </>
  );
}
