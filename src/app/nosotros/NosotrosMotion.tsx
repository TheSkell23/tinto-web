'use client';

import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useRef } from 'react';

gsap.registerPlugin(ScrollTrigger, useGSAP);

/**
 * Animaciones propias de /nosotros (línea de tiempo, paisaje y conversación).
 * El HTML del servidor ya es el estado final: sin JS o con movimiento reducido todo se ve quieto.
 */
export function NosotrosMotion() {
  const ref = useRef<HTMLSpanElement>(null);

  useGSAP(() => {
    const root = ref.current?.closest<HTMLElement>('[data-home-sections]');
    if (!root) return;
    const q = (s: string) => Array.from(root.querySelectorAll<HTMLElement>(s));
    const mm = gsap.matchMedia();

    mm.add(
      { motion: '(prefers-reduced-motion: no-preference)', desktop: '(min-width: 900px)' },
      (ctx) => {
        const { motion, desktop } = ctx.conditions as { motion: boolean; desktop: boolean };
        if (!motion) return;

        /* ---- Hitos: la línea se dibuja con el scroll y cada hito aparece al cruzarla ---- */
        const wrap = root.querySelector<HTMLElement>('.nos-tl-wrap');
        if (wrap) {
          gsap.fromTo(
            q('[data-n="tl-line"]'),
            desktop ? { scaleX: 0 } : { scaleY: 0 },
            {
              ...(desktop ? { scaleX: 1 } : { scaleY: 1 }),
              ease: 'none',
              scrollTrigger: {
                trigger: wrap,
                start: desktop ? 'top 80%' : 'top 75%',
                end: desktop ? 'bottom 55%' : 'bottom 60%',
                scrub: 0.6,
              },
            },
          );
          q('[data-n="tl-item"]').forEach((item, i) => {
            const tl = gsap.timeline({
              scrollTrigger: { trigger: desktop ? wrap : item, start: 'top 85%', once: true },
              delay: desktop ? i * 0.15 : 0,
            });
            tl.from(item.querySelector('.nos-tl-dot'), { scale: 0, duration: 0.5, ease: 'back.out(3)' })
              .from(item.querySelector('.nos-tl-year'), { yPercent: 60, opacity: 0, duration: 0.8, ease: 'expo.out' }, '<0.1')
              .from(item.querySelectorAll('h3, p'), { y: 24, opacity: 0, duration: 0.7, ease: 'power3.out', stagger: 0.08 }, '<0.15');
          });
        }

        /* ---- Paisaje: los jinetes avanzan mientras pasa la sección ---- */
        const land = q('[data-n="land"]');
        if (land.length) {
          gsap.fromTo(
            land,
            { xPercent: desktop ? -4 : -10 },
            {
              xPercent: desktop ? 4 : 10,
              ease: 'none',
              scrollTrigger: { trigger: land[0], start: 'top bottom', end: 'bottom top', scrub: true },
            },
          );
        }

        /* ---- Conversación: la foto se abre desde el centro ---- */
        const coffee = root.querySelector<HTMLElement>('[data-n="coffee"]');
        if (coffee) {
          gsap.fromTo(
            q('[data-n="coffee-img"]'),
            { scale: 0.82, clipPath: 'inset(0% 22% 0% 22%)' },
            {
              scale: 1,
              clipPath: 'inset(0% 0% 0% 0%)',
              ease: 'none',
              scrollTrigger: { trigger: coffee, start: 'top 70%', end: 'center 55%', scrub: 0.6 },
            },
          );
        }
      },
    );

    return () => mm.revert();
  });

  return <span ref={ref} hidden />;
}
