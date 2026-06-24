import { getServiceProcedureJsonLd } from '@/lib/json-ld';
import type { DentalService } from '@/lib/services';

type ServiceJsonLdProps = {
  service: DentalService;
};

export default function ServiceJsonLd({ service }: ServiceJsonLdProps) {
  const jsonLd = getServiceProcedureJsonLd(service);

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
    />
  );
}
