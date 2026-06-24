import { getSiteJsonLd } from '@/lib/json-ld';

export default function SiteJsonLd() {
  const jsonLd = getSiteJsonLd();

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
    />
  );
}
