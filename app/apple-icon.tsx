import { createFaviconImage } from '@/lib/favicon-image';

export const size = { width: 180, height: 180 };
export const contentType = 'image/png';

export default async function AppleIcon() {
  return createFaviconImage(180);
}
