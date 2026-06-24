'use client';

import { useEffect, useMemo, useState } from 'react';
import Image from 'next/image';
import {
  Carousel,
  type CarouselApi,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from '@/components/ui/carousel';

type ClinicSlide = {
  title: string;
  description: string;
  imageSrc?: string;
  images?: string[];
};

const receptionAreaImages = [
  '/dis_koridor1.jpg',
  '/dis_koridor2.jpg',
  '/dis_koridor3.jpg',
];

const treatmentRoomImages = [
  '/dis_koltuk3.jpg',
  '/dis_koltuk2.jpg',
  '/disrontgen.jpg',
  '/dis_koltuk1.jpg',
];

const clinicSlides: ClinicSlide[] = [
  {
    title: 'Reception Area',
    description: 'A calm and welcoming environment designed for patient comfort from the first step.',
    images: receptionAreaImages,
  },
  {
    title: 'Treatment Rooms',
    description: 'Modern clinical rooms equipped for precision-focused and comfortable dental procedures.',
    images: treatmentRoomImages,
  },
];

export default function OurClinic() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [carouselApi, setCarouselApi] = useState<CarouselApi>();
  const activeSlide = useMemo(() => clinicSlides[activeIndex], [activeIndex]);
  const activeImages = activeSlide.images ?? [];
  const hasCarousel = activeImages.length > 0;

  useEffect(() => {
    activeImages.forEach((src) => {
      const img = new window.Image();
      img.src = src;
    });
  }, [activeImages]);

  useEffect(() => {
    if (!carouselApi) return;
    carouselApi.reInit();
    carouselApi.scrollTo(0, true);
  }, [activeIndex, carouselApi, activeImages]);

  return (
    <section id="our-clinic" className="py-[50px] px-4 bg-white" aria-labelledby="our-clinic-heading">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h2
            id="our-clinic-heading"
            className="inline-block text-5xl md:text-6xl font-bold mb-4 text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-cyan-600 transition-all duration-300 hover:scale-[1.03] hover:drop-shadow-[0_10px_28px_rgba(14,116,144,0.35)]"
          >
            Our Clinic
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-6 items-stretch">
          <div className="group relative aspect-[3/2] w-full overflow-hidden rounded-2xl border border-slate-200 shadow-xl lg:col-span-3 lg:aspect-auto lg:min-h-[480px]">
            {hasCarousel ? (
              <Carousel
                className="h-full w-full"
                setApi={setCarouselApi}
                opts={{ loop: true, duration: 20 }}
              >
                <CarouselContent className="ml-0 h-full">
                  {activeImages.map((src, i) => (
                    <CarouselItem
                      key={src}
                      className="relative h-full min-h-full w-full basis-full pl-0"
                    >
                      <Image
                        src={src}
                        alt={`${activeSlide.title} ${i + 1}`}
                        fill
                        className="object-cover"
                        sizes="(max-width: 1024px) 100vw, 60vw"
                        priority={i < 2}
                        loading={i < 2 ? 'eager' : 'lazy'}
                      />
                    </CarouselItem>
                  ))}
                </CarouselContent>
                <CarouselPrevious className="left-3 top-1/2 size-10 -translate-y-1/2 border-white/30 bg-slate-900/50 text-white hover:bg-slate-900/70" />
                <CarouselNext className="right-3 top-1/2 size-10 -translate-y-1/2 border-white/30 bg-slate-900/50 text-white hover:bg-slate-900/70" />
              </Carousel>
            ) : activeSlide.imageSrc ? (
              <Image
                src={activeSlide.imageSrc}
                alt={activeSlide.title}
                fill
                className="object-cover transition-transform duration-700 group-hover:scale-105"
              />
            ) : (
              <div className="absolute inset-0 bg-gradient-to-br from-cyan-100 via-blue-100 to-indigo-100" />
            )}
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-slate-900/70 via-slate-900/20 to-transparent" />
            <div className="pointer-events-none absolute bottom-0 left-0 right-0 p-6 md:p-8">
              <h3 className="text-2xl md:text-3xl font-bold text-white mb-2">{activeSlide.title}</h3>
              <p className="text-slate-100 text-base md:text-lg leading-relaxed">{activeSlide.description}</p>
            </div>
          </div>

          <div className="lg:col-span-2 flex flex-col gap-4">
            {clinicSlides.map((slide, index) => (
              <button
                key={slide.title}
                type="button"
                onClick={() => setActiveIndex(index)}
                className={`text-left rounded-xl border p-4 transition-all duration-300 ${
                  activeIndex === index
                    ? 'border-blue-500 bg-blue-50 shadow-md'
                    : 'border-slate-200 bg-white hover:border-blue-300 hover:shadow-sm'
                }`}
              >
                <p className="text-lg font-semibold text-slate-900">{slide.title}</p>
                <p className="text-slate-600 mt-1">{slide.description}</p>
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
