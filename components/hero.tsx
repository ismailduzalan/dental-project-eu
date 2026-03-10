import { Button } from '@/components/ui/button';
import { Sparkles } from 'lucide-react';

export default function Hero() {
  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-50 via-blue-50 to-cyan-50 px-4 py-20"
    >
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-20 right-10 w-72 h-72 bg-blue-200 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse"></div>
        <div className="absolute bottom-20 left-10 w-72 h-72 bg-cyan-200 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse" style={{ animationDelay: '2s' }}></div>
      </div>

      <div className="relative max-w-4xl mx-auto text-center">
        <div className="inline-flex items-center gap-2 mb-6 px-4 py-2 bg-blue-100 rounded-full">
          <Sparkles className="w-4 h-4 text-blue-600" />
          <span className="text-sm font-semibold text-blue-600">Your Smile, Our Passion</span>
        </div>

        <h1 className="text-5xl md:text-7xl font-bold text-slate-900 mb-6 text-balance">
          Achieve Your <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-cyan-600">Perfect Smile</span>
        </h1>

        <p className="text-xl md:text-2xl text-slate-600 mb-8 text-balance">
          Experience world-class dental care with our expert team. From cosmetic enhancements to comprehensive treatments, we're here to transform your smile.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Button asChild size="lg" className="bg-blue-600 hover:bg-blue-700 text-white">
            <a href="#contact">Book Your Appointment</a>
          </Button>
          <Button asChild size="lg" variant="outline" className="border-slate-300">
            <a href="#services">Explore Services</a>
          </Button>
        </div>

        <div className="mt-12 grid grid-cols-3 gap-6 max-w-2xl mx-auto">
          <div className="text-center">
            <div className="text-3xl font-bold text-blue-600">15+</div>
            <p className="text-slate-600 text-sm">Years Experience</p>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold text-blue-600">5000+</div>
            <p className="text-slate-600 text-sm">Happy Patients</p>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold text-blue-600">98%</div>
            <p className="text-slate-600 text-sm">Satisfaction Rate</p>
          </div>
        </div>
      </div>
    </section>
  );
}
