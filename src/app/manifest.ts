import type { MetadataRoute } from 'next';
import { absoluteUrl } from '@/lib/site-url';
export default function manifest(): MetadataRoute.Manifest {
  return {
    id: absoluteUrl('/'),
    name: 'OLIVA IA',
    short_name: 'OLIVA IA',
    lang: 'es-CO',
    description: 'Implementación y automatización con IA para tu negocio.',
    start_url: absoluteUrl('/'),
    scope: absoluteUrl('/'),
    display: 'browser',
    background_color: '#fff4e6',
    theme_color: '#fff4e6',
    icons: [192, 512].map((size) => ({
      src: absoluteUrl(`/icons/icon-${size}.png`),
      sizes: `${size}x${size}`,
      type: 'image/png',
      purpose: 'any',
    })),
  };
}
