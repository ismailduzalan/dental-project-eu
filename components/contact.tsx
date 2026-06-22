import { Card, CardContent } from '@/components/ui/card';
import { Phone, MapPin, Clock } from 'lucide-react';
import { CLINIC_PHONE_DISPLAY, CLINIC_PHONE_HREF } from '@/lib/whatsapp';

export default function Contact() {
  const contactInfo = [
    {
      icon: Phone,
      title: 'Phone',
      content: CLINIC_PHONE_DISPLAY,
      href: CLINIC_PHONE_HREF,
    },
    {
      icon: MapPin,
      title: 'Address',
      content: 'Kocatepe, Kocatepe Cd. No:25/1, 34000 Bayrampaşa/İstanbul',
      href: 'https://www.google.com/maps/place/Kocatepe+Dental+Klinik+-+A%C4%9F%C4%B1z+ve+Di%C5%9F+Sa%C4%9Fl%C4%B1%C4%9F%C4%B1+Poliklini%C4%9Fi/@41.0508856,28.8973344,18z/data=!4m10!1m2!2m1!1skocatepe+di%C5%9F+klini%C4%9Fi!3m6!1s0x14cabb05feb15c29:0xc73fd80c11d04bdc!8m2!3d41.0510242!4d28.8972324!15sChZrb2NhdGVwZSBkacWfIGtsaW5pxJ9pWhgiFmtvY2F0ZXBlIGRpxZ8ga2xpbmnEn2mSAQ1kZW50YWxfY2xpbmljmgFEQ2k5RFFVbFJRVU52WkVOb2RIbGpSamx2VDJzMVFsVjZUbTVPUjJjeVRGaENOR05YVmpGaVYwcG9Xa1JDVDJSR1JSQULgAQD6AQQIABA7!16s%2Fg%2F11s0xx4nwl?entry=ttu&g_ep=EgoyMDI2MDUwMi4wIKXMDSoASAFQAw%3D%3D',
    },
    {
      icon: Clock,
      title: 'Hours',
      content: 'Monday - Friday: 9am - 9pm\nSaturday: 9am - 8pm',
    },
  ];

  return (
    <section id="contact" className="py-[50px] px-4 bg-slate-50">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-4">Get in Touch</h2>
          
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-12">
          {contactInfo.map((info, index) => {
            const Icon = info.icon;
            const isAddressCard = info.title === 'Address';
            const isPhoneCard = info.title === 'Phone';
            const isHoursCard = info.title === 'Hours';
            const isHighlightedCard = isAddressCard || isPhoneCard || isHoursCard;
            return (
              <a
                key={index}
                href={info.href}
                target="_blank"
                rel="noopener noreferrer"
                className={!info.href ? 'pointer-events-none' : undefined}
              >
                <Card
                  className={`border-slate-200 relative overflow-hidden h-full transition-all ${
                    info.href ? 'hover:shadow-md cursor-pointer' : ''
                  }`}
                >
                  {isAddressCard ? (
                    <>
                      <div
                        className="absolute inset-0"
                        style={{
                          backgroundImage:
                            "linear-gradient(rgba(255,255,255,0.82), rgba(255,255,255,0.82)), url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='240' height='240' viewBox='0 0 240 240'%3E%3Crect width='240' height='240' fill='%23dbeafe'/%3E%3Cg stroke='%2393c5fd' stroke-width='2' opacity='0.85'%3E%3Cpath d='M0 40H240M0 80H240M0 120H240M0 160H240M0 200H240'/%3E%3Cpath d='M40 0V240M80 0V240M120 0V240M160 0V240M200 0V240'/%3E%3C/g%3E%3Cg stroke='%2360a5fa' stroke-width='4' opacity='0.7'%3E%3Cpath d='M0 30L240 150'/%3E%3Cpath d='M20 240L200 0'/%3E%3C/g%3E%3Cg fill='%232563eb' opacity='0.55'%3E%3Ccircle cx='120' cy='120' r='14'/%3E%3C/g%3E%3C/svg%3E\")",
                          backgroundSize: 'cover',
                          backgroundPosition: 'center',
                        }}
                      />
                      <div className="absolute inset-0 bg-blue-100/20" />
                    </>
                  ) : null}
                  <CardContent className={`pt-6 relative z-10 ${isHighlightedCard ? 'text-center' : ''}`}>
                    <Icon className={`${isHighlightedCard ? 'w-12 h-12 mx-auto' : 'w-8 h-8'} text-blue-600 mb-4`} />
                    <h3 className={`${isHighlightedCard ? 'text-2xl' : 'text-base'} font-semibold text-slate-900 mb-2`}>
                      {info.title}
                    </h3>
                    <p
                      className={`whitespace-pre-line transition-colors ${
                        isHoursCard
                          ? 'text-slate-800 font-semibold'
                          : 'text-slate-600 hover:text-blue-600'
                      }`}
                    >
                      {info.content}
                    </p>
                  </CardContent>
                </Card>
              </a>
            );
          })}
        </div>

      </div>
    </section>
  );
}
