'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';

export type LogoSheet = {
  frames: number;
  cols: number;
  frameW: number;
  frameH: number;
  delays: number[];
  duration: number;
  firstFrameVisible: boolean;
  /** borde transparente (px) alrededor de cada fotograma en la hoja */
  pad?: number;
  /** borde derecho de la tinta (0..1) en el primer y el último fotograma */
  inkRightStart?: number;
  inkRightEnd?: number;
  /** centro vertical (0..1) del dibujo en el primer fotograma */
  restCy?: number;
};

const SHEET_URL = '/anim/logo-sheet.webp';
const SLOT_W = 96;
const FADE = 'opacity 120ms linear';
const SWAP = 'opacity .35s ease, transform .45s cubic-bezier(.2,.8,.2,1)';

/** Índice del fotograma para el instante t (búsqueda binaria sobre los tiempos acumulados). */
function frameAt(starts: number[], t: number): number {
  let lo = 0;
  let hi = starts.length - 1;
  while (lo < hi) {
    const mid = (lo + hi + 1) >> 1;
    if (starts[mid] <= t) lo = mid;
    else hi = mid - 1;
  }
  return lo;
}

/**
 * Logo del header. `compact` viene del MISMO cálculo que usa el header para cambiar de tamaño
 * (una sola fuente de verdad), así la animación arranca en el mismo instante que la transición de ancho.
 * El GIF no se usa en el navegador: se reproduce una hoja de sprites en <canvas> hacia delante o hacia atrás.
 */
/**
 * Animación por sprites (desactivada en OLIVA IA: la hoja de sprites es la del logo anterior).
 * Si se pone ANIMATE_LOGO en false, vuelve al respaldo sin animación: logo completo en reposo y la
 * flor de OLIVA IA (public/images/oliva-mark.png) con un fundido cuando el header se compacta.
 */
const ANIMATE_LOGO = false; // OLIVA IA: la animación de sprites era la del logo de Tinto

