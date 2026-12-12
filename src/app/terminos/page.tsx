import { JsonLd } from '@/components/JsonLd';
import { LegalPageView } from '@/components/LegalPage';
import { terminos } from '@/content/legal';
import { pageMetadata } from '@/lib/metadata';
import { pageStructuredData } from '@/lib/structured-data';

export const metadata = pageMetadata('/terminos');

export default function TerminosPage() {
  return (
    <>
      <JsonLd data={pageStructuredData('/terminos')} />
      <LegalPageView page={terminos} />
    </>
  );
}
