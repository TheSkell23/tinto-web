import { SectionHero } from '@/components/SectionHero';
import { JsonLd } from '@/components/JsonLd';
import { pageStructuredData } from '@/lib/structured-data';
import { pageMetadata } from '@/lib/metadata';
import { BookingFlow } from '@/components/BookingFlow';
import { Accent, Reveal } from '@/components/ui';
import { agendarHero } from '@/content/agendar';

export const metadata = pageMetadata('/agendar');

export default function AgendarPage() {
  return (
    <div className="pg v2 v2-agendar">
      <JsonLd data={pageStructuredData('/agendar')} />
      <SectionHero>
        <Reveal className="sh-center">
          <span className="v2-eyebrow">{agendarHero.ghost}</span>
          <h1 className="sh-title">
            {agendarHero.title} <Accent>{agendarHero.accent}</Accent>
          </h1>
          <p className="sh-lead">{agendarHero.text}</p>
          <ul className="sh-chips" aria-label="Lo que incluye">
            <li>30 minutos</li>
            <li>Sin costo</li>
            <li>Por videollamada</li>
          </ul>
        </Reveal>
      </SectionHero>
      <section className="v2-sec v2-booking">
        <BookingFlow />
      </section>
    </div>
  );
}
