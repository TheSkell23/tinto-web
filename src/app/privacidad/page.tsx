import { JsonLd } from '@/components/JsonLd';
import { LegalPageView } from '@/components/LegalPage';
import { privacidad } from '@/content/legal';
import { pageMetadata } from '@/lib/metadata';
import { pageStructuredData } from '@/lib/structured-data';

export const metadata = pageMetadata('/privacidad');

export default function PrivacidadPage() {
  return (
    <>
      <JsonLd data={pageStructuredData('/privacidad')} />
      <LegalPageView page={privacidad} />
    </>
  );
}
