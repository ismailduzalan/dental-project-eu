import { ImageResponse } from 'next/og';
import { readFile } from 'node:fs/promises';
import { join } from 'node:path';
import { CLINIC_NAME } from '@/lib/clinic-info';

export const alt = `${CLINIC_NAME} - Expert Dental Care in Istanbul`;
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default async function Image() {
  const [background, logo] = await Promise.all([
    readFile(join(process.cwd(), 'public/hero-dental-family.jpg')),
    readFile(join(process.cwd(), 'public/YAZISIZ_LOGO.png')),
  ]);

  const backgroundSrc = `data:image/jpeg;base64,${background.toString('base64')}`;
  const logoSrc = `data:image/png;base64,${logo.toString('base64')}`;

  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          position: 'relative',
          fontFamily: 'sans-serif',
        }}
      >
        <img
          src={backgroundSrc}
          alt=""
          style={{
            position: 'absolute',
            width: '100%',
            height: '100%',
            objectFit: 'cover',
          }}
        />
        <div
          style={{
            position: 'absolute',
            inset: 0,
            background:
              'linear-gradient(135deg, rgba(15,23,42,0.85) 0%, rgba(15,23,42,0.5) 45%, rgba(15,23,42,0.8) 100%)',
          }}
        />
        <div
          style={{
            position: 'relative',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
            width: '100%',
            height: '100%',
            padding: '56px 64px',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 28 }}>
            <img
              src={logoSrc}
              alt=""
              width={96}
              height={96}
              style={{ objectFit: 'contain' }}
            />
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              <div
                style={{
                  fontSize: 54,
                  fontWeight: 800,
                  color: 'white',
                  letterSpacing: '-0.02em',
                  lineHeight: 1.05,
                }}
              >
                MAGNAHILL DENTAL
              </div>
              <div
                style={{
                  fontSize: 30,
                  fontWeight: 600,
                  color: 'rgba(255,255,255,0.92)',
                }}
              >
                Expert Dental Care
              </div>
            </div>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
            <div
              style={{
                fontSize: 32,
                color: 'rgba(255,255,255,0.95)',
                maxWidth: 920,
                lineHeight: 1.35,
              }}
            >
              Implants · Zirconia Crowns · Smile Design · Medical Tourism
            </div>
            <div
              style={{
                display: 'flex',
                fontSize: 24,
                fontWeight: 600,
                color: 'white',
                background: 'rgba(255,255,255,0.16)',
                padding: '12px 24px',
                borderRadius: 999,
              }}
            >
              İstanbul, Türkiye
            </div>
          </div>
        </div>
      </div>
    ),
    { ...size },
  );
}
