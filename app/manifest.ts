import type { MetadataRoute } from 'next';
import { CLINIC_NAME, CLINIC_SHORT_NAME } from '@/lib/clinic-info';
import { SITE_DESCRIPTION } from '@/lib/site-metadata';

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: CLINIC_NAME,
    short_name: CLINIC_SHORT_NAME,
    description: SITE_DESCRIPTION,
    start_url: '/',
    display: 'browser',
    background_color: '#ffffff',
    theme_color: '#2563eb',
    lang: 'en',
    icons: [
      {
        src: '/icon',
        sizes: '32x32',
        type: 'image/png',
        purpose: 'any',
      },
      {
        src: '/apple-icon',
        sizes: '180x180',
        type: 'image/png',
        purpose: 'any',
      },
    ],
  };
}
