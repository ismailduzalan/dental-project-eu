import { readFile } from 'node:fs/promises';
import { join } from 'node:path';
import { ImageResponse } from 'next/og';

let cachedLogoDataUrl: string | null = null;

async function getLogoDataUrl(): Promise<string> {
  if (!cachedLogoDataUrl) {
    const logo = await readFile(join(process.cwd(), 'public/YAZISIZ_LOGO.png'));
    cachedLogoDataUrl = `data:image/png;base64,${logo.toString('base64')}`;
  }

  return cachedLogoDataUrl;
}

export async function createFaviconImage(size: number) {
  const logoSrc = await getLogoDataUrl();
  const padding = Math.max(4, Math.round(size * 0.12));
  const logoSize = size - padding * 2;
  const borderRadius = Math.max(6, Math.round(size * 0.2));

  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          background: 'linear-gradient(135deg, #1d4ed8 0%, #0891b2 100%)',
          borderRadius,
        }}
      >
        <img
          src={logoSrc}
          alt=""
          width={logoSize}
          height={logoSize}
          style={{ objectFit: 'contain' }}
        />
      </div>
    ),
    { width: size, height: size },
  );
}
