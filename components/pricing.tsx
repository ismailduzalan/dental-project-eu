import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Check } from 'lucide-react';
import { WHATSAPP_LINK } from '@/lib/whatsapp';

const pricingPlans = [
  {
    name: 'Basic Consultation',
    price: '$50',
    description: 'Perfect for initial assessment',
    features: ['Initial Examination', 'X-ray Imaging', 'Treatment Plan', 'Consultation Report'],
    highlighted: false,
  },
  {
    name: 'Cosmetic Package',
    price: '$1,200',
    description: 'For smile enhancement',
    features: [
      'Smile Design Analysis',
      'Porcelain Veneers (2 teeth)',
      'Teeth Whitening',
      'Follow-up visits',
      '2-year warranty',
    ],
    highlighted: true,
  },
  {
    name: 'Complete Restoration',
    price: '$3,500',
    description: 'Comprehensive treatment plan',
    features: [
      'Full Examination',
      'Dental Implant',
      'Crown/Bridge',
      'Root Canal if needed',
      'Cosmetic enhancement',
      '5-year warranty',
    ],
    highlighted: false,
  },
];

export default function Pricing() {
  return (
    <section id="pricing" className="py-20 px-4 bg-slate-50">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-4">Transparent Pricing</h2>
          <p className="text-xl text-slate-600 max-w-2xl mx-auto">
            Flexible payment plans and insurance accepted. No hidden fees, just honest pricing.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {pricingPlans.map((plan, index) => (
            <Card
              key={index}
              className={`transition-all ${
                plan.highlighted
                  ? 'border-blue-400 shadow-lg md:scale-105'
                  : 'border-slate-200 hover:shadow-lg'
              }`}
            >
              <CardHeader>
                <CardTitle className="text-2xl text-slate-900">{plan.name}</CardTitle>
                <CardDescription className="text-slate-600">{plan.description}</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div>
                  <div className="text-4xl font-bold text-blue-600 mb-2">{plan.price}</div>
                  <p className="text-slate-600">One-time or payment plan available</p>
                </div>

                <ul className="space-y-3">
                  {plan.features.map((feature, idx) => (
                    <li key={idx} className="flex items-center gap-3">
                      <Check className="w-5 h-5 text-green-500 flex-shrink-0" />
                      <span className="text-slate-700">{feature}</span>
                    </li>
                  ))}
                </ul>

                <Button
                  asChild
                  className={`w-full ${
                    plan.highlighted
                      ? 'bg-blue-600 hover:bg-blue-700 text-white'
                      : 'border-blue-600 text-blue-600 hover:bg-blue-50'
                  }`}
                  variant={plan.highlighted ? 'default' : 'outline'}
                >
                  <a
                    href={WHATSAPP_LINK}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Book Now
                  </a>
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
