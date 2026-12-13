'use client';

import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useRef, type ReactNode } from 'react';
import './OlivaNav.css';

gsap.registerPlugin(ScrollTrigger, useGSAP);

/* Iconos de la web original de OLIVA IA (trazo 2, esquinas redondeadas) */
const I = {
  home: <path d="M3 11l9-7 9 7v9a1 1 0 01-1 1h-5v-6H9v6H4a1 1 0 01-1-1z" />,
  grid: (
    <>
      <rect x="3" y="3" width="7" height="7" rx="1.5" />
      <rect x="14" y="3" width="7" height="7" rx="1.5" />
      <rect x="3" y="14" width="7" height="7" rx="1.5" />
      <rect x="14" y="14" width="7" height="7" rx="1.5" />
    </>
  ),
  lines: <path d="M4 6h16M4 12h10M4 18h6" />,
  people: (
    <>
      <circle cx="9" cy="8" r="3.2" />
      <path d="M3 20c0-3.3 2.7-6 6-6s6 2.7 6 6" />
      <circle cx="17" cy="9" r="2.4" />
      <path d="M16.5 14.2c2.6.1 4.5 2.2 4.5 4.8" />
    </>
  ),
  help: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M9.5 9a2.5 2.5 0 014.9.8c0 1.7-2.4 2.2-2.4 3.7M12 17h.01" />
    </>
  ),
  chat: <path d="M4 5h16v11H8l-4 4z" />,
  cal: (
    <>
      <rect x="3" y="5" width="18" height="16" rx="2" />
      <path d="M3 10h18M8 3v4M16 3v4" />
    </>
  ),
};

function Svg({ children }: { children: ReactNode }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {children}
    </svg>
  );
}

/* Igual que la web original: la barra de arriba lleva 5 enlaces; el dock suma "Quiénes somos". */
const LINKS = [
  { href: '/', label: 'Inicio', icon: I.home, top: true },
  { href: '/nosotros', label: 'Quiénes somos', icon: I.people, top: false },
  { href: '/producto', label: 'Servicios', icon: I.grid, top: true },
  { href: '/soluciones', label: 'Cómo trabajamos', icon: I.lines, top: true },
  { href: '/dudas', label: 'Dudas', icon: I.help, top: true },
  { href: '/contacto', label: 'Contacto', icon: I.chat, top: true },
];

function Flower() {
  return (
    <svg className="on-mark" viewBox="0 0 32 32" aria-hidden="true">
      <g transform="translate(16 16)">
        <ellipse className="petal" rx="5" ry="9" transform="translate(0 -7)" />
        <ellipse className="petal" rx="5" ry="9" transform="rotate(90) translate(0 -7)" />
        <ellipse className="petal" rx="5" ry="9" transform="rotate(180) translate(0 -7)" />
        <ellipse className="petal" rx="5" ry="9" transform="rotate(270) translate(0 -7)" />
        <circle className="core" r="4.5" />
      </g>
    </svg>
  );
}

const isActive = (path: string, href: string) =>
  href === '/' ? path === '/' : path === href || path.startsWith(href + '/');

/**
 * Navegación de la web original de OLIVA IA:
 *  - Arriba: marca, píldora de enlaces con burbuja que se desliza y botón "Diagnóstico gratis".
 *  - Al bajar: la barra se va y aparece el dock de iconos (izquierda en escritorio, abajo en móvil),
 *    con iconos que crecen al acercar el mouse y un borde de luz que lo recorre.
 * Sin JS se ve la barra de arriba y todos los enlaces funcionan.
 */
