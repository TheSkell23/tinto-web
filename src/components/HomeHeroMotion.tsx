'use client';

import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrambleTextPlugin } from 'gsap/ScrambleTextPlugin';
import { type ReactNode, useRef } from 'react';
import { homeHero } from '@/content/home';

gsap.registerPlugin(useGSAP, ScrambleTextPlugin);

const CHECKS =
  '<svg viewBox="0 0 16 11" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M1 6l3 3 6-7"/><path d="M6.5 8.5l.5.5 6-7"/></svg>';

/**
 * Parte cada palabra del titular en letras: <span.oh-w><span.oh-char>…</span></span>.
 * Las palabras no se cortan entre líneas. Devuelve las letras y una función para deshacerlo.
 */
function splitChars(el: HTMLElement) {
  const walker = document.createTreeWalker(el, NodeFilter.SHOW_TEXT, {
    acceptNode: (n) => (n.parentElement?.closest('svg') ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT),
  });
  const nodes: Text[] = [];
  while (walker.nextNode()) nodes.push(walker.currentNode as Text);
  const chars: HTMLElement[] = [];
  const undo: (() => void)[] = [];
  for (const node of nodes) {
    const frag = document.createDocumentFragment();
    for (const part of (node.textContent ?? '').split(/(\s+)/)) {
      if (!part) continue;
      if (/^\s+$/.test(part)) {
        frag.append(document.createTextNode(' '));
        continue;
      }
      const word = document.createElement('span');
      word.className = 'oh-w';
      word.setAttribute('aria-hidden', 'true');
      for (const ch of Array.from(part)) {
        const c = document.createElement('span');
        c.className = 'oh-char';
        c.textContent = ch;
        word.append(c);
        chars.push(c);
      }
      frag.append(word);
    }
    const added = Array.from(frag.childNodes);
    node.replaceWith(frag);
    // Al deshacer se reinsertan los mismos nodos de texto de React (no se toca nada más del titular)
    undo.push(() => {
      added[0]?.before(node);
      added.forEach((n) => n.remove());
    });
  }
  return { chars, revert: () => undo.forEach((f) => f()) };
}

type Props = { className: string; labelledBy: string; children: ReactNode };

