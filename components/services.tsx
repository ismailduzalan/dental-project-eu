import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Gem, Sparkles, Shield, Smile, Activity, Crown } from 'lucide-react';

const services = [
  {
    icon: Crown,
    title: 'Dental Implants',
    description: 'State-of-the-art implant technology for permanent, natural-looking teeth replacements.',
  },
  {
    icon: Sparkles,
    title: 'Zirconia Crowns',
    description: 'Durable and aesthetically superior crowns that blend seamlessly with your natural teeth.',
  },
  {
    icon: Smile,
    title: 'Porcelain Veneers',
    description: 'Transform your smile with custom-designed veneers for a bright, beautiful appearance.',
  },
  {
    icon: Gem,
    title: 'Smile Design',
    description: 'Personalized smile makeovers combining artistry and science for your ideal look.',
  },
  {
    icon: Activity,
    title: 'Root Canal Treatment',
    description: 'Painless, effective treatment to save your teeth and eliminate infection.',
  },
  {
    icon: Shield,
    title: 'General Dentistry',
    description: 'Comprehensive preventive and restorative dental care for your whole family.',
  },
];

export default function Services() {
  return (
    <section id="services" className="py-20 px-4 bg-white">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-4">Our Services</h2>
          <p className="text-xl text-slate-600 max-w-2xl mx-auto">
            We offer comprehensive dental solutions tailored to meet your unique needs and goals.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <Card key={index} className="hover:shadow-lg transition-shadow border-slate-200">
                <CardHeader>
                  <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-blue-500 to-cyan-500 flex items-center justify-center mb-4">
                    <Icon className="w-6 h-6 text-white" />
                  </div>
                  <CardTitle className="text-xl text-slate-900">{service.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-slate-600 leading-relaxed">{service.description}</p>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}
