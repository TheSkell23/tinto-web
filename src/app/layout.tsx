import { MotionEnhancements } from '@/components/MotionEnhancements';
import { OfflineSupport } from '@/components/OfflineSupport';
import { JsonLd } from '@/components/JsonLd';
import { globalStructuredData } from '@/lib/structured-data';
import type { Metadata, Viewport } from 'next';
import { pageMetadata } from '@/lib/metadata';
import { siteUrl } from '@/lib/site-url';
import { Plus_Jakarta_Sans } from 'next/font/google';
import Script from 'next/script';
import type { ReactNode } from 'react';
import { Footer } from '@/components/Footer';
import { OlivaNav } from '@/components/OlivaNav';
import { MotionController } from '@/components/MotionController';
import { RegisterSW } from '@/components/RegisterSW';
import { ScrollProgress } from '@/components/ScrollProgress';
import { ScrollSections } from '@/components/ScrollSections';
import './globals.css';
import './mobile.css';
import '../../public/error-state.css';
import './motion.css';
import './scroll-snap.css';

/** Analítica sin cookies (Plausible). Solo se carga si NEXT_PUBLIC_PLAUSIBLE_DOMAIN está definida. */
const plausibleDomain = process.env.NEXT_PUBLIC_PLAUSIBLE_DOMAIN?.trim();

const jakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800'],
  display: 'swap',
  variable: '--font-jakarta',
});

export const metadata: Metadata = {
  ...pageMetadata('/'),
  metadataBase: new URL(siteUrl),
  title: {
    default: 'Implementación y automatización con IA | OLIVA IA',
    template: '%s | OLIVA IA',
  },
  applicationName: 'OLIVA IA',
};

export const viewport: Viewport = {
  themeColor: '#fff4e6',
  colorScheme: 'light',
  width: 'device-width',
  initialScale: 1,
  minimumScale: 1,
  maximumScale: 1,
  userScalable: false,
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="es" className={jakarta.variable}>
      <body>
        <JsonLd data={globalStructuredData} />
        <a
          href="#contenido"
          style={{
            position: 'fixed',
            left: 12,
            top: -60,
            zIndex: 100,
            background: '#2a1d12',
            color: '#fff',
            padding: '10px 16px',
            borderRadius: 99,
          }}
          className="skip-link"
        >
          Saltar al contenido
        </a>
        {/* El header fijo va FUERA de cualquier contenedor con container-type */}
        <ScrollProgress />
        <OlivaNav />
        <MotionController />
        <MotionEnhancements />
        <RegisterSW />
        <ScrollSections />
        <main id="contenido">{children}</main>
        <Footer />
        <OfflineSupport />
        {plausibleDomain ? (
          <Script
            src="https://plausible.io/js/script.js"
            data-domain={plausibleDomain}
            strategy="afterInteractive"
          />
        ) : null}
      </body>
    </html>
  );
}
