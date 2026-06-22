import Link from 'next/link';
import Image from 'next/image';
import { Phone, MapPin } from 'lucide-react';
import { CLINIC_PHONE_DISPLAY, CLINIC_PHONE_HREF, INSTAGRAM_HANDLE, INSTAGRAM_LINK, WHATSAPP_LINK } from '@/lib/whatsapp';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const quickLinks = [
    { label: 'Home', href: '#home' },
    { label: 'Services', href: '#services' },
    { label: 'About Us', href: '#about' },
    { label: 'Pricing', href: '#pricing' },
    { label: 'Contact', href: '#contact' },
  ];

  const services = [
    'Dental Implants',
    'Zirconia Crowns',
    'Porcelain Veneers',
    'Smile Design',
    'Root Canal Treatment',
    'General Dentistry',
  ];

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
                  <li key={link.href}>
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
                  <li key={service}>
                    <a href="#services" className="text-slate-400 hover:text-blue-400 transition-colors text-sm">
                      {service}
                    </a>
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
                href="https://www.google.com/maps/place/Kocatepe+Dental+Klinik+-+A%C4%9F%C4%B1z+ve+Di%C5%9F+Sa%C4%9Fl%C4%B1%C4%9F%C4%B1+Poliklini%C4%9Fi/@41.0508856,28.8973344,18z/data=!4m10!1m2!2m1!1skocatepe+di%C5%9F+klini%C4%9Fi!3m6!1s0x14cabb05feb15c29:0xc73fd80c11d04bdc!8m2!3d41.0510242!4d28.8972324!15sChZrb2NhdGVwZSBkacWfIGtsaW5pxJ9pWhgiFmtvY2F0ZXBlIGRpxZ8ga2xpbmnEn2mSAQ1kZW50YWxfY2xpbmljmgFEQ2k5RFFVbFJRVU52WkVOb2RIbGpSamx2VDJzMVFsVjZUbTVPUjJjeVRGaENOR05YVmpGaVYwcG9Xa1JDVDJSR1JSQULgAQD6AQQIABA7!16s%2Fg%2F11s0xx4nwl?entry=ttu&g_ep=EgoyMDI2MDUwMi4wIKXMDSoASAFQAw%3D%3D"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-start gap-3 text-slate-400 hover:text-blue-400 transition-colors"
              >
                <MapPin className="w-4 h-4 mt-1 text-blue-400 flex-shrink-0" />
                <p className="text-sm">Kocatepe, Kocatepe Cd. No:25/1, 34000 Bayrampaşa/İstanbul</p>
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