/** Contenedor del hero de la portada: corre la intro y los bucles (chat, aviso, cinta) con GSAP. */
export function HomeHeroMotion({ className, labelledBy, children }: Props) {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    (_ctx, contextSafe) => {
      const el = root.current;
      if (!el || !contextSafe) return;
      const q = <T extends Element = HTMLElement>(k: string) => el.querySelector<T>(`[data-oh="${k}"]`)!;
      const intro = el.querySelectorAll<HTMLElement>('[data-intro]');
      const show = () => gsap.set(intro, { visibility: 'visible' });

      const mm = gsap.matchMedia();
      mm.add('(prefers-reduced-motion: reduce)', () => {
        show();
      });

      mm.add('(prefers-reduced-motion: no-preference)', () => {
        let alive = true;
        const title = q('title');
        const label = title.textContent?.replace(/\s+/g, ' ').trim() ?? '';
        const waBody = q('wa-body');
        const waStatus = q('wa-status');
        const toast = q('toast');
        const squiggle = q<SVGPathElement>('squiggle');
        const eyebrow = q('eyebrow');
        const eyebrowFull = eyebrow.textContent ?? '';
        const lane = q('lane');
        const oks = Array.from(el.querySelectorAll<HTMLElement>('.oh-ok'));
        const bars = el.querySelectorAll('.oh-bars i');
        const toastParts = [toast.querySelector('.oh-toast-ic')!, toast.querySelector('b')!, toast.querySelector('small')!];
        const toastOriginal = toastParts.map((n) => n.textContent);
        let split: ReturnType<typeof splitChars> | null = null;

        /* ---------- Cinta de herramientas: bucle infinito ---------- */
        const marquee = gsap.to(q('track'), { xPercent: -50, duration: 60, ease: 'none', repeat: -1 });
        const slow = () => gsap.to(marquee, { timeScale: 0.1, duration: 0.6 });
        const fast = () => gsap.to(marquee, { timeScale: 1, duration: 0.6 });
        lane.addEventListener('pointerenter', slow);
        lane.addEventListener('pointerleave', fast);
        // Cada tanto, una tarjeta visible recibe su palomita de "hecho"
        const tick = contextSafe(() => {
          if (!alive) return;
          const laneR = lane.getBoundingClientRect();
          if (laneR.bottom > 0 && laneR.top < innerHeight) {
            const vis = oks.filter((o) => {
              const r = o.getBoundingClientRect();
              return r.left > laneR.left + 90 && r.right < laneR.right - 90 && Number(gsap.getProperty(o, 'scale')) < 0.5;
            });
            const o = vis[Math.floor(Math.random() * vis.length)];
            if (o)
              gsap
                .timeline()
                .to(o, { scale: 1, duration: 0.5, ease: 'back.out(3)' })
                .fromTo(o.parentElement, { boxShadow: '0 0 0 0 rgba(37,211,102,.7)' }, { boxShadow: '0 0 0 12px rgba(37,211,102,0)', duration: 0.8 }, 0)
                .to(o, { scale: 0, duration: 0.3, delay: 2.4 });
          }
          gsap.delayedCall(1.2, tick);
        });
        gsap.delayedCall(4, tick);

        /* ---------- Chat de WhatsApp: el cliente escribe y la IA contesta ---------- */
        let waMin = 42;
        const waTime = () => `10:${String(waMin).padStart(2, '0')}`;
        const waMsg = (side: 'in' | 'out', text: string, read = false) => {
          const m = document.createElement('div');
          m.className = `oh-wa-msg ${side}`;
          m.textContent = text;
          const meta = document.createElement('span');
          meta.className = `oh-wa-meta${read ? ' read' : ''}`;
          meta.innerHTML = side === 'out' ? `${waTime()} ${CHECKS}` : waTime();
          m.append(meta);
          waBody.appendChild(m);
          return m;
        };
        const pulseCita = contextSafe(() =>
          gsap
            .timeline()
            .fromTo(q('check'), { scale: 0 }, { scale: 1, duration: 0.5, ease: 'back.out(3)' })
            .to(q('cita'), { scale: 1.05, duration: 0.25, yoyo: true, repeat: 1, ease: 'power2.out' }, 0),
        );
        const pulseHoras = contextSafe(() =>
          gsap
            .timeline()
            .to(q('horas-card'), { scale: 1.06, duration: 0.25, yoyo: true, repeat: 1, ease: 'power2.out' })
            .fromTo(bars, { scaleY: 0.25 }, { scaleY: 1, duration: 0.6, stagger: 0.05, ease: 'back.out(2.2)' }, 0),
        );
        let wi = 0;
        const waNext: () => void = contextSafe(() => {
          if (!alive) return;
          wi = (wi + 1) % homeHero.chat.length;
          const c = homeHero.chat[wi];
          waMin = waMin >= 58 ? 1 : waMin + 1;
          const old = Array.from(waBody.children) as HTMLElement[];
          const tl = gsap.timeline({ onComplete: () => void gsap.delayedCall(2.8, waNext) });
          // Los mensajes anteriores suben y se van (los del servidor solo se ocultan: son de React)
          tl.to(old, {
            y: -30,
            autoAlpha: 0,
            duration: 0.45,
            ease: 'power2.in',
            stagger: 0.05,
            onComplete: () => old.forEach((o) => (o.hasAttribute('data-ssr') ? (o.style.display = 'none') : o.remove())),
          });
          let qm: HTMLElement;
          let typing: HTMLElement;
          tl.add(() => {
            qm = waMsg('out', c.q);
            gsap.from(qm, { y: 14, scale: 0.92, autoAlpha: 0, transformOrigin: '100% 100%', duration: 0.4, ease: 'back.out(1.8)' });
          }, '+=.1');
          tl.add(() => qm.querySelector('.oh-wa-meta')?.classList.add('read'), '+=.9');
          tl.add(() => {
            waStatus.textContent = 'escribiendo…';
            typing = document.createElement('div');
            typing.className = 'oh-wa-msg in';
            typing.innerHTML = '<span class="oh-wa-dots"><i></i><i></i><i></i></span>';
            waBody.appendChild(typing);
            gsap.from(typing, { scale: 0.8, autoAlpha: 0, transformOrigin: '0% 0%', duration: 0.3, ease: 'back.out(2)' });
            gsap.to(typing.querySelectorAll('i'), { y: -3, opacity: 0.5, duration: 0.3, ease: 'sine.inOut', stagger: { each: 0.14, yoyo: true, repeat: 5 } });
          }, '+=.35');
          tl.add(() => {
            typing.remove();
            waStatus.textContent = 'Asistente de IA · en línea';
            const a = waMsg('in', c.a);
            gsap.from(a, { y: 14, scale: 0.92, autoAlpha: 0, transformOrigin: '0% 100%', duration: 0.45, ease: 'back.out(1.8)' });
            if ('cita' in c && c.cita) pulseCita();
            gsap.delayedCall(0.5, pulseHoras);
          }, '+=1.6');
        });

        /* ---------- Notificaciones de ejemplo ---------- */
        let ti = 0;
        const showToast: () => void = contextSafe(() => {
          if (!alive) return;
          const msg = homeHero.toasts[ti++ % homeHero.toasts.length];
          toastParts.forEach((n, i) => (n.textContent = msg[i]));
          gsap
            .timeline({ onComplete: () => void gsap.delayedCall(1.4, showToast) })
            .fromTo(toast, { x: -40, y: 0, autoAlpha: 0 }, { x: 0, autoAlpha: 1, duration: 0.7, ease: 'expo.out' })
            .fromTo(toastParts[0], { scale: 0, rotate: -30 }, { scale: 1, rotate: 0, duration: 0.6, ease: 'back.out(3)' }, 0.15)
            .to(toast, { y: -18, autoAlpha: 0, duration: 0.5, ease: 'power2.in' }, 3.4);
        });

        /* ---------- Entrada ---------- */
        const len = squiggle.getTotalLength();
        gsap.set(squiggle, { strokeDasharray: len, strokeDashoffset: len });

        const start = contextSafe(() => {
          if (!alive) return;
          show();
          title.setAttribute('aria-label', label);
          split = splitChars(title);
          const emChars = split.chars.filter((c) => c.closest('em'));
          const plainChars = split.chars.filter((c) => !c.closest('em'));
          eyebrow.textContent = '';
          gsap.set(toast, { autoAlpha: 0 });

          const tl = gsap.timeline({ defaults: { ease: 'expo.out' } });
          tl.set({}, {}, 0)
            .to(eyebrow, { duration: 1.5, ease: 'none', scrambleText: { text: eyebrowFull, chars: 'ABCDEFGHIJKLMNOPQRSTUVWXYZ01', speed: 0.5, revealDelay: 0.4 } }, 0.5)
            // el texto sube y "florece" abre letra por letra (de delgada a gruesa)
            .from(plainChars, { autoAlpha: 0, y: 40, duration: 0.9, stagger: 0.02, ease: 'power3.out' }, 0.6)
            .fromTo(
              emChars,
              { fontWeight: 400, scale: 0.5, autoAlpha: 0, rotate: -12, transformOrigin: '50% 90%' },
              { fontWeight: 800, scale: 1, autoAlpha: 1, rotate: 0, duration: 1.2, stagger: 0.09, ease: 'elastic.out(1,.5)' },
              '-=.35',
            )
            .to(squiggle, { strokeDashoffset: 0, duration: 1, ease: 'power2.inOut' }, '-=.55')
            .from(q('wa'), { x: -40, autoAlpha: 0, duration: 0.9, ease: 'back.out(1.6)' }, '-=.6')
            .from([...el.querySelectorAll('[data-oh="btn"]'), q('note')], { y: 24, autoAlpha: 0, duration: 0.7, stagger: 0.08, ease: 'power2.out' }, '-=.5')
            .from(q('logos'), { autoAlpha: 0, y: 16, duration: 0.8, ease: 'power2.out' }, '-=.5')
            .from(el.querySelectorAll('.oh-fcard'), { autoAlpha: 0, y: 40, scale: 0.9, duration: 0.9, stagger: 0.15, ease: 'back.out(1.5)' }, '-=.9')
            .from(bars, { scaleY: 0, duration: 0.6, stagger: 0.05, ease: 'power3.out' }, '-=.5')
            .from(q('horas'), { textContent: 0, duration: 1.2, snap: { textContent: 1 }, ease: 'power2.out' }, '<')
            .add(() => {
              gsap.set(q('check'), { scale: 0 });
              gsap.delayedCall(1.4, waNext);
              gsap.delayedCall(0.8, showToast);
            });
          tl.timeScale(2);
        });
        // Igual que el original: espera a las fuentes para partir el titular sin saltos
        document.fonts.ready.then(start);

        /* ---------- Rendimiento: si el hero no está en pantalla, se pausa la cinta ---------- */
        const io = new IntersectionObserver(([e]) => (e.isIntersecting ? marquee.resume() : marquee.pause()));
        io.observe(el);

        /* ---------- Solo con mouse: botones magnéticos ---------- */
        const offs: (() => void)[] = [];
        if (matchMedia('(hover: hover) and (pointer: fine)').matches) {
          el.querySelectorAll<HTMLElement>('[data-oh="btn"]').forEach((btn) => {
            const xTo = gsap.quickTo(btn, 'x', { duration: 0.5, ease: 'elastic.out(1,0.4)' });
            const yTo = gsap.quickTo(btn, 'y', { duration: 0.5, ease: 'elastic.out(1,0.4)' });
            const move = (e: PointerEvent) => {
              const r = btn.getBoundingClientRect();
              xTo((e.clientX - r.left - r.width / 2) * 0.3);
              yTo((e.clientY - r.top - r.height / 2) * 0.3);
            };
            const leave = () => {
              xTo(0);
              yTo(0);
            };
            btn.addEventListener('pointermove', move);
            btn.addEventListener('pointerleave', leave);
            offs.push(() => {
              btn.removeEventListener('pointermove', move);
              btn.removeEventListener('pointerleave', leave);
            });
          });
        }

        return () => {
          alive = false;
          io.disconnect();
          offs.forEach((f) => f());
          lane.removeEventListener('pointerenter', slow);
          lane.removeEventListener('pointerleave', fast);
          // Deja el DOM como lo pintó React
          split?.revert();
          title.removeAttribute('aria-label');
          eyebrow.textContent = eyebrowFull;
          waStatus.textContent = 'Asistente de IA · en línea';
          toastParts.forEach((n, i) => (n.textContent = toastOriginal[i]));
          Array.from(waBody.children).forEach((c) => {
            if (c.hasAttribute('data-ssr')) (c as HTMLElement).style.display = '';
            else c.remove();
          });
        };
      });
      return () => mm.revert();
    },
    { scope: root },
  );

  return (
    <section ref={root} className={className} aria-labelledby={labelledBy}>
      {children}
    </section>
  );
}
