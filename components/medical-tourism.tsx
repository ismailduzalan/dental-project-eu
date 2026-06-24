import { Globe, TrendingDown, Heart } from 'lucide-react';

const MEDICAL_TOURISM_IMAGE =
  'https://images.unsplash.com/photo-1763965367801-aa7696a9ab33?auto=format&fit=crop&w=2200&q=80';

export default function MedicalTourism() {
  return (
    <section
      id="medical-tourism"
      className="relative py-[50px] bg-gradient-to-b from-white to-blue-50"
      aria-labelledby="medical-tourism-heading"
    >
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Main heading */}
        <div className="text-center mb-16">
          <h2 id="medical-tourism-heading" className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Dental Care Without Borders
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Join thousands of European patients who trust Magnahill for world-class dental treatment at unbeatable prices
          </p>
        </div>

        {/* Why Choose Turkey */}
        <div className="relative mb-16 overflow-hidden rounded-3xl border border-white/20 shadow-2xl">
          <div
            className="absolute inset-0 bg-cover bg-center brightness-90"
            style={{ backgroundImage: `url('${MEDICAL_TOURISM_IMAGE}')` }}
          />
          <div className="absolute inset-0 bg-black/45" />
          <div className="absolute inset-0 md:hidden bg-gradient-to-b from-black/70 via-black/55 to-black/70 backdrop-blur-[2px]" />

          <div className="relative z-10 grid grid-cols-1 md:grid-cols-2 gap-12 p-8 md:p-12 items-start">
            {/* Left side - Content */}
            <div className="flex flex-col justify-start md:-mt-2">
              <h3 className="text-3xl md:text-4xl font-bold text-slate-100 mb-5">
                Why European Patients Choose Istanbul, Turkey ?
              </h3>

              <div className="space-y-5">
                <div className="flex gap-4">
                  <div className="flex-shrink-0">
                    <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-blue-200/30 border border-blue-100/40 backdrop-blur-sm">
                      <TrendingDown className="h-6 w-6 text-blue-100" />
                    </div>
                  </div>

                  <div>
                    <h4 className="text-2xl font-semibold text-slate-100 mb-2">
                      60-80% Cost Savings
                    </h4>
                    <p className="text-lg md:text-xl text-slate-200 leading-relaxed">
                      Get premium dental treatment at 60-80% less than European prices. The same quality, at a fraction of the cost.
                    </p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="flex-shrink-0">
                    <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-green-200/30 border border-green-100/40 backdrop-blur-sm">
                      <Heart className="h-6 w-6 text-green-100" />
                    </div>
                  </div>

                  <div>
                    <h4 className="text-2xl font-semibold text-slate-100 mb-2">
                      World-Class Quality
                    </h4>
                    <p className="text-lg md:text-xl text-slate-200 leading-relaxed">
                      Our dentists are internationally trained and certified. We use the latest technology and premium materials.
                    </p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="flex-shrink-0">
                    <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-amber-200/30 border border-amber-100/40 backdrop-blur-sm">
                      <Globe className="h-6 w-6 text-amber-100" />
                    </div>
                  </div>

                  <div>
                    <h4 className="text-2xl font-semibold text-slate-100 mb-2">
                      Complete Experience
                    </h4>
                    <p className="text-lg md:text-xl text-slate-200 leading-relaxed">
                      Combine your dental treatment with a memorable Turkish vacation. Visit historical sites while you heal.
                    </p>
                  </div>
                </div>

              </div>
            </div>

            {/* Right side - Statistics */}
            <div className="grid grid-cols-2 gap-2 md:flex md:flex-col md:gap-6">
              <div className="rounded-lg border border-white/20 border-l-4 border-blue-300 bg-white/10 p-3 shadow-lg backdrop-blur-md transition-all duration-300 hover:bg-white/5 hover:backdrop-blur-none md:rounded-xl md:p-8">
                <div className="mb-0.5 text-xl font-bold leading-none text-blue-100 md:mb-2 md:text-4xl">1000+</div>
                <p className="text-xs leading-tight text-slate-100 md:text-lg md:leading-normal">European Patients Treated</p>
                <p className="mt-0.5 text-[11px] leading-tight text-slate-300 md:mt-2 md:text-sm md:leading-normal">Since establishing our international patient program</p>
              </div>

              <div className="rounded-lg border border-white/20 border-l-4 border-green-300 bg-white/10 p-3 shadow-lg backdrop-blur-md transition-all duration-300 hover:bg-white/5 hover:backdrop-blur-none md:rounded-xl md:p-8">
                <div className="mb-0.5 text-xl font-bold leading-none text-green-100 md:mb-2 md:text-4xl">98%</div>
                <p className="text-xs leading-tight text-slate-100 md:text-lg md:leading-normal">Patient Satisfaction Rate</p>
                <p className="mt-0.5 text-[11px] leading-tight text-slate-300 md:mt-2 md:text-sm md:leading-normal">Verified reviews from international patients</p>
              </div>

              <div className="rounded-lg border border-white/20 border-l-4 border-amber-300 bg-white/10 p-3 shadow-lg backdrop-blur-md transition-all duration-300 hover:bg-white/5 hover:backdrop-blur-none md:rounded-xl md:p-8">
                <div className="mb-0.5 text-xl font-bold leading-none text-amber-100 md:mb-2 md:text-4xl">25+</div>
                <p className="text-xs leading-tight text-slate-100 md:text-lg md:leading-normal">European Countries</p>
                <p className="mt-0.5 text-[11px] leading-tight text-slate-300 md:mt-2 md:text-sm md:leading-normal">We welcome patients from across Europe</p>
              </div>

              <div className="rounded-lg border border-white/20 border-l-4 border-purple-300 bg-white/10 p-3 shadow-lg backdrop-blur-md transition-all duration-300 hover:bg-white/5 hover:backdrop-blur-none md:rounded-xl md:p-8">
                <div className="mb-0.5 text-xl font-bold leading-none text-purple-100 md:mb-2 md:text-4xl">Up to 5 Years</div>
                <p className="text-xs leading-tight text-slate-100 md:text-lg md:leading-normal">Warranty Coverage</p>
                <p className="mt-0.5 text-[11px] leading-tight text-slate-300 md:mt-2 md:text-sm md:leading-normal">Transparent warranty terms based on treatment type and materials used.</p>
              </div>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
