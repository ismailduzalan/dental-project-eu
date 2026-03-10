import { Card, CardContent } from '@/components/ui/card';
import { Award, Heart, Users, Target } from 'lucide-react';

const values = [
  {
    icon: Heart,
    title: 'Patient Care',
    description: 'Your comfort and satisfaction are our top priorities in every treatment.',
  },
  {
    icon: Award,
    title: 'Excellence',
    description: 'We maintain the highest standards in dental care and technology.',
  },
  {
    icon: Users,
    title: 'Team Experience',
    description: 'Our qualified dentists and staff bring decades of combined expertise.',
  },
  {
    icon: Target,
    title: 'Results',
    description: 'We focus on delivering lasting, beautiful results you can be proud of.',
  },
];

export default function About() {
  return (
    <section id="about" className="py-20 px-4 bg-white">
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-20">
          <div>
            <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-6">About SmilePerfect</h2>
            <p className="text-lg text-slate-600 mb-4 leading-relaxed">
              SmilePerfect Dental Clinic has been serving our community for over 15 years, establishing ourselves as a trusted name in professional dental care. We combine cutting-edge technology with a patient-centered approach to deliver exceptional results.
            </p>
            <p className="text-lg text-slate-600 leading-relaxed">
              Our team of highly qualified dentists and specialists is dedicated to making your dental experience comfortable, painless, and results-driven. We believe that everyone deserves a beautiful, healthy smile that they can be confident about.
            </p>
          </div>

          <div className="bg-gradient-to-br from-blue-50 to-cyan-50 rounded-2xl p-8 border border-blue-200">
            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <div className="text-3xl font-bold text-blue-600">15+</div>
                <div>
                  <div className="font-semibold text-slate-900">Years of Excellence</div>
                  <p className="text-slate-600 text-sm">Serving patients with dedication</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="text-3xl font-bold text-blue-600">20+</div>
                <div>
                  <div className="font-semibold text-slate-900">Qualified Professionals</div>
                  <p className="text-slate-600 text-sm">Dentists, specialists, and staff</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="text-3xl font-bold text-blue-600">5000+</div>
                <div>
                  <div className="font-semibold text-slate-900">Happy Patients</div>
                  <p className="text-slate-600 text-sm">Transformed smiles</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="mb-12">
          <h3 className="text-3xl font-bold text-slate-900 mb-8 text-center">Our Values</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((value, index) => {
              const Icon = value.icon;
              return (
                <Card key={index} className="border-slate-200 hover:shadow-lg transition-shadow">
                  <CardContent className="pt-6">
                    <Icon className="w-10 h-10 text-blue-600 mb-4" />
                    <h4 className="font-semibold text-slate-900 mb-2">{value.title}</h4>
                    <p className="text-slate-600 text-sm leading-relaxed">{value.description}</p>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
