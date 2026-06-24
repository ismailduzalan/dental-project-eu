import Image from 'next/image';
import Link from 'next/link';
import { ArrowLeft, CheckCircle2 } from 'lucide-react';
import SectionBackgroundImage from '@/components/section-background-image';
import { buttonVariants } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import type { DentalService } from '@/lib/services';
import { WHATSAPP_LINK } from '@/lib/whatsapp';

type ServiceLandingProps = {
  service: DentalService;
};

export default function ServiceLanding({ service }: ServiceLandingProps) {
  return (
    <>
      <section className="relative overflow-hidden bg-slate-900 text-white">
        <SectionBackgroundImage
          src={service.cardBackgroundSrc}
          priority
          imageClassName="brightness-75"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-slate-900/55" />
        <div className="relative z-10 mx-auto max-w-5xl px-4 py-16 md:py-24">
          <Link
            href="/#services"
            className="mb-6 inline-flex items-center gap-2 text-sm font-medium text-blue-100 hover:text-white"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden />
            All services & pricing
          </Link>
          <div className="flex flex-col gap-6 md:flex-row md:items-center">
            <div className="flex h-20 w-20 shrink-0 items-center justify-center rounded-2xl border border-white/20 bg-white/10 p-3 backdrop-blur-sm">
              <Image
                src={service.imageSrc}
                alt=""
                width={80}
                height={80}
                className="h-full w-full object-contain"
                priority
              />
            </div>
            <div>
              <h1 className="text-3xl font-bold tracking-tight md:text-5xl">{service.title}</h1>
              <p className="mt-3 max-w-2xl text-base text-slate-100 md:text-lg">{service.description}</p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-12 px-4 md:py-16">
        <div className="mx-auto grid max-w-6xl gap-10 lg:grid-cols-3">
          <div className="lg:col-span-2 space-y-8">
            <div>
              <h2 className="text-2xl font-bold text-slate-900 mb-4">About this treatment</h2>
              <p className="text-slate-600 leading-relaxed text-lg">{service.longDescription}</p>
            </div>

            <div>
              <h2 className="text-2xl font-bold text-slate-900 mb-4">Why choose Magnahill Dental</h2>
              <ul className="space-y-3">
                {service.benefits.map((benefit) => (
                  <li key={benefit} className="flex items-start gap-3 text-slate-700">
                    <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-blue-600" aria-hidden />
                    <span>{benefit}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <aside className="h-fit rounded-2xl border border-slate-200 bg-white p-6 shadow-lg lg:sticky lg:top-24">
            <h2 className="text-xl font-bold text-slate-900 mb-4">Pricing (EUR)</h2>
            <div className="space-y-3 mb-4">
              {service.priceOptions.map((option) => (
                <div
                  key={`${option.label}-${option.price}`}
                  className="rounded-xl border border-slate-200 bg-slate-50 px-4 py-3"
                >
                  {option.label ? (
                    <p className="text-sm font-semibold text-slate-800">{option.label}</p>
                  ) : null}
                  <p className="text-2xl font-bold text-slate-900">{option.price}</p>
                </div>
              ))}
            </div>
            <p className="text-sm text-slate-600 leading-relaxed mb-6">{service.priceNote}</p>
            <a
              href={WHATSAPP_LINK}
              target="_blank"
              rel="noopener noreferrer"
              className={cn(buttonVariants(), 'w-full bg-blue-600 hover:bg-blue-700 text-white')}
            >
              Book on WhatsApp
            </a>
            <Link
              href="/#contact"
              className={cn(buttonVariants({ variant: 'outline' }), 'mt-3 w-full')}
            >
              Contact clinic
            </Link>
          </aside>
        </div>
      </section>
    </>
  );
}
