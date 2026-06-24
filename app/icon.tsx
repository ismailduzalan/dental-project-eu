import { createFaviconImage } from '@/lib/favicon-image';

export const size = { width: 32, height: 32 };
export const contentType = 'image/png';

export default async function Icon() {
  return createFaviconImage(32);
}
