const PUBLIC_DEFAULTS = {
  whatsappPhone: '905387721738',
  phoneDisplay: '+90 538 772 17 38',
  instagramHandle: 'magnahilldental',
} as const;

function readPublicEnv(
  directValue: string | undefined,
  fallback: string,
): string {
  const value = directValue?.trim();
  return value || fallback;
}

/** Digits only, no + or spaces — used for wa.me and tel: links. */
export const WHATSAPP_PHONE_NUMBER = readPublicEnv(
  process.env.NEXT_PUBLIC_WHATSAPP_PHONE_NUMBER,
  PUBLIC_DEFAULTS.whatsappPhone,
);

export const WHATSAPP_LINK = `https://wa.me/${WHATSAPP_PHONE_NUMBER}`;

export const CLINIC_PHONE_DISPLAY = readPublicEnv(
  process.env.NEXT_PUBLIC_CLINIC_PHONE_DISPLAY,
  PUBLIC_DEFAULTS.phoneDisplay,
);

export const CLINIC_PHONE_HREF = `tel:+${WHATSAPP_PHONE_NUMBER}`;

export const INSTAGRAM_HANDLE = readPublicEnv(
  process.env.NEXT_PUBLIC_INSTAGRAM_HANDLE,
  PUBLIC_DEFAULTS.instagramHandle,
);

export const INSTAGRAM_LINK = `https://www.instagram.com/${INSTAGRAM_HANDLE}/`;
