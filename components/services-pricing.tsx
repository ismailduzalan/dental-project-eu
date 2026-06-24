import Image from 'next/image';
import Link from 'next/link';
import SectionBackgroundImage from '@/components/section-background-image';
import { buttonVariants } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { cn } from '@/lib/utils';
import { DENTAL_SERVICES } from '@/lib/services';
import { WHATSAPP_LINK } from '@/lib/whatsapp';

export default function ServicesPricing() {
  return (
    <section id="services" className="py-[50px] px-4 relative overflow-hidden" aria-labelledby="services-heading">
      <SectionBackgroundImage src="/dis_koridor2.jpg" sizes="100vw" />
      <div className="absolute inset-0 z-0 bg-white/95" />

      <div className="max-w-[90rem] mx-auto relative z-10">
        <div className="text-center mb-16">
          <h2
            id="services-heading"
            className="inline-block text-5xl md:text-6xl font-bold mb-4 text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-cyan-600 transition-all duration-300 hover:scale-[1.03] hover:drop-shadow-[0_10px_28px_rgba(14,116,144,0.35)]"
          >
            Operations & Pricing
          </h2>
          <p className="text-xl md:text-2xl text-slate-600 max-w-6xl mx-auto">
            <span className="block">
              The prices quoted are <strong>all-inclusive</strong>. There will be no price increases or additional
              charges later.
            </span>
            <span className="block text-blue-900">
              Payment can be made at the clinic on the day of your appointment; no prepayment is required.
            </span>
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {DENTAL_SERVICES.map((service) => (
            <div key={service.slug} className="group relative h-full">
              <Card className="relative h-full border-slate-200 shadow-md hover:shadow-xl transition-all duration-300 overflow-hidden">
                <div className="absolute inset-0 opacity-30" aria-hidden>
                  <Image
                    src={service.cardBackgroundSrc}
                    alt=""
                    fill
                    sizes="(max-width: 768px) 100vw, 50vw"
                    loading="lazy"
                    className="object-cover object-center"
                  />
                </div>
                <div className={`absolute top-0 left-0 w-1 h-full bg-gradient-to-b ${service.color} z-10`} />

                <CardContent className="relative z-10 p-3 md:p-6">
                  <div className="flex flex-wrap gap-3 md:gap-4 items-start">
                    <div className="w-11 h-11 md:w-14 md:h-14 rounded-lg bg-white border border-slate-200 flex items-center justify-center flex-shrink-0 shadow-lg overflow-hidden">
                      <Image
                        src={service.imageSrc}
                        alt={`${service.title} icon`}
                        width={64}
                        height={64}
                        sizes="56px"
                        loading="lazy"
                        className="h-full w-full object-contain p-1 scale-[1.18] transition-all duration-300 hover:scale-[1.3] hover:drop-shadow-[0_10px_24px_rgba(14,116,144,0.4)]"
                      />
                    </div>

                    <div className="flex-1 min-w-0 basis-[220px]">
                      <h3 className="text-2xl md:text-4xl lg:text-5xl font-bold text-black mb-2 md:mb-3">
                        <Link
                          href={`/${service.slug}`}
                          className="hover:text-blue-700 transition-colors"
                        >
                          {service.title}
                        </Link>
                      </h3>
                      <p className="text-black leading-snug md:leading-relaxed text-sm md:text-xl lg:text-2xl font-semibold overflow-hidden transition-all duration-300 mb-0 max-h-0 opacity-0 group-active:mb-3 group-active:max-h-40 group-active:opacity-100 md:mb-0 md:max-h-0 md:opacity-0 md:group-hover:mb-5 md:group-hover:max-h-40 md:group-hover:opacity-100">
                        {service.description}
                      </p>

                      <div className="mb-2 md:mb-4">
                        <div className="mb-2 flex flex-wrap items-start gap-1.5 md:mb-3 md:grid md:grid-cols-3 md:gap-3">
                          {service.priceOptions.map((option) => (
                            <div
                              key={`${service.title}-${option.label}-${option.price}`}
                              className="price-item inline-flex w-auto min-w-fit items-center gap-1.5 rounded-md border border-slate-200 bg-slate-50 px-2 py-1 md:w-full md:flex-col md:items-start md:gap-0 md:px-3 md:py-2"
                            >
                              {option.label ? (
                                <p className="price-item-label text-[11px] md:text-xl font-semibold text-black leading-tight">
                                  {option.label}
                                </p>
                              ) : null}
                              <p className="price-item-price text-base md:text-2xl lg:text-3xl font-bold text-black md:mt-1">
                                {option.price}
                              </p>
                            </div>
                          ))}
                        </div>
                        <p className="text-xs md:text-lg text-black mt-1 md:mt-2 font-semibold leading-snug line-clamp-2 md:line-clamp-none overflow-hidden md:overflow-visible">
                          {service.priceNote}
                        </p>

                        <div className="mt-2 md:mt-3 flex flex-wrap gap-2 justify-center md:justify-start">
                          <Link
                            href={`/${service.slug}`}
                            className={cn(
                              buttonVariants({ variant: 'outline' }),
                              'text-xs md:text-sm h-auto px-4 py-2 border-slate-300 bg-white/90',
                            )}
                          >
                            Learn more
                          </Link>
                          <a
                            href={WHATSAPP_LINK}
                            target="_blank"
                            rel="noopener noreferrer"
                            className={cn(
                              buttonVariants(),
                              'bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 text-xs md:px-6 md:py-4 md:text-sm h-auto',
                            )}
                          >
                            Book Now
                          </a>
                        </div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          ))}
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
