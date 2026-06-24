export const CLINIC_NAME = 'Magnahill Dental Clinic';
export const CLINIC_SHORT_NAME = 'Magnahill Dental';

export const CLINIC_ADDRESS_LINE =
  'Kocatepe, Kocatepe Cd. No:25/1, 34000 Bayrampaşa/İstanbul';

export const CLINIC_POSTAL_ADDRESS = {
  streetAddress: 'Kocatepe Cd. No:25/1',
  addressLocality: 'Bayrampaşa',
  addressRegion: 'İstanbul',
  postalCode: '34000',
  addressCountry: 'TR',
} as const;

export const CLINIC_GEO = {
  latitude: 41.0510242,
  longitude: 28.8972324,
} as const;

export const CLINIC_MAPS_URL =
  'https://www.google.com/maps/place/Kocatepe+Dental+Klinik+-+A%C4%9F%C4%B1z+ve+Di%C5%9F+Sa%C4%9Fl%C4%B1%C4%9F%C4%B1+Poliklini%C4%9Fi/@41.0508856,28.8973344,18z/data=!4m10!1m2!2m1!1skocatepe+di%C5%9F+klini%C4%9Fi!3m6!1s0x14cabb05feb15c29:0xc73fd80c11d04bdc!8m2!3d41.0510242!4d28.8972324!15sChZrb2NhdGVwZSBkacWfIGtsaW5pxJ9pWhgiFmtvY2F0ZXBlIGRpxZ8ga2xpbmnEn2mSAQ1kZW50YWxfY2xpbmljmgFEQ2k5RFFVbFJRVU52WkVOb2RIbGpSamx2VDJzMVFsVjZUbTVPUjJjeVRGaENOR05YVmpGaVYwcG9Xa1JDVDJSR1JSQULgAQD6AQQIABA7!16s%2Fg%2F11s0xx4nwl?entry=ttu';

/** Google Maps iframe embed — no API key required */
export const CLINIC_MAPS_EMBED_URL = `https://maps.google.com/maps?q=${CLINIC_GEO.latitude},${CLINIC_GEO.longitude}&hl=en&z=16&output=embed`;

export const CLINIC_OPENING_HOURS = [
  {
    dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'] as const,
    opens: '09:00',
    closes: '21:00',
  },
  {
    dayOfWeek: ['Saturday'] as const,
    opens: '09:00',
    closes: '20:00',
  },
] as const;

export const CLINIC_HOURS_DISPLAY = 'Monday - Friday: 9am - 9pm\nSaturday: 9am - 8pm';

export function getSiteUrl(): string {
  const fromEnv = process.env.NEXT_PUBLIC_SITE_URL?.trim().replace(/\/$/, '');
  if (fromEnv) return fromEnv;
  if (process.env.VERCEL_URL) return `https://${process.env.VERCEL_URL}`;
  return 'http://localhost:3000';
}
