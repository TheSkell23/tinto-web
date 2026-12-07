import Link from 'next/link';
import { footerCols, site } from '@/content/site';
import { V2Arrow } from './ui';
import './V2Pages.css';

const socials = [
  {
    label: 'Instagram',
    href: '#',
    svg: (
      <>
        <defs>
          <linearGradient id="igF" x1="0" y1="1" x2="1" y2="0">
            <stop offset="0" stopColor="#f9a13a" />
            <stop offset=".5" stopColor="#e1306c" />
            <stop offset="1" stopColor="#833ab4" />
          </linearGradient>
        </defs>
        <rect
          x="3"
          y="3"
          width="18"
          height="18"
          rx="5"
          fill="none"
          stroke="url(#igF)"
          strokeWidth="2"
        />
        <circle cx="12" cy="12" r="4" fill="none" stroke="url(#igF)" strokeWidth="2" />
        <circle cx="17.5" cy="6.5" r="1.2" fill="#e1306c" />
      </>
    ),
  },
  {
    label: 'LinkedIn',
    href: '#',
    svg: (
      <path
        fill="#0a66c2"
        d="M4 9h3.5v11H4zM5.75 3.5a2 2 0 110 4 2 2 0 010-4zM10 9h3.3v1.5c.5-.9 1.7-1.8 3.4-1.8 3.5 0 4.1 2.3 4.1 5.3V20h-3.5v-5.2c0-1.2 0-2.8-1.7-2.8s-2 1.3-2 2.7V20H10z"
      />
    ),
  },
  {
    label: 'YouTube',
    href: '#',
    svg: (
      <>
        <rect x="2" y="5" width="20" height="14" rx="4" fill="#ff0000" />
        <path d="M10 9l5 3-5 3z" fill="#fff" />
      </>
    ),
  },
];

const cols = [footerCols.producto, footerCols.explorar] as const;

/** Pie V2: tarjeta de malla durazno con "oliva" gigante de fondo, CTA, columnas de enlaces en vidrio y redes. */
export function Footer() {
  return (
    <footer className="v2f">
      <div className="v2f-card rv">
        <span className="v2f-mark" aria-hidden="true">
          oliva
        </span>
        <div className="v2f-top">
          <div className="v2f-head">
            <span className="v2-eyebrow">OLIVA IA</span>
            <p className="v2f-title">
              Tu aliado para <span className="v2-acc">automatizar con IA</span>
            </p>
          </div>
          <div className="v2f-cta">
            <Link href="/contacto" className="v2-btn v2-btn-big">
              Contactar
              <V2Arrow />
            </Link>
            <Link href="/agendar" className="v2-btn v2-btn-w v2-btn-big">
              Diagnóstico gratis
            </Link>
          </div>
        </div>

        <nav className="v2f-cols" aria-label="Pie de página">
          {cols.map((c) => (
            <div key={c.title} className="v2f-col">
              <Link href={c.href} className="v2f-col-t">
                {c.title}
              </Link>
              <ul>
                {c.links.map((l) => (
                  <li key={l.label}>
                    <Link href={l.href}>{l.label}</Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
          <div className="v2f-col v2f-social">
            <Link href={footerCols.conocenos.href} className="v2f-col-t">
              {footerCols.conocenos.title}
            </Link>
            <p>
              {site.email}
              <br />
              {site.hours}
            </p>
            <div className="v2f-socs">
              {socials.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={s.label}
                  className="foot-soc"
                >
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    {s.svg}
                  </svg>
                </a>
              ))}
            </div>
          </div>
        </nav>

        <div className="v2f-legal">
          <span>{site.copyright}</span>
          <div>
            <a href="#">Términos del servicio</a>
            <a href="#">Política de privacidad</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
