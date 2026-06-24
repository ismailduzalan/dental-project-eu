import SectionBackgroundImage from '@/components/section-background-image';

export default function Hero() {
  return (
    <section
      id="home"
      aria-labelledby="hero-heading"
      className="group relative z-0 flex min-h-0 items-center justify-center overflow-x-hidden px-4 pb-5 pt-4 md:min-h-[calc(100vh-200px)] md:px-4 md:pb-0 md:pt-0"
    >
      <SectionBackgroundImage
        src="/hero-dental-family.jpg"
        priority
        quality={95}
        sizes="100vw"
        imageClassName="object-[50%_55%] sm:object-[50%_58%] md:object-[50%_52%] lg:object-[50%_48%]"
      />
      <div className="absolute inset-0 z-[1] bg-black/25" />

      <div className="relative z-10 w-full max-w-4xl mx-auto text-center">
        <div className="mb-3 mt-0 flex w-full flex-col items-center text-center md:-mt-[40px] md:mb-44">
          <h1
            id="hero-heading"
            className="relative z-10 w-full text-center text-3xl font-black tracking-tight text-white drop-shadow-[0_8px_24px_rgba(15,23,42,0.65)] [line-height:1.08] sm:text-4xl md:whitespace-nowrap md:text-6xl md:leading-[0.95] lg:text-7xl"
          >
            MAGNAHILL DENTAL CLINIC
          </h1>
          <p className="mt-1.5 inline-block rounded-lg bg-slate-900/35 px-2.5 py-0.5 text-sm font-medium text-white backdrop-blur-[1px] drop-shadow-[0_2px_8px_rgba(15,23,42,0.8)] md:mt-2 md:px-3 md:py-1 md:text-lg">
            İstanbul, Türkiye
          </p>
        </div>

        <p className="mx-auto mb-3 mt-1 max-w-5xl translate-y-0 rounded-lg bg-slate-900/35 px-3 py-2 text-xs leading-snug text-white backdrop-blur-[1px] drop-shadow-[0_2px_10px_rgba(15,23,42,0.8)] md:mb-8 md:mt-[80px] md:translate-y-[110px] md:rounded-xl md:px-4 md:py-3 md:text-2xl md:leading-normal">
          Experience world-class dental care with our expert team.
          <br className="hidden md:inline" />
          <span className="md:hidden"> </span>
          From cosmetic enhancements to comprehensive treatments, we're here to transform your smile.
        </p>

        <div className="mx-auto mt-2 grid w-full max-w-xl grid-cols-3 gap-1 md:mt-[138px] md:max-w-2xl md:gap-6">
          <button
            type="button"
            className="group flex appearance-none cursor-pointer touch-manipulation flex-row items-center justify-center gap-1 rounded-md border-0 bg-slate-900/35 px-1.5 py-1 text-center backdrop-blur-[1px] focus:outline-none focus-visible:ring-2 focus-visible:ring-white/50 md:block md:cursor-default md:rounded-xl md:px-3 md:py-2"
          >
            <div className="text-sm font-bold text-white drop-shadow-[0_2px_10px_rgba(15,23,42,0.75)] transition-transform duration-300 group-hover:scale-110 group-active:scale-110 group-focus-within:scale-110 md:text-3xl">
              7+
            </div>
            <p className="text-[9px] font-medium leading-tight text-white drop-shadow-[0_2px_8px_rgba(15,23,42,0.8)] transition-transform duration-300 group-hover:scale-105 group-active:scale-105 group-focus-within:scale-105 md:text-sm md:leading-normal">
              <span className="md:hidden">Years Exp.</span>
              <span className="hidden md:inline">Years Experience</span>
            </p>
          </button>
          <button
            type="button"
            className="group flex appearance-none cursor-pointer touch-manipulation flex-col items-center justify-center gap-1 rounded-md border-0 bg-slate-900/35 px-1.5 py-1 text-center backdrop-blur-[1px] focus:outline-none focus-visible:ring-2 focus-visible:ring-white/50 md:block md:cursor-default md:rounded-xl md:px-3 md:py-2"
          >
            <div className="text-sm font-bold text-white drop-shadow-[0_2px_10px_rgba(15,23,42,0.75)] transition-transform duration-300 group-hover:scale-110 group-active:scale-110 group-focus-within:scale-110 md:text-3xl">
              8000+
            </div>
            <p className="text-[9px] font-medium leading-tight text-white drop-shadow-[0_2px_8px_rgba(15,23,42,0.8)] transition-transform duration-300 group-hover:scale-105 group-active:scale-105 group-focus-within:scale-105 md:text-sm md:leading-normal">
              <span className="md:hidden">Patients</span>
              <span className="hidden md:inline">Happy Patients</span>
            </p>
          </button>
          <button
            type="button"
            className="group flex appearance-none cursor-pointer touch-manipulation flex-row items-center justify-center gap-1 rounded-md border-0 bg-slate-900/35 px-1.5 py-1 text-center backdrop-blur-[1px] focus:outline-none focus-visible:ring-2 focus-visible:ring-white/50 md:block md:cursor-default md:rounded-xl md:px-3 md:py-2"
          >
            <div className="text-sm font-bold text-white drop-shadow-[0_2px_10px_rgba(15,23,42,0.75)] transition-transform duration-300 group-hover:scale-110 group-active:scale-110 group-focus-within:scale-110 md:text-3xl">
              98%
            </div>
            <p className="text-[9px] font-medium leading-tight text-white drop-shadow-[0_2px_8px_rgba(15,23,42,0.8)] transition-transform duration-300 group-hover:scale-105 group-active:scale-105 group-focus-within:scale-105 md:text-sm md:leading-normal">
              <span className="md:hidden">Satisfaction</span>
              <span className="hidden md:inline">Satisfaction Rate</span>
            </p>
            <p className="mt-1 hidden text-xs text-white/90 drop-shadow-[0_2px_8px_rgba(15,23,42,0.8)] transition-transform duration-300 group-hover:scale-105 group-active:scale-105 group-focus-within:scale-105 md:block">
              (Google Comments)
            </p>
          </button>
        </div>
      </div>
    </section>
  );
}
