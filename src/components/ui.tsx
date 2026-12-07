import Link from 'next/link';
import type { CSSProperties, MouseEventHandler, ReactNode } from 'react';
import { textSize, k, u } from '@/lib/u';

/* ---------- Reveal: fade + translateY al hacer scroll (lo activa MotionController) ---------- */
export function Reveal({
  children,
  className = '',
  style,
  delay,
  fill,
  variant,
}: {
  children: ReactNode;
  className?: string;
  style?: CSSProperties;
  delay?: number;
  fill?: boolean;
  variant?: 'up' | 'left' | 'right' | 'zoom';
}) {
  return (
    <div
      className={`rv${fill ? ' rv-fill' : ''}${className ? ' ' + className : ''}`}
      data-rv={variant}
      style={delay ? ({ ...style, '--rv-d': `${delay}ms` } as CSSProperties) : style}
    >
      {children}
    </div>
  );
}

/* ---------- Título fantasma (decorativo, aria-hidden) ---------- */
export function GhostTitle({
  children,
  size = 5.4,
  top = -3.6,
  align = 'center',
  style,
}: {
  children: ReactNode;
  size?: number;
  top?: number | string;
  align?: 'center' | 'left';
  style?: CSSProperties;
}) {
  return (
    <span
      aria-hidden="true"
      data-ghost=""
      className="ghost"
      style={
        {
          ...k(size),
          top: typeof top === 'number' ? u(top) : top,
          ...(align === 'center' ? { left: '50%', transform: 'translateX(-50%)' } : { left: 0 }),
          ...style,
        } as CSSProperties
      }
    >
      {children}
    </span>
  );
}

/* ---------- Título de sección V2: eyebrow en pastilla + título grande con palabra en degradado ---------- */
export function SectionTitle({
  ghost,
  title,
  sub,
  align = 'center',
  as: As = 'h2',
  style,
}: {
  ghost: string;
  title: ReactNode;
  sub?: ReactNode;
  variant?: 'a' | 'b';
  ghostSize?: number;
  ghostTop?: number;
  align?: 'center' | 'left';
  as?: 'h2' | 'h3';
  maxWidth?: number;
  style?: CSSProperties;
}) {
  return (
    <Reveal className={`v2-head${align === 'left' ? ' v2-head-l' : ''}`} style={style}>
      <span className="v2-eyebrow">{ghost}</span>
      <As className="v2-h2">{title}</As>
      {sub && <p className="v2-lead">{sub}</p>}
    </Reveal>
  );
}

/** Palabra destacada en texto degradado naranja-coral (V2). */
export const Accent = ({ children }: { children: ReactNode }) => (
  <span className="v2-acc">{children}</span>
);

/** Flecha de los botones V2. */
export const V2Arrow = () => (
  <svg
    className="v2-arrow"
    width="18"
    height="18"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2.2"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <path d="M5 12h14M13 6l6 6-6 6" />
  </svg>
);

/* ---------- Tarjeta crema ---------- */
export function CreamCard({
  children,
  soft,
  lift,
  href,
  style,
  className = '',
  reveal = true,
  delay,
}: {
  children: ReactNode;
  soft?: boolean;
  lift?: boolean;
  href?: string;
  style?: CSSProperties;
  className?: string;
  reveal?: boolean;
  delay?: number;
}) {
  const cls = `cream${soft ? ' soft' : ''}${lift ? ' lift' : ''}${className ? ' ' + className : ''}`;
  const inner = href ? (
    <Link href={href} className={cls} style={{ color: 'inherit', ...style }}>
      {children}
    </Link>
  ) : (
    <div className={cls} style={style}>
      {children}
    </div>
  );
  return reveal ? (
    <Reveal fill delay={delay}>
      {inner}
    </Reveal>
  ) : (
    inner
  );
}

/* ---------- Botón ---------- */
export function Button({
  href,
  children,
  variant = 'primary',
  strong,
  lift,
  className = '',
  style,
  type,
  onClick,
  disabled,
}: {
  href?: string;
  children: ReactNode;
  variant?: 'primary' | 'dark' | 'glass' | 'link';
  strong?: boolean;
  lift?: boolean;
  className?: string;
  style?: CSSProperties;
  type?: 'button' | 'submit';
  onClick?: MouseEventHandler<HTMLElement>;
  disabled?: boolean;
}) {
  const base =
    variant === 'link'
      ? `link-ink ${className}`
      : `btn btn-primary${variant === 'dark' ? ' btn-dark' : ''}${variant === 'glass' ? ' btn-glass' : ''}${strong ? ' btn-strong' : ''}${lift ? ' btn-lift' : ''} ${className}`;
  const st: CSSProperties =
    variant === 'dark' || variant === 'glass'
      ? { fontWeight: 600, fontSize: textSize(1.1), padding: u(1.1, 2.4), ...style }
      : (style ?? {});
  if (href) {
    return (
      <Link
        href={href}
        className={base}
        style={st}
        onClick={onClick as MouseEventHandler<HTMLAnchorElement>}
      >
        {children}
      </Link>
    );
  }
  return (
    <button
      type={type ?? 'button'}
      className={base}
      style={st}
      onClick={onClick as MouseEventHandler<HTMLButtonElement>}
      disabled={disabled}
    >
      {children}
    </button>
  );
}

/* ---------- Chip de vidrio (sobre fotos y maquetas) ---------- */
export function GlassChip({
  children,
  style,
  className = '',
}: {
  children: ReactNode;
  style?: CSSProperties;
  className?: string;
}) {
  return (
    <div className={`glass ${className}`} style={style}>
      {children}
    </div>
  );
}

/* ---------- Tarjeta de cierre V2: malla durazno, "oliva" gigante y botón naranja ---------- */
export function ClosingCard({
  title,
  accent,
  text,
  cta = 'Agenda tu diagnóstico gratis',
  href = '/agendar',
  rows,
  eyebrow = 'Diagnóstico gratis',
}: {
  title: ReactNode;
  accent?: ReactNode;
  text?: ReactNode;
  cta?: string;
  href?: string;
  rows?: boolean;
  eyebrow?: string;
}) {
  return (
    <Reveal className={`v2-close${rows ? ' v2-close-rows' : ''}`}>
      <span className="v2-mark" aria-hidden="true">
        oliva
      </span>
      <span className="v2-eyebrow">{eyebrow}</span>
      <h2 className="v2-h2">
        {title} {accent && <Accent>{accent}</Accent>}
      </h2>
      {text && <p className="v2-lead">{text}</p>}
      <Link href={href} className="v2-btn v2-btn-big">
        {cta}
        <V2Arrow />
      </Link>
    </Reveal>
  );
}

/** Banda blanca con la tarjeta de cierre (como en Producto, Soluciones y Nosotros). */
export function ClosingBand(props: Parameters<typeof ClosingCard>[0]) {
  return (
    <div
      className="cq cq-pad"
      style={{ background: '#fff', color: '#2a1d12', padding: `${u(6)} ${u(6)} 0` }}
    >
      <ClosingCard {...props} />
    </div>
  );
}
