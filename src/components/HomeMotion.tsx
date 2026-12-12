'use client';

import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useRef } from 'react';

gsap.registerPlugin(ScrollTrigger, useGSAP);

/** Envuelve cada palabra de los nodos de texto en <span class="wm"><span class="w">…</span></span>. */
function splitWords(el: HTMLElement) {
  const walker = document.createTreeWalker(el, NodeFilter.SHOW_TEXT);
  const nodes: Text[] = [];
  while (walker.nextNode()) nodes.push(walker.currentNode as Text);
  for (const node of nodes) {
    const parts = (node.textContent ?? '').split(/(\s+)/);
    const frag = document.createDocumentFragment();
    for (const p of parts) {
      if (!p) continue;
      if (/^\s+$/.test(p)) {
        frag.append(document.createTextNode(' '));
        continue;
      }
      const mask = document.createElement('span');
      mask.className = 'wm';
      const w = document.createElement('span');
      w.className = 'w';
      w.textContent = p;
      mask.append(w);
      frag.append(mask);
    }
    node.replaceWith(frag);
  }
  return Array.from(el.querySelectorAll<HTMLElement>('.w'));
}

/**
 * Animaciones de las secciones de la portada con GSAP + ScrollTrigger.
 * El HTML del servidor ya es el estado final: si JS falla o hay movimiento reducido, todo se ve igual, quieto.
 */
