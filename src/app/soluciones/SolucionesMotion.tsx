'use client';

import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useRef } from 'react';

gsap.registerPlugin(ScrollTrigger, useGSAP);

/**
 * Animaciones propias de /soluciones (lo común lo hace HomeMotion).
 * El HTML del servidor ya es el estado final: sin JS o con movimiento reducido todo se ve quieto.
 */
export function SolucionesMotion() {
  const ref = useRef<HTMLSpanElement>(null);

  useGSAP(() => {
    const root = ref.current?.closest<HTMLElement>('[data-home-sections]');
    if (!root) return;
    const q = (s: string) => Array.from(root.querySelectorAll<HTMLElement>(s));

    const mm = gsap.matchMedia();
    mm.add(
      {
        motion: '(prefers-reduced-motion: no-preference)',
        desktop: '(min-width: 900px)',
      },
      (ctx) => {
        const { motion, desktop } = ctx.conditions as { motion: boolean; desktop: boolean };
        if (!motion) return;

        /* ---- Para quién: tarjetas flotantes con parallax y barras que se llenan ---- */
        const forSec = root.querySelector('[data-g="for"]');
        q('[data-s="float"]').forEach((el, i) => {
          gsap.from(el, {
            y: 50,
            opacity: 0,
            duration: 1,
            delay: i * 0.15,
            ease: 'expo.out',
            scrollTrigger: { trigger: el, start: 'top 92%', once: true },
          });
          if (desktop && forSec)
            gsap.to(el, {
              yPercent: i % 2 ? -18 : -40,
              ease: 'none',
              scrollTrigger: { trigger: forSec, start: 'top bottom', end: 'bottom top', scrub: true },
            });
        });
        q('[data-s="grow"]').forEach((el) => {
          gsap.from(el, {
            scaleX: 0,
            transformOrigin: '0 50%',
            duration: 1.4,
            ease: 'power2.out',
            scrollTrigger: { trigger: el, start: 'top 95%', once: true },
          });
        });

        /* ---- Paso a paso: la línea se dibuja con el scroll y los pasos entran en orden ---- */
        const steps = root.querySelector('[data-s="steps"]');
        if (steps) {
          gsap.fromTo(
            q('[data-s="line"]'),
            desktop ? { scaleX: 0, scaleY: 1 } : { scaleY: 0, scaleX: 1 },
            {
              scaleX: 1,
              scaleY: 1,
              ease: 'none',
              scrollTrigger: {
                trigger: steps.querySelector('.sol-steps-track'),
                start: 'top 80%',
                end: desktop ? 'bottom 60%' : 'bottom 70%',
                scrub: 0.6,
              },
            },
          );
          q('[data-s="step"]').forEach((el, i) => {
            gsap.from(el, {
              y: 60,
              opacity: 0,
              duration: 0.9,
              delay: desktop ? i * 0.12 : 0,
              ease: 'expo.out',
              scrollTrigger: { trigger: el, start: 'top 90%', once: true },
            });
          });
        }

        /* ---- Comparación: columnas que caen como cartas ---- */
        const cols = q('[data-s="cmp"]');
        if (cols.length)
          gsap.from(cols, {
            y: 90,
            rotate: (i: number) => [-3, 0, 3][i % 3],
            opacity: 0,
            duration: 1.1,
            ease: 'expo.out',
            stagger: 0.12,
            clearProps: 'transform',
            scrollTrigger: { trigger: cols[0], start: 'top 88%', once: true },
          });
      },
    );
    return () => mm.revert();
  });

  return <span ref={ref} hidden />;
}
