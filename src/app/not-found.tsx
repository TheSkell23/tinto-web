import type { Metadata } from 'next';
import Link from 'next/link';
import { V2Arrow } from '@/components/ui';
import { StatusPage } from '@/components/StatusPage';
import { notFoundPage } from '@/content/estado';

export const metadata: Metadata = {
  title: 'Página no encontrada',
  robots: { index: false, follow: false },
};

/** Se muestra al entrar a una ruta que no existe (responde con estado 404). */
export default function NotFound() {
  return (
    <StatusPage
      ghost={notFoundPage.ghost}
      title={notFoundPage.title}
      accent={notFoundPage.accent}
      text={notFoundPage.text}
    >
      <Link href={notFoundPage.primary.href} className="v2-btn">
        {notFoundPage.primary.label}
        <V2Arrow />
      </Link>
      <Link href={notFoundPage.secondary.href} className="v2-btn v2-btn-w">
        {notFoundPage.secondary.label.replace(/\s*→\s*$/, '')}
      </Link>
    </StatusPage>
  );
}
