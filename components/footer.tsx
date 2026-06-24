import Link from 'next/link';
import Image from 'next/image';
import { Phone, MapPin } from 'lucide-react';
import { DENTAL_SERVICES } from '@/lib/services';
import { CLINIC_ADDRESS_LINE, CLINIC_MAPS_URL } from '@/lib/clinic-info';
import { CLINIC_PHONE_DISPLAY, CLINIC_PHONE_HREF, INSTAGRAM_HANDLE, INSTAGRAM_LINK, WHATSAPP_LINK } from '@/lib/whatsapp';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const quickLinks = [
    { label: 'Home', href: '#home' },
    { label: 'Services', href: '#services' },
    { label: 'Our Clinic', href: '#our-clinic' },
    { label: 'Medical Tourism', href: '#medical-tourism' },
    { label: 'About Us', href: '#about' },
    { label: 'Reviews', href: '#reviews' },
    { label: 'FAQ', href: '#faq' },
    { label: 'Contact', href: '#contact' },
  ];

  const services = DENTAL_SERVICES.map((service) => ({
    label: service.title,
    href: `/${service.slug}`,
  }));

  return (
    <footer className="bg-slate-900 text-slate-100">
      <div className="max-w-6xl mx-auto px-4 py-10 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8 md:gap-8 md:mb-12">
          {/* Brand */}
          <div>
            <h4 className="mb-3 flex h-8 items-center gap-2 font-semibold text-white md:mb-4 md:h-10">
              <Image
                src="/YAZISIZ_LOGO.png"
                alt="Magnahill Dental logo"
                width={40}
                height={40}
                sizes="40px"
                loading="lazy"
                className="w-10 h-10 rounded-full object-cover"
              />
              <span>Magnahill Dental</span>
            </h4>
            <p className="text-slate-400 text-sm leading-relaxed">
              Transforming smiles and building confidence through expert dental care.
            </p>
          </div>

          {/* Quick Links + Services: side by side on mobile */}
          <div className="grid grid-cols-2 gap-3 md:contents">
            <div>
              <h4 className="mb-2 flex h-8 items-center font-semibold text-white md:mb-4 md:h-10">Quick Links</h4>
              <ul className="space-y-1.5 md:space-y-2">
                {quickLinks.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="text-slate-400 hover:text-blue-400 transition-colors text-sm"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="mb-2 flex h-8 items-center font-semibold text-white md:mb-4 md:h-10">Services</h4>
              <ul className="space-y-1.5 md:space-y-2">
                {services.map((service) => (
                  <li key={service.href}>
                    <Link href={service.href} className="text-slate-400 hover:text-blue-400 transition-colors text-sm">
                      {service.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="mb-2 flex h-8 items-center font-semibold text-white md:mb-4 md:h-10">Contact Info</h4>
            <div className="space-y-2 md:space-y-3">
              <div className="flex items-start gap-3">
                <Phone className="w-4 h-4 mt-1 text-blue-400 flex-shrink-0" />
                <a href={CLINIC_PHONE_HREF} className="text-slate-400 hover:text-blue-400 transition-colors text-sm">
                  {CLINIC_PHONE_DISPLAY}
                </a>
              </div>
              <a
                href={CLINIC_MAPS_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-start gap-3 text-slate-400 hover:text-blue-400 transition-colors"
              >
                <MapPin className="w-4 h-4 mt-1 text-blue-400 flex-shrink-0" />
                <p className="text-sm">{CLINIC_ADDRESS_LINE}</p>
              </a>
              <a
                href={WHATSAPP_LINK}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-start gap-3 text-slate-400 hover:text-blue-400 transition-colors"
              >
                <Image
                  src="/whatsapp-logo.png"
                  alt="WhatsApp"
                  width={16}
                  height={16}
                  className="w-4 h-4 mt-1 rounded-sm object-cover flex-shrink-0"
                />
                <p className="text-sm">Get information via WhatsApp.</p>
              </a>
              <a
                href={INSTAGRAM_LINK}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-start gap-3 text-slate-400 hover:text-blue-400 transition-colors"
              >
                <Image
                  src="/Instagram_logo.png"
                  alt="Instagram"
                  width={16}
                  height={16}
                  className="w-4 h-4 mt-1 rounded-sm object-cover flex-shrink-0"
                />
                <p className="text-sm">@{INSTAGRAM_HANDLE}</p>
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-slate-800 pt-8">
          <p className="text-center text-sm text-slate-400 md:text-left">
            © {currentYear} Magnahill Dental Clinic. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