export function HeaderLogo({
  compact,
  sheet: sheetProp,
}: {
  compact: boolean;
  sheet: LogoSheet | null;
}) {
  const sheet = ANIMATE_LOGO ? sheetProp : null;
  const ratio = sheet ? sheet.frameW / sheet.frameH : 3.4;
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [canvasOn, setCanvasOn] = useState(false); // el canvas está visible (si no, se ve el logo estático)
  const [failed, setFailed] = useState(false);
  const api = useRef<{ setTarget: (c: boolean) => void } | null>(null);
  const compactRef = useRef(compact);

  useEffect(() => {
    if (!sheet) return;
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext('2d');
    if (!canvas || !ctx) return;

    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.round(SLOT_W * dpr);
    canvas.height = Math.round((SLOT_W * dpr) / ratio);
    ctx.imageSmoothingQuality = 'high';

    const starts: number[] = [];
    let acc = 0;
    for (const d of sheet.delays) {
      starts.push(acc);
      acc += d;
    }
    const duration = sheet.duration || acc;
    const pad = sheet.pad ?? 0;

    let img: HTMLImageElement | null = null;
    let ready = false;
    let t = compactRef.current && reduce ? duration : 0;
    let dir: -1 | 0 | 1 = 0;
    let shown = -1;
    let raf = 0;
    let last = 0;
    let dead = false;

    // Dibuja el fotograma actual y mezcla el siguiente según el tiempo: de ~20 fps del GIF a 60 fps fluidos.
    const draw = (force = false) => {
      const tt = Math.min(Math.max(t, 0), duration);
      const f = Math.min(frameAt(starts, tt), sheet.frames - 1);
      const changed = f !== shown;
      shown = f;
      canvas.dataset.frame = String(f);
      if (!ready || !img) return;
      if (!changed && !force && dir === 0) return;
      const frac = f + 1 < sheet.frames ? (tt - starts[f]) / sheet.delays[f] : 0;
      const put = (i: number, alpha: number) => {
        ctx.globalAlpha = alpha;
        ctx.drawImage(
          img!,
          (i % sheet.cols) * (sheet.frameW + 2 * pad) + pad,
          Math.floor(i / sheet.cols) * (sheet.frameH + 2 * pad) + pad,
          sheet.frameW,
          sheet.frameH,
          0,
          0,
          canvas.width,
          canvas.height,
        );
      };
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      put(f, 1);
      if (frac > 0.02 && dir !== 0) put(f + 1, Math.min(1, frac));
      ctx.globalAlpha = 1;
    };

    const tick = (now: number) => {
      raf = 0;
      if (dead) return;
      const dt = Math.min(now - last, 100);
      last = now;
      t += dir * dt;
      if (t >= duration) {
        t = duration;
        dir = 0;
      } else if (t <= 0) {
        t = 0;
        dir = 0;
        if (!sheet.firstFrameVisible) setCanvasOn(false); // fin de la reversa: vuelve al logo estático
      }
      draw();
      canvas.dataset.playing = dir === 0 ? 'false' : 'true';
      if (dir !== 0) raf = requestAnimationFrame(tick);
    };

    const setTarget = (isCompact: boolean) => {
      const want: -1 | 1 = isCompact ? 1 : -1;
      canvas.dataset.dir = String(want);
      if (want === 1) load(); // si aún no se precargó, empieza a bajar la hoja ya
      if (reduce) {
        t = isCompact ? duration : 0;
        dir = 0;
        setCanvasOn(sheet.firstFrameVisible || isCompact);
        draw();
        return;
      }
      if (want === 1) setCanvasOn(true);
      if ((want === 1 && t >= duration) || (want === -1 && t <= 0)) {
        dir = 0;
        if (want === -1 && !sheet.firstFrameVisible) setCanvasOn(false);
        draw();
        return;
      }
      dir = want; // continúa desde el fotograma actual (interrumpible, sin reiniciar)
      canvas.dataset.playing = 'true';
      if (!raf) {
        last = performance.now();
        raf = requestAnimationFrame(tick);
      }
    };
    api.current = { setTarget };

    const load = () => {
      if (img || dead) return;
      img = new window.Image();
      img.decoding = 'async';
      img.src = SHEET_URL;
      img
        .decode()
        .then(() => {
          if (dead) return;
          ready = true;
          draw(true);
          if (sheet.firstFrameVisible || t > 0 || dir !== 0) setCanvasOn(true);
        })
        .catch(() => {
          if (!dead) setFailed(true);
        });
    };

    // Precarga al terminar de cargar la página (cuando el navegador está libre).
    const idle = () => {
      const ric = (window as unknown as { requestIdleCallback?: (cb: () => void) => number })
        .requestIdleCallback;
      if (ric) ric(load);
      else setTimeout(load, 200);
    };
    load();
    void idle;

    canvas.dataset.dir = '0';
    canvas.dataset.frame = String(compactRef.current && reduce ? sheet.frames - 1 : 0);
    // Si ya está compacto al montar (p. ej. recarga con scroll), arranca en el estado correcto.
    if (compactRef.current) {
      t = duration;
      load();
      canvas.dataset.dir = '1';
      draw(true);
    }

    return () => {
      dead = true;
      if (raf) cancelAnimationFrame(raf);
      window.removeEventListener('load', idle);
      api.current = null;
    };
  }, [sheet, ratio]);

  // La animación sigue a `compact` (misma fuente de verdad que el ancho del header).
  const first = useRef(true);
  useEffect(() => {
    compactRef.current = compact;
    if (first.current) {
      first.current = false;
      return;
    }
    api.current?.setTarget(compact);
  }, [compact]);

  const showMark = !sheet && compact;
  // Iguala el hueco logo→menú con el hueco menú→botón: la tinta del logo no llega al borde del espacio
  // reservado (sobre todo la "t·"), y el menú termina con una flechita. 19 px = diferencia fija del menú.
  const inkInset = sheet
    ? (1 - ((compact ? sheet.inkRightEnd : sheet.inkRightStart) ?? 1)) * SLOT_W
    : 0;
  const gapFix = sheet ? Math.round(19 - inkInset) : 0;
  const useCanvas = !!sheet && !failed && canvasOn;

  return (
    <Link
      href="/"
      aria-label="OLIVA IA — inicio"
      style={{
        position: 'relative',
        display: 'block',
        flex: 'none',
        width: SLOT_W,
        aspectRatio: String(ratio),
        overflow: 'hidden',
        marginRight: gapFix,
        transition: 'margin-right .6s cubic-bezier(.2,.8,.2,1)',
        marginBlock: sheet ? Math.min(0, -(SLOT_W / ratio - 28) / 2) : 0,
      }}
    >
      <Image
        src="/images/oliva-logo.png"
        alt="OLIVA IA"
        width={793}
        height={228}
        sizes="96px"
        priority
        style={{
          width: '100%',
          height: '100%',
          objectFit: 'contain',
          display: 'block',
          transform: showMark ? 'scale(.92)' : 'scale(1)',
          transformOrigin: 'left center',
          transition: SWAP,
          opacity: useCanvas || showMark ? 0 : 1,
        }}
      />
      {/* Al bajar (header compacto) el logo completo cede su lugar a la marca "t·" */}
      <Image
        src="/images/oliva-mark.png"
        alt=""
        aria-hidden="true"
        width={512}
        height={512}
        sizes="40px"
        style={{
          position: 'absolute',
          left: 0,
          top: 0,
          height: '100%',
          width: 'auto',
          display: 'block',
          transformOrigin: 'left center',
          transform: showMark ? 'scale(1)' : 'scale(.92)',
          transition: SWAP,
          opacity: showMark ? 1 : 0,
        }}
      />
      {sheet && !failed && (
        <canvas
          ref={canvasRef}
          aria-hidden="true"
          style={{
            position: 'absolute',
            inset: 0,
            // centra ópticamente el dibujo (el recuadro del GIF es más alto que la palabra)
            transform: `translateY(${((0.5 - (sheet?.restCy ?? 0.5)) * 100).toFixed(2)}%)`,
            width: '100%',
            height: '100%',
            display: 'block',
            transition: FADE,
            opacity: useCanvas ? 1 : 0,
          }}
        />
      )}
    </Link>
  );
}
