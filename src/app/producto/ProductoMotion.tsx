'use client';

import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useRef } from 'react';

gsap.registerPlugin(ScrollTrigger, useGSAP);

/**
 * Animación extra de /producto (lo común lo hace HomeMotion).
 * El HTML del servidor ya es el estado final: sin JS o con movimiento reducido, todo queda quieto y visible.
 */
export function ProductoMotion() {
  const ref = useRef<HTMLSpanElement>(null);

  useGSAP(() => {
    const root = ref.current?.closest<HTMLElement>('[data-home-sections]');
    if (!root) return;
    const q = (s: string) => Array.from(root.querySelectorAll<HTMLElement>(s));
    const once = (el: Element, start = 'top 88%') => ({ trigger: el, start, once: true });

    const mm = gsap.matchMedia();
    mm.add(
      { motion: '(prefers-reduced-motion: no-preference)', desktop: '(min-width: 900px)' },
      (ctx) => {
        const { motion, desktop } = ctx.conditions as { motion: boolean; desktop: boolean };
        if (!motion) return;

        /* Dolores: entran desde la derecha, el número primero */
        q('[data-pg="pain"]').forEach((li) => {
          gsap.from(li, { x: 80, opacity: 0, duration: 1, ease: 'expo.out', scrollTrigger: once(li, 'top 92%') });
        });
        q('[data-pg="reveal"]').forEach((el) => {
          gsap.fromTo(
            el,
            { clipPath: 'inset(0% 0% 100% 0% round 24px)' },
            {
              clipPath: 'inset(0% 0% 0% 0% round 24px)',
              duration: 1.3,
              ease: 'expo.inOut',
              scrollTrigger: once(el, 'top 85%'),
            },
          );
        });

        /* Barras y líneas de los visuales */
        q('[data-pg="bar-x"]').forEach((el, i) => {
          gsap.from(el, { scaleX: 0, transformOrigin: '0 50%', duration: 1.2, delay: (i % 3) * 0.12, ease: 'power3.out', scrollTrigger: once(el, 'top 95%') });
        });
        q('[data-pg="bar-y"]').forEach((el, i) => {
          gsap.from(el, { scaleY: 0, transformOrigin: '50% 100%', duration: 1.1, delay: (i % 4) * 0.1, ease: 'power3.out', scrollTrigger: once(el, 'top 95%') });
        });
        q('[data-pg="draw"]').forEach((el) => {
          gsap.fromTo(el, { strokeDasharray: 1, strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: 1.6, ease: 'power2.inOut', scrollTrigger: once(el, 'top 95%') });
        });
        q('[data-pg="pop"]').forEach((el, i) => {
          gsap.from(el, { scale: 0.6, opacity: 0, duration: 0.6, delay: i * 0.08, ease: 'back.out(2)', scrollTrigger: once(el, 'top 95%') });
        });
        q('[data-pg="rise"]').forEach((el) => {
          gsap.from(el, { y: 50, opacity: 0, duration: 1, ease: 'expo.out', scrollTrigger: once(el, 'top 92%') });
        });

        /* Paneles apilados: el de abajo se encoge suavemente mientras el siguiente lo cubre (solo escritorio) */
        const panels = q('[data-pg="panel"]');
        if (desktop) {
          panels.forEach((p, i) => {
            const next = panels[i + 1];
            if (!next) return;
            gsap.to(p, {
              scale: 0.94,
              ease: 'none',
              scrollTrigger: { trigger: next, start: 'top 85%', end: 'top 20%', scrub: true },
            });
          });
        } else {
          panels.forEach((p) => {
            gsap.from(p, { y: 60, opacity: 0, duration: 0.9, ease: 'power3.out', scrollTrigger: once(p, 'top 92%') });
          });
        }

        /* Planes: suben en abanico */
        const planCards = q('[data-pg="plan"]');
        if (planCards.length) {
          gsap.from(planCards, {
            y: 90,
            rotate: (i: number) => (i - 1) * 4,
            opacity: 0,
            duration: 1.1,
            ease: 'expo.out',
            stagger: 0.12,
            clearProps: 'transform',
            scrollTrigger: once(planCards[0], 'top 90%'),
          });
        }
      },
    );

    return () => mm.revert();
  });

  return <span ref={ref} hidden />;
}
