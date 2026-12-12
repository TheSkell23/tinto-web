'use client';

import { usePathname, useSearchParams } from 'next/navigation';
import { Suspense, useEffect } from 'react';
import { scrollToSection } from '@/lib/scroll';

/**
 * Lee ?go=<título> y hace scroll suave a esa sección (offset 140px).
 * Se vuelve a ejecutar cuando cambia ?go= aunque la página sea la misma
 * (p. ej. desde /producto, el enlace del pie a /producto?go=Elige tu servicio).
 */
function ScrollToGoInner() {
  const pathname = usePathname();
  const go = useSearchParams().get('go');
  useEffect(() => {
    if (!go) return;
    let tries = 0;
    let timer = 0;
    const attempt = () => {
      if (scrollToSection(go, false)) {
        // reajuste: al terminar de cargar imágenes/reveal el título puede desplazarse unos px
        timer = window.setTimeout(() => scrollToSection(go, false), 700);
        return;
      }
      if (++tries > 10) return;
      timer = window.setTimeout(attempt, 150);
    };
    timer = window.setTimeout(attempt, 250);
    return () => window.clearTimeout(timer);
  }, [pathname, go]);
  return null;
}

/** useSearchParams va dentro de Suspense para que el resto de la página siga pre-renderizada. */
export function ScrollToGo() {
  return (
    <Suspense fallback={null}>
      <ScrollToGoInner />
    </Suspense>
  );
}
