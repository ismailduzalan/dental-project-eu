'use client';

import Image from 'next/image';
import { useState } from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Crown, Sparkles, Shield, Smile, Activity, Gem, Users } from 'lucide-react';
import { WHATSAPP_LINK } from '@/lib/whatsapp';

const servicesWithPricing = [
  {
    icon: Crown,
    imageSrc: '/dentalimplantlogo.png',
    cardBackgroundSrc: '/implant3.jpeg',
    title: 'Dental Implants',
    description: 'Transform your smile with advanced dental implants that look and feel natural. Each implant is planned to match your jaw structure for long-lasting comfort and durability.',
    priceOptions: [
      { label: 'Turkish Dental Implant', price: '190 €' },
      { label: 'Swiss or Korean Dental Implant (Osstem)', price: '280 €' },
      { label: 'German Dental Implant (Astra)', price: '500 €' },
    ],
    priceNote: 'The cost approved for your planned treatment is fixed; no additional fees or hidden costs will be applied throughout the process.',
    color: 'from-blue-500 to-blue-600',
  },
  {
    icon: Sparkles,
    imageSrc: '/zirkonyumlogo.png',
    cardBackgroundSrc: '/card_zirconium.png',
    title: 'Zirconium Crown',
    description: 'Choose premium zirconia crowns for a strong, natural-looking restoration. They are stain-resistant, biocompatible, and ideal for visible teeth that need both beauty and durability.',
    priceOptions: [
      { label: '', price: '190 €' },
    ],
    priceNote: 'The cost approved for your planned treatment is fixed; no additional fees or hidden costs will be applied throughout the process.',
    color: 'from-cyan-500 to-cyan-600',
  },
  {
    icon: Gem,
    imageSrc: '/porselenlogo.png',
    cardBackgroundSrc: '/porselenn.jpeg',
    title: 'Porcelain Crown',
    description: 'Get a brighter, more balanced smile with custom porcelain veneers. These ultra-thin restorations correct chips, gaps, and discoloration while keeping a natural appearance.',
    priceOptions: [
      { label: '', price: '150 €' },
    ],
    priceNote: 'The cost approved for your planned treatment is fixed; no additional fees or hidden costs will be applied throughout the process.',
    color: 'from-purple-500 to-purple-600',
  },
  {
    icon: Smile,
    imageSrc: '/gulustasarimi2.png',
    cardBackgroundSrc: '/laminatee.png',
    title: 'Laminate Crown',
    description: 'We redesign the shape, color, and alignment of your teeth with minimal intervention. Achieve a natural and lasting whiteness with ultra-thin porcelain veneers that preserve your natural tooth structure.',
    priceOptions: [
      { label: '', price: '290 €' },
    ],
    priceNote: 'The cost approved for your planned treatment is fixed; no additional fees or hidden costs will be applied throughout the process.',
    color: 'from-pink-500 to-pink-600',
  },
  {
    icon: Shield,
    imageSrc: '/DentalFilling.png',
    cardBackgroundSrc: '/frfr.jpeg',
    title: 'Dental Filling',
    description: 'Restore decayed or damaged teeth with aesthetic, durable dental fillings that preserve your natural structure and prevent further problems.',
    priceOptions: [
      { label: '', price: '90 €' },
    ],
    priceNote: 'The cost approved for your planned treatment is fixed; no additional fees or hidden costs will be applied throughout the process.',
    color: 'from-emerald-500 to-teal-600',
  },
  {
    icon: Activity,
    imageSrc: '/rootkanallogo.png',
    cardBackgroundSrc: '/rootcanal_card.jpg',
    title: 'Root Canal Treatment',
    description: 'Save your natural tooth with modern and comfortable root canal treatment. We clean and seal the canals precisely to stop infection and protect your tooth for years.',
    priceOptions: [
      { label: '', price: '190 €' },
      
    ],
    priceNote: 'The cost approved for your planned treatment is fixed; no additional fees or hidden costs will be applied throughout the process.',
    color: 'from-orange-500 to-orange-600',
  },
  {
    icon: Users,
    imageSrc: '/FULLPROTEZ.png',
    cardBackgroundSrc: '/protez.jpg',
    title: 'Complete Dentures',
    description: 'Restore comfort and confidence with custom complete dentures made for your mouth. Digital scanning improves fit, stability, and natural appearance for everyday use.',
    priceOptions: [
      { label: 'Single Arch Pricing', price: '750 €' },
      
    ],
    priceNote: 'The cost approved for your planned treatment is fixed; no additional fees or hidden costs will be applied throughout the process.',
    color: 'from-indigo-500 to-indigo-600',
  },
  {
    icon: Sparkles,
    imageSrc: '/parlatma.png',
    cardBackgroundSrc: '/whitening.jpeg',
    title: 'Teeth Whitening',
    description: 'We help you achieve a cleaner and whiter appearance in a short time by removing deep stains. Professional dental scaling is included.',
    priceOptions: [
      { label: 'All teeth', price: '190 €' },
      
    ],
    priceNote: 'The cost approved for your planned treatment is fixed; no additional fees or hidden costs will be applied throughout the process.',
    color: 'from-teal-500 to-cyan-600',
  },
];

