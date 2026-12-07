import Link from 'next/link';
import type { ReactNode } from 'react';
import { SectionHero } from './SectionHero';
import { Reveal, V2Arrow } from './ui';

/**
 * Portada V2 de cada página interior: malla durazno, eyebrow en pastilla, titular a dos columnas con la palabra
 * clave en degradado, botones naranja y blanco, cifras en vidrio y el visual como tarjeta de vidrio inclinada.
 */
export function PageHero({
  ghost,
  title,
  accent,
  titleEnd,
  text,
  primary,
  secondary,
  stats,
  children,
}: {
  ghost?: string;
  title: ReactNode;
  accent: ReactNode;
  titleEnd?: ReactNode;
  text: string;
  primary: { label: string; href: string };
  secondary: { label: string; href: string };
  stats?: ReadonlyArray<readonly [string, string]>;
  children: ReactNode;
}) {
  return (
    <SectionHero full>
      <div className="sh-split">
        <Reveal className="sh-copy">
          {ghost ? <span className="v2-eyebrow">{ghost}</span> : null}
          <h1 className="sh-title">
            {title} <span className="v2-acc">{accent}</span>
            {titleEnd ? <> {titleEnd}</> : null}
          </h1>
          <p className="sh-lead">{text}</p>
          <div className="sh-actions">
            <Link href={primary.href} className="v2-btn">
              {primary.label}
              <V2Arrow />
            </Link>
            <Link href={secondary.href} className="v2-btn v2-btn-w">
              {secondary.label.replace(/\s*→\s*$/, '')}
            </Link>
          </div>
          {stats && (
            <div className="sh-stats">
              {stats.map(([v, l]) => (
                <div key={v}>
                  <b>{v}</b>
                  <span>{l}</span>
                </div>
              ))}
            </div>
          )}
        </Reveal>
        <Reveal variant="right" className="sh-vis">
          <span className="sh-plate" aria-hidden="true" />
          <div className="sh-frame">{children}</div>
        </Reveal>
      </div>
    </SectionHero>
  );
}