export function OlivaNav() {
  const path = usePathname() ?? '/';
  const root = useRef<HTMLElement>(null);
  const dark = path === '/'; // sobre el fondo pintado del hero: vidrio oscuro con letra clara

  useGSAP(
    () => {
      const el = root.current;
      if (!el) return;
      const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
      const q = <T extends Element>(s: string) => Array.from(el.querySelectorAll<T>(s));
      const cleanups: Array<() => void> = [];
      const on = <K extends keyof HTMLElementEventMap>(
        t: HTMLElement | Window,
        type: K,
        fn: (e: HTMLElementEventMap[K]) => void,
      ) => {
        t.addEventListener(type, fn as EventListener);
        cleanups.push(() => t.removeEventListener(type, fn as EventListener));
      };

      /* ---- Burbuja blanca que se desliza en la píldora ---- */
      const list = el.querySelector<HTMLElement>('.on-links');
      const bub = el.querySelector<HTMLElement>('.on-bubble');
      const links = q<HTMLAnchorElement>('.on-links a');
      const current = () => links.find((a) => a.classList.contains('on')) ?? null;
      const place = (a: HTMLElement | null, dur: number, ease = 'elastic.out(1,.7)') => {
        if (!bub) return;
        if (!a || !a.offsetWidth) {
          gsap.to(bub, { opacity: 0, duration: 0.2 });
          return;
        }
        links.forEach((l) => l.classList.toggle('hl', l === a));
        gsap.to(bub, {
          x: a.offsetLeft,
          y: a.offsetTop,
          width: a.offsetWidth,
          height: a.offsetHeight,
          opacity: 1,
          duration: reduce ? 0 : Math.min(dur, 0.3),
          ease,
          overwrite: true,
        });
      };
      document.fonts?.ready.then(() => place(current(), 0));
      place(current(), 0);
      on(window, 'resize', () => place(current(), 0));
      links.forEach((a) => on(a, 'pointerenter', () => place(a, 0.5, 'elastic.out(1,.75)')));
      if (list) on(list, 'pointerleave', () => place(current(), 0.5, 'power3.out'));

      /* ---- Borde de luz que recorre la barra y el dock (o sigue al mouse) ----
         Fluidez: el tamaño se mide solo al cambiar (ResizeObserver), no en cada cuadro, y la luz
         solo corre en lo que se ve: la de la barra se detiene al bajar y la del dock al subir. */
      const spots = q<HTMLElement>('.on-spot').map((s) => {
        const size = { w: s.offsetWidth, h: s.offsetHeight };
        const ro = new ResizeObserver(() => {
          size.w = s.offsetWidth;
          size.h = s.offsetHeight;
        });
        ro.observe(s);
        cleanups.push(() => ro.disconnect());
        const setLight = (x: number, y: number) => {
          s.style.setProperty('--mx', x + 'px');
          s.style.setProperty('--my', y + 'px');
        };
        const lp = { p: 0 };
        const loop = gsap.to(lp, {
          p: 1,
          duration: 7,
          ease: 'none',
          repeat: -1,
          paused: true,
          onUpdate: () => {
            const { w, h } = size;
            if (!w) return;
            const d = lp.p * 2 * (w + h);
            if (d < w) setLight(d, 0);
            else if (d < w + h) setLight(w, d - w);
            else if (d < 2 * w + h) setLight(w - (d - w - h), h);
            else setLight(0, h - (d - 2 * w - h));
          },
        });
        const spot = { inDock: s.classList.contains('on-dock'), active: false, hover: false, loop };
        on(s, 'pointermove', (e) => {
          const r = s.getBoundingClientRect();
          spot.hover = true;
          loop.pause();
          s.style.setProperty('--so', '1');
          setLight(e.clientX - r.left, e.clientY - r.top);
        });
        on(s, 'pointerleave', () => {
          spot.hover = false;
          s.style.setProperty('--so', '0');
          if (spot.active && !reduce) loop.resume();
        });
        return spot;
      });
      const showSpots = (docked: boolean) =>
        spots.forEach((sp) => {
          sp.active = sp.inDock === docked;
          if (sp.active && !reduce && !sp.hover) sp.loop.resume();
          else if (!sp.active) sp.loop.pause();
        });
      showSpots(false);

      /* ---- Al bajar: se va la barra y aparece el dock ---- */
      const bar = el.querySelector<HTMLElement>('.on-inner');
      const dock = el.querySelector<HTMLElement>('.on-dock');
      if (!bar || !dock) return () => cleanups.forEach((f) => f());
      const isSide = () => matchMedia('(min-width: 641px)').matches;
      const hidePos = () =>
        isSide() ? { xPercent: -170, yPercent: -50 } : { xPercent: -50, yPercent: 160 };
      const showPos = () =>
        isSide() ? { xPercent: 0, yPercent: -50 } : { xPercent: -50, yPercent: 0 };
      let dockOn = false;
      gsap.set(dock, { ...hidePos(), autoAlpha: 0 });
      const toDock = (v: boolean) => {
        dockOn = v;
        el.classList.toggle('is-docked', v);
        showSpots(v);
        gsap.to(bar, {
          yPercent: v ? -160 : 0,
          autoAlpha: v ? 0 : 1,
          duration: reduce ? 0 : 0.2,
          ease: v ? 'power2.in' : 'power2.out',
          overwrite: true,
        });
        gsap.to(dock, {
          ...(v ? showPos() : hidePos()),
          autoAlpha: v ? 1 : 0,
          duration: reduce ? 0 : 0.25,
          ease: v ? 'power2.out' : 'power2.in',
          overwrite: true,
        });
        if (v && !reduce)
          gsap.fromTo(q('.on-dk'), isSide() ? { x: -18, autoAlpha: 0 } : { y: 18, autoAlpha: 0 }, {
            x: 0,
            y: 0,
            autoAlpha: 1,
            duration: 0.2,
            stagger: 0.02,
            delay: 0.05,
            ease: 'power2.out',
            overwrite: true,
          });
      };
      on(window, 'resize', () =>
        gsap.set(dock, { ...(dockOn ? showPos() : hidePos()), autoAlpha: dockOn ? 1 : 0 }),
      );
      ScrollTrigger.create({
        start: () => window.innerHeight * 0.35,
        end: 'max',
        onEnter: () => toDock(true),
        onLeaveBack: () => toDock(false),
      });

      /* ---- Dock: los iconos crecen al acercar el mouse ---- */
      const dks = q<HTMLElement>('.on-dk');
      if (matchMedia('(hover: hover) and (pointer: fine)').matches) {
        const side = isSide();
        const sc = dks.map((t) => gsap.quickTo(t, 'scale', { duration: 0.3, ease: 'power3.out' }));
        const mv = dks.map((t) =>
          gsap.quickTo(t, side ? 'x' : 'y', { duration: 0.3, ease: 'power3.out' }),
        );
        on(dock, 'pointermove', (e) =>
          dks.forEach((t, i) => {
            const r = t.getBoundingClientRect();
            const k = Math.max(
              0,
              1 -
                Math.abs(
                  side ? e.clientY - (r.top + r.height / 2) : e.clientX - (r.left + r.width / 2),
                ) /
                  130,
            );
            if (!reduce) {
              sc[i](1 + k * 0.6);
              mv[i](side ? k * 10 : -k * 12);
            }
            t.classList.toggle('tip-on', k > 0.75);
          }),
        );
        on(dock, 'pointerleave', () =>
          dks.forEach((t, i) => {
            sc[i](1);
            mv[i](0);
            t.classList.remove('tip-on');
          }),
        );
      }
      return () => cleanups.forEach((f) => f());
    },
    { scope: root, dependencies: [path], revertOnUpdate: true },
  );

  return (
    <header ref={root} className={`onav${dark ? '' : ' is-light'}`}>
      <nav className="on-nav" aria-label="Principal">
        <div className="on-inner">
          <div className="on-bar">
            <Link className="on-brand on-gl on-spot" href="/" aria-label="OLIVA IA, inicio">
              <span className="on-tile">
                <Flower />
              </span>
              <span className="on-name">OLIVA IA</span>
            </Link>
            <div className="on-right on-gl on-spot">
              <Link className="on-cta" href="/agendar">
                <span className="on-ic">
                  <Svg>{I.cal}</Svg>
                </span>
                <span className="on-lbl">Diagnóstico gratis</span>
              </Link>
            </div>
          </div>
          <div className="on-morph on-gl on-spot">
            <div className="on-links">
              <span className="on-bubble" aria-hidden="true" />
              {LINKS.filter((l) => l.top).map((l) => {
                const act = isActive(path, l.href);
                return (
                  <Link
                    key={l.href}
                    href={l.href}
                    className={act ? 'on hl' : undefined}
                    aria-current={act ? 'page' : undefined}
                    data-k={l.href.slice(1) || 'inicio'}
                  >
                    <span className="on-tile" aria-hidden="true">
                      <Svg>{l.icon}</Svg>
                    </span>
                    <span className="on-txt">{l.label}</span>
                  </Link>
                );
              })}
            </div>
          </div>
        </div>
      </nav>

      <nav className="on-dock on-spot" aria-label="Secciones">
        {LINKS.map((l) => {
          const act = isActive(path, l.href);
          return (
            <Link
              key={l.href}
              href={l.href}
              className={`on-dk${act ? ' on' : ''}`}
              aria-label={l.label}
              aria-current={act ? 'page' : undefined}
            >
              <Svg>{l.icon}</Svg>
              <span className="on-tip">{l.label}</span>
            </Link>
          );
        })}
        <span className="on-sep" aria-hidden="true" />
        <Link className="on-dk cta" href="/agendar" aria-label="Agenda tu diagnóstico gratis">
          <Svg>{I.cal}</Svg>
          <span className="on-tip">Diagnóstico gratis</span>
        </Link>
      </nav>
    </header>
  );
}
