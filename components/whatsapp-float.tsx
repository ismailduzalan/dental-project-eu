import { WHATSAPP_LINK } from '@/lib/whatsapp';

export default function WhatsAppFloat() {
  return (
    <div className="fixed bottom-6 right-6 z-50 group">
      <a
        href={WHATSAPP_LINK}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="WhatsApp ile iletisime gec"
        className="flex h-14 w-14 items-center justify-center overflow-hidden rounded-full bg-[#25D366] text-white shadow-lg transition-all duration-300 hover:scale-110 hover:shadow-[0_12px_30px_rgba(37,211,102,0.45)]"
      >
        <img
          src="/whatsapp-logo.png"
          alt=""
          aria-hidden
          className="h-full w-full object-cover"
        />
      </a>

      <span className="pointer-events-none absolute right-[calc(100%+12px)] top-1/2 -translate-y-1/2 whitespace-nowrap rounded-lg bg-slate-900 px-3 py-2 text-sm font-medium text-white opacity-0 shadow-lg transition-opacity duration-200 group-hover:opacity-100">
        Get in touch and get information.
      </span>
    </div>
  );
}