export function HomeMotion() {
  const ref = useRef<HTMLSpanElement>(null);

  useGSAP(() => {
    const root = ref.current?.closest<HTMLElement>('[data-home-sections]');
    if (!root) return;
    const q = <T extends Element = HTMLElement>(s: string) =>
      Array.from(root.querySelectorAll<T & Element>(s)) as T[];

    // Guardar el HTML original de los títulos para restaurarlo al desmontar.
    const splitTargets = q<HTMLElement>('[data-g="split"], [data-g="words"]');
    const originals = splitTargets.map((el) => el.innerHTML);

    const mm = gsap.matchMedia();

    mm.add(
      {
        motion: '(prefers-reduced-motion: no-preference)',
        desktop: '(min-width: 900px)',
      },
      (ctx) => {
        const { motion, desktop } = ctx.conditions as { motion: boolean; desktop: boolean };
        if (!motion) return;

        /* ---- Títulos: palabras que suben desde su máscara ---- */
        q<HTMLElement>('[data-g="split"]').forEach((el) => {
          const words = splitWords(el);
          gsap.from(words, {
            yPercent: 110,
            rotate: 4,
            duration: 0.9,
            ease: 'expo.out',
            stagger: 0.05,
            scrollTrigger: { trigger: el, start: 'top 88%', once: true },
          });
        });

        /* ---- 1. Pasos ---- */
        const steps = root.querySelector<HTMLElement>('[data-g="steps"]');
        const track = root.querySelector<HTMLElement>('[data-g="steps-track"]');
        const stepsPin = root.querySelector<HTMLElement>('[data-g="steps-pin"]');
        let resetStepsPin = () => {};
        if (steps && track && stepsPin) {
          if (desktop) {
            const distance = () =>
              Math.max(0, track.offsetLeft + track.scrollWidth - steps.clientWidth);
            /* Sin pin de GSAP (pasar a position:fixed provoca saltos de diseño/CLS al entrar y salir):
               la sección es sticky dentro de .hs-steps-pin, que mide lo que dura el recorrido. */
            const setPinHeight = () => {
              stepsPin.style.height = `${steps.offsetHeight + distance() + window.innerHeight * 0.4}px`;
            };
            setPinHeight();
            ScrollTrigger.addEventListener('refreshInit', setPinHeight);
            resetStepsPin = () => {
              ScrollTrigger.removeEventListener('refreshInit', setPinHeight);
              stepsPin.style.height = '';
            };
            stepsPin.classList.add('is-sticky');
            const tl = gsap.timeline({
              defaults: { ease: 'none' },
              scrollTrigger: {
                trigger: stepsPin,
                start: 'top top',
                end: 'bottom bottom',
                scrub: 0.8,
                invalidateOnRefresh: true,
              },
            });
            tl.to(track, { x: () => -distance() }, 0).fromTo(
              q('[data-g="steps-bar"]'),
              { scaleX: 0.33 },
              { scaleX: 1 },
              0,
            );
            q('[data-g="step"]').forEach((card, i) => {
              if (i === 0) return; // la primera tarjeta ya está en pantalla al fijarse: se ve completa desde el inicio
              gsap.from(card.querySelector('.hs-mock'), {
                y: 60,
                rotate: i % 2 ? 4 : -4,
                opacity: 0,
                duration: 1,
                ease: 'power3.out',
                scrollTrigger: {
                  trigger: card,
                  containerAnimation: tl,
                  start: 'left 85%',
                  once: true,
                },
              });
            });
          } else {
            q('[data-g="step"]').forEach((card) => {
              gsap.from(card, {
                y: 50,
                opacity: 0,
                duration: 0.9,
                ease: 'power3.out',
                scrollTrigger: { trigger: card, start: 'top 90%', once: true },
              });
            });
          }
          gsap.from(q('[data-g="meter"]'), {
            scaleX: 0,
            duration: 1.4,
            ease: 'power2.out',
            scrollTrigger: { trigger: q('[data-g="meter"]')[0], start: 'top 95%', once: true },
          });
        }

        /* ---- 2. Paisaje: parallax + palabras que se encienden ---- */
        const banner = root.querySelector<HTMLElement>('[data-g="banner"]');
        if (banner) {
          gsap.fromTo(
            q('[data-g="banner-img"]'),
            { yPercent: -6, scale: 1.12 },
            {
              yPercent: 6,
              scale: 1,
              ease: 'none',
              scrollTrigger: {
                trigger: banner,
                start: 'top bottom',
                end: 'bottom top',
                scrub: true,
              },
            },
          );
          q<HTMLElement>('[data-g="words"]').forEach((el) => {
            const words = splitWords(el);
            gsap.fromTo(
              words,
              { opacity: 0.12, yPercent: 30 },
              {
                opacity: 1,
                yPercent: 0,
                stagger: 0.1,
                ease: 'power1.out',
                scrollTrigger: {
                  trigger: banner,
                  start: desktop ? 'top 40%' : 'top 75%',
                  end: desktop ? 'center 40%' : 'center 60%',
                  scrub: 0.6,
                },
              },
            );
          });
        }

        /* ---- 3 y 5. Pines del tablero y del muro: entran en tandas ---- */
        const pins = q<HTMLElement>('[data-g="pin"]');
        gsap.set(pins, { opacity: 0, y: 70, scale: 0.96 });
        ScrollTrigger.batch(pins, {
          start: 'top 92%',
          once: true,
          onEnter: (batch) =>
            gsap.to(batch, {
              opacity: 1,
              y: 0,
              scale: 1,
              duration: 0.9,
              ease: 'expo.out',
              stagger: 0.08,
              overwrite: true,
              clearProps: 'transform',
            }),
        });

        // Columnas a distinta velocidad (solo escritorio): sensación de tablero vivo.
        if (desktop) {
          const board = root.querySelector('[data-g="board"]');
          const speeds = [-50, 40, -90, 20];
          q<HTMLElement>('[data-g="col"]').forEach((col, i) => {
            gsap.to(col, {
              y: speeds[i % speeds.length],
              ease: 'none',
              scrollTrigger: {
                trigger: board,
                start: 'top bottom',
                end: 'bottom top',
                scrub: true,
              },
            });
          });
        }

        /* ---- 4. Para quién ---- */
        const forSec = root.querySelector('[data-g="for"]');
        if (forSec) {
          gsap.fromTo(
            q('[data-g="for-photo"]'),
            { clipPath: 'inset(18% 18% 18% 18% round 28px)', scale: 1.08 },
            {
              clipPath: 'inset(0% 0% 0% 0% round 28px)',
              scale: 1,
              ease: 'none',
              scrollTrigger: { trigger: forSec, start: 'top 85%', end: 'center 60%', scrub: 0.6 },
            },
          );
          gsap.from(q('[data-g="check"]'), {
            x: -40,
            opacity: 0,
            duration: 0.8,
            ease: 'power3.out',
            stagger: 0.12,
            scrollTrigger: { trigger: q('[data-g="check"]')[0], start: 'top 90%', once: true },
          });
        }

        /* ---- 6. Cierre: cinta de texto y tarjeta ---- */
        const close = root.querySelector('.hs-close');
        if (close) {
          gsap.to(q('[data-g="marquee-a"]'), {
            xPercent: -25,
            ease: 'none',
            scrollTrigger: { trigger: close, start: 'top bottom', end: 'bottom top', scrub: true },
          });
          gsap.fromTo(
            q('[data-g="marquee-b"]'),
            { xPercent: -30 },
            {
              xPercent: 0,
              ease: 'none',
              scrollTrigger: {
                trigger: close,
                start: 'top bottom',
                end: 'bottom top',
                scrub: true,
              },
            },
          );
          gsap.from(q('[data-g="cta"]'), {
            y: 80,
            scale: 0.94,
            opacity: 0,
            duration: 1.1,
            ease: 'expo.out',
            scrollTrigger: { trigger: q('[data-g="cta"]')[0], start: 'top 90%', once: true },
          });
        }

        return () => {
          splitTargets.forEach((el, i) => (el.innerHTML = originals[i]));
          resetStepsPin();
          stepsPin?.classList.remove('is-sticky');
        };
      },
    );

    // Las fotos con lazy-load pueden mover alturas: recalcular cuando termina de cargar todo.
    const onLoad = () => ScrollTrigger.refresh();
    window.addEventListener('load', onLoad);
    return () => {
      window.removeEventListener('load', onLoad);
      mm.revert();
    };
  });

  return <span ref={ref} hidden />;
}
