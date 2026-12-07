import type { ReactNode } from 'react';
import './SectionHero.css';

/**
 * Hero V2 ("naranja vidrio") de las páginas interiores: banda a todo el ancho con la malla durazno/coral,
 * la marca "oliva" gigante casi transparente y esquinas inferiores redondeadas. Va dentro de `.pg` y compensa
 * su relleno. `full` lo estira a la altura de la pantalla (en escritorio).
 */
export function SectionHero({ children, full = false }: { children: ReactNode; full?: boolean }) {
  return (
    <section className={`sh${full ? ' sh-full' : ''}`}>
      <span className="sh-wordmark" aria-hidden="true">
        oliva
      </span>
      <span className="sh-glow" aria-hidden="true" />
      {children}
    </section>
  );
}
