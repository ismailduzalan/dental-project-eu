const DEV_FALLBACKS = {
  whatsappPhone: '905387721738',
  phoneDisplay: '+90 538 772 17 38',
  instagramHandle: 'magnahilldental',
} as const;

function readPublicEnv(name: string, devFallback: string): string {
  const value = process.env[name]?.trim();
  if (value) return value;

  if (process.env.NODE_ENV === 'development') {
    return devFallback;
  }

  throw new Error(
    `Missing required environment variable "${name}". Add it in .env.local (local) or your hosting dashboard (production).`,
  );
}

/** Digits only, no + or spaces — used for wa.me and tel: links. */
export const WHATSAPP_PHONE_NUMBER = readPublicEnv(
  'NEXT_PUBLIC_WHATSAPP_PHONE_NUMBER',
  DEV_FALLBACKS.whatsappPhone,
);

export const WHATSAPP_LINK = `https://wa.me/${WHATSAPP_PHONE_NUMBER}`;

export const CLINIC_PHONE_DISPLAY = readPublicEnv(
  'NEXT_PUBLIC_CLINIC_PHONE_DISPLAY',
  DEV_FALLBACKS.phoneDisplay,
);

export const CLINIC_PHONE_HREF = `tel:+${WHATSAPP_PHONE_NUMBER}`;

export const INSTAGRAM_HANDLE = readPublicEnv(
  'NEXT_PUBLIC_INSTAGRAM_HANDLE',
  DEV_FALLBACKS.instagramHandle,
);

export const INSTAGRAM_LINK = `https://www.instagram.com/${INSTAGRAM_HANDLE}/`;
