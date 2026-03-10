import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Crown, Sparkles, Shield, Smile, Activity, Gem, Users } from 'lucide-react';

const servicesWithPricing = [
  {
    icon: Crown,
    title: 'Dental Implants',
    description: 'Transform your smile with state-of-the-art dental implants. Our expert team uses the latest implant technology to provide you with a permanent, natural-looking solution for missing teeth. Each implant is custom-designed to match your jaw structure perfectly. With proper care, implants can last a lifetime, making them one of the most durable tooth replacement options available.',
    price: '$1,500 - $2,000',
    priceNote: 'per implant',
    color: 'from-blue-500 to-blue-600',
  },
  {
    icon: Sparkles,
    title: 'Zirconia Crowns',
    description: 'Experience superior durability and aesthetics with premium zirconia crowns. These tooth-colored restorations blend seamlessly with your natural teeth while providing exceptional strength and longevity. Zirconia is biocompatible, hypoallergenic, and resistant to staining. Perfect for visible teeth that require both beauty and durability, zirconia crowns offer a lifetime solution.',
    price: '$800 - $1,200',
    priceNote: 'per crown',
    color: 'from-cyan-500 to-cyan-600',
  },
  {
    icon: Gem,
    title: 'Porcelain Veneers',
    description: 'Achieve the smile of your dreams with custom-designed porcelain veneers. These ultra-thin shells are bonded to your teeth to correct discoloration, gaps, chips, and misalignment. Porcelain veneers are stain-resistant, durable, and provide a natural appearance. Our cosmetic specialists carefully design each veneer to complement your facial features and create your ideal smile.',
    price: '$600 - $900',
    priceNote: 'per tooth',
    color: 'from-purple-500 to-purple-600',
  },
  {
    icon: Smile,
    title: 'Smile Design (Digital Smile Planning)',
    description: 'Create your perfect smile with our advanced digital smile design technology. Using 3D imaging and AI-assisted planning, we design your ideal smile based on your facial proportions, personality, and preferences. Before any treatment begins, you\'ll see exactly what your new smile will look like. This comprehensive approach ensures results that exceed your expectations and enhance your natural beauty.',
    price: '$2,500 - $5,000',
    priceNote: 'per full design',
    color: 'from-pink-500 to-pink-600',
  },
  {
    icon: Activity,
    title: 'Root Canal Treatment',
    description: 'Save your natural tooth with modern root canal therapy. This painless procedure removes infected or inflamed pulp tissue, disinfects the canal system, and seals the tooth to prevent future infection. Our endodontic specialists use advanced rotary instruments and rotational techniques for precision and efficiency. Root canal treatment has a 95%+ success rate and allows you to keep your natural tooth for years to come.',
    price: '$700 - $1,200',
    priceNote: 'per tooth',
    color: 'from-orange-500 to-orange-600',
  },
  {
    icon: Shield,
    title: 'General Dentistry',
    description: 'Maintain optimal oral health with our comprehensive general dentistry services. From routine cleanings and exams to fillings and preventive care, we keep your teeth healthy and strong. Regular checkups help detect problems early before they become serious. Our preventive approach saves you time, money, and ensures a lifetime of healthy smiles for you and your entire family.',
    price: '$50 - $300',
    priceNote: 'varies by service',
    color: 'from-green-500 to-green-600',
  },
  {
    icon: Users,
    title: 'Complete Dentures',
    description: 'Restore your confidence and chewing ability with custom-made complete dentures. Using advanced digital scanning and 3D manufacturing, we create dentures that fit perfectly and look completely natural. Our dentures provide superior comfort, stability, and aesthetics compared to traditional options. Whether you\'re replacing all upper, lower, or both sets of teeth, we ensure a custom fit for optimal function and appearance.',
    price: '$1,200 - $2,000',
    priceNote: 'per set',
    color: 'from-indigo-500 to-indigo-600',
  },
];

export default function ServicesPricing() {
  return (
    <section id="services" className="py-20 px-4 relative overflow-hidden">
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

      <div className="max-w-4xl mx-auto relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-4">Our Services & Pricing</h2>
          <p className="text-xl text-slate-600 max-w-2xl mx-auto">
            Comprehensive dental solutions with transparent pricing. No hidden fees, just world-class care.
          </p>
        </div>

        {/* Services List */}
        <div className="space-y-8">
          {servicesWithPricing.map((service, index) => {
            const Icon = service.icon;
            return (
              <div
                key={index}
                className="group relative"
              >
                <Card className="border-slate-200 shadow-md hover:shadow-xl transition-all duration-300 overflow-hidden">
                  <div className={`absolute top-0 left-0 w-1 h-full bg-gradient-to-b ${service.color}`}></div>
                  
                  <CardContent className="p-8">
                    <div className="flex gap-6 items-start">
                      {/* Icon */}
                      <div className={`w-16 h-16 rounded-lg bg-gradient-to-br ${service.color} flex items-center justify-center flex-shrink-0 shadow-lg`}>
                        <Icon className="w-8 h-8 text-white" />
                      </div>

                      {/* Content */}
                      <div className="flex-1">
                        <h3 className="text-2xl md:text-3xl font-bold text-slate-900 mb-3">
                          {service.title}
                        </h3>
                        <p className="text-slate-600 leading-relaxed mb-6 text-base">
                          {service.description}
                        </p>

                        {/* Price Section */}
                        <div className="flex items-end gap-8 mb-6">
                          <div>
                            <p className="text-sm font-semibold text-slate-500 uppercase tracking-wider mb-1">
                              Starting From
                            </p>
                            <div className="text-4xl md:text-5xl font-bold text-slate-900">
                              {service.price}
                            </div>
                            <p className="text-sm text-slate-500 mt-1">{service.priceNote}</p>
                          </div>

                          <Button className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-6 text-base h-auto">
                            Book Now
                          </Button>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            );
          })}
        </div>

        {/* Payment Options */}
        <div className="mt-16 bg-gradient-to-r from-blue-50 to-cyan-50 rounded-lg p-8 border border-blue-200 shadow-md">
          <h3 className="text-2xl font-bold text-slate-900 mb-6 text-center">Payment & Support Options</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="text-center">
              <h4 className="font-semibold text-slate-900 mb-2">Flexible Payment Plans</h4>
              <p className="text-slate-600">Interest-free installments available for treatments over $500.</p>
            </div>
            <div className="text-center">
              <h4 className="font-semibold text-slate-900 mb-2">Insurance Accepted</h4>
              <p className="text-slate-600">We work with major dental insurance providers worldwide.</p>
            </div>
            <div className="text-center">
              <h4 className="font-semibold text-slate-900 mb-2">Lifetime Warranty</h4>
              <p className="text-slate-600">2-5 year warranties on all major treatments and materials.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
