import { SectionHero } from '@/components/SectionHero';
import { Accent, Reveal } from '@/components/ui';
import type { LegalPage } from '@/content/legal';
import './LegalPage.css';

/** Páginas legales (Aviso de privacidad y Términos): encabezado del sitio + texto en una columna legible. */
export function LegalPageView({ page }: { page: LegalPage }) {
  return (
    <div className="pg v2 v2-legal-pg">
      <SectionHero>
        <Reveal className="sh-center">
          <span className="v2-eyebrow">{page.ghost}</span>
          <h1 className="sh-title">
            {page.title} <Accent>{page.accent}</Accent>
          </h1>
          <p className="sh-lead">{page.intro}</p>
        </Reveal>
      </SectionHero>
      <article className="v2-sec lg-body">
        <p className="lg-updated">Última actualización: {page.updated}</p>
        {page.sections.map((s) => (
          <section key={s.title}>
            <h2>{s.title}</h2>
            {s.paragraphs.map((p) => (
              <p key={p}>{p}</p>
            ))}
            {s.list && (
              <ul>
                {s.list.map((li) => (
                  <li key={li}>{li}</li>
                ))}
              </ul>
            )}
          </section>
        ))}
      </article>
    </div>
  );
}
