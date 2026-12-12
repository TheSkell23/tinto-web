'use client';

import { useEffect } from 'react';

/** Mismas secciones que alinea src/app/scroll-snap.css en táctil. */
const SECTIONS =
  '.page-in > section, .page-in > div > section, .page-in > div > .hs-steps-pin, .page-in > div > .v2-close, .page-in > div > div.v2-sec';
const EDGE = 4; // px de tolerancia para "estoy en el borde"
const LOCK_MS = 700; // pausa mínima tras un salto (lo que dura el desplazamiento suave)
const GESTURE_GAP_MS = 220; // sin eventos de rueda por este tiempo = terminó el gesto (y su inercia)
const TALL = 0.2; // una sección es "alta" si sobra más del 20% de la pantalla (si sobra menos, se salta entera)
const STEP = 0.85; // dentro de una sección alta, cada gesto avanza este tanto de pantalla (deja ver un poco de lo anterior)

/**
 * Scroll por secciones con mouse, trackpad y teclado (Av Pág, Re Pág, espacio).
 * Cada gesto lleva a la sección siguiente/anterior. Las secciones más altas que la pantalla se
 * recorren por tramos (un gesto = casi una pantalla) hasta su borde, y luego se salta a la siguiente:
 * el scroll nunca queda libre.
 * En pantallas táctiles no hace nada: ahí manda el CSS scroll-snap.
 */
export function ScrollSections() {
  useEffect(() => {
    if (!matchMedia('(hover: hover) and (pointer: fine)').matches) return;
    const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
    let lockedUntil = 0;
    // Un salto por gesto: la inercia del trackpad sigue mandando eventos 1–2 s; se ignoran
    // hasta que paran, para no saltarse secciones.
    let lastWheel = 0;
    let gestureUsed = false;

    /** ¿El gesto ocurre sobre algo con scroll vertical propio (chat, listas) que aún puede moverse? */
    const innerScroller = (t: EventTarget | null, dir: number) => {
      for (let n = t instanceof Element ? t : null; n && n !== document.body; n = n.parentElement) {
        const cs = getComputedStyle(n);
        if (/(auto|scroll)/.test(cs.overflowY) && n.scrollHeight > n.clientHeight + 1) {
          const atEnd =
            dir > 0 ? n.scrollTop + n.clientHeight >= n.scrollHeight - 1 : n.scrollTop <= 0;
          if (!atEnd) return true;
        }
      }
      return false;
    };

    /** Calcula a dónde ir: inicio de la sección vecina o, dentro de una sección alta, el siguiente tramo. */
    const targetTop = (dir: number): number | null => {
      const vh = window.innerHeight;
      const els = Array.from(document.querySelectorAll<HTMLElement>(SECTIONS));
      if (!els.length) return null;
      const rects = els.map((el) => el.getBoundingClientRect());
      const tall = (r: DOMRect) => r.height > vh * (1 + TALL);
      // sección actual: la que cubre la parte de arriba de la pantalla
      let i = rects.findIndex((r) => r.top <= EDGE && r.bottom > EDGE);
      if (i < 0) {
        const next = rects.findIndex((r) => r.top > EDGE);
        i = next < 0 ? rects.length - 1 : next - 1;
      }
      const cur = rects[i];
      // dentro de una sección alta: avanzar por tramos hasta su borde (nunca scroll libre)
      if (cur && tall(cur)) {
        const leftDown = cur.bottom - vh; // lo que falta por ver hacia abajo
        const leftUp = -cur.top; // lo que falta por ver hacia arriba
        if (dir > 0 && leftDown > EDGE) return window.scrollY + Math.min(leftDown, vh * STEP);
        if (dir < 0 && leftUp > EDGE) return window.scrollY - Math.min(leftUp, vh * STEP);
      }
      const t = i + dir;
      const max = document.documentElement.scrollHeight - vh;
      if (t < 0) return 0;
      if (t >= els.length) return max; // después de la última sección: el pie de página
      const r = rects[t];
      // al subir a una sección alta se llega a su final, no a su inicio
      const top = window.scrollY + (dir < 0 && tall(r) ? r.bottom - vh : r.top);
      return Math.min(max, Math.max(0, top));
    };

    /** Salta a la sección siguiente/anterior. Devuelve true si saltó (o si sigue el salto anterior). */
    const go = (dir: number, e: Event): boolean => {
      const now = performance.now();
      if (now < lockedUntil) {
        e.preventDefault();
        return true;
      }
      const top = targetTop(dir);
      if (top === null || Math.abs(top - window.scrollY) < EDGE) return false;
      e.preventDefault();
      lockedUntil = now + LOCK_MS;
      window.scrollTo({ top, behavior: reduce ? 'auto' : 'smooth' });
      return true;
    };

    const onWheel = (e: WheelEvent) => {
      if (e.ctrlKey || e.deltaY === 0 || Math.abs(e.deltaY) < Math.abs(e.deltaX)) return;
      const now = performance.now();
      if (now - lastWheel > GESTURE_GAP_MS) gestureUsed = false;
      lastWheel = now;
      if (gestureUsed) {
        e.preventDefault();
        return;
      }
      const dir = Math.sign(e.deltaY);
      if (innerScroller(e.target, dir)) return;
      if (go(dir, e)) gestureUsed = true;
    };

    const onKey = (e: KeyboardEvent) => {
      if (e.defaultPrevented || e.altKey || e.ctrlKey || e.metaKey) return;
      const t = e.target as HTMLElement | null;
      if (t?.closest('input, textarea, select, button, a, [contenteditable], [role="slider"]')) return;
      const dir =
        e.key === 'PageDown' || (e.key === ' ' && !e.shiftKey)
          ? 1
          : e.key === 'PageUp' || (e.key === ' ' && e.shiftKey)
            ? -1
            : 0;
      if (!dir || innerScroller(t, dir)) return;
      go(dir, e);
    };

    window.addEventListener('wheel', onWheel, { passive: false });
    window.addEventListener('keydown', onKey);
    return () => {
      window.removeEventListener('wheel', onWheel);
      window.removeEventListener('keydown', onKey);
    };
  }, []);
  return null;
}