export default function ServicesPricing() {
  const [touchedCard, setTouchedCard] = useState<number | null>(null);

  return (
    <section id="services" className="py-[50px] px-4 relative overflow-hidden">
      {/* Background Image with Overlay */}
      <div 
        className="absolute inset-0 z-0"
        style={{
          backgroundImage: 'url(/services-bg.jpg)',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundAttachment: 'fixed',
        }}
      >
        <div className="absolute inset-0 bg-white/95"></div>
      </div>

      <div className="max-w-[90rem] mx-auto relative z-10">
        <div className="text-center mb-16">
          <h2 className="inline-block text-5xl md:text-6xl font-bold mb-4 text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-cyan-600 transition-all duration-300 hover:scale-[1.03] hover:drop-shadow-[0_10px_28px_rgba(14,116,144,0.35)]">
            Operations & Pricing
          </h2>
          <p className="text-xl md:text-2xl text-slate-600 max-w-6xl mx-auto">
            <span className="block">
              The prices quoted are <strong>all-inclusive</strong>. There will be no price increases or additional charges later.
            </span>
            <span className="block text-blue-900">
              Payment can be made at the clinic on the day of your appointment; no prepayment is required.
            </span>
          </p>
        </div>

        {/* Services List */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {servicesWithPricing.map((service, index) => {
            const Icon = service.icon;
            const isTouched = touchedCard === index;
            return (
              <div
                key={index}
                className="group relative h-full"
                onTouchStart={() => setTouchedCard(index)}
                onTouchEnd={() => setTouchedCard(null)}
                onTouchCancel={() => setTouchedCard(null)}
              >
                <Card className="relative h-full border-slate-200 shadow-md hover:shadow-xl transition-all duration-300 overflow-hidden">
                  {service.cardBackgroundSrc ? (
                    <div
                      className="absolute inset-0 bg-cover bg-center opacity-30"
                      style={{ backgroundImage: `url(${service.cardBackgroundSrc})` }}
                    />
                  ) : null}
                  <div className={`absolute top-0 left-0 w-1 h-full bg-gradient-to-b ${service.color} z-10`}></div>
                  
                  <CardContent className="relative z-10 p-3 md:p-6">
                    <div className="flex flex-wrap gap-3 md:gap-4 items-start">
                      {/* Icon */}
                      <div className="w-11 h-11 md:w-14 md:h-14 rounded-lg bg-white border border-slate-200 flex items-center justify-center flex-shrink-0 shadow-lg overflow-hidden">
                        {service.imageSrc ? (
                          <Image
                            src={service.imageSrc}
                            alt={`${service.title} icon`}
                            width={64}
                            height={64}
                            className="h-full w-full object-contain p-1 scale-[1.18] transition-all duration-300 hover:scale-[1.3] hover:drop-shadow-[0_10px_24px_rgba(14,116,144,0.4)]"
                          />
                        ) : (
                          <Icon className="w-8 h-8 text-white" />
                        )}
                      </div>

                      {/* Content */}
                      <div className="flex-1 min-w-0 basis-[220px]">
                        <h3 className="text-2xl md:text-4xl lg:text-5xl font-bold text-black mb-2 md:mb-3">
                          {service.title}
                        </h3>
                        <p
                          className={`text-black leading-snug md:leading-relaxed text-sm md:text-xl lg:text-2xl font-semibold overflow-hidden transition-all duration-300 ${
                            isTouched ? 'mb-3 max-h-40 opacity-100' : 'mb-0 max-h-0 opacity-0'
                          } md:mb-0 md:max-h-0 md:opacity-0 md:group-hover:mb-5 md:group-hover:max-h-40 md:group-hover:opacity-100`}
                        >
                          {service.description}
                        </p>

                        {/* Price Section */}
                        <div className="mb-2 md:mb-4">
                          <div className="mb-2 flex flex-wrap items-start gap-1.5 md:mb-3 md:grid md:grid-cols-3 md:gap-3">
                            {service.priceOptions.map((option) => (
                              <div
                                key={`${service.title}-${option.label}-${option.price}`}
                                className="price-item inline-flex w-auto min-w-fit items-center gap-1.5 rounded-md border border-slate-200 bg-slate-50 px-2 py-1 md:w-full md:flex-col md:items-start md:gap-0 md:px-3 md:py-2"
                              >
                                {option.label ? (
                                  <p className="price-item-label text-[11px] md:text-xl font-semibold text-black leading-tight">{option.label}</p>
                                ) : null}
                                <p className="price-item-price text-base md:text-2xl lg:text-3xl font-bold text-black md:mt-1">{option.price}</p>
                              </div>
                            ))}
                          </div>
                          <p className="text-xs md:text-lg text-black mt-1 md:mt-2 font-semibold leading-snug line-clamp-2 md:line-clamp-none overflow-hidden md:overflow-visible">
                            {service.priceNote}
                          </p>

                          <div className="mt-2 md:mt-3 w-full flex justify-center">
                            <Button
                              asChild
                              className="mx-auto translate-x-0 md:-translate-x-[24px] bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 text-xs md:px-6 md:py-4 md:text-sm h-auto"
                            >
                              <a
                                href={WHATSAPP_LINK}
                                target="_blank"
                                rel="noopener noreferrer"
                              >
                                Book Now
                              </a>
                            </Button>
                          </div>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            );
          })}
        </div>

        <p className="text-center mt-8">
          <span className="inline-block text-blue-900 text-xl font-semibold transition-transform duration-300 hover:scale-105">
            Payment can be made at the clinic on the day of your appointment; no prepayment is required.
          </span>
        </p>

      </div>
    </section>
  );
}
