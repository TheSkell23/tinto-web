import type { ReactNode } from 'react';
import { Accent } from './ui';

/** Estructura común V2 de las páginas de estado (404 y sin conexión): malla durazno a pantalla completa. */
export function StatusPage({
  ghost,
  title,
  accent,
  text,
  children,
}: {
  ghost: string;
  title: string;
  accent: string;
  text: string;
  children: ReactNode;
}) {
  return (
    <div className="v2-status">
      <span className="v2-mark" aria-hidden="true">
        oliva
      </span>
      <span className="v2-status-glow" aria-hidden="true" />
      <div className="v2-status-in">
        <span className="v2-eyebrow">{ghost}</span>
        <h1 className="v2-status-title">
          {title} <Accent>{accent}</Accent>
        </h1>
        <p className="v2-lead">{text}</p>
        <div className="v2-status-actions">{children}</div>
      </div>
    </div>
  );
}
